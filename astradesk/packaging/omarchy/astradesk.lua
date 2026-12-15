-- Copy the lines you want into ~/.config/hypr/bindings.lua.
-- Change the chords if your keymap already uses them.
o.bind("SUPER + ALT + O", "Open AstraDesk", "astradesk")
o.bind("SUPER + ALT + ESCAPE", "Stop AstraDesk", "astradesk --stop")

hl.window_rule({
    name = "astradesk-bar",
    match = { title = "^AstraDesk$" },
    float = true,
    pin = true,
    move = { "monitor_w * 0.5 - window_w * 0.5", 40 },
})
hl.window_rule({
    name = "astradesk-annotations",
    match = { title = "^AstraDesk Overlay$" },
    float = true,
    no_focus = true,
    no_initial_focus = true,
    move = { 0, 0 },
    size = { "monitor_w", "monitor_h" },
})
