//! Teach and replay (patch 17), client half: saved routines live on this
//! laptop only. A routine is the brain's own record of a finished task as
//! element steps (role and name, never pixels). The brain gets the list at
//! session start and replays `run NAME` with no model call; a step whose
//! element is gone goes to the planner alone.

use serde_json::{Value, json};
use std::path::{Path, PathBuf};

/// The brain refuses more than this many routines in one `routines.set`.
pub const MAX_ROUTINES: usize = 32;
const MAX_NAME: usize = 80;

/// The default file, next to the client's other settings.
pub fn default_file() -> Result<PathBuf, String> {
    Ok(crate::paths::config_dir()?.join("routines.json"))
}

fn key(name: &str) -> String {
    name.split_whitespace().collect::<Vec<_>>().join(" ").to_lowercase()
}

/// A routine name the brain accepts: printable, 1 to 80 characters, not blank.
pub fn valid_name(name: &str) -> bool {
    !key(name).is_empty() && name.chars().count() <= MAX_NAME && !name.chars().any(char::is_control)
}

/// The saved list, `[{"name", "plan"}]`. A missing file is an empty list.
pub fn load(path: &Path) -> Result<Vec<Value>, String> {
    let text = match std::fs::read_to_string(path) {
        Ok(t) => t,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(Vec::new()),
        Err(e) => return Err(format!("routines: cannot read {}: {e}", path.display())),
    };
    let rows: Vec<Value> = serde_json::from_str(&text).map_err(|e| format!("routines: bad file: {e}"))?;
    let ok = |r: &Value| {
        r.as_object().is_some_and(|o| o.len() == 2)
            && r["name"].as_str().is_some_and(valid_name)
            && r["plan"].is_object()
    };
    if rows.len() > MAX_ROUTINES || !rows.iter().all(ok) {
        return Err("routines: bad file: each entry needs a name and a plan, at most 32".into());
    }
    Ok(rows)
}

/// Add or replace one routine by name (case and spaces ignored), then write
/// the file through a temporary file so a crash never leaves half a list.
pub fn save(path: &Path, name: &str, plan: &Value) -> Result<usize, String> {
    if !valid_name(name) {
        return Err("routine name must be 1 to 80 printable characters".into());
    }
    if !plan.is_object() {
        return Err("routine: the brain sent no plan".into());
    }
    let mut rows = load(path)?;
    rows.retain(|r| r["name"].as_str().map(key) != Some(key(name)));
    if rows.len() >= MAX_ROUTINES {
        return Err(format!("routines: {MAX_ROUTINES} saved already; remove one first"));
    }
    rows.push(json!({"name": name, "plan": plan}));
    if let Some(dir) = path.parent() {
        std::fs::create_dir_all(dir).map_err(|e| format!("routines: {e}"))?;
    }
    let tmp = path.with_extension("json.tmp");
    let text = serde_json::to_string_pretty(&rows).map_err(|e| e.to_string())?;
    std::fs::write(&tmp, text).map_err(|e| format!("routines: {e}"))?;
    std::fs::rename(&tmp, path).map_err(|e| format!("routines: {e}"))?;
    Ok(rows.len())
}

/// How many element steps a plan has, for the "saved" line.
pub fn steps(plan: &Value) -> usize {
    plan["steps"].as_array().map_or(0, Vec::len)
}

/// Patch 24: remove one routine by name (case and spaces ignored). Saving
/// and removing happen only from typed flags, never from speech.
pub fn forget(path: &Path, name: &str) -> Result<usize, String> {
    let mut rows = load(path)?;
    let before = rows.len();
    rows.retain(|r| r["name"].as_str().map(key) != Some(key(name)));
    if rows.len() == before {
        return Err(format!("routines: no routine named {name:?}"));
    }
    let tmp = path.with_extension("json.tmp");
    let text = serde_json::to_string_pretty(&rows).map_err(|e| e.to_string())?;
    std::fs::write(&tmp, text).map_err(|e| format!("routines: {e}"))?;
    std::fs::rename(&tmp, path).map_err(|e| format!("routines: {e}"))?;
    Ok(rows.len())
}

