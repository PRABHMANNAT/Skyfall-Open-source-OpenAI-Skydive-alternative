-- Copy the lines you want into ~/.config/hypr/bindings.lua.
-- Change the chords if your keymap already uses them.
o.bind("SUPER + ALT + O", "Open Playground Skyfall", "skyfall")
o.bind("SUPER + ALT + ESCAPE", "Stop Playground Skyfall", "skyfall --stop")

hl.window_rule({
    name = "skyfall-bar",
    match = { title = "^Playground Skyfall$" },
    float = true,
    pin = true,
    move = { "monitor_w * 0.5 - window_w * 0.5", 40 },
})
hl.window_rule({
    name = "skyfall-annotations",
    match = { title = "^Playground Skyfall Overlay$" },
    float = true,
    no_focus = true,
    no_initial_focus = true,
    move = { 0, 0 },
    size = { "monitor_w", "monitor_h" },
})
