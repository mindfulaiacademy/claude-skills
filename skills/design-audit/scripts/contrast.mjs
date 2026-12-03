// WCAG contrast ratio for color pairs. No packages.
// Use: node contrast.mjs '<fg>' '<bg>' ['<fg>' '<bg>' ...]
// ALWAYS put each color in single quotes: in bash an unquoted #2E2E2E starts a comment and mix(...) is a syntax error.
// Colors: #RGB, #RRGGBB, the same without the # (2E2E2E), or rgb(r,g,b) (no transparency). Mix two colors with mix(<a>,<b>,<percent of a>),
// for example: node contrast.mjs 'mix(#2E2E2E,#FFFFFF,78)' '#F6F1EA'
// Thresholds printed: text 4.5, large text 3, control border or icon 3 (WCAG 1.4.11).

const rgbFn = (v) => {
  const m = v.trim().match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)(?:[\s,/]+([\d.]+%?))?\s*\)$/i);
  if (!m) return null;
  if (m[4] !== undefined && parseFloat(m[4]) / (m[4].endsWith("%") ? 100 : 1) < 1) throw new Error("Color with transparency: " + v + ". Compute the blended color first, or use mix(...).");
  return [m[1], m[2], m[3]].map((x) => Math.min(255, parseInt(x, 10)));
};
const hex = (h) => {
  const f = rgbFn(h); if (f) return f;
  let s = h.trim().replace(/^#/, "");
  if (s.length === 3) s = s.split("").map((c) => c + c).join("");
  if (!/^[0-9a-fA-F]{6}$/.test(s)) throw new Error(`Bad color: ${h}`);
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
};
const parse = (v) => {
  const m = v.match(/^mix\(\s*([^,]+),\s*([^,]+),\s*([\d.]+)\s*\)$/i);
  if (!m) return hex(v);
  const a = hex(m[1]), b = hex(m[2]), p = parseFloat(m[3]) / 100;
  return a.map((x, i) => Math.round(x * p + b[i] * (1 - p)));
};
const lum = ([r, g, b]) => {
  const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a, b) => { const la = lum(a), lb = lum(b); const [hi, lo] = la >= lb ? [la, lb] : [lb, la]; return (hi + 0.05) / (lo + 0.05); };

const a = process.argv.slice(2);
if (a.length < 2 || a.length % 2) { console.error("Use: node contrast.mjs '<fg>' '<bg>' ['<fg>' '<bg>' ...]   (quote every color; # starts a comment in bash)"); process.exit(1); }
for (let i = 0; i < a.length; i += 2) {
  let r;
  try { r = ratio(parse(a[i]), parse(a[i + 1])); } catch (e) { console.error(e.message); process.exit(1); }
  r = Math.floor(r * 100) / 100;   // never round 4.496 up to a pass
  const flag = (ok) => (ok ? "pass" : "FAIL");
  console.log(`${a[i]} on ${a[i + 1]}: ${r.toFixed(2)}:1   text 4.5 ${flag(r >= 4.5)}   large text 3 ${flag(r >= 3)}   border/icon 3 ${flag(r >= 3)}`);
}
