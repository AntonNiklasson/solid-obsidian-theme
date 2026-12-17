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

Inter and Geist Mono variable fonts (normal and italic) are embedded in `theme.css`
and work offline on desktop and mobile. No font installation is required.
The GeistMono Nerd Font preference falls back to bundled Geist Mono when the patched
font is unavailable; Nerd Font symbol glyphs are not included.
Both editing and reading use monospace. Desktop font preferences take priority;
mobile uses bundled Inter and Geist Mono for a consistent appearance.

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

Light mode uses `#fafafa` notes, `#f0f0f0` chrome, and `#2561a2` blue.
Leave Obsidian’s accent override unset to use a blue adapted to each mode.

## Mobile

Mobile uses 14.5 px Geist Mono content, 20 px page margins, and compact list spacing.
The active-line stripe is hidden. Floating controls use near-background fills,
faint borders, muted icons, and no shadows; native tap sizes are preserved.

## Font sources and licenses

Inter v4.1: https://github.com/rsms/inter/tree/v4.1
Geist Mono v1.9.2: https://www.npmjs.com/package/geist/v/1.9.2

Unmodified WOFF2 assets and SIL Open Font License notices are in `assets/fonts/`.
The notices are also embedded in the installable stylesheet so they travel with it.
The root stylesheet is self-contained; the build makes no network requests.
