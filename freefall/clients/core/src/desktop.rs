//! `open "name"` and spoken replies, OS-neutral.
//!
//! A name only ever resolves to an entry of a fixed table (Settings pages and
//! known folders) or to an app the OS lists in its Start menu. Nothing the
//! brain sends is opened as a path, URL or command line, so `open` cannot run
//! an arbitrary program or reach a web page. A name that matches nothing, or
//! several apps, is `open_not_found` (the brain's recovery hint asks for the
//! exact app name).

/// A Settings page the launcher opens by its `ms-settings:` name.
const SETTINGS: &[(&str, &str, bool)] = &[
    // (spoken name, ms-settings page, also matches without "settings")
    ("wifi", "network-wifi", true),
    ("wi-fi", "network-wifi", true),
    ("network", "network", false),
    ("bluetooth", "bluetooth", true),
    ("display", "display", false),
    ("sound", "sound", false),
    ("volume", "sound", false),
    ("colors", "colors", false),
    ("dark mode", "colors", true),
    ("personalization", "personalization", false),
    ("background", "personalization-background", false),
    ("windows update", "windowsupdate", true),
    ("update", "windowsupdate", false),
    ("apps", "appsfeatures", false),
    ("installed apps", "appsfeatures", false),
    ("default apps", "defaultapps", true),
    ("startup apps", "startupapps", true),
    ("notifications", "notifications", false),
    ("privacy", "privacy", false),
    ("microphone", "privacy-microphone", false),
    ("camera", "privacy-webcam", false),
    ("battery", "batterysaver", false),
    ("power", "powersleep", false),
    ("date and time", "dateandtime", false),
    ("time", "dateandtime", false),
    ("language", "regionlanguage", false),
    ("mouse", "mousetouchpad", false),
    ("touchpad", "devices-touchpad", false),
    ("keyboard", "keyboard", false),
    ("printers", "printers", false),
    ("storage", "storagesense", false),
    ("about", "about", false),
    ("accounts", "yourinfo", false),
    ("vpn", "network-vpn", true),
    ("hotspot", "network-mobilehotspot", false),
    ("focus", "quiethours", false),
];

/// A folder the launcher opens by its `shell:` name.
const FOLDERS: &[(&str, &str)] = &[
    ("downloads", "Downloads"),
    ("documents", "Personal"),
    ("my documents", "Personal"),
    ("desktop", "Desktop"),
    ("pictures", "My Pictures"),
    ("photos folder", "My Pictures"),
    ("music", "My Music"),
    ("videos", "My Video"),
    ("file explorer", "MyComputerFolder"),
    ("explorer", "MyComputerFolder"),
    ("files", "MyComputerFolder"),
    ("this pc", "MyComputerFolder"),
    ("my computer", "MyComputerFolder"),
    ("recycle bin", "RecycleBinFolder"),
];

/// Short names people say for apps whose Start menu name is longer.
const ALIASES: &[(&str, &str)] = &[
    ("vs code", "visual studio code"),
    ("vscode", "visual studio code"),
    ("chrome", "google chrome"),
    ("edge", "microsoft edge"),
    ("cmd", "command prompt"),
    ("calc", "calculator"),
    ("powershell", "windows powershell"),
    ("teams", "microsoft teams"),
];

/// Start menu entries that are not the app itself.
const NOT_APPS: &[&str] = &[
    "uninstall",
    "readme",
    "release notes",
    "documentation",
    "website",
    "help",
];

/// One app as the Start menu lists it: the name shown and the id that opens it
/// (on Windows an AppUserModelID, opened as `shell:AppsFolder\<id>`).
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AppEntry {
    pub name: String,
    pub id: String,
}

/// What a name opens.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Place {
    /// An `ms-settings:` page name, e.g. `network-wifi`.
    Settings(&'static str),
    /// A `shell:` folder name, e.g. `Downloads`.
    Folder(&'static str),
    App(AppEntry),
}

/// Lowercase, trimmed, quotes and a trailing `.exe` or " app" dropped,
/// spaces collapsed: "  Google  Chrome.exe " is "google chrome".
pub fn normalize(name: &str) -> String {
    let s = name.trim().trim_matches(|c| c == '"' || c == '\'').to_lowercase();
    let s = s.trim_end_matches(".exe");
    let s = s.strip_prefix("the ").unwrap_or(s);
    let s = s.strip_suffix(" app").unwrap_or(s);
    s.split_whitespace().collect::<Vec<_>>().join(" ")
}

/// The Settings page a name means: "settings", "wifi", "wi-fi settings",
/// "settings display". "display" alone is left to apps and folders.
pub fn settings_page(name: &str) -> Option<&'static str> {
    let n = normalize(name);
    if n == "settings" || n == "windows settings" || n == "control panel" {
        return Some("");
    }
    let bare = n
        .strip_suffix(" settings")
        .or_else(|| n.strip_prefix("settings "))
        .or_else(|| n.strip_prefix("windows settings "));
    for &(key, page, alone) in SETTINGS {
        if bare == Some(key) || (alone && n == key) {
            return Some(page);
        }
    }
    None
}

