/** Explainer scenes for the labs site: the hero lab bench, and the four steps of "how a lab runs". */
import { C, back, clamp, el, header, icons, lerp, mono, op, out, pill, runLoop, setup, text, win, at as move } from "./kit";

type Mount = (svg: SVGSVGElement, reduced: boolean, frozen?: number) => () => void;
const NOTE = "'IBM Plex Mono', ui-monospace, monospace";

// ------------------------------------------------------------------------------------------ hero lab bench
const HL = 16, HW = 460, HH = 420, CX = 250, CY = 190, GX = 340;
const HYS = [116, 190, 264];
const THEMES = [
  { label: "Policy as code", starter: "policy-as-code-agent", base: 1.2 },
  { label: "Cloudflare agents", starter: "cloudflare-agent-starter", base: 5.6 },
  { label: "Voice agents", starter: "voice-agent-starter", base: 10.4 },
];
const STAGE = ["pick a theme", "forking the starter", "building…", "shipped"];

export const mountLabHero: Mount = (svg, reduced, frozen) => {
  const defs = setup(svg, HW, HH);
  const rg = el("radialGradient", { id: "l-core" }, defs);
  el("stop", { offset: 0, "stop-color": C.cyan, "stop-opacity": 0.26 }, rg); el("stop", { offset: 1, "stop-color": C.cyan, "stop-opacity": 0 }, rg);
  el("circle", { cx: CX, cy: CY, r: 150, fill: "url(#l-core)" }, svg);
  const top = el("g", {}, svg), live = el("circle", { cx: 20, cy: 24, r: 4, fill: C.green }, top);
  text(top, 32, 28, "Lab bench", 13, C.text, 600); text(top, 108, 27.5, "open source", 10, C.mute, 400, "start", mono);

  const inP = HYS.map((y) => el("path", { d: `M138 ${y} C 168 ${y}, 168 ${CY}, ${CX - 66} ${CY}`, fill: "none", stroke: C.line, "stroke-width": 1.4, "stroke-dasharray": "2 5", "stroke-linecap": "round" }, svg));
  const outP = HYS.map((y) => el("path", { d: `M${CX + 66} ${CY} C ${GX - 6} ${CY}, ${GX - 6} ${y}, 360 ${y}`, fill: "none", stroke: C.line, "stroke-width": 1.4, "stroke-dasharray": "2 5", "stroke-linecap": "round" }, svg));
  const lens = { i: inP.map((p) => p.getTotalLength()), o: outP.map((p) => p.getTotalLength()) };

  // the checkpoint line: three dots that tick as the build passes
  const gate = el("g", {}, svg);
  el("path", { d: `M${GX} 92 V288`, stroke: C.cyan, "stroke-width": 1.4, "stroke-dasharray": "3 6", "stroke-linecap": "round", opacity: 0.45 }, gate);
  const cps = [140, 190, 240].map((y) => el("circle", { cx: GX, cy: y, r: 5, fill: C.card, stroke: C.line, "stroke-width": 1.6 }, gate));
  text(gate, GX, 316, "checkpoints", 9.5, C.mute, 400, "middle", mono);

  const core = el("g", {}, svg);
  el("circle", { cx: CX, cy: CY, r: 40, fill: C.card2, stroke: C.cyan, "stroke-width": 1.6 }, core);
  const outer = el("circle", { cx: CX, cy: CY, r: 66, fill: "none", stroke: C.cyan, "stroke-width": 1.2, "stroke-dasharray": "1 9", "stroke-linecap": "round", opacity: 0.6 }, core);
  el("circle", { cx: CX, cy: CY, r: 52, fill: "none", stroke: C.line, "stroke-width": 1.4 }, core);
  const arc = (a0: number, a1: number, r: number) => { const f = (a: number) => [CX + r * Math.cos(a), CY + r * Math.sin(a)]; const [x0, y0] = f(a0), [x1, y1] = f(a1); return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`; };
  const spin = el("g", {}, core);
  [0, 2.1, 4.2].forEach((a) => el("path", { d: arc(a, a + 0.9, 52), fill: "none", stroke: C.cyan, "stroke-width": 2.6, "stroke-linecap": "round", filter: "url(#k-glow)" }, spin));
  const icon = el("g", {}, core); icons.folder(icon, CX, CY - 2, C.cyan); icon.setAttribute("transform", `translate(${CX} ${CY}) scale(2.2) translate(${-CX} ${-CY})`);
  const status = text(svg, CX, CY + 92, "", 10.5, C.cyan, 400, "middle", mono);

  const chips = THEMES.map((r, i) => {
    const g = el("g", {}, svg), y = HYS[i] - 22;
    const box = el("rect", { x: 14, y, width: 124, height: 44, rx: 12, fill: C.card, stroke: C.line, "stroke-width": 1.3 }, g);
    icons.doc(g, 33, HYS[i], C.mute); text(g, 48, HYS[i] + 4, r.label, 11, C.text, 500);
    return { g, box };
  });
  const res = THEMES.map((r, i) => { const g = el("g", {}, svg); pill(g, 360, HYS[i] - 16, 90, 32, C.green, "Shipped", icons.check); return g; });
  const pk = el("circle", { r: 5, fill: C.cyan, filter: "url(#k-glow)" }, svg);

  el("path", { d: "M14 350 H446", stroke: C.line, "stroke-width": 1 }, svg);
  const tag = (x: number, big: string, lab: string) => { text(svg, x, 378, big, 18, C.text, 700); text(svg, x, 398, lab, 9.5, C.mute, 400, "start", mono); };
  tag(14, "Open source", "EVERY STARTER"); tag(170, "Build it yourself", "DIY BY DESIGN"); tag(336, "Take it home", "REPO + NOTES");
  const logT = text(svg, 14, 416, "", 10, C.mute, 400, "start", mono);

  const draw = (t: number) => {
    const fade = 1 - out(win(t, 15, 0.9)), start = out(win(t, 0, 0.5));
    op(top, start * fade); op(live, 0.55 + 0.45 * Math.sin(t * 4));
    let k = -1; THEMES.forEach((r, i) => { if (t >= r.base - 0.4) k = i; });
    const r = THEMES[Math.max(0, k)], lt = k < 0 ? -1 : t - r.base;
    const fin = (q: (typeof THEMES)[number]) => q.base + 3.9;
    const working = lt >= 0.9 && lt < 2.9;
    spin.setAttribute("transform", `rotate(${(t * (working ? 70 : 12)) % 360} ${CX} ${CY})`);
    outer.setAttribute("transform", `rotate(${(-t * 6) % 360} ${CX} ${CY})`);
    op(core, start * fade);
    status.textContent = lt < 0 ? "" : STAGE[lt < 0.9 ? 0 : lt < 1.6 ? 1 : lt < 3.6 ? 2 : 3];
    op(status, start * fade);
    chips.forEach((q, i) => {
      const e = out(win(t, 0.3 + 0.2 * i, 0.7)), act = i === k && lt >= 0, over = t >= THEMES[i].base + 0.9;
      q.g.setAttribute("transform", `translate(${(1 - e) * -26} 0)`); op(q.g, e * fade * (over ? 0.5 : 1));
      q.box.setAttribute("stroke", act && !over ? C.cyan : C.line);
    });
    inP.forEach((p, i) => op(p, start * fade * (i === k && lt >= 0 && lt < 1 ? 1 : 0.5)));
    outP.forEach((p, i) => op(p, start * fade * (i === k && lt >= 2.9 ? 1 : 0.45)));
    op(gate, start * fade);
    cps.forEach((c, j) => {
      const on = lt >= 1.6 + 0.6 * j && lt < 4.6;
      c.setAttribute("stroke", on ? C.green : C.line); c.setAttribute("fill", on ? C.green : C.card);
      c.setAttribute("fill-opacity", on ? "0.25" : "1");
    });
    let pos: [number, number] | null = null;
    if (lt >= 0 && lt < 0.9) { const u = out(lt / 0.9), pt = inP[k].getPointAtLength(lens.i[k] * u); pos = [pt.x, pt.y]; }
    else if (lt >= 2.9 && lt < 3.9) { const pt = outP[k].getPointAtLength(lens.o[k] * out((lt - 2.9) / 0.9)); pos = [pt.x, pt.y]; }
    if (pos) { pk.setAttribute("cx", String(pos[0])); pk.setAttribute("cy", String(pos[1])); }
    op(pk, pos ? fade : 0);
    res.forEach((g, i) => { const s = back(win(t - fin(THEMES[i]), 0, 0.5)); op(g, clamp(s) * fade); g.setAttribute("transform", `translate(${(1 - clamp(s)) * 12} 0)`); });
    let last = ""; THEMES.forEach((q) => { if (t >= fin(q) + 0.2) last = `forked ${q.starter} · 3 of 3 checkpoints`; });
    logT.textContent = last ? `› ${last}` : ""; op(logT, fade);
  };
  return runLoop(svg, draw, { loop: HL, reduced, frozen, rest: 13 });
};

// ------------------------------------------------------------------------------------------ journey scenes (420 x 440)
const W = 420, H = 440;

const CARDS: [string, string, (g: Element, x: number, y: number, c: string) => void][] = [
  ["Policy as code", "SAFETY", icons.lock], ["Agents on Cloudflare", "EDGE", icons.bolt], ["Voice agents", "REALTIME", icons.person],
  ["AI-assisted engineering", "TOOLS", icons.chip], ["AI SDK and Next.js", "WEB", icons.doc], ["MCP servers", "TOOLS", icons.list],
];
const PICKS = [0, 1, 2, 3];
const LEVEL = ["Intermediate · 3 hours", "Beginner · 3 hours", "Intermediate · 3 hours", "Beginner · 3 hours"];

export const mountLabTheme: Mount = (svg, reduced, frozen) => {
  setup(svg, W, H);
  const head = header(svg, W);
  let pick = 0, last = -1;
  const cards = CARDS.map(([name, tagS, ic], i) => {
    const g = el("g", {}, svg), x = 14 + (i % 2) * 202, y = 84 + Math.floor(i / 2) * 76, cx = x + 95, cy = y + 32;
    const box = el("rect", { x, y, width: 190, height: 64, rx: 12, fill: C.card, stroke: C.line, "stroke-width": 1.3 }, g);
    ic(g, x + 22, y + 32, C.cyan); text(g, x + 40, y + 30, name, 11.5, C.text, 600); text(g, x + 40, y + 46, tagS, 9, C.mute, 400, "start", NOTE);
    return { g, box, x, y, cx, cy };
  });
  const detail = el("g", {}, svg), dbox = el("rect", { x: 14, y: 318, width: 392, height: 52, rx: 12, fill: C.card2, stroke: C.line, "stroke-width": 1.3 }, detail);
  const dTitle = text(detail, 28, 340, "", 12.5, C.text, 600), dMeta = text(detail, 28, 358, "", 11, C.mute, 400, "start", NOTE);
  const seat = el("g", {}, svg), sbox = el("rect", { x: 14, y: 382, width: 392, height: 44, rx: 14, fill: C.card, stroke: C.green, "stroke-width": 1.5 }, seat);
  el("circle", { cx: 32, cy: 404, r: 10, fill: "none", stroke: C.green, "stroke-width": 1.6 }, seat); icons.check(seat, 32, 404, C.green); text(seat, 50, 408.5, "Seat saved. Bring a laptop.", 13, C.text, 600);

  const draw = (t: number, cycle: number) => {
    if (cycle !== last) { last = cycle; pick = PICKS[cycle % PICKS.length]; dTitle.textContent = CARDS[pick][0]; dMeta.textContent = `${LEVEL[cycle % 4]} · bring: laptop, Node, an API key`; }
    const fade = 1 - out(win(t, 13, 0.9)), start = out(win(t, 0, 0.5));
    const ph = t < 3.7 ? 0 : t < 6.5 ? 1 : t < 10.2 ? 2 : 3;
    head.set(ph, ["Browse the themes", "Pick one", "Check the basics", "Save your seat"][ph], ["Each lab is one idea.", "One theme, one starter, one session.", "What to bring is listed up front.", "Then build it with others."][ph], start * fade);
    cards.forEach((c, i) => {
      const e = out(win(t, 0.4 + 0.15 * i, 0.7)), chosen = i === pick, sel = out(win(t, 3.9, 0.6));
      const dim = chosen ? 1 : 1 - 0.65 * sel, grow = chosen ? 1 + 0.03 * sel : 1;
      c.g.setAttribute("transform", `translate(${(1 - e) * 16} 0) translate(${c.cx} ${c.cy}) scale(${grow}) translate(${-c.cx} ${-c.cy})`);
      op(c.g, e * dim * fade);
      c.box.setAttribute("stroke", chosen && sel > 0.2 ? C.cyan : C.line);
    });
    const de = out(win(t, 6.8, 0.7)); move(detail, 0, (1 - de) * 10); op(detail, de * fade);
    const se = back(win(t, 10.5, 0.7)); move(seat, 0, (1 - clamp(se)) * 12); op(seat, clamp(se) * fade);
    void dbox; void sbox;
  };
  return runLoop(svg, draw, { loop: 14, reduced, frozen, rest: 12 });
};

const STARTERS = ["policy-as-code-agent", "cloudflare-agent-starter", "mcp-server-starter"];
const TREE: [string, number, boolean][] = [["src/", 0, true], ["agent.ts", 1, false], ["policy.ts", 1, false], ["evals/", 0, true], ["README.md", 0, false]];
const TERM = ["$ git clone starter", "$ npm install", "$ npm run dev", "✓ agent ready on :8787"];

export const mountLabTemplate: Mount = (svg, reduced, frozen) => {
  setup(svg, W, H);
  const head = header(svg, W);
  let last = -1, name = STARTERS[0];
  const tree = el("g", {}, svg); el("rect", { x: 14, y: 84, width: 182, height: 218, rx: 14, fill: C.card, stroke: C.line, "stroke-width": 1.3 }, tree);
  icons.folder(tree, 34, 106, C.cyan); const tname = text(tree, 48, 110, "", 11.5, C.text, 600, "start", NOTE);
  const files = TREE.map(([f, d, dir], i) => {
    const g = el("g", {}, tree), y = 140 + i * 30;
    (dir ? icons.folder : icons.doc)(g, 36 + d * 16, y, dir ? C.cyan : C.mute); text(g, 50 + d * 16, y + 4, f, 11.5, C.text, 500, "start", NOTE);
    return g;
  });
  const term = el("g", {}, svg); el("rect", { x: 208, y: 84, width: 198, height: 218, rx: 14, fill: "#0b0d10", stroke: C.line, "stroke-width": 1.3 }, term);
  [0, 1, 2].forEach((i) => el("circle", { cx: 224 + i * 12, cy: 100, r: 3.4, fill: C.line }, term));
  const lines = TERM.map((_, i) => text(term, 222, 134 + i * 28, "", 11, i === 3 ? C.green : C.text, 500, "start", NOTE));
  const steps = el("g", {}, svg);
  const pills = ["Fork", "Install", "Run"].map((n, i) => { const g = el("g", {}, steps); pill(g, 14 + i * 134, 318, 124, 30, C.cyan, n, [icons.branch, icons.list, icons.bolt][i]); return g; });
  const done = el("g", {}, svg), dbox = el("rect", { x: 14, y: 366, width: 392, height: 52, rx: 14, fill: C.card, stroke: C.green, "stroke-width": 1.5 }, done);
  el("circle", { cx: 34, cy: 392, r: 10, fill: "none", stroke: C.green, "stroke-width": 1.6 }, done); icons.check(done, 34, 392, C.green);
  text(done, 54, 397, "Running on your laptop. Ready to build.", 13, C.text, 600);

  const draw = (t: number, cycle: number) => {
    if (cycle !== last) { last = cycle; name = STARTERS[cycle % STARTERS.length]; tname.textContent = name; }
    const fade = 1 - out(win(t, 13, 0.9)), start = out(win(t, 0, 0.5));
    const ph = t < 3.4 ? 0 : t < 6.4 ? 1 : t < 9.4 ? 2 : 3;
    head.set(ph, ["Fork the starter", "Install and run", "See it work", "Ready to build"][ph], ["Your own copy of working code.", "Three commands.", "A running agent on your laptop.", "Now the real lab begins."][ph], start * fade);
    op(tree, out(win(t, 0.4, 0.6)) * fade); op(term, out(win(t, 0.6, 0.6)) * fade);
    files.forEach((g, i) => { const e = out(win(t, 1.0 + 0.4 * i, 0.5)); move(g, (1 - e) * 10, 0); op(g, e); });
    lines.forEach((l, i) => {
      const s = [1.4, 4.2, 6.6, 8.4][i], len = TERM[i].length, p = clamp((t - s) / (i === 3 ? 0.5 : 1.1));
      l.textContent = TERM[i].slice(0, Math.floor(len * p)) + (p > 0 && p < 1 ? "▍" : "");
    });
    pills.forEach((g, i) => { const e = back(win(t, [2.6, 5.4, 8.0][i], 0.5)); op(g, clamp(e) * fade); move(g, 0, (1 - clamp(e)) * 8); });
    const de = back(win(t, 9.8, 0.7)); move(done, 0, (1 - clamp(de)) * 12); op(done, clamp(de) * fade);
    void dbox;
  };
  return runLoop(svg, draw, { loop: 14, reduced, frozen, rest: 12 });
};

const GOALS = ["An agent that asks before it acts", "A voice agent that hands off to a person", "An agent that remembers"];
const CHECKS = ["Run the starter", "Add your own rule", "Make the test pass"];
const FOLKS = ["A", "M", "S", "J"];

export const mountLabBuild: Mount = (svg, reduced, frozen) => {
  setup(svg, W, H);
  const head = header(svg, W);
  let last = -1;
  const goal = el("g", {}, svg); el("rect", { x: 14, y: 84, width: 392, height: 46, rx: 12, fill: C.card, stroke: C.cyan, "stroke-opacity": 0.5, "stroke-width": 1.3 }, goal);
  icons.target(goal, 34, 107, C.cyan); text(goal, 50, 104, "GOAL", 9, C.mute, 400, "start", NOTE); const gText = text(goal, 50, 120, "", 12.5, C.text, 600);
  const rows = CHECKS.map((c, i) => {
    const g = el("g", {}, svg), y = 144 + i * 58;
    el("rect", { x: 14, y, width: 392, height: 48, rx: 12, fill: C.card, stroke: C.line, "stroke-width": 1.3 }, g);
    const node = el("circle", { cx: 36, cy: y + 24, r: 11, fill: C.card2, stroke: C.line, "stroke-width": 1.4 }, g);
    text(g, 36, y + 28, String(i + 1), 11, C.mute, 500, "middle", NOTE); text(g, 58, y + 21, c, 12.5, C.text, 500);
    el("rect", { x: 58, y: y + 31, width: 220, height: 4, rx: 2, fill: C.line }, g);
    const bar = el("rect", { x: 58, y: y + 31, width: 0, height: 4, rx: 2, fill: C.cyan }, g);
    const ok = el("g", {}, g); el("circle", { cx: 386, cy: y + 24, r: 9, fill: "none", stroke: C.green, "stroke-width": 1.5 }, ok); icons.check(ok, 386, y + 24, C.green);
    const stuck = el("g", {}, g); icons.alert(stuck, 386, y + 24, C.amber);
    return { g, y, node, bar, ok, stuck };
  });
  const hint = el("g", {}, svg); pill(hint, 150, 292, 256, 30, C.cyan, "Host: check the tool name", icons.person);
  const folks = el("g", {}, svg), dots = FOLKS.map((f, i) => {
    const x = 36 + i * 94, g = el("g", {}, folks); el("circle", { cx: x, cy: 352, r: 14, fill: C.card2, stroke: C.line, "stroke-width": 1.3 }, g); text(g, x, 356, f, 11.5, C.text, 600, "middle");
    const pr = [0, 1, 2].map((k) => el("circle", { cx: x + 22 + k * 9, cy: 352, r: 3, fill: C.line }, g));
    return { g, pr };
  });
  const sum = el("g", {}, svg), sbox = el("rect", { x: 14, y: 384, width: 392, height: 44, rx: 14, fill: C.card, stroke: C.green, "stroke-width": 1.5 }, sum);
  el("circle", { cx: 32, cy: 406, r: 10, fill: "none", stroke: C.green, "stroke-width": 1.6 }, sum); icons.check(sum, 32, 406, C.green); text(sum, 50, 410.5, "Everyone ships something.", 13, C.text, 600);

  const draw = (t: number, cycle: number) => {
    if (cycle !== last) { last = cycle; gText.textContent = GOALS[cycle % GOALS.length]; }
    const fade = 1 - out(win(t, 13, 0.9)), start = out(win(t, 0, 0.5));
    const ph = t < 2.6 ? 0 : t < 6.2 ? 1 : t < 9.4 ? 2 : 3;
    head.set(ph, ["Read the goal", "Build checkpoint by checkpoint", "Get unstuck", "Show what you built"][ph], ["One clear outcome per lab.", "Short steps, tested as you go.", "A host and neighbours are close by.", "Together, at the end."][ph], start * fade);
    op(goal, out(win(t, 0.4, 0.6)) * fade);
    const s = [1.8, 3.6, 7.6], d = [1.6, 2.2, 1.4];
    rows.forEach((r, i) => {
      const e = out(win(t, 0.8 + 0.25 * i, 0.6)); move(r.g, (1 - e) * 20, 0); op(r.g, e * fade);
      const stall = i === 1 && t > 5.4 && t < 7.2;
      const p = i === 1 ? (t < 5.4 ? out(win(t, s[1], 1.8)) * 0.6 : t < 7.2 ? 0.6 : 0.6 + 0.4 * out(win(t, 7.2, 0.9))) : out(win(t, s[i], d[i]));
      r.bar.setAttribute("width", String(220 * p)); r.bar.setAttribute("fill", stall ? C.amber : C.cyan);
      const finished = p >= 0.999;
      r.node.setAttribute("stroke", finished ? C.green : stall ? C.amber : p > 0 ? C.cyan : C.line);
      op(r.ok, finished ? 1 : 0); op(r.stuck, stall ? 1 : 0);
    });
    const he = back(win(t, 5.8, 0.5)) * (t < 7.4 ? 1 : 0); move(hint, 0, (1 - clamp(he)) * 8); op(hint, clamp(he) * fade);
    dots.forEach((f, i) => {
      op(f.g, out(win(t, 1.4 + 0.2 * i, 0.6)) * fade);
      f.pr.forEach((c, k) => { const on = t > 4.2 + i * 0.7 + k * 1.6 && t < 12.6; c.setAttribute("fill", on ? C.green : C.line); });
    });
    const se = back(win(t, 10.2, 0.7)); move(sum, 0, (1 - clamp(se)) * 12); op(sum, clamp(se) * fade);
    void sbox;
  };
  return runLoop(svg, draw, { loop: 14, reduced, frozen, rest: 12 });
};

const NEXT = ["Voice agents", "AI-assisted engineering", "Agents on Cloudflare", "Policy as code"];

export const mountLabTakeHome: Mount = (svg, reduced, frozen) => {
  setup(svg, W, H);
  const head = header(svg, W);
  let last = -1;
  const items = [["Your repository", "Yours to keep and change", icons.branch], ["Session notes", "Decisions, links, next steps", icons.doc], ["Recording", "If everyone agrees", icons.play]] as const;
  const cards = items.map(([title, sub, ic], i) => {
    const g = el("g", {}, svg), y = 84 + i * 66;
    el("rect", { x: 14, y, width: 392, height: 56, rx: 12, fill: C.card, stroke: C.line, "stroke-width": 1.3 }, g);
    el("circle", { cx: 40, cy: y + 28, r: 15, fill: C.card2, stroke: C.line, "stroke-width": 1.3 }, g); ic(g, 40, y + 28, C.cyan);
    text(g, 66, y + 25, title, 13, C.text, 600); text(g, 66, y + 42, sub, 11, C.mute, 400, "start", NOTE);
    const ok = el("g", {}, g); el("circle", { cx: 386, cy: y + 28, r: 9, fill: "none", stroke: C.green, "stroke-width": 1.5 }, ok); icons.check(ok, 386, y + 28, C.green);
    return { g, ok };
  });
  const share = el("g", {}, svg), chips = ["Fork it", "Star it", "Write about it"].map((n, i) => { const g = el("g", {}, share); pill(g, 14 + i * 134, 290, 124, 30, C.cyan, n, [icons.branch, icons.star, icons.doc][i]); return g; });
  const next = el("g", {}, svg); el("rect", { x: 14, y: 338, width: 392, height: 76, rx: 14, fill: C.card, stroke: C.cyan, "stroke-opacity": 0.5, "stroke-width": 1.4 }, next);
  text(next, 30, 362, "NEXT LAB", 9.5, C.cyan, 400, "start", NOTE); const nText = text(next, 30, 392, "", 17, C.text, 600);
  el("path", { d: "M372 376 H392 M386 370 l6 6 l-6 6", fill: "none", stroke: C.cyan, "stroke-width": 1.8, "stroke-linecap": "round", "stroke-linejoin": "round" }, next);

  const draw = (t: number, cycle: number) => {
    if (cycle !== last) { last = cycle; nText.textContent = NEXT[cycle % NEXT.length]; }
    const fade = 1 - out(win(t, 13, 0.9)), start = out(win(t, 0, 0.5));
    const ph = t < 3.4 ? 0 : t < 6.2 ? 1 : t < 9.4 ? 2 : 3;
    head.set(ph, ["Push your repo", "Keep the notes", "Share what you built", "Pick your next lab"][ph], ["It is yours to keep.", "And the recording, if agreed.", "Fork it, star it, write about it.", "Keep the momentum going."][ph], start * fade);
    cards.forEach((c, i) => {
      const e = out(win(t, 0.5 + 0.9 * i, 0.7)), k = back(win(t, 1.4 + 0.9 * i, 0.5));
      move(c.g, (1 - e) * 20, 0); op(c.g, e * fade); op(c.ok, clamp(k));
    });
    chips.forEach((g, i) => { const e = back(win(t, 6.4 + 0.3 * i, 0.5)); op(g, clamp(e) * fade); move(g, 0, (1 - clamp(e)) * 8); });
    const ne = back(win(t, 9.8, 0.7)); move(next, 0, (1 - clamp(ne)) * 12); op(next, clamp(ne) * fade);
    void lerp;
  };
  return runLoop(svg, draw, { loop: 14, reduced, frozen, rest: 12 });
};
