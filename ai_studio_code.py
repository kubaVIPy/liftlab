#!/usr/bin/env python3
"""Apply LM Studio model management UI + fix bugs found in LiftLab."""

import re
import sys
from pathlib import Path


def sub_once(text: str, pattern: str, repl, label: str, flags: int = 0) -> str:
    new_text, count = re.subn(pattern, repl, text, flags=flags)
    if count != 1:
        raise RuntimeError(f"[{label}] expected 1 match, found {count}.")
    return new_text


def main() -> None:
    root = Path(__file__).resolve().parent
    files = {name: root / name for name in ("index.html", "app.js", "coach.js", "sw.js")}

    for name, path in files.items():
        if not path.is_file():
            sys.exit(f"Error: {name} not found in {root}")

    html = files["index.html"].read_text(encoding="utf-8")
    app = files["app.js"].read_text(encoding="utf-8")
    coach = files["coach.js"].read_text(encoding="utf-8")
    sw = files["sw.js"].read_text(encoding="utf-8")

    # ============================================================
    # 1. index.html — LiftLab-themed CSS for LM Studio model cards
    # ============================================================
    ml_css = """
/* lm studio model manager (follows light/dark theme tokens) */
.ml-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:14px 0 8px;padding-top:12px;border-top:1px solid var(--line);flex-wrap:wrap}
.ml-title{font-size:15px;font-weight:700}
.ml-acts{display:flex;gap:6px;align-items:center}
.mini-btn{background:var(--bg);color:var(--mut);border:1px solid var(--line);border-radius:8px;padding:6px 10px;min-height:34px;font-size:12.5px;font-weight:600;white-space:nowrap}
.mini-btn:hover{background:var(--hov);color:var(--ink)}
.mini-btn.danger{color:var(--red);border-color:color-mix(in srgb,var(--red) 45%,var(--line));background:color-mix(in srgb,var(--red) 10%,var(--bg))}
.ml-list{display:flex;flex-direction:column;gap:7px}
.mrow{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--bg);border:1px solid var(--line);border-radius:12px;cursor:pointer;transition:background .12s,border-color .12s}
.mrow:hover{background:var(--hov)}
.mrow.sel{border-color:var(--ink);background:color-mix(in srgb,var(--ink) 5%,var(--bg))}
.mrow-info{flex:1;min-width:0}
.mrow-name{font-size:14px;font-weight:600;word-break:break-word;line-height:1.3}
.mrow-sub{display:flex;align-items:center;gap:6px;margin-top:3px;font-size:12px;color:var(--mut);flex-wrap:wrap}
.mrow-sub.on{color:var(--grn);font-weight:500}
.vdot{width:7px;height:7px;border-radius:50%;background:var(--mut);opacity:.55;flex:none;display:inline-block}
.vdot.on{background:var(--grn);opacity:1}
.sel-tag{font-size:10.5px;text-transform:uppercase;letter-spacing:.03em;padding:1px 6px;border-radius:999px;background:var(--ink);color:var(--on);font-weight:700}
.vbtn{border-radius:9px;padding:7px 13px;min-height:36px;font-size:12.5px;font-weight:700;white-space:nowrap;flex:none;min-width:64px;border:1px solid var(--line);background:var(--pan)}
.vbtn.load{background:color-mix(in srgb,var(--grn) 12%,var(--bg));color:var(--grn);border-color:color-mix(in srgb,var(--grn) 45%,var(--line))}
.vbtn.eject{background:color-mix(in srgb,var(--red) 10%,var(--bg));color:var(--red);border-color:color-mix(in srgb,var(--red) 45%,var(--line))}
.vbtn.sm{min-height:30px;padding:3px 10px;font-size:12px;min-width:0}
.vbtn:disabled,.mini-btn:disabled{opacity:.5;cursor:not-allowed}
.ml-empty{font-size:13px;color:var(--mut);padding:12px;text-align:center;border:1px dashed var(--line);border-radius:11px}
.coach-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:13px;color:var(--mut)}
.coach-meta .vdot{margin-right:1px}
"""
    if ".ml-head{" not in html:
        html = sub_once(
            html,
            r"(\s*</style>\s*<main\s+id=\"app\"></main>)",
            lambda m: "\n" + ml_css + m.group(1),
            "index.html:ml-css",
        )

    # ============================================================
    # 2. app.js — Bug fixes (resultsHTML, Body sleep+meas, timer nm(id), DST)
    # ============================================================
    if "const addD =" not in app:
        app = sub_once(
            app,
            r"(const pd = \(s\) => \{[^}]+\};)",
            lambda m: m.group(1)
            + "\n  const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);",
            "app.js:addD",
        )
        app = sub_once(
            app,
            r"const dd = new Date\(pd\(from\)\.getTime\(\) \+ i \* 864e5\);",
            lambda m: "const dd = addD(pd(from), i);",
            "app.js:dst-endCycle",
        )
        app = sub_once(
            app,
            r"const d = new Date\(t\.getTime\(\) - i \* 864e5\);",
            lambda m: "const d = addD(t, -i);",
            "app.js:dst-strip",
        )
        app = sub_once(
            app,
            r"const d = new Date\(pd\(ds\[0\]\)\.getTime\(\) \+ i \* 864e5\);",
            lambda m: "const d = addD(pd(ds[0]), i);",
            "app.js:dst-summary",
        )
        app = sub_once(
            app,
            r"const mon = new Date\(t\.getTime\(\) - dow \* 864e5\);",
            lambda m: "const mon = addD(t, -dow);",
            "app.js:dst-weeks-mon",
        )
        app = sub_once(
            app,
            r"const a = new Date\(mon\.getTime\(\) - i \* 7 \* 864e5\);",
            lambda m: "const a = addD(mon, -i * 7);",
            "app.js:dst-weeks-a",
        )
        app = sub_once(
            app,
            r"const z = new Date\(a\.getTime\(\) \+ 6 \* 864e5\);",
            lambda m: "const z = addD(a, 6);",
            "app.js:dst-weeks-z",
        )
        app = sub_once(
            app,
            r"const dd = new Date\(a\.getTime\(\) \+ d \* 864e5\);",
            lambda m: "const dd = addD(a, d);",
            "app.js:dst-weeks-dd",
        )

    # Bug A: V.plan actually calls resultsHTML()
    if "let h = resultsHTML() +" not in app:
        app = sub_once(
            app,
            r"(let h = `<section class=\"card\"><h2>Weekly sets per muscle</h2>)",
            lambda m: "let h = resultsHTML() + `<section class=\"card\"><h2>Weekly sets per muscle</h2>",
            "app.js:V.plan-render-results",
        )

    # Bug B: V.body actually renders Sleep chart card and measHTML()
    if "measHTML() + photosHTML()" not in app:
        sleep_card = (
            '`<section class="card"><h2>Sleep</h2><p class="mut small">Dots: nightly sleep. Line: 7-day average (hours).</p>'
            '<div class="fig" data-chart="sleep" style="height:170px"><svg role="img" aria-label="Sleep trend"></svg></div></section>` + '
        )
        app = sub_once(
            app,
            r"(</section>`\s*\+\s*photosHTML\(\))",
            lambda m: "</section>` + " + sleep_card + "measHTML() + photosHTML()",
            "app.js:V.body-render-sleep+meas",
        )

    # Bug F: rest timer shows swapped exercise name nm(id)
    app = sub_once(
        app,
        r'EX\[id\]\.n \+ " · set "',
        lambda m: 'nm(id) + " · set "',
        "app.js:timer-nm",
    )

    # ============================================================
    # 3. coach.js — bug fixes + LM Studio model management UI
    # ============================================================
    # 3a. Extend C state
    if "modelBusy:" not in coach:
        coach = sub_once(
            coach,
            r"(models:\s*\[\],\s*aModels:\s*\[\],\s*ready:\s*false,)",
            lambda m: (
                "models: [],\n    aModels: [],\n    loaded: {},\n    modelBusy: {},\n"
                '    modelsBusy: false,\n    testingLm: false,\n    ejectingAll: false,\n    lmMsg: "",\n    ready: false,'
            ),
            "coach.js:C-state",
        )

    # 3b. Silent VRAM status refresh on init (only if configured, avoids spurious LNA prompt)
    if "refreshLoaded().then(" not in coach:
        coach = sub_once(
            coach,
            r'(if \(\["coach", "settings"\]\.includes\(L\.route\(\)\)\) L\.render\(\);)',
            lambda m: (
                m.group(1)
                + '\n    if (C.set.provider === "openai" && C.set.baseUrl && (C.set.token || /localhost|127\\.0\\.0\\.1/.test(C.set.baseUrl))) {\n'
                '      refreshLoaded().then(() => { if (["coach", "settings"].includes(L.route())) L.render(); }).catch(() => {});\n'
                "    }"
            ),
            "coach.js:init-refreshLoaded",
        )

    # 3c. Bug C: fix missing braces on `if (k)` in snapshot()
    coach = sub_once(
        coach,
        r'(if \(k\)\s*if \(selK && k && selK !== k\) out\.push\([^\n]+\);\s*out\.push\(\s*"NEXT QUEUED SESSION "[\s\S]*?sessionLines\(k, plan, true\) \+\s*"\.",\s*\);)',
        lambda m: (
            "if (k) {\n"
            '        if (selK && selK !== k)\n'
            '          out.push("UI NOTE: lifter is currently peeking at " + selK + " on the Today tab, but the true next session in queue order is " + k + ".");\n'
            "        out.push(\n"
            '          "NEXT QUEUED SESSION " +\n'
            '            (tt ? "(for a future day, NOT today) " : "") +\n'
            '            k + " (" + L.SN[k] + ", about " +\n'
            "            L.est(L.rows(k, plan).map((r) => [r.id, r.sets])) +\n"
            '            " min" + (L.shortFor(k) ? ", shortened to " + L.shortFor(k).min + " min today" : "") +\n'
            '            "): " + sessionLines(k, plan, true) + ".",\n'
            "        );\n"
            "      }"
        ),
        "coach.js:snapshot-k-braces",
    )

    # 3d. Helpers: lmRootUrl, fmtCtx, isLoaded, lmHdr, lmChat
    if "function lmRootUrl(" not in coach:
        lm_helpers = (
            "function lmRootUrl(p) {\n"
            '    const root = String(C.set.baseUrl || "")\n'
            "      .trim()\n"
            '      .replace(/\\/+$/, "")\n'
            '      .replace(/\\/models$/i, "")\n'
            '      .replace(/\\/api\\/v1$/i, "")\n'
            '      .replace(/\\/v1$/i, "");\n'
            "    return root + p;\n"
            "  }\n"
            "  const fmtCtx = (c) =>\n"
            '    !c ? "" : c >= 1000 ? (c % 1024 === 0 ? c / 1024 : Math.round(c / 1000)) + "k" : String(c);\n'
            "  const isLoaded = (id) => !!(id && C.loaded[id] && C.loaded[id].length);\n"
            "  const lmHdr = (json) =>\n"
            "    Object.assign(\n"
            '      json ? { "Content-Type": "application/json" } : {},\n'
            '      C.set.token ? { Authorization: "Bearer " + C.set.token } : {},\n'
            "    );\n"
            "  const lmHeaders = () => lmHdr(true);\n"
            "  async function lmChat(body, ms, onSlow) {\n"
            "    try {\n"
            '      return await http(lmUrl("/chat/completions"), { method: "POST", headers: lmHdr(true), body: JSON.stringify(body) }, ms, onSlow);\n'
            "    } catch (e) {\n"
            '      if (e.status === 400 && /reasoning/i.test(e.body || "") && "reasoning_effort" in body) {\n'
            "        const b2 = Object.assign({}, body);\n"
            "        delete b2.reasoning_effort;\n"
            '        return await http(lmUrl("/chat/completions"), { method: "POST", headers: lmHdr(true), body: JSON.stringify(b2) }, ms, onSlow);\n'
            "      }\n"
            "      throw e;\n"
            "    }\n"
            "  }"
        )
        coach = sub_once(
            coach,
            r"const lmHeaders = \(\) =>[\s\S]*?\);",
            lambda m: lm_helpers,
            "coach.js:lm-helpers",
        )

    # 3e. Replace lmModels() with refreshLoaded, lmModels, loadOne, ejectOne, ejectAll
    if "async function refreshLoaded(" not in coach:
        model_fns = (
            "async function refreshLoaded() {\n"
            "    lmPreflight();\n"
            '    const j = await http(lmRootUrl("/api/v1/models"), { headers: lmHdr(false) }, 10000);\n'
            "    const map = {};\n"
            "    for (const m of j.models || []) {\n"
            "      if (m && m.key && Array.isArray(m.loaded_instances) && m.loaded_instances.length) {\n"
            "        map[m.key] = m.loaded_instances\n"
            "          .filter((x) => x && x.id)\n"
            "          .map((x) => ({ id: x.id, ctx: Number(x.config && x.config.context_length) || 0 }));\n"
            "      }\n"
            "    }\n"
            "    C.loaded = map;\n"
            "    return map;\n"
            "  }\n"
            "  async function lmModels() {\n"
            "    lmPreflight();\n"
            '    const j = await http(lmUrl("/models"), { headers: lmHdr(false) }, 20000);\n'
            "    const list = (j.data || []).map((m) => m.id).filter((id) => id && !/embed/i.test(id));\n"
            "    try { await refreshLoaded(); } catch (e) {}\n"
            "    C.models = list;\n"
            "    if (list.length && !list.includes(C.set.model)) {\n"
            "      C.set.model = pickModel(list);\n"
            "      saveSet();\n"
            "    }\n"
            "    return list;\n"
            "  }\n"
            "  const sayLm = (t) => {\n"
            "    C.lmMsg = t;\n"
            '    const el = $("#ctest-lm");\n'
            "    if (el) el.textContent = t;\n"
            "    else L.toast(t);\n"
            "  };\n"
            "  async function loadOne(id) {\n"
            "    const ctx = Math.max(4096, Math.min(131072, parseInt(C.set.ctx) || 16384));\n"
            '    try { lmPreflight(); } catch (e) { sayLm(diagnose(e, "openai")); return; }\n'
            '    C.modelBusy[id] = "load";\n'
            '    C.lmMsg = "Loading " + id + " (" + fmtCtx(ctx) + " ctx)…";\n'
            "    rerender();\n"
            "    try {\n"
            '      const r = await http(lmRootUrl("/api/v1/models/load"), { method: "POST", headers: lmHdr(true), body: JSON.stringify({ model: id, context_length: ctx }) }, 180000);\n'
            "      try { await refreshLoaded(); } catch (e) {}\n"
            "      const actualCtx = (C.loaded[id] && C.loaded[id][0] && C.loaded[id][0].ctx) || 0;\n"
            '      const took = typeof r.load_time_seconds === "number" ? " in " + r.load_time_seconds.toFixed(1) + "s" : "";\n'
            "      delete C.modelBusy[id];\n"
            '      sayLm("Loaded " + id + (actualCtx ? " (" + fmtCtx(actualCtx) + " ctx)" : "") + took + ".");\n'
            "      rerender();\n"
            "    } catch (e) {\n"
            "      delete C.modelBusy[id];\n"
            '      sayLm(e.status === 404 ? "Only /v1 is exposed — make sure tailscale serve proxies the root port (e.g. 1234), not just /v1." : diagnose(e, "openai"));\n'
            "      rerender();\n"
            "    }\n"
            "  }\n"
            "  async function ejectOne(id) {\n"
            '    try { lmPreflight(); } catch (e) { sayLm(diagnose(e, "openai")); return; }\n'
            '    C.modelBusy[id] = "eject";\n'
            '    C.lmMsg = "Ejecting " + id + "…";\n'
            "    rerender();\n"
            "    try {\n"
            "      const map = await refreshLoaded();\n"
            "      const inst = map[id] || [];\n"
            "      if (!inst.length) {\n"
            "        delete C.modelBusy[id];\n"
            '        sayLm(id + " is already unloaded.");\n'
            "        rerender();\n"
            "        return;\n"
            "      }\n"
            "      for (const x of inst) {\n"
            '        await http(lmRootUrl("/api/v1/models/unload"), { method: "POST", headers: lmHdr(true), body: JSON.stringify({ instance_id: x.id }) }, 60000);\n'
            "      }\n"
            "      try { await refreshLoaded(); } catch (e) {}\n"
            "      delete C.modelBusy[id];\n"
            '      sayLm("Ejected " + id + ".");\n'
            "      rerender();\n"
            "    } catch (e) {\n"
            "      delete C.modelBusy[id];\n"
            '      sayLm(e.status === 404 ? "Only /v1 is exposed — make sure tailscale serve proxies the root port (e.g. 1234), not just /v1." : diagnose(e, "openai"));\n'
            "      rerender();\n"
            "    }\n"
            "  }\n"
            "  async function ejectAll() {\n"
            "    if (C.ejectingAll) return;\n"
            "    C.ejectingAll = true;\n"
            "    rerender();\n"
            "    try {\n"
            "      lmPreflight();\n"
            "      const map = await refreshLoaded();\n"
            "      const all = [];\n"
            "      for (const [k, arr] of Object.entries(map)) for (const x of arr) all.push({ k, id: x.id });\n"
            '      if (!all.length) { sayLm("No models are currently loaded."); return; }\n'
            '      sayLm("Ejecting " + all.length + " model(s)…");\n'
            "      for (const x of all) {\n"
            '        await http(lmRootUrl("/api/v1/models/unload"), { method: "POST", headers: lmHdr(true), body: JSON.stringify({ instance_id: x.id }) }, 60000);\n'
            "      }\n"
            "      try { await refreshLoaded(); } catch (e) {}\n"
            '      sayLm("Ejected " + all.length + " model(s). VRAM freed.");\n'
            "    } catch (e) {\n"
            '      sayLm(diagnose(e, "openai"));\n'
            "    } finally {\n"
            "      C.ejectingAll = false;\n"
            "      rerender();\n"
            "    }\n"
            "  }"
        )
        coach = sub_once(
            coach,
            r"async function lmModels\(\) \{[\s\S]*?\n  \}",
            lambda m: model_fns,
            "coach.js:model-fns",
        )

    # 3f. Use lmChat() inside lmTurn() so non-reasoning models also work
    coach = sub_once(
        coach,
        r'const j = await http\(\s*lmUrl\("/chat/completions"\),\s*\{ method: "POST", headers: lmHeaders\(\), body: JSON\.stringify\(body\) \},\s*240000,\s*\(\) => ctx\.onStatus\("waking"\),\s*\);',
        lambda m: 'const j = await lmChat(body, 240000, () => ctx.onStatus("waking"));',
        "coach.js:lmTurn-lmChat",
    )

    # 3g. Fix diagnose() so LNA === "denied" doesn't hide Tailscale/PC causes
    if 'const lnaNote =' not in coach:
        coach = sub_once(
            coach,
            r'\s*if \(LNA === "denied"\) return LNA_FIX;\n',
            lambda m: "\n",
            "coach.js:diagnose-remove-early-lna",
        )
        coach = sub_once(
            coach,
            r'\(LNA === "prompt"\s*\?[\s\S]*?: ""\)',
            lambda m: (
                '(LNA === "denied" ? "• " + LNA_FIX + "\\n" : '
                'LNA === "prompt" ? \'• Chrome asks once to allow "local network access" for this app. If you dismissed that prompt, try again and tap Allow.\\n\' : "")'
            ),
            "coach.js:diagnose-lna-list",
        )

    # 3h. modelListHTML() + Coach header polish
    if "function modelListHTML(" not in coach:
        ml_html_fn = (
            "function modelListHTML() {\n"
            "    const list = [...new Set([...Object.keys(C.loaded), C.set.model, ...C.models].filter(Boolean))];\n"
            "    const loadedKeys = Object.keys(C.loaded);\n"
            "    list.sort((a, b) => (isLoaded(b) ? 1 : 0) - (isLoaded(a) ? 1 : 0));\n"
            "    const rows = list.length\n"
            "      ? list.map((id) => {\n"
            "          const ld = isLoaded(id);\n"
            "          const bk = C.modelBusy[id];\n"
            "          const ctx = ld ? C.loaded[id][0].ctx : 0;\n"
            "          const sel = id === C.set.model;\n"
            "          return (\n"
            '            `<div class="mrow ${sel ? "sel" : ""}" data-cmodsel="${esc(id)}">` +\n'
            '            `<div class="mrow-info"><div class="mrow-name">${esc(id)}</div>` +\n'
            '            `<div class="mrow-sub ${ld ? "on" : ""}"><span class="vdot ${ld ? "on" : ""}"></span>` +\n'
            '            `<span>${ld ? "In VRAM" + (ctx ? " · " + fmtCtx(ctx) + " ctx" : "") : "Not loaded"}</span>` +\n'
            '            `${sel ? \'<span class="sel-tag">Active</span>\' : ""}</div></div>` +\n'
            '            `<button type="button" class="vbtn ${ld ? "eject" : "load"}" ${bk || C.ejectingAll ? "disabled" : ""} data-${ld ? "cmeject" : "cmload"}="${esc(id)}">` +\n'
            '            `${bk === "load" ? "Loading…" : bk === "eject" ? "Ejecting…" : ld ? "Eject" : "Load"}</button></div>`\n'
            "          );\n"
            '        }).join("")\n'
            '      : \'<div class="ml-empty">Tap <b>Test connection</b> or <b>↻ Refresh</b> to load your models.</div>\';\n'
            "    return (\n"
            '      `<div class="ml-head"><div><div class="ml-title">Models on your PC</div>` +\n'
            '      `<div class="small mut">${loadedKeys.length ? loadedKeys.length + " loaded in VRAM · tap row to select" : "0 loaded in VRAM · tap a model to select"}</div></div>` +\n'
            '      `<div class="ml-acts">` +\n'
            '      `${loadedKeys.length >= 2 ? `<button type="button" class="mini-btn danger" data-cmejectall="1" ${C.ejectingAll ? "disabled" : ""}>${C.ejectingAll ? "Ejecting…" : "Eject all"}</button>` : ""}` +\n'
            '      `<button type="button" class="mini-btn" data-cload="lm" ${C.modelsBusy || C.testingLm ? "disabled" : ""}>${C.modelsBusy ? "Refreshing…" : "↻ Refresh"}</button>` +\n'
            '      `</div></div><div class="ml-list">${rows}</div>`\n'
            "    );\n"
            "  }\n"
            "  function coachHdrMeta() {\n"
            '    if (C.set.provider === "anthropic") return `<span class="small mut">${esc("Claude · " + C.set.aModel)}</span>`;\n'
            "    const id = C.set.model;\n"
            '    if (!id) return \'<span class="small mut">model not picked</span>\';\n'
            "    const ld = isLoaded(id);\n"
            '    const ctxTxt = ld && C.loaded[id][0].ctx ? " · " + fmtCtx(C.loaded[id][0].ctx) : "";\n'
            "    const bk = C.modelBusy[id];\n"
            '    const fb = C.set.aKey && C.set.fallback ? " · Claude fallback" : "";\n'
            '    return `<div class="coach-meta"><span class="vdot ${ld ? "on" : ""}"></span><span>${esc(id)}${ld ? esc(ctxTxt) : " (unloaded)"}${esc(fb)}</span>` +\n'
            '      `<button type="button" class="vbtn sm ${ld ? "eject" : "load"}" ${bk || C.ejectingAll ? "disabled" : ""} data-${ld ? "cmeject" : "cmload"}="${esc(id)}">${bk === "load" ? "Loading…" : bk === "eject" ? "Ejecting…" : ld ? "Eject" : "Load"}</button></div>`;\n'
            "  }\n"
        )
        coach = sub_once(
            coach,
            r"(L\.V\.coach = \(\) => \{)",
            lambda m: ml_html_fn + "  " + m.group(1),
            "coach.js:modelListHTML",
        )

    # 3i. Update Coach header
    coach = sub_once(
        coach,
        r'<div class="row" style="justify-content:space-between"><h2 style="margin:0">Coach</h2><span class="small mut">[\s\S]*?</span></div>',
        lambda m: '<div class="row" style="justify-content:space-between;gap:8px"><h2 style="margin:0">Coach</h2>${coachHdrMeta()}</div>',
        "coach.js:V.coach-header",
    )

    # 3j. Update Settings LM Studio block
    new_lm_section = (
        '<h3 style="margin-top:16px;font-size:20px">LM Studio / OpenAI-compatible</h3>\n'
        '  <label class="field">Address (ends in /v1)<input data-cset="baseUrl" value="${esc(s.baseUrl)}" style="width:100%" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://your-pc.your-tailnet.ts.net/v1"></label>\n'
        '  <label class="field" style="margin-top:8px">API token<span class="row" style="flex-wrap:nowrap"><input type="password" id="tok" data-cset="token" value="${esc(s.token)}" style="width:100%" autocomplete="off" spellcheck="false" placeholder="LM Studio API token"><button class="btn" data-ceye="tok" style="min-height:44px">Show</button></span></label>\n'
        '  <div class="row" style="align-items:end;margin-top:8px"><label class="field" style="flex:1 1 8em">Reasoning<select data-cset="effort" style="width:100%">${["low", "medium", "high"].map((x) => `<option ${x === s.effort ? "selected" : ""}>${x}</option>`).join("")}</select></label><label class="field" style="flex:1 1 8em">Context (for Load)<input data-cset="ctx" value="${esc(s.ctx)}" inputmode="numeric" style="width:100%"></label></div>\n'
        '  <div class="row" style="margin-top:10px"><button class="btn pri" data-ctest="lm" style="width:100%" ${C.testingLm || C.modelsBusy ? "disabled" : ""}>${C.testingLm ? "Testing…" : "Test connection"}</button></div>\n'
        '  <p class="small" id="ctest-lm" role="status" style="margin:8px 0 0">${esc(C.lmMsg)}</p>\n'
        '  ${modelListHTML()}\n'
        '  <p class="small mut" style="margin-top:8px">The first time, Chrome asks to allow <b>local network access</b>. Tap Allow, or the app can\'t reach your PC.</p>'
    )
    coach = sub_once(
        coach,
        r'<h3 style="margin-top:16px;font-size:20px">LM Studio / OpenAI-compatible</h3>[\s\S]*?can\'t reach your PC\.</p>',
        lambda m: new_lm_section,
        "coach.js:V.settings-lm",
    )

    # 3k. Update testLM() to refresh VRAM status, surface actual loaded ctx, retry reasoning_effort
    new_test_lm = (
        "async function testLM() {\n"
        "    if (C.testingLm || C.modelsBusy) return;\n"
        "    C.testingLm = true;\n"
        '    C.lmMsg = "Checking the address…";\n'
        "    rerender();\n"
        "    try {\n"
        "      const list = await lmModels();\n"
        "      if (!list.length) {\n"
        '        C.lmMsg = "Connected, but LM Studio lists no chat models.";\n'
        "        return;\n"
        "      }\n"
        '      sayLm("Connected: " + list.length + " models. Asking " + C.set.model + " a test question…");\n'
        "      const t0 = Date.now();\n"
        "      const j = await lmChat(\n"
        "        {\n"
        "          model: C.set.model,\n"
        '          messages: [{ role: "user", content: "Reply with the single word OK." }],\n'
        "          max_tokens: 300,\n"
        '          reasoning_effort: "low",\n'
        "        },\n"
        "        240000,\n"
        '        () => sayLm("Waking the coach… the model is loading on the PC. This can take up to a minute."),\n'
        "      );\n"
        "      const txt = stripHarmony(((j.choices || [])[0] || {}).message && j.choices[0].message.content);\n"
        "      try { await refreshLoaded(); } catch (e) {}\n"
        "      const lc = C.loaded[C.set.model] && C.loaded[C.set.model][0] && C.loaded[C.set.model][0].ctx;\n"
        '      C.lmMsg = "Works. " + C.set.model + \' answered "\' + clip(txt, 30) + \'" in \' + ((Date.now() - t0) / 1000).toFixed(1) + " s." + (lc ? " (loaded at " + fmtCtx(lc) + " ctx)" : "");\n'
        "    } catch (e) {\n"
        '      C.lmMsg = diagnose(e, "openai");\n'
        "    } finally {\n"
        "      C.testingLm = false;\n"
        "      rerender();\n"
        "    }\n"
        "  }"
    )
    coach = sub_once(
        coach,
        r"async function testLM\(\) \{[\s\S]*?\n  \}(?=\s*async function testAN)",
        lambda m: new_test_lm,
        "coach.js:testLM",
    )

    # 3l. Update onClick delegation for model cards + buttons + Refresh
    coach = sub_once(
        coach,
        r'const b = ev\.target\.closest\("button,\[data-cset\]"\);',
        lambda m: 'const b = ev.target.closest("button,[data-cset],[data-cmodsel]");',
        "coach.js:onClick-closest",
    )

    coach = sub_once(
        coach,
        r"if \(d\.cload\) \{[\s\S]*?return;\s*\}(?=\s*if \(d\.ctest\))",
        lambda m: (
            "if (d.cmload) { loadOne(d.cmload); return; }\n"
            "    if (d.cmeject) { ejectOne(d.cmeject); return; }\n"
            "    if (d.cmejectall) { ejectAll(); return; }\n"
            '    if (d.cload === "lm") {\n'
            "      if (C.modelsBusy || C.testingLm) return;\n"
            "      C.modelsBusy = true;\n"
            '      C.lmMsg = "Refreshing models…";\n'
            "      rerender();\n"
            "      lmModels()\n"
            '        .then((l) => { C.lmMsg = l.length ? "Found " + l.length + " model(s)." : "Connected, but LM Studio lists no chat models."; })\n'
            '        .catch((e) => { C.lmMsg = diagnose(e, "openai"); })\n'
            "        .finally(() => { C.modelsBusy = false; rerender(); });\n"
            "      return;\n"
            "    }\n"
            "    if (d.cload) {\n"
            "      aModels()\n"
            "        .then((l) => { C.aModels = l; L.render(); })\n"
            '        .catch((e) => { const el = $("#ctest-an"); if (el) el.textContent = diagnose(e, "anthropic"); });\n'
            "      return;\n"
            "    }\n"
            '    const mrow = ev.target.closest("[data-cmodsel]");\n'
            '    if (mrow && !ev.target.closest("button")) {\n'
            "      C.set.model = mrow.dataset.cmodsel;\n"
            "      saveSet();\n"
            "      L.render();\n"
            "      return;\n"
            "    }"
        ),
        "coach.js:onClick-models",
    )

    # ============================================================
    # 4. sw.js — bump cache version
    # ============================================================
    m_ver = re.search(r"""const\s+VERSION\s*=\s*(['"])([^'"]+)\1;""", sw)
    if not m_ver:
        raise RuntimeError("[sw.js:VERSION] could not find const VERSION = '...'")
    q, old_ver = m_ver.group(1), m_ver.group(2)
    new_ver = (
        "liftlab-2026-12-26d"
        if old_ver != "liftlab-2026-12-26d"
        else "liftlab-2026-12-26e"
    )
    sw = sub_once(
        sw,
        r"""const\s+VERSION\s*=\s*['"][^'"]+['"];""",
        lambda m: f"const VERSION = {q}{new_ver}{q};",
        "sw.js:VERSION",
    )

    files["index.html"].write_text(html, encoding="utf-8", newline="\n")
    files["app.js"].write_text(app, encoding="utf-8", newline="\n")
    files["coach.js"].write_text(coach, encoding="utf-8", newline="\n")
    files["sw.js"].write_text(sw, encoding="utf-8", newline="\n")
    print(f"Patched index.html, app.js, coach.js, and sw.js ({old_ver} -> {new_ver}).")
    print("Next: delete patch_models_and_fixes.py, commit/push, reload LiftLab, and check Settings -> Models on your PC.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Patch failed (no files written): {exc}", file=sys.stderr)
        sys.exit(1)