/// Patch 24: one line per saved routine, for `--list-routines`.
pub fn describe(rows: &[Value]) -> Vec<String> {
    if rows.is_empty() {
        return vec!["routines: none saved on this laptop".into()];
    }
    let mut lines = vec![format!("routines: {} saved on this laptop", rows.len())];
    for r in rows {
        let all = r["plan"]["steps"].as_array().cloned().unwrap_or_default();
        let is = |s: &Value, a: &[&str]| s["action"].as_str().is_some_and(|x| a.contains(&x));
        let checks = all.iter().filter(|s| is(s, &["wait_for", "expect"])).count();
        let blank = all.iter().any(|s| is(s, &["type"]));
        let name = r["name"].as_str().unwrap_or("?");
        lines.push(format!(
            "  {name:?}: {} steps, {checks} checks{}",
            all.len() - checks,
            if blank { format!(", say \"run {name} with WORDS\" to type other words") } else { String::new() }
        ));
    }
    lines
}

/// The brain's replay summary among a finished task's notes, if any.
pub fn replay_line(notes: &[String]) -> Option<&str> {
    notes
        .iter()
        .rev()
        .find(|n| n.starts_with("routine: "))
        .map(String::as_str)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn tmp(name: &str) -> PathBuf {
        let dir = std::env::temp_dir().join(format!("ff-routines-{}-{name}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);
        dir.join("routines.json")
    }

    #[test]
    fn missing_file_is_an_empty_list() {
        assert!(load(&tmp("missing")).unwrap().is_empty());
    }

    #[test]
    fn save_adds_then_replaces_by_name() {
        let p = tmp("replace");
        let plan = json!({"request": "a", "steps": [{"action": "press"}]});
        assert_eq!(save(&p, "Open Mail", &plan).unwrap(), 1);
        let plan2 = json!({"request": "b", "steps": [{"action": "press"}, {"action": "type"}]});
        assert_eq!(save(&p, "  open   mail ", &plan2).unwrap(), 1);
        let rows = load(&p).unwrap();
        assert_eq!(rows.len(), 1);
        assert_eq!(steps(&rows[0]["plan"]), 2);
        assert!(!p.with_extension("json.tmp").exists());
    }

    #[test]
    fn bad_names_and_files_are_refused() {
        let p = tmp("bad");
        assert!(save(&p, "  ", &json!({})).is_err());
        assert!(save(&p, &"x".repeat(81), &json!({})).is_err());
        assert!(save(&p, "ok", &json!(null)).is_err());
        std::fs::create_dir_all(p.parent().unwrap()).unwrap();
        std::fs::write(&p, r#"[{"name": "x"}]"#).unwrap();
        assert!(load(&p).is_err());
    }

    #[test]
    fn at_most_32() {
        let p = tmp("cap");
        for i in 0..MAX_ROUTINES {
            save(&p, &format!("r{i}"), &json!({"steps": []})).unwrap();
        }
        assert!(save(&p, "one more", &json!({"steps": []})).is_err());
        assert!(save(&p, "r3", &json!({"steps": []})).is_ok()); // replacing is fine
    }

    #[test]
    fn forget_removes_one_and_lists_the_rest() {
        let p = tmp("forget");
        let typed = json!({"steps": [{"action": "type"}, {"action": "press"}, {"action": "expect"}]});
        save(&p, "Find Text", &typed).unwrap();
        save(&p, "send", &json!({"steps": [{"action": "press"}]})).unwrap();
        let lines = describe(&load(&p).unwrap());
        assert_eq!(lines[0], "routines: 2 saved on this laptop");
        assert!(lines[1].contains("\"Find Text\": 2 steps, 1 checks, say \"run Find Text with WORDS\""), "{lines:?}");
        assert!(lines[2].ends_with("1 steps, 0 checks"), "{lines:?}");
        assert_eq!(forget(&p, " find  text ").unwrap(), 1);
        assert!(forget(&p, "find text").is_err());
        assert_eq!(describe(&load(&p).unwrap()).len(), 2);
        assert_eq!(describe(&[])[0], "routines: none saved on this laptop");
    }

    #[test]
    fn finds_the_replay_line() {
        let notes = vec![
            "x".to_string(),
            "routine: 3 of 3 steps replayed with no model call".to_string(),
        ];
        assert!(replay_line(&notes).unwrap().contains("3 of 3"));
        assert!(replay_line(&[]).is_none());
    }
}