/// The `shell:` folder a name means, e.g. "downloads" or "downloads folder".
pub fn known_folder(name: &str) -> Option<&'static str> {
    let n = normalize(name);
    let n = n.strip_suffix(" folder").unwrap_or(&n);
    FOLDERS.iter().find(|(k, _)| *k == n).map(|(_, v)| *v)
}

fn words_contain(haystack: &str, needle: &str) -> bool {
    let h: Vec<&str> = haystack.split(' ').collect();
    let n: Vec<&str> = needle.split(' ').collect();
    !n.is_empty() && h.windows(n.len()).any(|w| w == n.as_slice())
}

/// The one app a name means: an exact name first, then a name that starts
/// with it, then a name that holds it as whole words ("code" finds "Visual
/// Studio Code"). Several different apps is an error that lists them.
pub fn match_app<'a>(name: &str, apps: &'a [AppEntry]) -> Result<&'a AppEntry, String> {
    let mut q = normalize(name);
    if let Some((_, full)) = ALIASES.iter().find(|(a, _)| *a == q) {
        q = (*full).to_string();
    }
    if q.is_empty() {
        return Err("open_not_found: open needs an app or folder name".into());
    }
    let usable: Vec<(&AppEntry, String)> = apps
        .iter()
        .map(|a| (a, normalize(&a.name)))
        .filter(|(_, n)| !NOT_APPS.iter().any(|bad| words_contain(n, bad)))
        .collect();
    let tiers: [&dyn Fn(&str) -> bool; 3] = [
        &|n: &str| n == q,
        &|n: &str| n.starts_with(&format!("{q} ")),
        &|n: &str| words_contain(n, &q),
    ];
    for tier in tiers {
        let mut hits: Vec<&AppEntry> = Vec::new();
        for (a, n) in &usable {
            if tier(n) && !hits.iter().any(|h| normalize(&h.name) == *n) {
                hits.push(a);
            }
        }
        match hits.len() {
            0 => continue,
            1 => return Ok(hits[0]),
            _ => {
                let mut names: Vec<&str> = hits.iter().map(|h| h.name.as_str()).collect();
                names.sort_unstable();
                names.truncate(6);
                return Err(format!(
                    "open_not_found: \"{}\" matches several apps ({}); name one",
                    name.trim(),
                    names.join(", ")
                ));
            }
        }
    }
    Err(format!(
        "open_not_found: no app, folder or Settings page called \"{}\"",
        name.trim()
    ))
}

/// What `open "name"` opens: a Settings page, then a known folder, then an
/// app from `apps` (the Start menu list).
pub fn resolve(name: &str, apps: &[AppEntry]) -> Result<Place, String> {
    if let Some(p) = settings_page(name) {
        return Ok(Place::Settings(p));
    }
    if let Some(f) = known_folder(name) {
        return Ok(Place::Folder(f));
    }
    match_app(name, apps).map(|a| Place::App(a.clone()))
}

