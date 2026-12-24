/*
 * File: __tests__/rendering.cjs
 * Desc: Bounded, offline checks for the public JSON renderer contract.
 * Deps: node:assert/strict, node:path, node:test, playwright.
 * Copyright (c) 2026 Andrés Trujillo [Mateus] @byUwUr
 */
const assert = require("node:assert/strict");
const path = require("node:path");
const test = require("node:test");
const { chromium, firefox, webkit } = require("playwright");
const engine = process.env.BROWSER_ENGINE || "chromium";
assert.ok(["chromium", "firefox", "webkit"].includes(engine), "Unsupported BROWSER_ENGINE");

test("JSON library", { timeout: 30000 }, async (t) => {
  const browser = await { chromium, firefox, webkit }[engine].launch({
    timeout: 10000,
    ...(engine === "chromium" ? { channel: process.env.BROWSER_CHANNEL, executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {})
  });
  t.after(() => browser.close());
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // Load authored files directly; CDN availability is not part of this contract.
  await page.route("**/*", (route) => route.abort());
  // ===== BROWSER FIXTURE =====
  await page.setContent(/* HTML */ `
    <!doctype html>
    <meta charset="UTF-8" />
    <div id="viewer"></div>
  `);
  await page.addStyleTag({ path: path.join(__dirname, "../json.css") });
  await page.addScriptTag({ path: path.join(__dirname, "../json.js") });
  await page.evaluate(() => {
    window.root = document.getElementById("viewer");
  });

  // ===== RENDERING BEHAVIOR =====
  await t.test("JSON uses monospace by default and restores the custom font after forcing monospace", async () => {
    const fonts = await page.evaluate(async () => {
      document.body.style.fontFamily = "sans-serif";
      const viewer = byJSONviewer(root, { status: "ok" });
      await viewer.ready;
      const text = root.querySelector(".byJSONstring");
      const font = () => getComputedStyle(text).fontFamily;
      const initial = font();
      root.style.setProperty("--by-view-content-font", "serif");
      const custom = font();
      viewer.setOptions({ forceMonospace: true });
      const forced = font();
      viewer.setOptions({ forceMonospace: false });
      const restored = font();
      root.style.removeProperty("--by-view-content-font");
      const fallback = font();
      document.body.style.removeProperty("font-family");
      return [initial, custom, forced, restored, fallback];
    });
    const mono = "ui-monospace, monospace";
    assert.deepEqual(fonts, [mono, "serif", mono, "serif", mono]);
  });

  await t.test("compact credits and visible controls share a row when they fit", async () => {
    const layout = await page.evaluate(async () => {
      const host = document.body.appendChild(document.createElement("div"));
      host.style.width = "40rem";
      const viewer = byJSONviewer(host, { code: "ERR_BAD_REQUEST" }, { controlsSize: "small", themeToggle: false });
      await viewer.ready;
      const bounds = (selector) => host.querySelector(selector).getBoundingClientRect();
      // Keep the 359px example when the installed font fits, including the copy feedback.
      const spare = bounds(".byVIEWfontSizes").left - bounds(".byVIEWinfo").right;
      const gap = parseFloat(getComputedStyle(host.querySelector(".byVIEWtoolbar")).columnGap);
      const fitWidth = Math.ceil(host.getBoundingClientRect().width - spare + gap);
      host.style.width = Math.max(359, fitWidth) + "px";
      const credits = bounds(".byVIEWinfo");
      const buttons = [bounds(".byVIEWfontSizes"), bounds(".byVIEWcopy")];
      const sameRow = buttons.every((button) => button.top < credits.bottom && button.bottom > credits.top);
      const gutter = buttons[0].left - credits.right;
      host.style.width = "250px";
      const rowGap = bounds(".byVIEWcontrols").top - bounds(".byVIEWinfo").bottom;
      host.remove();
      return { sameRow, gutter, rowGap };
    });
    assert.equal(layout.sameRow, true);
    assert.ok(layout.gutter >= 6);
    assert.ok(layout.rowGap >= 4);
  });

  await t.test("big-number adapters preserve ordinary records carrying the same marker", async () => {
    await page.evaluate(() => {
      byJSONviewer(
        root,
        [
          { isLosslessNumber: true, description: "ordinary record" },
          { isLosslessNumber: true, toString: () => "9007199254740993" }
        ],
        { bigNumbers: true, chunkLatency: 0 }
      );
    });
    await page.waitForFunction(() => root.textContent.includes("ordinary record"));
    assert.match(await page.locator(".byJSONcontent").textContent(), /9007199254740993/);
  });

  await t.test("renders nested values and supports disclosure", async () => {
    await page.evaluate(() => byJSONviewer(root, { name: "core", values: [0, false, null] }, { collapsed: true, animations: false }));
    await page.waitForFunction(() => document.querySelectorAll("#viewer li").length === 5);
    const content = await page.locator(".byJSONcontent").textContent();
    for (const value of ["core", "0", "false", "null"]) assert.ok(content.includes(value));
    const toggle = page.locator(".byJSONtoggle").first();
    const before = await toggle.getAttribute("aria-expanded");
    await toggle.click();
    assert.notEqual(await toggle.getAttribute("aria-expanded"), before);
  });

  await t.test("keeps untrusted markup and executable URLs inert", async () => {
    await page.evaluate(() =>
      byJSONviewer(root, {
        html: /* HTML */ `
          <img src="x" onerror="window.injected=1" />
        `,
        url: "javascript:alert(1)"
      })
    );
    await page.waitForFunction(() => document.querySelectorAll("#viewer li").length === 2);
    assert.equal(await page.locator("#viewer img, #viewer a[href^='javascript:']").count(), 0);
    assert.match(await page.locator(".byJSONcontent").textContent(), /<img/);
    assert.equal(await page.evaluate(() => window.injected), undefined);
  });

  await t.test("live configuration preserves pending JSON chunks and applies new formatting", async () => {
    const result = await page.evaluate(async () => {
      const viewer = byJSONviewer(root, { first: [1, 2], second: [3, 4] }, { chunkSize: 1, chunkLatency: 8 });
      const panel = root.querySelector(".byVIEWpanel");
      const rootToggle = root.querySelector(".byJSONtoggle");
      rootToggle.click();
      viewer.setOptions({ theme: "dark" });
      const retained = rootToggle === root.querySelector(".byJSONtoggle") && rootToggle.getAttribute("aria-expanded") === "false";
      const ready = viewer.ready;
      viewer.setOptions({ withQuotes: false, collapsed: true, chunkLatency: 0 });
      return {
        rendered: await ready,
        retained,
        panel: panel === root.querySelector(".byVIEWpanel"),
        labels: [...root.querySelectorAll("li > .byJSONtoggle")].map((node) => [node.dataset.label, node.getAttribute("aria-expanded")]),
        entries: root.querySelectorAll("li").length
      };
    });
    assert.deepEqual(result, {
      rendered: true,
      retained: true,
      panel: true,
      labels: [
        ["first", "false"],
        ["second", "false"]
      ],
      entries: 6
    });
  });

  await t.test("replacement cancels pending chunks", async () => {
    const replaced = await page.evaluate(() => {
      const old = byJSONviewer(root, Array(20).fill("stale"), { chunkSize: 1, chunkLatency: 1 });
      byJSONviewer(root, ["current"], { chunkSize: 1, chunkLatency: 1 });
      return old.ready;
    });
    assert.equal(replaced, false);
    await page.waitForFunction(() => document.querySelectorAll("#viewer li").length === 1);
    // Let the replaced renderer's scheduled chunks run before checking ownership.
    await page.waitForTimeout(50);
    assert.equal(await page.locator("#viewer li").count(), 1);
    assert.equal(await page.locator("#viewer li").textContent(), '"current"');
  });

  await t.test("loads a source URL through the public API", async () => {
    const url = "https://files.test/sample";
    await page.route(url, (route) =>
      route.fulfill({
        contentType: "text/plain",
        headers: { "Access-Control-Allow-Origin": "*" },
        body: '{"fromFile":42}'
      })
    );
    const displayed = await page.evaluate(async (url) => {
      const viewer = byJSONviewer(root, url);
      const copy = root.querySelector(".byVIEWcopy");
      if (!copy.disabled) throw new Error("Copy enabled before loading");
      const ready = await viewer.ready;
      if (copy.disabled) throw new Error("Copy disabled after loading");
      return ready && root.textContent;
    }, url);
    assert.match(displayed, /fromFile/);
    assert.match(displayed, /42/);
  });

  await t.test("retains URL records as data and reports invalid remote JSON", async () => {
    await page.evaluate(() => byJSONviewer(root, { url: "./metadata" }, { sourceType: "text" }).ready);
    assert.match(await page.locator(".byJSONcontent").textContent(), /metadata/);
    await page.route("https://files.test/broken.json", (route) =>
      route.fulfill({
        headers: { "Access-Control-Allow-Origin": "*" },
        body: "{"
      })
    );
    assert.equal(await page.evaluate(() => byJSONviewer(root, { url: "https://files.test/broken.json" }).ready), false);
    assert.ok(await page.getByRole("alert").textContent());
  });

  await t.test("copy stays unavailable after a failed load and a toolbar rebuild", async () => {
    const url = "https://files.test/missing";
    await page.route(url, (route) => route.fulfill({ status: 404, headers: { "Access-Control-Allow-Origin": "*" } }));
    const ready = await page.evaluate(async (url) => {
      const viewer = byJSONviewer(root, url, { copyButton: false });
      const result = await viewer.ready;
      viewer.setOptions({ copyButton: true });
      return result;
    }, url);
    assert.equal(ready, false);
    assert.equal(await page.locator(".byVIEWcopy").isDisabled(), true);
  });

  await t.test("copy keeps the exact remote JSON even when a number is rounded in the tree", async () => {
    const text = '{"id":9007199254740993}\r\n';
    const url = "https://files.test/ids.json";
    await page.route(url, (route) => route.fulfill({ headers: { "Access-Control-Allow-Origin": "*" }, body: text }));
    const copied = await page.evaluate(async (url) => {
      let result;
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: (value) => {
            result = value;
          }
        }
      });
      try {
        const viewer = byJSONviewer(root, url);
        await viewer.ready;
        await viewer.setOptions({ withQuotes: true });
        root.querySelector(".byVIEWcopy").click();
        return result;
      } finally {
        delete navigator.clipboard;
      }
    }, url);
    assert.equal(copied, text);
  });

  assert.deepEqual(errors, [], "No uncaught browser errors");
});
