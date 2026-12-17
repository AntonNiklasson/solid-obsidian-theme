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

The palette lives at the top of `theme.css`. Dark background: `#191919`, sidebar:
`#161616`, text: `#e2e1dd`, blue accent: `#7eaee8`.

The compact tabs, hidden status bar, and quiet panes follow Anton's
keyboard-focused vault layout. Native icons retain their shape with a light stroke.
Dataview and Omnisearch receive small overrides; other plugins inherit Obsidian
variables. Excalidraw drawings keep their own colors.

`src/`, the old scripts, and `screenshot.png` are from the original 2022 theme.
They are retained for reference and are not part of the current build. The screenshot
shows the old design.

Light mode uses `#fafafa` notes, `#f0f0f0` chrome, and `#2561a2` blue.
Leave Obsidian’s accent override unset to use a blue adapted to each mode.