/// Text to speak for a `say`: control characters dropped and at most about
/// 400 characters, cut at a word, so one reply cannot talk for minutes.
pub fn speakable(text: &str) -> String {
    const MAX: usize = 400;
    let clean: String = text
        .chars()
        .map(|c| if c.is_control() { ' ' } else { c })
        .collect::<String>()
        .split_whitespace()
        .collect::<Vec<_>>()
        .join(" ");
    if clean.chars().count() <= MAX {
        return clean;
    }
    let cut: String = clean.chars().take(MAX).collect();
    match cut.rfind(' ') {
        Some(i) => cut[..i].to_string(),
        None => cut,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn apps() -> Vec<AppEntry> {
        [
            ("Notepad", "{1AC14E77}\\notepad.exe"),
            ("Google Chrome", "Chrome"),
            ("Visual Studio Code", "Microsoft.VisualStudioCode"),
            ("Uninstall Visual Studio Code", "unins000"),
            ("Calculator", "Microsoft.WindowsCalculator_8wekyb3d8bbwe!App"),
            ("Microsoft Word", "Microsoft.Office.WINWORD.EXE.15"),
            ("Microsoft Excel", "Microsoft.Office.EXCEL.EXE.15"),
            ("Microsoft Edge", "MSEdge"),
            ("Paint", "Microsoft.Paint_8wekyb3d8bbwe!App"),
            ("Paint 3D", "Microsoft.MSPaint_8wekyb3d8bbwe!Microsoft.MSPaint"),
            ("Notepad", "{1AC14E77}\\notepad.exe"),
        ]
        .into_iter()
        .map(|(n, i)| AppEntry {
            name: n.into(),
            id: i.into(),
        })
        .collect()
    }

    fn app_id(name: &str) -> Result<String, String> {
        match resolve(name, &apps())? {
            Place::App(a) => Ok(a.id),
            other => Err(format!("{other:?}")),
        }
    }

    #[test]
    fn normalizes_names() {
        assert_eq!(normalize("  Google  Chrome.EXE "), "google chrome");
        assert_eq!(normalize("\"the Calculator app\""), "calculator");
    }

    #[test]
    fn exact_name_wins() {
        assert_eq!(app_id("notepad").unwrap(), "{1AC14E77}\\notepad.exe");
        assert_eq!(app_id("Notepad.exe").unwrap(), "{1AC14E77}\\notepad.exe");
        assert_eq!(app_id("paint").unwrap(), "Microsoft.Paint_8wekyb3d8bbwe!App");
    }

    #[test]
    fn whole_words_and_aliases() {
        assert_eq!(app_id("chrome").unwrap(), "Chrome");
        assert_eq!(app_id("code").unwrap(), "Microsoft.VisualStudioCode");
        assert_eq!(app_id("vs code").unwrap(), "Microsoft.VisualStudioCode");
        assert_eq!(app_id("word").unwrap(), "Microsoft.Office.WINWORD.EXE.15");
        assert_eq!(app_id("calc").unwrap(), "Microsoft.WindowsCalculator_8wekyb3d8bbwe!App");
    }

    #[test]
    fn uninstallers_are_never_opened() {
        let only = vec![AppEntry {
            name: "Uninstall Foo".into(),
            id: "x".into(),
        }];
        assert!(match_app("foo", &only).is_err());
        assert!(match_app("uninstall foo", &only).is_err());
    }

    #[test]
    fn ambiguity_lists_the_apps() {
        let e = app_id("microsoft").unwrap_err();
        assert!(e.contains("several apps"), "{e}");
        assert!(e.contains("Microsoft Word") && e.contains("Microsoft Edge"), "{e}");
        // A word inside other words is not a match ("note" is not "Notepad").
        assert!(app_id("note").unwrap_err().contains("no app"));
    }

    #[test]
    fn settings_and_folders_come_first() {
        let a = apps();
        assert_eq!(resolve("Settings", &a).unwrap(), Place::Settings(""));
        assert_eq!(resolve("wifi", &a).unwrap(), Place::Settings("network-wifi"));
        assert_eq!(resolve("Bluetooth settings", &a).unwrap(), Place::Settings("bluetooth"));
        assert_eq!(resolve("display settings", &a).unwrap(), Place::Settings("display"));
        assert_eq!(resolve("Downloads", &a).unwrap(), Place::Folder("Downloads"));
        assert_eq!(resolve("documents folder", &a).unwrap(), Place::Folder("Personal"));
        assert_eq!(resolve("File Explorer", &a).unwrap(), Place::Folder("MyComputerFolder"));
        // "display" alone is not a Settings page, and no app is called that.
        assert!(resolve("display", &a).is_err());
    }

    #[test]
    fn paths_urls_and_commands_never_resolve() {
        let a = apps();
        for bad in [
            "C:\\Windows\\System32\\cmd.exe",
            "https://example.com",
            "notepad & calc",
            "powershell -c evil",
            "..\\..\\x.exe",
            "",
        ] {
            assert!(resolve(bad, &a).is_err(), "{bad} resolved");
        }
    }

    #[test]
    fn speakable_is_clean_and_short() {
        assert_eq!(speakable("Done.\n\tSaved  it."), "Done. Saved it.");
        let long = "word ".repeat(200);
        let s = speakable(&long);
        assert!(s.chars().count() <= 400 && s.ends_with("word"));
    }
}
