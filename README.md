# Solid

A quiet Obsidian theme. Neutral almost-black dark mode, neutral off-white light mode,
Inter UI, and Geist Mono content. No settings or plugin dependencies.

## Develop

Edit `theme.css` directly. No dependencies or compilation required.

```sh
npm run build
npm run install:vault -- /path/to/vault
```

Choose Solid under Settings → Appearance. Restart Obsidian after installing a
new manifest. CSS edits reload automatically after installation.

Inter and Geist Mono must be installed locally; system fonts are fallbacks.
Both editing and reading use monospace. Obsidian's font preferences take priority.

The palette lives at the top of `theme.css`. Dark background: `#151515`, sidebar:
`#121212`, text: `#e2e1dd`, blue accent: `#7eaee8`.

The compact tabs, hidden status bar, and quiet panes follow Anton's
keyboard-focused vault layout. Native icons retain their shape with a light stroke.
Dataview, Bases, and Omnisearch have matching table and search styles. Bases tables
expand the leading column to use spare space. Excalidraw drawings keep their own colors.

## Appearance

- Underlined content links and slightly tightened monospace letter spacing.
- Inactive content panes dim; active panes have no focus outline.
- Neutral resize grips stay subtle and brighten on hover.
- Single-tab sidebar controls reveal near the upper-right edge without reserving a row.
- On macOS, enable **Translucent window** in Obsidian Appearance settings for a
  shared translucent surface across notes and sidebars. Tint opacity is 80% in
  dark mode and 90% in light mode. Native vibrancy changes when the app loses focus;
  fullscreen uses the opaque fallback.

Choose **Adapt to system** in Obsidian to follow macOS light/dark mode. These
preferences belong to each vault and are not changed by the install script.

`src/`, the old scripts, and `screenshot.png` are from the original 2022 theme.
They are retained for reference and are not part of the current build. The screenshot
shows the old design.

Light mode uses `#fafafa` notes, `#f0f0f0` chrome, and `#2561a2` blue.
Leave Obsidian’s accent override unset to use a blue adapted to each mode.
