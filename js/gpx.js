/* Reading and writing GPX files. Used by the website planner and the app pages. */
(function () {
  const esc = (s) => String(s == null ? "" : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const G = (TW.gpx = {});

  /** Distance from p to the line a–b, in degrees corrected for latitude. */
  function off(p, a, b) {
    const k = Math.cos((p[0] * Math.PI) / 180);
    const x = (q) => (q[1] - a[1]) * k, y = (q) => q[0] - a[0];
    const l = x(b) ** 2 + y(b) ** 2, f = l ? Math.max(0, Math.min(1, (x(p) * x(b) + y(p) * y(b)) / l)) : 0;
    return Math.hypot(x(p) - f * x(b), y(p) - f * y(b));
  }
  /** Reduces a track to at most `max` points, always keeping the indexes in `must`. */
  G.thin = function (path, max, must) {
    const seg = (a, b) => {
      let far = -1, at = 0;
      for (let i = a + 1; i < b; i++) {
        const d = off(path[i], path[a], path[b]);
        if (d > far) { far = d; at = i; }
      }
      return { a, b, at, far };
    };
    const keep = [...new Set([0, path.length - 1].concat(must || []))].sort((x, y) => x - y);
    const parts = keep.slice(1).map((b, i) => seg(keep[i], b));
    while (keep.length < max) {
      let k = 0;
      parts.forEach((p, i) => { if (p.far > parts[k].far) k = i; });
      const p = parts[k];
      if (!p || p.far <= 0) break;
      keep.push(p.at);
      parts.splice(k, 1, seg(p.a, p.at), seg(p.at, p.b));
    }
    return keep.sort((x, y) => x - y).map((i) => path[i]);
  };

  /** Returns { name, path, marks: [{ lat, lng, label, type }] }, or null when the file has no route. */
  G.parse = function (txt) {
    const xml = new DOMParser().parseFromString(txt, "application/xml");
    const tags = (el, tag) => [...el.getElementsByTagNameNS("*", tag)];
    const num = (n, k) => (n.hasAttribute(k) ? Number(n.getAttribute(k)) : NaN);
    const good = (a, b) => Math.abs(a) <= 90 && Math.abs(b) <= 180 && !!(a || b);
    const read = (tag) => tags(xml, tag).map((n) => [num(n, "lat"), num(n, "lon")]).filter((p) => good(p[0], p[1]));
    let path = read("trkpt");
    if (path.length < 2) path = read("rtept");
    if (path.length < 2) return null;
    const word = (n, tag) => { const x = n && [...n.children].find((c) => c.localName === tag); return x ? x.textContent.trim() : ""; };
    const name = ["trk", "rte", "metadata"].map((k) => word(tags(xml, k)[0], "name")).find(Boolean) || "";
    const marks = tags(xml, "wpt").map((n) => ({ lat: num(n, "lat"), lng: num(n, "lon"), label: word(n, "name"), type: word(n, "type").toLowerCase() })).filter((p) => good(p.lat, p.lng));
    return { name, path, marks };
  };
  /** Points of interest in a parsed file, without the start, end and via marks. */
  G.pois = (g) => g.marks.filter((m) => ["start", "end", "via"].indexOf(m.type) < 0).slice(0, 30);
  /** At most `max` editable points, keeping the file's own via marks. */
  G.points = function (g, max) {
    const closest = (m) => g.path.reduce((b, q, i) => { const d = (q[0] - m.lat) ** 2 + (q[1] - m.lng) ** 2; return d < b[1] ? [i, d] : b; }, [0, Infinity])[0];
    return G.thin(g.path, max, g.marks.filter((m) => m.type === "via").slice(0, max - 2).map(closest));
  };

  /** GPX 1.1 text. `more`: { marks: [{ type, lat, lng, name }], gain, loss } */
  G.text = function (name, path, pois, more) {
    more = more || {};
    const at = (a, b) => `lat="${Number(a).toFixed(6)}" lon="${Number(b).toFixed(6)}"`;
    const wpt = (p, nm, type) => `<wpt ${at(p.lat, p.lng)}><name>${esc(nm)}</name><type>${type}</type></wpt>`;
    return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="TrailWatch" xmlns="http://www.topografix.com/GPX/1/1">
<metadata><name>${esc(name)}</name>${more.gain != null ? `<desc>Elevation gain ${more.gain} m, loss ${more.loss || 0} m</desc>` : ""}</metadata>
${(more.marks || []).map((p) => wpt(p, p.name, p.type)).concat((pois || []).map((p) => wpt(p, p.label, "poi"))).join("\n")}
<trk><name>${esc(name)}</name><trkseg>
${path.map((p) => `<trkpt ${at(p[0], p[1])}></trkpt>`).join("\n")}
</trkseg></trk>
</gpx>`;
  };
  G.file = (name) => (String(name || "").trim().replace(/['’]/g, "").replace(/[^\w\u4e00-\u9fff-]+/g, "-").replace(/^-+|-+$/g, "") || "TrailWatch-route") + ".gpx";
  G.download = function (name, path, pois, more) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([G.text(name, path, pois, more)], { type: "application/gpx+xml" }));
    a.download = G.file(name);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  /** App pages: an Export GPX button, switched off when there is no route to export. */
  G.button = function (btn, name, path, pois, more) {
    const ready = Array.isArray(path) && path.length > 1;
    btn.textContent = TW.t("app_export_gpx");
    btn.disabled = !ready;
    if (ready) btn.addEventListener("click", () => { G.download(name, path, pois, more); showToast(TW.t("app_gpx_exported")); });
  };
  /** App pages: saves a GPX file as a planned route. Returns the plan, or null when the file has no route. */
  G.importPlan = function (txt, fallback) {
    const g = G.parse(txt);
    if (!g) return null;
    const pts = G.points(g, 40);
    const draft = { id: "draft_" + Date.now(), name: g.name || fallback, nameZh: g.name || fallback, notes: "", privacy: "private",
      path: G.thin(g.path, 600, []), start: pts[0], end: pts[pts.length - 1], vias: pts.slice(1, -1),
      pois: G.pois(g).map((m, i) => ({ lat: m.lat, lng: m.lng, label: m.label || TW.t("plan_legend_poi") + " " + (i + 1) })) };
    TW.saveRouteDraft(draft);
    TW.setActiveDraftId(draft.id);
    return draft;
  };
})();
