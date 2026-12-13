# JSON.view

<!--
  File: README.md
  Desc: Introduces JSON.view and documents its usage and setup.
  Deps: None.
  Copyright (c) 2026 Andrés Trujillo [Mateus] byUwUr
-->

Inspect nested JSON objects and arrays in a collapsible tree.

[Live playground](https://json.byuwur.co/) · [HTML quick start](#quick-start) · [npm and frameworks](#npm-and-frameworks)

![JSON.view preview](prev.jpg)

## Index

1. [Quick start](#quick-start)
2. [Try it](#try-it)
3. [Downloads](#downloads)
4. [API and options](#api-and-options)
5. [Themes](#themes)
6. [Checks and releases](#checks-and-releases)
7. [Related projects](#related-projects)
8. [License](#license)

## Quick start

### <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/html5/html5-original.svg" width="18" alt="" /> HTML

```html
<link href="https://cdn.jsdelivr.net/gh/byuwur/json.view@latest/json.min.css" rel="stylesheet" />
<script src="https://cdn.jsdelivr.net/gh/byuwur/json.view@latest/json.min.js" defer></script>

<pre id="byJSONrenderer" data-theme="light"></pre>
<script>
  document.addEventListener("DOMContentLoaded", () => {
    const data = { items: [{ id: 42, active: true }], total: 1 };
    byJSONviewer(document.getElementById("byJSONrenderer"), data, { collapsed: true });
  });
</script>
```

Pin a published tag in place of `@latest` for a fixed version.

### Offline use and Content Security Policy

The renderer loads no remote scripts, fonts, or styles. Local library files work without a CDN, including in a `file://` host. Host optional `json.themes.css` locally for extra palettes. The online playground and exported CDN starter still require internet access; a local starter requires all referenced files beside it. Playground fetches and clipboard permissions remain subject to browser restrictions.

Allow the script and style origins in your CSP. Authorize inline initialization and custom theme CSS separately, or move them into local files. The controls use static HTML templates and do not support enforced Trusted Types.

### npm and frameworks

Use plain JavaScript, a web component or an adapter for React, Vue, Svelte, Angular or Solid.

```sh
npm install @byuwur/json.view
```

The examples import the base stylesheet. Add `@byuwur/json.view/themes.css` for optional palettes. The package uses modern ES modules with top-level await. Mount it on the client. The browser uses the first loaded copy of this library’s classic global.

| Entry                                 | Verified consumer versions                                               |
| ------------------------------------- | ------------------------------------------------------------------------ |
| Vanilla JS and native custom elements | Modern browsers with ES modules and top-level await. No framework peer.  |
| React                                 | 16.8.0 through 19.x (hooks)                                              |
| Vue                                   | 2.7.16, or 3.0.3 through 3.x (component instance exposure)               |
| Svelte                                | 5.59.0 through 5.x (component source and compiled client/server entries) |
| Solid                                 | 1.5.0 through 1.x (typed package exports)                                |
| Angular core                          | 21.2.26 through 22.x (partially compiled with Angular 21.2.26)           |

Optional peers use minimum versions only. Check the table for Vue 3 compatibility. Solid 2.0.5 lacks the required exports. TypeScript consumers need a resolver that understands package exports and `.d.mts`. The early React, Vue and Solid boundaries were checked with TypeScript 4.7.4 and NodeNext resolution. Preact/compat, Next.js, Nuxt, SvelteKit and Astro are application recipes.

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg" width="18" alt="" /> Vanilla JS</summary>

`src/main.js`

```javascript
import { createInstance } from "@byuwur/json.view";
import "@byuwur/json.view/style.css";

const host = document.createElement("div");
document.body.append(host);
const view = createInstance(host, { name: "Example" });
await view.ready;
// Call view.update(value, options) for changes and view.destroy() on unmount.
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/react/react-original.svg" width="18" alt="" /> React</summary>

`src/App.jsx`

```jsx
import React from "react";
import JSONview from "@byuwur/json.view/react";
import "@byuwur/json.view/style.css";

export default function App() {
  const value = { name: "Example" };
  return <JSONview value={value} />;
}
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/angular/angular-original.svg" width="18" alt="" /> Angular</summary>

`src/main.ts`

```typescript
import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import JSONview from "@byuwur/json.view/angular";
import "@byuwur/json.view/style.css";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [JSONview],
  template: '<JSONview [value]="value" />'
})
class App {
  value = { name: "Example" };
}

bootstrapApplication(App).catch(console.error);
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/vuejs/vuejs-original.svg" width="18" alt="" /> Vue</summary>

`src/App.vue`

```vue
<script setup>
import JSONview from "@byuwur/json.view/vue";
import "@byuwur/json.view/style.css";

const value = { name: "Example" };
</script>

<template>
  <JSONview :value="value" />
</template>
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/svelte/svelte-original.svg" width="18" alt="" /> Svelte</summary>

`src/App.svelte`

```svelte
<script>
  import JSONview from "@byuwur/json.view/svelte";
  import "@byuwur/json.view/style.css";

  const value = { name: "Example" };
</script>

<JSONview {value} />
```

</details>

<details>
<summary><img src="https://github.com/solidjs.png?size=48" width="18" alt="" /> Solid</summary>

`src/App.jsx`

```jsx
import JSONview from "@byuwur/json.view/solid";
import "@byuwur/json.view/style.css";

export default function App() {
  const value = { name: "Example" };
  return <JSONview value={value} />;
}
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/preactjs/preact-www@f934b07c6929c03bc72701a9c141afdacfed481e/src/assets/app-icon.png" width="18" alt="" /> Preact</summary>

Use a Preact project with `@preact/preset-vite`, which aliases React to `preact/compat`.

`src/app.jsx`

```jsx
import React from "react";
import JSONview from "@byuwur/json.view/react";
import "@byuwur/json.view/style.css";

export function App() {
  const value = { name: "Example" };
  return <JSONview value={value} />;
}

export default App;
```

</details>

<details>
<summary><img src="https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_dark_background.png" width="18" alt="" /> Next.js</summary>

`app/page.jsx`

```jsx
"use client";

import React from "react";
import JSONview from "@byuwur/json.view/react";
import "@byuwur/json.view/style.css";

export default function App() {
  const value = { name: "Example" };
  return <JSONview value={value} />;
}
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/nuxt/nuxt.com@1f83e35d457732b156cc3be1a6f0c726c1496220/public/icon.png" width="18" alt="" /> Nuxt</summary>

`app/app.vue`

```vue
<script setup>
import JSONview from "@byuwur/json.view/vue";
import "@byuwur/json.view/style.css";

const value = { name: "Example" };
</script>

<template>
  <JSONview :value="value" />
</template>
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/sveltejs/svelte.dev@7fb7bc77f670eab419ca992eccc2b8d7b01138f6/apps/svelte.dev/static/favicon.png" width="18" alt="" /> SvelteKit</summary>

`src/routes/+page.svelte`

```svelte
<script>
  import JSONview from "@byuwur/json.view/svelte";
  import "@byuwur/json.view/style.css";

  const value = { name: "Example" };
</script>

<JSONview {value} />
```

</details>

<details>
<summary><img src="https://github.com/withastro.png?size=48" width="18" alt="" /> Astro</summary>

`src/pages/index.astro`

```astro
---
import { JSONview } from "@byuwur/json.view/element";
import "@byuwur/json.view/style.css";
---

<JSONview value={JSON.stringify({ name: "Example" })} />
<script>
  import { defineElement } from "@byuwur/json.view/element";
  defineElement();
</script>
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/webcomponents/webcomponents-icons@9e5e637a1951c1e27dd06ca7076fb28ced4e8f77/logo/logo_48x48.png" width="18" alt="" /> Web Components</summary>

The native HTML tag is `<by-json-view>`. `defineElement()` registers it and returns its constructor.

`src/main.js`

```javascript
import { defineElement } from "@byuwur/json.view/element";
import "@byuwur/json.view/style.css";

const JSONview = defineElement();
const element = new JSONview();
element.value = { name: "Example" };
document.body.append(element);
```

</details>

## Try it

[Playground](https://json.byuwur.co/)

The library contains no tracking. The [privacy policy](https://byuwur.co/privacy/dotview) and [cookie policy](https://byuwur.co/cookies/dotview) apply only to the hosted landing page and playground.

Open [index.html](index.html) locally. Its host assets use the network. Exported starters use the default settings.

## Downloads

[ZIP](https://github.com/byuwur/json.view/releases/latest/download/json.view.zip) · [Minified ZIP](https://github.com/byuwur/json.view/releases/latest/download/json.view.minified.zip)

## API and options

Pass a JavaScript value: object, array, string, number, boolean, `null`, `bigint`, or a compatible big-number object. Parse inline JSON text with `JSON.parse()` first. URL inputs are parsed after loading.

`byJSONviewer(element, value, options?)` returns a controller with `ready` and `setOptions(changes)`. Await `ready` for the current render. It resolves to `true` on completion or `false` if the render is replaced. An invalid target throws `TypeError`.

A source string beginning with `https://`, `http://`, `/`, `./`, or `../` and containing no whitespace loads a file. Use `{ url: "example.json" }` for a bare filename. To display a URL string or a single-property `{ url }` record as data, pass `{ sourceType: "text" }` in the options.

```javascript
const viewer = byJSONviewer(target, "./example.json");
await viewer.ready;
```

The tree uses `JSON.parse()`, which can round large numbers. Copy preserves the original file text. Relative URLs resolve against the page. Cross-origin files require CORS. A failed or superseded load resolves `ready` to `false`. Remote files are limited to 32 MiB each.

Use acyclic, JSON-shaped data. Only own enumerable object properties are shown; functions, symbols, and `undefined` display as `null`. Non-finite numbers also display as `null`. Dates, Maps, Sets, and custom class instances have no special rendering support. Keep the supplied value stable while its chunks render; the viewer does not clone it.

Non-empty collections use named native buttons with `aria-expanded`. Tab moves between visible controls; Enter and Space toggle a collection. The collapsed item count also expands it and returns focus to the disclosure button. `collapsible: false` keeps collections expanded without disclosure controls.

### Options

Pass options as the third argument:

| Option             | Default             | Meaning                                                                                                                             |
| ------------------ | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `collapsible`      | `true`              | Show disclosure controls; false keeps every node expanded.                                                                          |
| `collapsed`        | `false`             | Collapse nodes initially.                                                                                                           |
| `rootCollapsible`  | `true`              | Allow the root object/array to collapse.                                                                                            |
| `withQuotes`       | `true`              | Quote object keys.                                                                                                                  |
| `withLinks`        | `true`              | Link `http`, `https`, `ftp`, and `ftps` URLs.                                                                                       |
| `bigNumbers`       | `false`             | Use compatible big-number objects' string representation.                                                                           |
| `forceMonospace`   | `false`             | Force a system monospace font when the target is not a `<pre>`.                                                                     |
| `chunkSize`        | `1000`              | Elements per chunk; invalid/nonpositive values use the default.                                                                     |
| `chunkLatency`     | `25`                | Milliseconds between chunks; invalid/negative values use the default.                                                               |
| `animations`       | `true`              | Animate controls, disclosures and theme backgrounds. Overrides the system motion preference.                                        |
| `appearAnimation`  | `false`             | Fade the viewer in on each render when `animations` is enabled. Initial rendering remains immediate by default.                     |
| `toolbar`          | `true`              | Show the viewer header; secondary tools are configured separately.                                                                  |
| `displayContainer` | `true`              | Show the content panel frame and inner horizontal padding. `false` also hides status information.                                   |
| `statusBar`        | `true`              | Show the root type and number of items or properties. Requires `displayContainer: true`.                                            |
| `credits`          | `true`              | Show attribution in the header.                                                                                                     |
| `theme`            | Container           | Initial `"light"` or `"dark"` mode class.                                                                                           |
| `palette`          | Container or GitHub | Initial `data-theme` palette, including custom CSS names.                                                                           |
| `fontSize`         | Container           | Number in rem or a CSS size such as `"1.25em"` or `"20px"`; bounded to `0.5rem`-`3rem`.                                             |
| `themeToggle`      | `true`              | Show the theme toggle.                                                                                                              |
| `fontSizeControls` | `true`              | Show text-size controls.                                                                                                            |
| `copyButton`       | `true`              | Show a button to copy the complete JSON, including collapsed/pending nodes.                                                         |
| `controlsSize`     | `"regular"`         | `"xs"` (0.5rem), `"small"` (0.7rem), `"regular"` (0.875rem), `"large"` (1rem), or `"xl"` (1.25rem); invalid values use `"regular"`. |
| `controlsCompact`  | `true`              | Keep credits beside controls; `false` stacks them. Wraps as needed.                                                                 |
| `controlsPosition` | `"top"`             | Sticky `"top"` or `"bottom"` toolbar; invalid values use `"top"`.                                                                   |

Smaller chunks improve responsiveness; lower latency starts the next chunk sooner. Re-rendering a target cancels its pending chunks.

Chunking spreads DOM creation across timers; it does not virtualize or limit the input. Collapsed descendants still render. Bound payload size and depth in the calling application.

Copy serializes the supplied value as two-space-indented JSON, independently of which chunks are visible. Unsupported values follow `JSON.stringify()` semantics and can differ from the displayed `null` fallback. BigInt and compatible big-number values become decimal strings to preserve precision. Copy requires clipboard permission in a secure context.

Read the library version with `byJSONviewer.VERSION`.

Controls stick to the selected edge of the page or nearest scrolling container.

The playground disables header-only settings while Viewer header is off, preserving their values. Appearing animation is disabled while Animations is off.

Use `toolbar: false` to hide the header, or disable `credits`, `themeToggle`, `fontSizeControls`, and `copyButton` individually.

Controls use monospace by default; override `--by-view-controls-font` to change it.

## Themes

Use `theme` for light or dark mode and `palette` for the color scheme. GitHub is the default palette. Monokai, Solarized and High Contrast are also built in. Load [json.themes.css](json.themes.css) after the base stylesheet for the other palettes.

Options override container settings. Omit an option or pass `null` to keep its current value. Call `setOptions(changes)` on the returned viewer to apply settings immediately. Its `ready` promise resolves when all JSON chunks have rendered. Presentation changes preserve the displayed document. The text controls resize content in `0.125rem` steps. Content padding stays fixed. The document frame, toolbar, and status line keep their size. Reset restores the configured or inherited size. Numeric `fontSize` uses rem. CSS sizes such as `20px` also work within the `0.5rem` to `3rem` range. Invalid appearance values throw `RangeError` before replacing the document.

```html
<div id="viewer" class="dark" data-theme="github"></div>
```

Use **Copy CSS** in the playground to export appearance settings. Set `--by-view-document-bg` for the outer background and `--by-view-container-bg` for panels and controls. Define custom palette variables on the component’s mode class and `[data-theme]` selector. For example:

```css
.byJSONdocument.dark[data-theme="my-ocean"] {
  --by-view-bg: #102a43;
  --by-view-text: #f0f6fc;
}
```

### Palette names

`github`, `monokai`, `solarized`, `high-contrast`, `dracula`, `darcula`, `nord`, `catppuccin`, `catppuccin-frappe`, `catppuccin-macchiato`, `rose-pine`, `rose-pine-moon`, `gruvbox`, `gruvbox-material`, `tokyo-night`, `tokyo-storm`, `tokyo-moon`, `one`, `material`, `material-ocean`, `night-owl`, `synthwave`, `ayu`, `everforest`, `kanagawa`, `selenized`, `vscode`, `monokai-dimmed`, `discord`, `slack`, `bonyur`, `sakura`, `bubblegum`, `candy`, `rose-gold`, `lavender`, `cyberpunk`, `sunset`, `volcano`, `amber`, `terminal`, `paper`, `ink`, `ocean`, `forest`, `mint`, `ice`, `sepia`.

High Contrast text colors target at least [7:1 contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html), with [3:1 contrast for control boundaries and focus cues](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Check contrast again when you override colors.

Legacy integrations can use `#byVIEWtheme` or a detected `json.light.css` / `json.dark.css` link. The toggle keeps its path, query, and hash and updates viewers sharing the link. Explicit container themes stay independent. Separate theme files are no longer shipped; retain your hosted legacy files to use this alternative.

## Checks and releases

Use Node.js 24 LTS and run these commands from the repository root. For playground checks, check out the companion repositories beside this repository using the tags in [the rendering workflow](.github/workflows/rendering.yml).

```sh
npm ci
npx playwright install chromium
npm run test:core
node .github/scripts/build.mjs --tag v0.0.0-local
npm run release:test
```

[CI](.github/workflows/rendering.yml) runs Chromium, Firefox and WebKit by default. Manual runs can target one browser.

The [release workflow](.github/workflows/release.yml) tests the regular and minified ZIPs. Both contain the runtime files, README and license. The build manifest records the version and source commit. The local build writes `dist/assets/` and `dist/RELEASE_NOTES.md`. Use `--offline` for local minification. Publish by pushing a version tag matching the library’s `VERSION` (for example, `v2` for version 2).

Run `npm run verify:package` to pack, install and check this package in a fresh consumer. It prints the tested tarball path and SHA-512. For the first public npm release, verify that the tag and its commit on `main` both passed the release checks before running `npm publish <verified-tarball-path> --access public --ignore-scripts`. For subsequent releases, configure the npm trusted publisher for this repository, workflow `release.yml`, environment `npm`. A matching tag waits for the same commit to pass the release workflow on `main` before publishing the GitHub release and then the verified npm tarball. To retry an unpublished npm version, dispatch the workflow on that tag. The retry requires the same passing checks and a published GitHub release for that commit.

## Related projects

[CODE.view](https://github.com/byuwur/code.view) · [CSV.view](https://github.com/byuwur/csv.view) · [DIFF.view](https://github.com/byuwur/diff.view) · [LOG.view](https://github.com/byuwur/log.view) · [MD.edit](https://github.com/byuwur/md.edit) · [MD.view](https://github.com/byuwur/md.view) · [XML.view](https://github.com/byuwur/xml.view) · [YAML.view](https://github.com/byuwur/yaml.view)

## License

[MIT](LICENSE.md) (c) Andres Trujillo [Mateus] byUwUr
