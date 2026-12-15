/* design-system.js
   Renders the token sections of the design system page straight from tokens/tokens.json, the same file that
   builds assets/css/tokens.css, so the page can never drift from the source. Also runs the theme toggle and the
   interactive component examples, which use the prototype's own twsc.css classes. */

const REF = /\{([a-z0-9-]+)\}/g;
const root = document.getElementById("twsc-root");
const $ = (id) => document.getElementById(id);

/** Small element builder: h("div", { class: "x" }, child, "text", [more]) */
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue;
    if (k === "style") Object.assign(el.style, v);
    else el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid != null) el.append(kid);
  return el;
}

/** Flatten every group into one list. Each token keeps its raw value and its fully resolved value. */
function flatten(source) {
  const list = [];
  for (const g of source.groups) for (const [name, t] of Object.entries(g.tokens)) list.push({ name, cssVar: `--${name}`, group: g, ...t });
  const byName = new Map(list.map((t) => [t.name, t]));
  const resolve = (value, depth = 0) => (depth > 12 ? value : value.replace(REF, (_, r) => resolve(byName.get(r)?.value ?? `{${r}}`, depth + 1)));
  for (const t of list) t.resolved = resolve(t.value);
  return list;
}

const short = (name) => name.replace(/^twsc-/, "");
const shown = (t) => (t.resolved === t.value ? t.value : `${t.resolved}  (${t.value.replace(REF, "--$1")})`);
const isRgbList = (t) => /^\d+, \d+, \d+$/.test(t.resolved);
const code = (text) => h("code", {}, text);
const rows = (id, list) => $(id).tBodies[0].append(...list);

function renderColors(tokens) {
  for (const g of ["semantic", "semantic-dark", "palette"]) {
    const list = tokens.filter((t) => t.group.id === g && t.type === "color");
    $(`colors-${g}`).append(...list.map((t) => h("div", { class: "twsc-ds-swatch" },
      h("i", { style: { background: isRgbList(t) ? `rgb(${t.resolved})` : t.resolved } }),
      h("div", {}, code(t.cssVar), h("span", {}, t.resolved), t.description ? h("small", {}, t.description) : null))));
  }
}

function renderType(tokens) {
  rows("type-sizes", tokens.filter((t) => t.type === "font-size").map((t) => h("tr", {},
    h("td", {}, code(t.cssVar)), h("td", {}, t.value),
    h("td", {}, h("span", { class: "twsc-ds-specimen", style: { fontSize: `var(${t.cssVar})` } }, t.description || "Well Pad 1")))));
  rows("type-weights", tokens.filter((t) => t.type === "font-weight").map((t) => h("tr", {},
    h("td", {}, code(t.cssVar)), h("td", {}, t.value),
    h("td", {}, h("span", { class: "twsc-ds-specimen", style: { fontWeight: `var(${t.cssVar})` } }, "Processing Plant A")))));
  rows("type-lines", tokens.filter((t) => /^twsc-(lh|ls)-/.test(t.name)).map((t) => h("tr", {},
    h("td", {}, code(t.cssVar)), h("td", {}, t.value), h("td", {}, t.description || ""))));
}

function renderSpacing(tokens) {
  rows("space-scale", tokens.filter((t) => t.group.id === "spacing").map((t) => h("tr", {},
    h("td", {}, code(t.cssVar)), h("td", {}, shown(t)),
    h("td", {}, h("span", { class: "twsc-ds-space-bar", style: { width: `var(${t.cssVar})` } })))));
}

function renderShape(tokens) {
  $("radii").append(...tokens.filter((t) => t.group.id === "radius").map((t) => h("div", { class: "twsc-ds-radius" },
    h("i", { style: { borderTopLeftRadius: `var(${t.cssVar})` } }), h("b", {}, t.value), h("span", {}, short(t.name)))));
  $("shadows").append(...tokens.filter((t) => t.type === "shadow").map((t) => h("div", { class: `twsc-ds-elev${t.name.includes("-dark-") ? " twsc-ds-on-dark" : ""}` },
    h("i", { style: { boxShadow: t.resolved } }), h("b", {}, short(t.name)), h("span", {}, t.description || ""))));
}

function renderAll(tokens, media) {
  rows("all-tokens", tokens.map((t) => h("tr", {}, h("td", {}, code(t.cssVar)), h("td", {}, t.type), h("td", {}, shown(t)), h("td", {}, t.description || ""))));
  rows("media-tokens", media.flatMap((m) => Object.entries(m.tokens).map(([name, t]) => h("tr", {},
    h("td", {}, code(`@media ${m.query}`)), h("td", {}, code(`--${name}`)), h("td", {}, t.value)))));
  $("token-count").textContent = String(tokens.length);
}

async function renderTokens() {
  try {
    const res = await fetch("../tokens/tokens.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const source = await res.json();
    const tokens = flatten(source);
    renderColors(tokens); renderType(tokens); renderSpacing(tokens); renderShape(tokens); renderAll(tokens, source.media ?? []);
  } catch (e) {
    console.error("[design system] Could not load tokens/tokens.json:", e);
    $("token-error").hidden = false;
  }
}

// ---------- Theme toggle: same key as the prototype, so the choice carries across pages ----------
const THEME_KEY = "twsc-theme";
const toggle = $("ds-theme");
function applyTheme(t) {
  root.dataset.theme = t;
  toggle.setAttribute("aria-checked", String(t === "dark"));
  toggle.title = t === "dark" ? "Switch to light theme" : "Switch to dark theme";
}
let saved = null;
try { saved = localStorage.getItem(THEME_KEY); } catch { /* storage blocked */ }
applyTheme(saved === "dark" ? "dark" : "light");
toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem(THEME_KEY, next); } catch { /* storage blocked: theme still applies for this visit */ }
});

// ---------- Component examples ----------
// View tabs: selecting one moves the raised surface
for (const tab of document.querySelectorAll("#ds-tabs .twsc-tab")) {
  tab.addEventListener("click", () => {
    for (const t of document.querySelectorAll("#ds-tabs .twsc-tab")) t.setAttribute("aria-selected", String(t === tab));
  });
}
// Stage nodes: clicking toggles the selected state
for (const node of document.querySelectorAll(".twsc-ds-demo .twsc-node-custom, .twsc-ds-demo .twsc-node-circle")) {
  const flip = () => node.classList.toggle("twsc-selected");
  node.addEventListener("click", flip);
  node.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
}
// Panel toggle: shows both of its states
const panelToggle = $("ds-panel-toggle");
panelToggle.addEventListener("click", () => {
  const box = panelToggle.closest(".twsc-ds-toggle-demo");
  const collapsed = box.classList.toggle("twsc-panel-collapsed");
  panelToggle.setAttribute("aria-expanded", String(!collapsed));
  panelToggle.setAttribute("aria-label", collapsed ? "Expand side panel" : "Collapse side panel");
});

renderTokens();
