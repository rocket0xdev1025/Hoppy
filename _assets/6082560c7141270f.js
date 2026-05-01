(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [5936],
  {
    /***/ 617729: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var xy = __c.xy;
        var SE = __c.SE;
        var yc = __c.yc;
        var Ml = __c.Ml;
        var zr = __c.zr;
        var M = __c.M;
        var iv = __c.iv;
        var z = __c.z;
        var K = __c.K;
        var fr = __c.fr;
        var y = __c.y;
        var B5 = function (a, b, c) {
            const d = [a];
            for (; a != null && a !== b; ) (a = c.next(a)) && d.push(a);
            return d;
          },
          v9c = function (a, b, c, d, e) {
            const f = [];
            for (const l of d)
              for (const m of e) {
                d = l.oa;
                var g = m.column,
                  h = a.layout.cells.get(d, g);
                if (
                  h &&
                  (l.boundary === "start" ? h.span.Ec !== d : h.span.Nd !== d)
                )
                  continue;
                d = c.get(`${g.id}:${d.id}`);
                d = l.boundary === "start" ? d?.ta : d?.Ea;
                if (!d) continue;
                h = f[f.length - 1];
                g = (g = b.next(g))
                  ? { column: g, boundary: "start" }
                  : { column: y(b.last()), boundary: "end" };
                var k;
                if ((k = h))
                  (k = h.NKa),
                    (k = k.column === m.column && k.boundary === m.boundary);
                k &&
                  ((k = h.Nnb),
                  (k = k.oa === l.oa && k.boundary === l.boundary));
                k &&
                h.color === d.color &&
                h.weight === d.weight &&
                h.ie === d.ie &&
                h.ie === 0
                  ? (h.NKa = g)
                  : f.push({
                      Nnb: l,
                      b5b: m,
                      NKa: g,
                      color: d.color,
                      weight: d.weight,
                      ie: d.ie,
                    });
              }
            return f;
          },
          w9c = function (a, b, c, d, e, f) {
            const g = [];
            for (const m of e)
              for (const n of d) {
                var h = n.oa,
                  k = m.column;
                if (
                  (e = a.layout.cells.get(h, k)) &&
                  (m.boundary === "start" ? e.span.Xc !== k : e.span.Ve !== k)
                )
                  continue;
                e = c.get(`${k.id}:${h.id}`);
                e = m.boundary === "start" ? e?.Ba : e?.Va;
                if (!e) continue;
                if (m.boundary === "start" && f(h, k) === 1) continue;
                k = g[g.length - 1];
                h = (h = b.next(h))
                  ? { oa: h, boundary: "start" }
                  : { oa: y(b.last()), boundary: "end" };
                var l;
                if ((l = k))
                  (l = k.i5a),
                    (l = l.column === m.column && l.boundary === m.boundary);
                l &&
                  ((l = k.TKa),
                  (l = l.oa === n.oa && l.boundary === n.boundary));
                l &&
                k.color === e.color &&
                k.weight === e.weight &&
                k.ie === e.ie &&
                k.ie === 0
                  ? (k.TKa = h)
                  : g.push({
                      i5a: m,
                      s5b: n,
                      TKa: h,
                      color: e.color,
                      weight: e.weight,
                      ie: e.ie,
                    });
              }
            return g;
          },
          x9c = function (a, b, c, d, e, f) {
            const g = a.Nqb.DFb(d, b.last(), c.last());
            a = (r, t) => {
              const u = g.get(r) || 0,
                v = g.get(t) || 0;
              return u <= v ? r : t;
            };
            const h = new Map();
            if (e.length === 0 || f.length === 0) return h;
            var k = [],
              l = c.previous(f[0].column);
            l && k.push({ column: l, boundary: "start" });
            k.push(...f);
            (f = c.next(f[f.length - 1].column)) &&
              k.push({ column: f, boundary: "start" });
            f = [];
            (l = b.previous(e[0].oa)) && f.push({ oa: l, boundary: "start" });
            f.push(...e);
            (e = b.next(e[e.length - 1].oa)) &&
              f.push({ oa: e, boundary: "start" });
            for (const r of k) {
              k = (e = r.boundary === "start" ? r.column : void 0)
                ? c.previous(e)
                : c.last();
              for (const t of f) {
                var m = t.boundary === "start" ? t.oa : void 0;
                l = m ? b.previous(m) : b.last();
                var n = e && m && d.get(`${e.id}:${m.id}`),
                  p = e && l && d.get(`${e.id}:${l.id}`);
                m = k && m && d.get(`${k.id}:${m.id}`);
                var q = k && l && d.get(`${k.id}:${l.id}`);
                l = r.boundary === "end" ? m?.Va : n?.Ba;
                n = t.boundary === "end" ? p?.Ea : n?.ta;
                p = r.boundary === "end" ? q?.Va : p?.Ba;
                m = t.boundary === "end" ? q?.Ea : m?.ta;
                q = __c.$qa({ ta: p, Ea: l, Ba: m, Va: n }, a);
                let u;
                switch (q) {
                  case "blockStart":
                    u = p;
                    break;
                  case "blockEnd":
                    u = l;
                    break;
                  case "inlineStart":
                    u = m;
                    break;
                  case "inlineEnd":
                    u = n;
                    break;
                  default:
                    u = void 0;
                }
                const { height: v, width: A } =
                  u?.ie === 1
                    ? { height: u.weight, width: u.weight }
                    : {
                        height: Math.max(m?.weight || 0, n?.weight || 0),
                        width: Math.max(p?.weight || 0, l?.weight || 0),
                      };
                h.set(C5(r, t), __c.Vq(q, v / 2, A / 2));
              }
            }
            return h;
          },
          y9c = function (a, b, c, d, e, f, g, h) {
            if (f.length === 0 || g.length === 0) return [];
            const k = v9c(b, d, e, f, g);
            h = w9c(b, c, e, f, g, h);
            const l = x9c(a, c, d, e, f, g),
              m = a.aOb(c),
              n = a.iNb(b, d),
              p = b.direction === "rtl";
            a = k
              .map((q) => {
                var r = q.b5b,
                  t = q.NKa,
                  u = q.Nnb;
                const v = q.color,
                  A = q.weight;
                q = q.ie;
                const B = p ? -1 : 1,
                  C = l.get(C5(r, u))?.Va,
                  D = l.get(C5(t, u))?.Ba;
                if (C != null && D != null) {
                  var I = y(m.get(u.oa)),
                    J = y(n.get(r.column));
                  r = y(n.get(t.column));
                  u = u.boundary === "start" ? I.start : I.end;
                  I = J.start;
                  t = t.boundary === "start" ? r.start : r.end;
                  return {
                    color: v,
                    weight: A,
                    ie: q,
                    p1: new fr(I + C * B, u),
                    p2: new fr(t + D * B, u),
                    ...__c.$q((t - I) * B, q * A, C),
                  };
                }
              })
              .filter(__c.Cb);
            return [
              ...h
                .map((q) => {
                  var r = q.i5a,
                    t = q.s5b,
                    u = q.TKa;
                  const v = q.color,
                    A = q.weight;
                  q = q.ie;
                  const B = l.get(C5(r, t))?.Ea,
                    C = l.get(C5(r, u))?.ta;
                  if (B != null && C != null) {
                    var D = y(n.get(r.column)),
                      I = y(m.get(t.oa));
                    t = y(m.get(u.oa));
                    r = r.boundary === "start" ? D.start : D.end;
                    D = I.start;
                    u = u.boundary === "start" ? t.start : t.end;
                    return {
                      color: v,
                      weight: A,
                      ie: q,
                      p1: new fr(r, D + B),
                      p2: new fr(r, u + C),
                      ...__c.$q(u - D, q * A, B),
                    };
                  }
                })
                .filter(__c.Cb),
              ...a,
            ];
          },
          z9c = function (a) {
            const b = [];
            a = a.filter((c) => c.weight !== 0 && c.color != null);
            a = __c.Uq(a, (c) => c.weight);
            a = Array.from(a.entries()).sort(([c], [d]) => c - d);
            for (const [c, d] of a) {
              a = __c.Uq(d, (e) => `${e.uo}_${e.vo}`);
              for (const [, e] of a) {
                const { vo: f, uo: g } = e[0];
                a = __c.Uq(e, (h) => h.color);
                for (const [h, k] of a)
                  b.push({ weight: c, color: h, lines: k, uo: g, vo: f });
              }
            }
            return b;
          },
          A9c = function (a, b, c, d, e) {
            return a.G1b(b, c, d, e);
          },
          B9c = function (a, b, c, d, e, f, g, h) {
            var k = __c.p$b;
            const l = f.get().flatMap((p) =>
                d.last() === p
                  ? [
                      { oa: p, boundary: "start" },
                      { oa: p, boundary: "end" },
                    ]
                  : [{ oa: p, boundary: "start" }]
              ),
              m = g.get().flatMap((p) =>
                e.last() === p
                  ? [
                      { column: p, boundary: "start" },
                      { column: p, boundary: "end" },
                    ]
                  : [{ column: p, boundary: "start" }]
              ),
              n = new Map();
            for (const p of f.get())
              for (const q of g.get())
                (f = A9c(k.Nqb, a, b, c, { column: q, oa: p })) &&
                  n.set(`${q.id}:${p.id}`, f);
            a = y9c(k, a, d, e, n, l, m, h);
            return z9c(a);
          },
          C9c = function (a) {
            switch (a) {
              case 2:
                return K("ibdecg");
              case 7:
                return K("446quA");
              case 5:
                return K("j1fbqg");
              case 1:
                return K("O5i4AQ");
              case 6:
                return K("C0VHsg");
              case 4:
                return K("9ND0kg");
              case -1:
                return K("RWqnLA");
              case 9:
                return K("nQR/7w");
              case -2:
                return K("P23rtA");
              case 3:
                return K("+IXmVg");
              default:
                throw new z(a);
            }
          },
          D5 = function (a) {
            return (b) => ({ type: "react", node: (0, __c.H)(a, { ...b }) });
          },
          E9c = async function (a, b) {
            const c = D9c()();
            try {
              const h = a.Cvb.get(b);
              if (h != null)
                return Promise.resolve({
                  url: h.Qsb,
                  width: h.Rsb || h.width,
                  height: h.Psb || h.height,
                });
              const k = c.r(await c.s(__c.hC(b, a.ht)));
              var d = c.r,
                e = c.s,
                f = a.ig;
              const l = __c.nTa(new URL(k).pathname);
              var g = l
                ? f
                  ? f.sNb(new __c.pTa(l))
                  : Promise.reject(Error("DocumentService not provided"))
                : Promise.reject(Error("Invalid document path"));
              const m = d
                .call(c, await e.call(c, g))
                .document.eh.Fcb.S$.images.at(0);
              return m && m.page !== 0
                ? { url: m.url, width: m.width, height: m.height }
                : Promise.reject(Error("No thumbnail found"));
            } finally {
              c.s();
            }
          },
          F9c = function (a) {
            var b = a.hH;
            const c = a.content,
              d = a.context,
              e = a.xy;
            __c.x(c?.ah?.type === "formula");
            const f = c.Gl;
            a = { type: "dom", render: (g) => (g.innerText = "") };
            switch (f.type) {
              case 9:
                b = a;
                break;
              case 6:
                b = b.ODa?.({
                  content: __c.YR.Cj({ ...__c.NTb, value: f.value }),
                  context: d,
                });
                break;
              case 8:
                if (c.jp && c.jp.type === "embed")
                  switch (c.jp.ku) {
                    case "PILL":
                      b = b.RDa?.({ context: d, xy: e });
                      break;
                    case "THUMBNAIL":
                      b = b.XDa?.({
                        content: __c.$R.Cj({ ...__c.OTb, value: f.value }),
                        context: d,
                      });
                      break;
                    default:
                      throw new z(c.jp.ku);
                  }
                else
                  b = b.una?.({
                    context: d,
                    value: c.vE,
                    valueType: c.Gl.type,
                  });
                break;
              case 1:
              case 3:
              case 4:
              case 2:
              case 7:
                b = b.una?.({ context: d, value: c.vE, valueType: c.Gl.type });
                break;
              case 0:
                b = {
                  type: "react",
                  node: E5(__c.sx, {
                    label: C9c(f.error),
                    children: E5(__c.ztc, { tone: "critical" }),
                  }),
                };
                break;
              default:
                throw new z(f);
            }
            return b ?? a;
          },
          M9c = function (a) {
            const b = a.ig,
              c = a.embeds,
              d = a.hH,
              e = a.xb,
              f = a.Ng,
              g = a.v6b,
              h = a.ht,
              k = a.eb;
            d.una = (l) => __c.MUa({ ...l, eb: k });
            d.r1a = (l) => F9c({ ...l, hH: d });
            d.q1a = (l) => G9c({ ...l });
            d.ODa = D5(H9c({ Ng: f, Q2: void 0, xb: e }));
            a = new I9c(b, h, c);
            d.XDa = D5(J9c({ Cla: a, xb: e }));
            d.s1a = K9c(g, k);
            d.t1a = D5((l) => E5(L9c, { ...l, eb: k }));
          },
          P9c = function ({
            label: a,
            wb: b,
            Yc: c,
            i7: d,
            qb: e,
            width: f,
            height: g,
            scale: h,
            p5a: k,
          }) {
            return E5("div", {
              style: { width: f, height: g, transform: `scale(${h})` },
              className: "bx74uQ",
              children: E5(N9c, {
                qb: e,
                children: F5(__c.px, {
                  className: G5("ivlMMQ", O9c(k), { gMAkdw: d === "pointer" }),
                  size: "small",
                  alignment: "center",
                  children: [b && E5(b, { size: c ?? "small" }), a],
                }),
              }),
            });
          },
          N9c = function ({ children: a, qb: b }) {
            return b
              ? E5(__c.N7b, {
                  state: new __c.L7b({ open: !0 }),
                  label: b,
                  children: a,
                })
              : a;
          },
          O9c = function (a) {
            return {
              _2BX0vg: a === "primary-default",
              JfW_Cg: a === "primary-low",
              isMgNg: a === "primary-active",
              xwWDeQ: a === "secondary-default",
              w0EyUQ: a === "secondary-low",
              _8p5AIA: a === "secondary-active",
            };
          },
          Q9c = function (a) {
            return {
              o_1rMw: a === "primary-top",
              pNOpkg: a === "primary-inline-start",
            };
          },
          S9c = function ({
            yh: a,
            dcb: b,
            scale: c,
            ru: d,
            onMouseDown: e,
            onTouchStart: f,
            su: g,
            Hwb: h,
            S6a: k,
          }) {
            const l = H5(() => {
                const q = d?.get();
                if (q != null && q.length !== 0) return new __c.dB(q);
              }, [d]),
              m = g(1),
              n = g(c),
              p = { ssE9Tg: !a, OkifGQ: a };
            return E5(__c.qx, {
              Fx: "light",
              light: "light",
              VE: "light",
              dark: "light",
              children: (q) =>
                E5("div", {
                  className: G5("ze9QCQ", p, q.className),
                  style: { width: n, height: n },
                  children: E5("div", {
                    style: { width: m, height: m, transform: `scale(${c})` },
                    className: G5("N7J3UA", p),
                    onMouseDown: e,
                    onTouchStart: f,
                    ref: l?.Ql,
                    children: E5(__c.yx, {
                      className: G5("m8CFdg", p, {
                        G6wL4w: h,
                        W_E0wA: b,
                        _52RFdg: k === "move",
                      }),
                      ariaLabel: K("ruWN9A"),
                      children: E5(R9c, { size: "tiny" }),
                    }),
                  }),
                }),
            });
          },
          U9c = function ({ xb: a }) {
            const b = new T9c(),
              c = new __c.tv(),
              d = I5((g) => {
                const {
                    scale: h = 1,
                    Xbb: k,
                    size: l = "small",
                    Hwb: m = !0,
                  } = g,
                  n = J5((p) => b.su({ scale: p, size: l, FQa: k }), [l, k]);
                return E5(S9c, {
                  ...g,
                  scale: k ? Math.max(h, k) : h,
                  yh: g.sheet.direction === "rtl",
                  dcb: g.selection != null && b.dSb(g.sheet, a, g.selection),
                  su: n,
                  Hwb: m,
                  S6a: g.S6a,
                  onMouseDown: g.onMouseDown,
                  onTouchStart: g.onTouchStart,
                });
              }),
              e = I5((g) => {
                const {
                    scale: h = 1,
                    Xbb: k,
                    size: l = "small",
                    sheet: m,
                    selection: n,
                    z2b: p,
                    v2b: q,
                  } = g,
                  r = J5((C) => b.su({ scale: C, size: l, FQa: k }), [l, k]),
                  t = k ? Math.max(h, k) : h,
                  u = J5((C) => n != null && b.jVa(n).has(C), [n]),
                  v = J5((C) => n != null && b.jPb(m, a, n).has(C), [m, n]),
                  A = J5(
                    (C) => {
                      var D = a.layout.dk.ei(m);
                      D = p != null && D.qf(C, p.Xc) >= 0 && D.qf(C, p.Ve) <= 0;
                      return u(C)
                        ? D
                          ? "secondary-active"
                          : "primary-active"
                        : v(C)
                        ? D
                          ? "secondary-low"
                          : "primary-low"
                        : D
                        ? "secondary-default"
                        : "primary-default";
                    },
                    [m, p, v, u]
                  ),
                  B = J5(
                    (C) => {
                      if (!q || u(C)) return "none";
                      const D = a.layout.dk.ei(m);
                      return q.some(
                        (I) => D.qf(C, I.Xc) >= 0 && D.qf(C, I.Ve) <= 0
                      )
                        ? "primary-top"
                        : "none";
                    },
                    [m, q, u]
                  );
                return E5(K5, {
                  ...g,
                  ae: h,
                  Be: t,
                  su: r,
                  vN: A,
                  sN: B,
                  WJ: c,
                  xb: a,
                });
              }),
              f = I5((g) => {
                const {
                    scale: h = 1,
                    Xbb: k,
                    size: l = "small",
                    sheet: m,
                    selection: n,
                    z2b: p,
                    v2b: q,
                  } = g,
                  r = J5((C) => b.su({ scale: C, size: l, FQa: k }), [l, k]),
                  t = k ? Math.max(h, k) : h,
                  u = J5((C) => n != null && b.mVa(n).has(C), [n]),
                  v = J5((C) => n != null && b.kPb(m, a, n).has(C), [m, n]),
                  A = J5(
                    (C) => {
                      var D = a.layout.dk.Uh(m);
                      D = p != null && D.qf(C, p.Ec) >= 0 && D.qf(C, p.Nd) <= 0;
                      return u(C)
                        ? D
                          ? "secondary-active"
                          : "primary-active"
                        : v(C)
                        ? D
                          ? "secondary-low"
                          : "primary-low"
                        : D
                        ? "secondary-default"
                        : "primary-default";
                    },
                    [m, p, v, u]
                  ),
                  B = J5(
                    (C) => {
                      if (!q || u(C)) return "none";
                      const D = a.layout.dk.Uh(m);
                      return q.some(
                        (I) => D.qf(C, I.Ec) >= 0 && D.qf(C, I.Nd) <= 0
                      )
                        ? "primary-inline-start"
                        : "none";
                    },
                    [m, q, u]
                  );
                return E5(L5, {
                  ...g,
                  ae: t,
                  Be: h,
                  su: r,
                  vN: A,
                  sN: B,
                  WJ: c,
                  xb: a,
                });
              });
            return { mxb: d, lxb: e, nxb: f };
          },
          V9c = function (a) {
            const b = a.mv,
              c = () => null;
            return __c.Oz((d) => E5(M5, { ...d, mv: b, Pk: c }));
          },
          W9c = function ({ sheet: a, xb: b, Wi: c, ga: d, range: e, se: f }) {
            N5(
              () =>
                O5(() => {
                  if (f.current != null) {
                    var g = d?.get() ?? 1,
                      h = c.get(),
                      k = e
                        ? iv(
                            b.sb,
                            a,
                            { oa: e.Ec, column: e.Xc },
                            { oa: e.Nd, column: e.Ve }
                          )?.ub()
                        : void 0,
                      l = a.direction === "rtl";
                    f.current.style.transform = `translate(${
                      k ? k.left * g * (l ? 1 : -1) : 0
                    }px, ${k ? -k.top * g : 0}px)`;
                    f.current.style.width = `${h.width * g}px`;
                    f.current.style.height = `${h.height * g}px`;
                  }
                }),
              [a, c, b.layout.Fh, b.sb, e, f, d]
            );
          },
          Z9c = function ({ onScroll: a }) {
            const b = new X9c(a);
            return {
              LK: b,
              vDa: I5((c) =>
                E5(Y9c, { sheet: c.sheet, LK: b, children: c.children })
              ),
            };
          },
          $9c = function (a, b, c) {
            if ((a = a.MK.get(b)))
              c === "horizontal"
                ? (a.style.overflowX = "scroll")
                : (a.style.overflowY = "scroll");
          },
          a$c = function (a, b, c) {
            if ((a = a.MK.get(b)))
              c === "horizontal"
                ? (a.style.overflowX = "hidden")
                : (a.style.overflowY = "hidden");
          },
          d$c = function (a) {
            const b = a.mv,
              c = a.Mg,
              d = a.Pqb,
              e = a.xb,
              f = ({ children: m }) => m,
              g = ({ children: m }) =>
                E5("div", { className: "Vc5nkQ", children: m }),
              { LK: h, vDa: k } = Z9c({ onScroll: a.onScroll });
            class l extends b$c {
              get iW() {
                const m = this.props.ha.Mv,
                  n = this.props.$b;
                switch (m) {
                  case "screen":
                    return k;
                  case "print":
                    return n.fj != null ? g : f;
                  default:
                    throw new z(m);
                }
              }
              componentDidMount() {
                d.tqb(this.props.item, {
                  $b: this.props.$b,
                  ha: this.props.ha,
                });
              }
              componentWillUnmount() {
                d.XDb(this.props.item, {
                  $b: this.props.$b,
                  ha: this.props.ha,
                });
              }
              render() {
                d.tqb(this.props.item, {
                  $b: this.props.$b,
                  ha: this.props.ha,
                });
                return E5(c$c, {
                  ...this.props,
                  ga: this.ga,
                  mv: b,
                  iW: this.iW,
                  Pk: this.Pk,
                  Pqb: d,
                  xb: e,
                  LK: h,
                });
              }
              constructor(...m) {
                super(...m);
                this.ga = P5(() => {
                  const n = this.props.item;
                  var p = this.props.ha,
                    q = p.Mv;
                  p = p.nl;
                  const r = this.props.$b;
                  switch (q) {
                    case "screen":
                      return p;
                    case "print":
                      if (r.fj != null) return 1;
                      q = d.gOb(n);
                      if (!q) return 1;
                      ({ width: q } = new __c.Gx(n, q.$b, { nl: p }));
                      return q / n.config.width;
                    default:
                      throw new z(q);
                  }
                });
                this.Pk = I5((n) =>
                  E5("div", {
                    className: "IlUdwg",
                    children: E5(__c.UUa, { ...this.props, ...n, Mg: c }),
                  })
                );
              }
            }
            return { vzb: l, LK: h };
          },
          f$c = function (a) {
            const b = a.mv,
              c = a.xb,
              d = () => null;
            return (e) => E5(e$c, { ...e, mv: b, Pk: d, xb: c });
          },
          j$c = function (a) {
            const b = { transform: "translate(-1000px, -1000px) scale(0)" },
              c = { A4a: b, sM: b, fb: {}, QE: {} },
              d = Q5(
                () => a.TD.style || c,
                (h) => {
                  Object.assign(a.fpa.style, h.A4a);
                  Object.assign(a.aX.style, h.sM);
                  Object.assign(a.mR.style, h.fb);
                  Object.assign(a.yM.style, h.QE);
                  h = h?.fb?.textDecoration;
                  a.mR.classList.toggle("OQx3PQ", h === "underline");
                  a.mR.classList.toggle("_99ezUA", h === "line-through");
                  a.mR.classList.toggle(
                    "kppAqQ",
                    h === "underline line-through"
                  );
                },
                { fireImmediately: !0, equals: g$c }
              ),
              e = Q5(
                () => a.dPa,
                (h) => {
                  a.mR.classList.toggle("_84KvRA", !h);
                  a.fpa.classList.toggle("_84KvRA", !h);
                  a.aX.classList.toggle("TL_RLA", !h);
                },
                { fireImmediately: !0 }
              ),
              f = Q5(
                () => ({
                  renderer: a.renderer,
                  content: h$c(a.Qz?.content.ref),
                }),
                ({ renderer: h }) => {
                  a.Vpa && h?.type !== "react"
                    ? ((a.Vpa = void 0), a.nja.remove())
                    : (a.yM.innerHTML = "");
                  switch (h?.type) {
                    case "react":
                      a.Vpa = i$c(h.node, a.nja);
                      a.yM.appendChild(a.nja);
                      break;
                    case "dom":
                      h.render(a.yM);
                      break;
                    case void 0:
                      break;
                    default:
                      throw new z(h);
                  }
                  a.zRa();
                },
                { fireImmediately: !0, equals: R5.shallow }
              ),
              g = Q5(
                () => a.vkb,
                (h) => {
                  a.RJa?.();
                  a.RJa = void 0;
                  h != null && (a.RJa = a.Dy.Q0b(a.oa, a.col, h));
                },
                { fireImmediately: !0 }
              );
            return () => {
              d();
              e();
              f();
              g();
              a.RJa?.();
            };
          },
          h$c = function (a) {
            switch (a?.type) {
              case void 0:
                break;
              case "formula":
                return __c.TEb.snapshot(a);
              case "boolean":
                return __c.UEb.snapshot(a);
              case "number":
                return __c.WEb.snapshot(a);
              case "plaintext":
                return __c.XEb.snapshot(a);
              case "media":
                return __c.YR.snapshot(a);
              case "mention":
                return __c.ZR.snapshot(a);
              case "embed":
                return __c.$R.snapshot(a);
              case "text2":
                return __c.aS.snapshot(a);
              case "text3":
                return __c.VQb.snapshot(a);
              default:
                throw new z(a);
            }
          },
          g$c = function (a, b) {
            return JSON.stringify(a) === JSON.stringify(b);
          },
          k$c = function (a) {
            a.ZGa.reportObserved();
            const b = [];
            a.Wia.forEach(([c, d], e) => {
              e = e.get();
              e != null && b.push({ oa: c, col: d, I: e });
            });
            return b;
          },
          m$c = function (a) {
            const b = a.Vy,
              c = a.xb,
              d = a.Xi,
              e = a.FL,
              f = a.Lvb,
              g = a.Dfa,
              h = a.R6,
              k = new l$c(d, c);
            return (l) =>
              E5(S5, {
                ...l,
                FL: e,
                xb: c,
                Xi: d,
                Vy: b,
                uOa: k,
                Lvb: f,
                Dfa: g,
                R6: h,
              });
          },
          C5 = (a, b) =>
            `${a.column.id}-${a.boundary}:${b.oa.id}-${b.boundary}`,
          H9c =
            ({ Ng: a, Q2: b, xb: c }) =>
            (d) =>
              (0, __c.H)(__c.Mac, { ...d, Ng: a, Q2: b, xb: c }),
          n$c = (a) =>
            (0, __c.H)(__c.tW, { orientation: "bidirectional", ...a }),
          o$c = class {
            get size() {
              return this.nAa;
            }
            get([a, b]) {
              return (a = this.bO.get(a)) ? a.get(b) : void 0;
            }
            has([a, b]) {
              a = this.bO.get(a);
              return a == null ? !1 : a.has(b);
            }
            set([a, b], c) {
              let d = this.bO.get(a);
              d == null && ((d = new Map()), this.bO.set(a, d));
              d.set(b, c);
              this.nAa++;
              return this;
            }
            clear() {
              this.bO.clear();
              this.nAa = 0;
            }
            delete([a, b]) {
              const c = this.bO.get(a);
              if (c == null || !c.delete(b)) return !1;
              this.nAa--;
              c.size === 0 && this.bO.delete(a);
              return !0;
            }
            forEach(a) {
              for (const [b, c] of this.bO)
                for (const [d, e] of c) a([b, d], e);
            }
            *[__c.fsc]() {
              for (const [a, b] of this.bO)
                for (const [c, d] of b) yield [[a, c], d];
            }
            constructor() {
              this.nAa = 0;
              this.bO = new Map();
            }
          },
          p$c = __webpack_require__(296713),
          q$c = p$c.Fragment,
          E5 = p$c.jsx,
          F5 = p$c.jsxs;
        var r$c = __webpack_require__,
          s$c = r$c(208463),
          G5 = r$c.n_x(s$c)();
        var I5 = __webpack_require__(270531).PA;
        var T5 = __webpack_require__(978109),
          U5 = T5.Component,
          b$c = T5.PureComponent,
          J5 = T5.useCallback,
          N5 = T5.useEffect,
          t$c = T5.useLayoutEffect,
          H5 = T5.useMemo,
          V5 = T5.useRef,
          u$c = T5.useState;
        var W5 = __webpack_require__(186901),
          v$c = W5.Es,
          P5 = W5.EW,
          O5 = W5.fm,
          R5 = W5.m3,
          Q5 = W5.mJ,
          w$c = W5.MN,
          x$c = W5.O8,
          X5 = W5.sH,
          Y5 = W5.XI;
        var Z5 = __webpack_require__(815703).F;
        var D9c = __webpack_require__(929846)._;
        var y$c = __webpack_require__(536618),
          z$c = y$c.Aj,
          $5 = y$c.iB,
          a6 = y$c.uP;
        var b6 = __webpack_require__(549056)._;
        var c6 = __webpack_require__(621369)._;
        var i$c = __webpack_require__(944552).createPortal;
        var A$c = class {
            static G(a) {
              M(a, { viewBox: X5.ref });
            }
            constructor() {
              this.viewBox =
                (A$c.G(this), __c.Er({ top: 0, left: 0, height: 0, width: 0 }));
              this.L3b = (a) => {
                this.viewBox.equals(a) || (this.viewBox = a);
              };
            }
          },
          B$c = I5((a) => {
            var b = a.sheet.direction === "rtl";
            b = { H2wykw: !b, UweldA: b };
            const c = V5(new A$c()),
              d = Y5(() => {
                if (a.mCa) {
                  var g = a.mCa.current;
                  g &&
                    c.current.L3b(
                      __c.Er({
                        top: g.scrollTop,
                        left: g.scrollLeft,
                        height: g.clientHeight,
                        width: g.clientWidth,
                      })
                    );
                }
              });
            N5(() => {
              d();
              a.mCa.current?.addEventListener("scroll", d);
              window?.addEventListener("resize", d);
              return () => {
                a.mCa.current?.removeEventListener("scroll", d);
                window?.removeEventListener("resize", d);
              };
            }, [a.mCa, d]);
            const e = H5(() => ({ get: () => c.current.viewBox }), []),
              f = H5(
                () => P5(() => zr(0, 0, a.sheet.width, a.sheet.height)),
                [a.sheet]
              );
            return F5("div", {
              className: G5("nMvVqA", b),
              children: [
                F5("div", {
                  ref: a.se,
                  className: "_0YOFPg",
                  children: [
                    E5(a.mv, { ...a, viewport: e, Wi: f }),
                    E5("div", {
                      className: G5("Gdl7fQ", b),
                      children: a.G0a?.get()?.map((g, h) => E5(g, {}, h)),
                    }),
                  ],
                }),
                a.onc === "visible" &&
                  F5(q$c, {
                    children: [
                      E5("div", {
                        className: G5("_32sKQw", b),
                        children: E5(a.szb, { ...a }),
                      }),
                      E5("div", {
                        className: G5("xdIsTQ", b),
                        children: E5(a.wzb, { ...a }),
                      }),
                      E5("div", {
                        className: G5("rsTRSA", b),
                        children: E5(a.uzb, { ...a }),
                      }),
                    ],
                  }),
              ],
            });
          }),
          C$c = I5((a) => {
            a = a.content;
            __c.w(a.type === "text2" || a.type === "text3");
            switch (a.type) {
              case "text2":
                return a.value.stream.da;
              case "text3":
                return __c.WB.snapshot(a.value).cells.da();
              default:
                throw new z(a);
            }
          });
        var D$c = class {
            static G(a) {
              M(a, { set: Y5.bound });
            }
            get(a) {
              return this.store.get(a);
            }
            set(a, b) {
              this.store.set(a, b);
            }
            fetch(a) {
              var b = this.store.get(a);
              if (b) return Promise.resolve(b);
              if ((b = this.tUa.get(a))) return b;
              b = E9c(this, a)
                .then(
                  Z5.wrap((c) => {
                    this.store.set(a, c);
                    return c;
                  })
                )
                .finally(Z5.wrap(() => this.tUa.delete(a)));
              this.tUa.set(a, b);
              return b;
            }
            constructor() {
              this.store = (D$c.G(this), new v$c());
              this.tUa = new Map();
            }
          },
          I9c = class extends D$c {
            constructor(a, b, c = []) {
              super();
              this.ig = a;
              this.ht = b;
              this.Cvb = new Map();
              c.forEach((d) => {
                this.Cvb.set(d.Zca, d);
              });
            }
          };
        var E$c = 1 / 13.334,
          G9c = D5(
            I5((a) => {
              var b = a.context;
              const c = a.value,
                d = a.onChange,
                e = b.attrs;
              b = b.container.column;
              __c.x(a.valueType === 3);
              const f = J5(
                  (m) => {
                    d?.(c, m.target.checked);
                  },
                  [d, c]
                ),
                g = e.fontSize ?? Ml.wc.fontSize,
                h = b.width;
              a = H5(() => {
                const m = 20 * g * E$c;
                return `${Math.round(m * Math.min(1, (h - __c.sV * 2) / m))}px`;
              }, [g, h]);
              b = H5(() => {
                var m = e.color ?? Ml.wc.color,
                  n = e.PE ?? Ml.wc.PE;
                const { h: p, s: q, Ha: r } = __c.Yv(m),
                  t = __c.Wv(new __c.Nv(p, q * 0.59, r * 0.69)).rs(),
                  u = __c.Wv(new __c.Nv(p, q * 0.68, r * 0.84)).rs(),
                  v = __c.hw(__c.bw(__c.Wv(m), 0.5));
                return {
                  U4a: m,
                  KDb: t,
                  V4a: u,
                  LDb: n !== "transparent" ? n : "#ffffff",
                  MDb: v,
                };
              }, [e]);
              const k = __c.Sw(),
                l = J5(
                  (m) => {
                    m.nativeEvent.cancelable && m.preventDefault();
                    m.stopPropagation();
                    Y5(() => {
                      d && d(c, !c);
                    })();
                  },
                  [d, c]
                );
              return E5("label", {
                className: G5("s5Xvtg", { _0YWo_Q: k, agLBbw: d == null }),
                onTouchEnd: l,
                children: F5("div", {
                  className: "nOL94A",
                  style: {
                    "--V8rdkw": a,
                    "--6kHV0A": b.U4a,
                    "--dhlyXQ": b.KDb,
                    "--pMrTCg": b.V4a,
                    "--EyYwbg": b.U4a,
                    "--3ZWdlg": b.V4a,
                    "--81jhOQ": b.LDb,
                    "--Cs3XTw": b.MDb,
                  },
                  children: [
                    E5("input", {
                      type: "checkbox",
                      checked: c,
                      onChange: Y5((m) => f(m)),
                      className: "p8DDOg",
                      hidden: !0,
                    }),
                    E5("span", {
                      "aria-hidden": !0,
                      className: G5("l_S_Ng", { iGjddQ: c }),
                      children: E5(F$c, {}),
                    }),
                  ],
                }),
              });
            })
          ),
          F$c = () =>
            E5("svg", {
              className: "_8CNofA",
              viewBox: "0 0 10 8",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              children: E5("path", {
                d: "M0.750977 4.5L3.25098 7L9.25098 1",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
              }),
            });
        var K9c = (a, b) =>
            __c.vUa((c, d) => {
              const e = c.content;
              c = c.context;
              if (e.value.stream.isEmpty)
                for (; d.lastChild; ) d.lastChild.remove();
              else
                ({ gj: c } = __c.hg(Ml, c.attrs)),
                  d.classList.add("IlUdwg"),
                  c === "wrap" &&
                    ((d = d.appendChild(document.createElement("div"))),
                    d.classList.add("dt4Dlg")),
                  a.render({
                    container: d,
                    text: e.value,
                    ra: void 0,
                    writingMode: 1,
                    Sc: "start",
                    Ag: G$c(e, c),
                    eb: b,
                  });
            }),
          G$c = $5(
            (a, b) => {
              if (b === "wrap") return [];
              a = a.value.stream.da.split("\n").map((c) => c.length + 1);
              a.pop();
              return a;
            },
            { equals: R5.structural }
          );
        var H$c,
          I$c,
          L9c,
          J$c = class extends b6 {
            constructor() {
              super(L9c);
              H$c();
            }
          };
        new ((() => {
          const a = (I$c = U5);
          class b extends a {
            static G(c) {
              M(c, { gj: P5 });
            }
            get gj() {
              return __c.hg(Ml, this.props.context.attrs).gj;
            }
            render() {
              var c = this.props.content;
              const d = this.props.context;
              if (c.value.isEmpty) return null;
              c = E5(this.props.Pk, {
                content: c,
                oa: d.container.oa,
                col: d.container.column,
                gj: this.gj,
              });
              return this.gj === "wrap"
                ? E5("div", { className: "dt4Dlg", children: c })
                : c;
            }
            constructor(...c) {
              super(...c);
              b.G(this);
            }
          }
          ({
            c: [L9c, H$c],
          } = c6(b, [], [yc], I$c));
        })(),
        J$c)();
        var K$c = __c.sV / 2,
          J9c =
            ({ Cla: a, xb: b }) =>
            (c) =>
              E5(L$c, { ...c, Cla: a, xb: b }),
          L$c = I5((a) => {
            const b = a.content,
              c = a.context,
              d = a.Cla,
              e = a.xb,
              f = c.container.container.config,
              g = { oa: c.container.oa, column: c.container.column },
              [h, k] = u$c(
                () => new Map(b.value.map((n) => [n, { width: 1, height: 1 }]))
              ),
              l = J5(
                (n, p) => {
                  const q = h.get(n);
                  (q != null && q.width === p.width && q.height === p.height) ||
                    k((r) => new Map(r).set(n, p));
                },
                [h]
              ),
              m = J5(
                (n, p) => __c.Lac([...h.values()], p, K$c, n, f, e),
                [h, f, e]
              );
            return E5("div", {
              className: "MAifoA",
              children: b.value.map((n, p) =>
                E5(
                  M$c,
                  {
                    fb: g,
                    url: n.embed.url,
                    lXb: (q) => l(n, q),
                    ita: m,
                    marginInlineStart: n === b.value.first() ? 0 : K$c,
                    marginInlineEnd: n === b.value.last() ? 0 : K$c,
                    Cla: d,
                  },
                  p
                )
              ),
            });
          }),
          M$c = I5((a) => {
            const b = a.url,
              c = a.fb,
              d = a.lXb,
              e = a.ita,
              f = a.marginInlineStart,
              g = a.marginInlineEnd,
              h = a.Cla,
              [k, l] = u$c(() => {
                const q = h.get(b);
                return q
                  ? {
                      status: "resolved",
                      url: q.url,
                      width: q.width,
                      height: q.height,
                    }
                  : { status: "ready" };
              });
            N5(() => {
              switch (k.status) {
                case "resolved":
                  d({ width: k.width ?? 1, height: k.height ?? 1 });
                  break;
                case "ready":
                  h.fetch(b)
                    .then(
                      Z5.wrap((q) => {
                        l({
                          status: "resolved",
                          url: q.url,
                          width: q.width,
                          height: q.height,
                        });
                        d({ width: q.width ?? 1, height: q.height ?? 1 });
                      })
                    )
                    .catch(
                      Z5.wrap(() => {
                        l({ status: "failed" });
                      })
                    );
                  break;
                case "failed":
                  break;
                default:
                  throw new z(k);
              }
            }, [h, b, k, d]);
            const m = H5(
              () =>
                k.status === "resolved" && k.width != null && k.height != null
                  ? { width: k.width, height: k.height }
                  : { width: 1, height: 1 },
              [k]
            );
            var n = H5(() => P5(() => e(c, m)), [c, m, e]);
            a = m.width * n.get();
            n = m.height * n.get();
            let p;
            switch (k.status) {
              case "resolved":
                p = k?.url
                  ? E5("img", { src: k.url, width: a, height: n })
                  : null;
                break;
              case "ready":
                p = E5(__c.XV, { mediaType: "embed", failed: !1 });
                break;
              case "failed":
                p = E5(__c.XV, { mediaType: "embed", failed: !0 });
                break;
              default:
                throw new z(k);
            }
            return E5("div", {
              className: "_2NGN_A",
              style: {
                marginInlineStart: f,
                marginInlineEnd: g,
                width: a,
                height: n,
              },
              children: p,
            });
          });
        var T9c = class {
          su({ size: a, scale: b, FQa: c }) {
            b = c ? Math.max(c, b) : b;
            return a === "large" ? __c.IW * b : __c.Asc * b;
          }
          constructor() {
            this.dSb = $5((a, b, c) => {
              c = c.get();
              const d = b.layout.dk.Uh(a);
              a = b.layout.dk.ei(a);
              return (
                c != null &&
                d.count() === (c.rows?.size || 0) &&
                a.count() === (c.columns?.size || 0)
              );
            });
            this.jVa = z$c((a) => new Set(a.get()?.columns || []), {
              equals: __c.Lq,
            });
            this.mVa = z$c((a) => new Set(a.get()?.rows || []), {
              equals: __c.Lq,
            });
            this.jPb = $5(
              (a, b, c) => {
                var { cells: d } = c.get() || {};
                if (!d) return new Set();
                var e = this.mVa(c);
                b = b.layout.dk.ei(a);
                if (e.size > 0) return new Set(b);
                c = this.jVa(c);
                e = new Set();
                for (const f of d) {
                  d = a.layout.cells.get(f.oa, f.column);
                  for (const g of B5(
                    d ? d.span.Xc : f.column,
                    d ? d.span.Ve : f.column,
                    b
                  ))
                    (c.size === 0 || c.has(g)) && e.add(g);
                }
                return e;
              },
              { equals: __c.Lq }
            );
            this.kPb = $5(
              (a, b, c) => {
                var { cells: d } = c.get() || {};
                if (!d) return new Set();
                var e = this.jVa(c);
                b = b.layout.dk.Uh(a);
                if (e.size > 0) return new Set(b);
                c = this.mVa(c);
                e = new Set();
                for (const f of d) {
                  d = a.layout.cells.get(f.oa, f.column);
                  for (const g of B5(
                    d ? d.span.Ec : f.oa,
                    d ? d.span.Nd : f.oa,
                    b
                  ))
                    (c.size === 0 || c.has(g)) && e.add(g);
                }
                return e;
              },
              { equals: __c.Lq }
            );
          }
        };
        var N$c,
          O$c,
          P$c,
          Q$c,
          R$c = parseInt("4px", 10) || 4,
          S$c = parseInt("0.5px", 10) || 0.5,
          T$c = parseInt("1px", 10) || 1,
          U$c = parseInt("0.5px", 10) || 0.5,
          V$c = parseInt("0.5px", 10) || 0.5,
          W$c = parseInt("1px", 10) || 1,
          X$c = parseInt("0.5px", 10) || 0.5,
          K5,
          Y$c = class extends b6 {
            constructor() {
              super(K5);
              N$c();
            }
          };
        new ((() => {
          const a = (O$c = U5);
          class b extends a {
            static G(c) {
              M(c, { yh: P5, $s: P5, dla: P5 });
            }
            get yh() {
              return this.props.sheet.direction === "rtl";
            }
            get $s() {
              const c = this.props.ru?.get();
              if (c != null && c.length !== 0) return new __c.dB(c);
            }
            get dla() {
              return this.props.zMa?.()?.get();
            }
            render() {
              return E5(__c.qx, {
                Fx: "light",
                light: "light",
                VE: "light",
                dark: "light",
                children: this.vEb,
              });
            }
            constructor(...c) {
              super(...c);
              this.onMouseMove =
                (K5.G(this),
                Y5((d) => {
                  const { onMouseMove: e, sheet: f, ae: g = 1 } = this.props;
                  e?.(d, f, "column", g);
                }));
              this.onMouseLeave = Y5((d) => {
                this.props.onMouseLeave?.(d);
              });
              this.onMouseDown = Y5((d) => {
                this.props.onMouseDown?.(d);
              });
              this.onTouchStart = Y5((d) => {
                this.props.onTouchStart?.(d);
              });
              this.dnb = (d, e, f) => {
                const {
                    sheet: g,
                    xb: h,
                    su: k,
                    vN: l,
                    sN: m,
                    tPb: n,
                    ae: p = 1,
                    Be: q = 1,
                  } = this.props,
                  r = { jNbTIg: !this.yh, gtA7Dw: this.yh };
                var t = f?.sticky
                  ? this.yh
                    ? { right: 0 }
                    : { left: 0 }
                  : void 0;
                t = f?.sticky ? this.dla ?? t : void 0;
                let u = 0;
                const v = h.layout.Fh.ei(g),
                  A = v.map((C) => {
                    if (
                      !(
                        (d && v.has(d) && v.qf(C, d) < 0) ||
                        (e && v.has(e) && v.qf(C, e) > 0)
                      )
                    ) {
                      var D = h.sb.Ba(g, C);
                      if (D != null) {
                        var I = n?.get()?.get(C);
                        u += C.width;
                        return E5(
                          Z$c,
                          {
                            col: C,
                            label:
                              I?.variant === "icon-only"
                                ? void 0
                                : __c.xp(g.Hx(C)),
                            wb: I?.icon,
                            Yc: I?.Yc,
                            i7: I?.cursor,
                            qb: I?.qb,
                            su: k,
                            vN: l,
                            sN: m,
                            ae: p,
                            Be: q,
                            start: D,
                          },
                          C.id
                        );
                      }
                    }
                  }),
                  B = this.yh ? { right: u * p } : { left: u * p };
                return F5("div", {
                  style: { height: k(q), width: u * p, ...t },
                  className: G5("Vt2_4w", r, { Tn3nUw: f?.sticky }),
                  onMouseMove: this.onMouseMove,
                  onMouseLeave: this.onMouseLeave,
                  children: [
                    A,
                    f?.sticky &&
                      E5("div", {
                        style: { width: R$c * p, ...B },
                        className: G5("HBvlug", "ru3tFQ", r),
                      }),
                  ],
                });
              };
              this.vEb = (d) => {
                var e = this.props.sheet;
                const f = this.props.xb,
                  g = f.layout.Fh.NY(e),
                  h = { jNbTIg: !this.yh, gtA7Dw: this.yh };
                e = f.layout.Fh.ei(e);
                return F5("div", {
                  ref: this.$s?.Ql,
                  onMouseDown: this.onMouseDown,
                  onTouchStart: this.onTouchStart,
                  className: G5("xhBZaw", h, d.className),
                  children: [
                    g && this.dnb(void 0, g, { sticky: !0 }),
                    this.dnb(g && e.has(g) ? e.next(g) : void 0),
                  ],
                });
              };
            }
          }
          ({
            c: [K5, N$c],
          } = c6(b, [], [yc], O$c));
        })(),
        Y$c)();
        var L5,
          $$c = class extends b6 {
            constructor() {
              super(L5);
              P$c();
            }
          };
        new ((() => {
          const a = (Q$c = U5);
          class b extends a {
            static G(c) {
              M(c, { yh: P5, $s: P5, dla: P5 });
            }
            get yh() {
              return this.props.sheet.direction === "rtl";
            }
            get $s() {
              const c = this.props.ru?.get();
              if (c != null && c.length !== 0) return new __c.dB(c);
            }
            get dla() {
              return this.props.zMa?.()?.get();
            }
            render() {
              return E5(__c.qx, {
                Fx: "light",
                light: "light",
                VE: "light",
                dark: "light",
                children: this.b2b,
              });
            }
            constructor(...c) {
              super(...c);
              this.onMouseMove =
                (L5.G(this),
                Y5((d) => {
                  const { onMouseMove: e, sheet: f, Be: g = 1 } = this.props;
                  e?.(d, f, "row", g);
                }));
              this.onMouseLeave = Y5((d) => {
                this.props.onMouseLeave?.(d);
              });
              this.onMouseDown = Y5((d) => {
                this.props.onMouseDown?.(d);
              });
              this.onTouchStart = Y5((d) => {
                this.props.onTouchStart?.(d);
              });
              this.inb = (d, e, f) => {
                const {
                    sheet: g,
                    xb: h,
                    su: k,
                    vN: l,
                    sN: m,
                    tPb: n,
                    ae: p = 1,
                    Be: q = 1,
                  } = this.props,
                  r = { jNbTIg: !this.yh, gtA7Dw: this.yh };
                var t = f?.sticky ? { top: 0 } : void 0;
                t = f?.sticky ? this.dla ?? t : void 0;
                let u = 0;
                const v = h.layout.Fh.Uh(g),
                  A = v.map((B) => {
                    if (
                      !(
                        (d && v.has(d) && v.qf(B, d) < 0) ||
                        (e && v.has(e) && v.qf(B, e) > 0)
                      )
                    ) {
                      var C = h.sb.ta(g, B);
                      if (C != null) {
                        var D = n?.get()?.get(B);
                        u += B.height;
                        var I =
                          D?.variant === "icon-only"
                            ? void 0
                            : `${g.Oy(B) + 1}`;
                        return E5(
                          aad,
                          {
                            oa: B,
                            label: I,
                            wb: D?.icon,
                            Yc: D?.Yc,
                            i7: D?.cursor,
                            qb: D?.qb,
                            vN: l,
                            sN: m,
                            su: k,
                            ae: p,
                            Be: q,
                            start: C,
                          },
                          B.id
                        );
                      }
                    }
                  });
                return F5("div", {
                  style: { height: u * q, width: k(p), ...t },
                  className: G5("_93roJg", r, { Tn3nUw: f?.sticky }),
                  onMouseMove: this.onMouseMove,
                  onMouseLeave: this.onMouseLeave,
                  children: [
                    A,
                    f?.sticky &&
                      E5("div", {
                        style: { height: R$c * q },
                        className: G5("HBvlug", "koz2Hg"),
                      }),
                  ],
                });
              };
              this.b2b = (d) => {
                var e = this.props.sheet;
                const f = this.props.xb,
                  g = f.layout.Fh.OY(e),
                  h = { jNbTIg: !this.yh, gtA7Dw: this.yh };
                e = f.layout.Fh.Uh(e);
                return F5("div", {
                  ref: this.$s?.Ql,
                  onMouseDown: this.onMouseDown,
                  onTouchStart: this.onTouchStart,
                  className: G5("An9VeA", h, d.className),
                  children: [
                    g && this.inb(void 0, g, { sticky: !0 }),
                    this.inb(g && e.has(g) ? e.next(g) : void 0),
                  ],
                });
              };
            }
          }
          ({
            c: [L5, P$c],
          } = c6(b, [], [yc], Q$c));
        })(),
        $$c)();
        var Z$c = I5((a) => {
            const b = a.label,
              c = a.wb,
              d = a.Yc,
              e = a.i7,
              f = a.qb,
              g = a.col,
              h = a.vN,
              k = a.sN,
              l = a.su,
              m = a.ae,
              n = a.Be,
              p = l(n),
              q = a6(() => h(g)),
              r = a6(() => k(g));
            return E5("div", {
              className: G5("_83Rssw", "d2uLIA", O9c(q), Q9c(r)),
              style: {
                width: g.width * m,
                height: p,
                borderInlineWidth: `${S$c * m}px`,
                borderBlockStartWidth: r === "none" ? `${T$c * m}px` : void 0,
                borderBlockEndWidth: `${U$c * m}px`,
                transform: `translateX(${a.start * m}px)`,
              },
              children: E5(P9c, {
                label: b,
                wb: c,
                Yc: d,
                i7: e,
                qb: f,
                width: g.width,
                height: l(1),
                scale: n,
                p5a: q,
              }),
            });
          }),
          aad = I5((a) => {
            const b = a.label,
              c = a.wb,
              d = a.Yc,
              e = a.i7,
              f = a.qb,
              g = a.oa,
              h = a.su,
              k = a.vN,
              l = a.sN,
              m = a.ae,
              n = a.Be,
              p = h(m),
              q = a6(() => k(g)),
              r = a6(() => l(g));
            return E5("div", {
              className: G5("_83Rssw", "JhBzyw", O9c(q), Q9c(r)),
              style: {
                width: p,
                height: g.height * n,
                borderBlockWidth: `${V$c * n}px`,
                borderInlineStartWidth: r === "none" ? `${W$c * n}px` : void 0,
                borderInlineEndWidth: `${X$c * n}px`,
                transform: `translateY(${a.start * n}px)`,
              },
              children: E5(P9c, {
                label: b,
                wb: c,
                Yc: d,
                i7: e,
                qb: f,
                width: h(1),
                height: g.height,
                scale: m,
                p5a: q,
              }),
            });
          });
        var bad =
          '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><circle stroke="currentColor" cx="6" cy="6" r="5.5"/></svg>';
        var cad =
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle stroke="currentColor" cx="12" cy="12" r="9.25" stroke-width="1.5"/></svg>';
        var R9c = __c.XU({ qs: bad, medium: cad });
        var dad,
          ead,
          M5,
          fad = class extends b6 {
            constructor() {
              super(M5);
              dad();
            }
          };
        new ((() => {
          const a = (ead = U5);
          class b extends a {
            static G(c) {
              M(c, { ph: P5.struct });
            }
            render() {
              const c = this.props.element;
              return E5(this.props.mv, {
                sheet: c.C.config,
                container: c,
                Wi: this.Wi,
                Ioa: "visible",
                ru: this.props.ru,
                Ty: this.props.Ty,
                mA: this.props.mA,
                pA: this.props.pA,
                ga: this.props.ga,
                ph: this.ph,
                Pk: this.props.Pk,
                uQ: void 0,
              });
            }
            get ph() {
              return __c.xq(this.props.element.C.Da, this.props.Rf);
            }
            constructor(...c) {
              super(...c);
              this.Wi =
                (M5.G(this),
                P5(() => {
                  const d = this.props.element.C.config;
                  return zr(0, 0, d.width, d.height);
                }));
            }
          }
          ({
            c: [M5, dad],
          } = c6(b, [], [yc], ead));
        })(),
        fad)();
        var gad = class {
          constructor() {
            this.Wza = new WeakMap();
            this.gOb = (a) => this.Wza.get(a);
            this.tqb = (a, b) => {
              this.Wza.set(a, b);
            };
            this.XDb = (a, b) => {
              const c = this.Wza.get(a);
              c && c.ha === b.ha && c.$b === b.$b && this.Wza.delete(a);
            };
          }
        };
        var had = parseInt("4px", 10) || 4,
          iad = I5(
            ({ sheet: a, xb: b, Wi: c, ga: d, range: e, IC: f, JC: g }) => {
              if (e != null && (f || g)) {
                d = d?.get() ?? 1;
                c = c.get();
                var h = a.direction === "rtl",
                  k = { ZJ0G6w: !h, dOI_jA: h };
                a = iv(
                  b.sb,
                  a,
                  { oa: e.Ec, column: e.Xc },
                  { oa: e.Nd, column: e.Ve }
                )?.ub();
                if (a != null) {
                  if (f && g)
                    return E5("div", {
                      style: {
                        top: (a.top + a.height) * d,
                        width: a.width * d,
                        height: had * d,
                      },
                      className: G5("aX8dhQ", "VGcLng"),
                    });
                  if (f)
                    return (
                      (f = a.left + a.width),
                      E5("div", {
                        style: {
                          width: had * d,
                          height: c.height * d,
                          ...(h ? { right: f * d } : { left: f * d }),
                        },
                        className: G5("aX8dhQ", "gl1RPg", k),
                      })
                    );
                  if (g)
                    return E5("div", {
                      style: {
                        top: (a.top + a.height) * d,
                        width: c.width * d,
                        height: had * d,
                      },
                      className: G5("aX8dhQ", "VGcLng"),
                    });
                }
              }
            }
          );
        var d6 = ({ sheet: a, xb: b, range: c, Wi: d, ga: e, children: f }) => {
            const g = __c.yy();
            W9c({ sheet: a, xb: b, Wi: d, ga: e, range: c, se: g });
            return E5("div", {
              ref: g,
              className: G5(
                "nstn2A",
                a.direction === "rtl" ? "NgnL2Q" : "f8jAGQ"
              ),
              children: f,
            });
          },
          jad = ({ sheet: a, xb: b, range: c, Wi: d, ga: e, children: f }) => {
            const g = __c.yy();
            W9c({ sheet: a, xb: b, Wi: d, ga: e, range: c, se: g });
            a = a.direction === "rtl" ? "NgnL2Q" : "f8jAGQ";
            return E5("div", {
              className: G5("nstn2A", a, "_9sodyg"),
              children: E5("div", {
                ref: g,
                className: G5("nstn2A", a),
                children: f,
              }),
            });
          };
        var Y9c = I5(({ sheet: a, children: b, LK: c }) => {
            const d = J5(
                (f) => {
                  c.sWa(a, f);
                },
                [c, a]
              ),
              e = J5(
                (f) => {
                  f != null ? c.MK.set(a, f) : (c.MK.delete(a), c.z0.delete(a));
                },
                [c, a]
              );
            return E5(n$c, {
              direction: a.config.direction === "rtl" ? "rtl" : "ltr",
              onScroll: d,
              Qu: e,
              children: b,
            });
          }),
          X9c = class {
            sWa(a, b) {
              this.onScroll && this.onScroll(a);
              this.z0.set(a, b);
            }
            constructor(a) {
              this.onScroll = a;
              this.MK = new WeakMap();
              this.z0 = X5.map(new Map(), { deep: !1 });
              this.scrollTo = Y5((b, c) => {
                if ((b = this.MK.get(b))) {
                  const d = {};
                  c.left != null && (d.left = Math.floor(c.left));
                  c.top != null && (d.top = Math.floor(c.top));
                  b.scrollTo(d);
                }
              });
            }
          };
        var c$c = I5((a) => {
          const b = a.item,
            c = a.ru,
            d = a.Ty,
            e = a.ng,
            f = a.measureRef,
            g = a.ga,
            h = a.ydb,
            k = a.$b,
            l = a.mA,
            m = a.pA,
            n = a.mv,
            p = a.iW,
            q = a.Pk,
            r = a.Rf,
            t = a.xb,
            u = a.LK;
          a = H5(() => __c.xq(b.Da, r), [b, r]);
          const v = H5(
              () =>
                P5(() => {
                  const N = b.config;
                  return zr(0, 0, N.width, N.height);
                }),
              [b]
            ),
            A = J5(() => {
              const N = __c.bz(b.config),
                Q = g.get();
              return {
                width: Math.min(N.width * Q, k.width),
                height: k.fj ? Math.min(N.height * Q, k.fj) : N.height * Q,
              };
            }, [b, g, k]),
            B = H5(
              () =>
                I5(({ sheet: N, range: Q, IC: S, JC: R }) =>
                  E5(d6, {
                    sheet: N,
                    xb: t,
                    range: Q,
                    Wi: v,
                    ga: g,
                    children: E5(iad, {
                      sheet: N,
                      xb: t,
                      Wi: v,
                      ga: g,
                      range: Q,
                      IC: S,
                      JC: R,
                    }),
                  })
                ),
              [g, v, t]
            ),
            C = H5(
              () =>
                P5(() => {
                  const N = g.get(),
                    { width: Q, height: S } = A();
                  var R = u.z0.get(b);
                  if (R?.Mp) {
                    const T = R.scroll;
                    R = R.offset;
                    return zr(
                      T.left / N,
                      T.top / N,
                      (T.left + R.width) / N,
                      (T.top + R.height) / N
                    );
                  }
                  return zr(0, 0, Q / N, S / N);
                }),
              [b, u, g, A]
            );
          N5(
            () =>
              O5(() => {
                const N = b.config.view.freeze.wM
                  ? b.config.layout.Oe.get(b.config.view.freeze.wM)
                  : void 0;
                if (N != null) {
                  var { width: Q } = A();
                  b.config.Ba(N) + N.width > Q
                    ? a$c(u, b, "horizontal")
                    : $9c(u, b, "horizontal");
                }
              }),
            [b, u, A]
          );
          N5(
            () =>
              O5(() => {
                const N = b.config.view.freeze.jP
                  ? b.config.layout.Re.get(b.config.view.freeze.jP)
                  : void 0;
                if (N != null) {
                  var { height: Q } = A();
                  b.config.ta(N) + N.height > Q
                    ? a$c(u, b, "vertical")
                    : $9c(u, b, "vertical");
                }
              }),
            [b, u, A]
          );
          const { width: D, height: I } = A(),
            J = __c.bz(b.config),
            L = g.get();
          return E5("div", {
            ref: f,
            className: "E8r86A",
            style: { width: D, height: I },
            children: E5(p, {
              sheet: b,
              children: E5("div", {
                ref: h,
                className: "cXTiJA",
                style: { width: J.width * L, height: J.height * L },
                children: E5("div", {
                  className: "W1ir5A",
                  children: E5(n, {
                    container: e.Hl(b),
                    sheet: b.config,
                    Wi: v,
                    Ioa: "visible",
                    ru: c,
                    Ty: d,
                    ga: g,
                    viewport: C,
                    mA: l,
                    pA: m,
                    ph: a,
                    Pk: q,
                    uQ: B,
                  }),
                }),
              }),
            }),
          });
        });
        var kad = I5(({ page: a, xb: b, range: c, tK: d }) => {
          var e =
            c != null &&
            c.Xc != null &&
            c.Ec != null &&
            c.Ve != null &&
            c.Nd != null
              ? iv(
                  b.sb,
                  a.sheet,
                  { oa: c.Ec, column: c.Xc },
                  { oa: c.Nd, column: c.Ve }
                )
              : void 0;
          return E5("div", {
            className: "Gi9pfA",
            children: a.elements.map((f, g) =>
              e == null ? d(f, g) : __c.Cr(__c.Er(f)).zu(e) && d(f, g)
            ),
          });
        });
        var lad = new __c.tv(),
          mad = (a) => __c.IW * a,
          nad = () => "primary-default",
          oad = () => "none",
          e$c = I5(
            ({
              container: a,
              ru: b,
              Ty: c,
              mA: d,
              pA: e,
              Hfa: f,
              ga: g,
              viewport: h,
              xb: k,
              A4b: l,
              mv: m,
              Pk: n,
              tK: p,
              Tya: q,
              xdc: r,
              Nbc: t,
              Mbc: u,
            }) => {
              const v = a.page,
                A = H5(
                  () =>
                    P5(() => {
                      {
                        var C = k.sb;
                        var D = v.sheet,
                          I = C.Gt.dk.Uh(D),
                          J = C.Gt.dk.ei(D);
                        const L = I.first(),
                          N = J.first();
                        I = I.last();
                        J = J.last();
                        C =
                          L && N && I && J
                            ? iv(
                                C,
                                D,
                                { oa: L, column: N },
                                { oa: I, column: J }
                              )
                            : void 0;
                      }
                      return C ?? zr(0, 0, 0, 0);
                    }),
                  [v, k]
                ),
                B = H5(
                  () =>
                    I5(({ sheet: C, range: D, IC: I, JC: J }) =>
                      F5(q$c, {
                        children: [
                          E5(d6, {
                            sheet: v.sheet,
                            xb: k,
                            range: D,
                            Wi: A,
                            ga: g,
                            children: E5(iad, {
                              sheet: C,
                              xb: k,
                              Wi: A,
                              ga: g,
                              range: D,
                              IC: I,
                              JC: J,
                            }),
                          }),
                          F5(jad, {
                            sheet: v.sheet,
                            xb: k,
                            range: D,
                            Wi: A,
                            ga: g,
                            children: [
                              r && E5(r, {}),
                              p && E5(kad, { page: v, xb: k, tK: p, range: D }),
                              u && E5(u, {}),
                              q && q(),
                            ],
                          }),
                          t &&
                            D &&
                            E5(d6, {
                              sheet: v.sheet,
                              xb: k,
                              range: D,
                              Wi: A,
                              ga: g,
                              children: E5(t, { range: D }),
                            }),
                        ],
                      })
                    ),
                  [v, k, A, g, r, p, u, q, t]
                );
              return l
                ? E5(pad, {
                    container: a,
                    Wi: A,
                    viewport: h,
                    ga: g,
                    ru: b,
                    Ty: c,
                    mA: d,
                    pA: e,
                    mv: m,
                    Pk: n,
                    uQ: B,
                    xb: k,
                  })
                : E5(m, {
                    sheet: v.sheet,
                    container: a,
                    Wi: A,
                    Ioa: "hidden",
                    ru: b,
                    Ty: c,
                    mA: d,
                    pA: e,
                    Hfa: f,
                    ga: g,
                    viewport: h,
                    Pk: n,
                    uQ: B,
                  });
            }
          ),
          pad = I5((a) => {
            const b = a.container,
              c = a.Wi,
              d = a.ga,
              e = a.viewport,
              f = a.ru,
              g = a.Ty,
              h = a.mA,
              k = a.pA,
              l = a.mv,
              m = a.Pk,
              n = a.uQ;
            a = a.xb;
            const p = b.page,
              q = p.sheet.direction === "rtl",
              r = V5(null),
              t = V5(null),
              u = V5(null);
            N5(() => {
              const D = e6({
                sheet: p.sheet,
                EAa: !0,
                FAa: !0,
                ga: d,
                viewport: e,
              });
              return Q5(
                () => D?.get(),
                (I) => {
                  const J = r.current;
                  if (I && J) {
                    var L = p.sheet.direction === "rtl";
                    J.style.position = I.position ?? "sticky";
                    J.style.top = I.top ?? "0px";
                    L
                      ? (J.style.right = I.right ?? "0px")
                      : (J.style.left = I.left ?? "0px");
                    J.style.transform = I.transform ?? "";
                  }
                }
              );
            }, [p.sheet, d, e]);
            N5(() => {
              const D = e6({
                sheet: p.sheet,
                EAa: !1,
                FAa: !0,
                ga: d,
                viewport: e,
              });
              return Q5(
                () => D?.get(),
                (I) => {
                  const J = u.current;
                  I &&
                    J &&
                    ((J.style.position = I.position ?? "sticky"),
                    (J.style.top = I.top ?? "0px"),
                    (J.style.transform = I.transform ?? ""));
                }
              );
            }, [p.sheet, d, e]);
            N5(() => {
              const D = e6({
                sheet: p.sheet,
                EAa: !0,
                FAa: !1,
                ga: d,
                viewport: e,
              });
              return Q5(
                () => D?.get(),
                (I) => {
                  const J = t.current;
                  if (I && J) {
                    var L = p.sheet.direction === "rtl";
                    J.style.position = I.position ?? "sticky";
                    L
                      ? (J.style.right = I.right ?? "0px")
                      : (J.style.left = I.left ?? "0px");
                    J.style.transform = I.transform ?? "";
                  }
                }
              );
            }, [p.sheet, d, e]);
            const v = J5(
                (D, I, J) =>
                  e6({ sheet: D, EAa: I, FAa: J, ga: d, viewport: e }),
                [d, e]
              ),
              A = H5(
                () => (v ? () => v(p.sheet, !0, !1) : void 0),
                [v, p.sheet]
              ),
              B = H5(
                () => (v ? () => v(p.sheet, !1, !0) : void 0),
                [v, p.sheet]
              ),
              C = d?.get() ?? 1;
            return F5("div", {
              className: G5("OsKKIQ", "cbOp6Q"),
              children: [
                E5("div", {
                  className: "VDFv_A",
                  children: E5(l, {
                    sheet: p.sheet,
                    container: b,
                    Wi: c,
                    Ioa: "hidden",
                    ru: f,
                    Ty: g,
                    mA: h,
                    pA: k,
                    Hfa: v,
                    ga: d,
                    viewport: e,
                    Pk: m,
                    uQ: n,
                  }),
                }),
                E5("div", {
                  ref: r,
                  className: "_688KWg",
                  children: E5(S9c, { yh: q, dcb: !1, su: mad, scale: C }),
                }),
                E5("div", {
                  ref: u,
                  className: "m0cT1w",
                  children: E5(K5, {
                    sheet: p.sheet,
                    ae: C,
                    Be: C,
                    su: mad,
                    vN: nad,
                    sN: oad,
                    WJ: lad,
                    zMa: A,
                    xb: a,
                  }),
                }),
                E5("div", {
                  ref: t,
                  className: "zm537g",
                  children: E5(L5, {
                    sheet: p.sheet,
                    ae: C,
                    Be: C,
                    su: mad,
                    vN: nad,
                    sN: oad,
                    WJ: lad,
                    zMa: B,
                    xb: a,
                  }),
                }),
              ],
            });
          }),
          e6 = ({ sheet: a, EAa: b, FAa: c, ga: d, viewport: e }) =>
            P5(() => {
              var f = e?.get().ub();
              const g = d?.get() ?? 1;
              if (!f) return {};
              const h = {};
              f = new fr(f.left, f.top);
              const k = a.direction === "rtl";
              h.position = "relative";
              c && (h.top = "0px");
              b && (k ? (h.right = "0px") : (h.left = "0px"));
              h.transform = `translate(${b ? f.x * g : 0}px, ${
                c ? f.y * g : 0
              }px)`;
              return h;
            });
        var l$c = class {
            constructor(a, b) {
              this.Xi = a;
              this.xb = b;
              this.uDb = __c.sV;
              this.ENb = $5((c, d, e, f) => {
                e = e.get();
                const g = new WeakMap();
                for (let p = 0; p < e.length; p++) {
                  var h = e[p],
                    k = this.tNb(c, d, h);
                  if (!k) continue;
                  switch (k) {
                    case "start":
                    case "justify":
                      var l = e[p + 1];
                      if (l == null || !SE(c, this.xb, d, l)) continue;
                      break;
                    case "center":
                      l = e[p + 1];
                      if (l == null || !SE(c, this.xb, d, l)) continue;
                      l = e[p - 1];
                      if (l == null || !SE(c, this.xb, d, l)) continue;
                      break;
                    case "end":
                      l = e[p - 1];
                      if (l == null || !SE(c, this.xb, d, l)) continue;
                      break;
                    default:
                      throw new z(k);
                  }
                  l = f(d, h);
                  if (!l) continue;
                  var m = l.width + (k === "center" ? 0 : this.uDb);
                  if (h.width > m) continue;
                  switch (k) {
                    case "start":
                    case "justify":
                      k = this.xb.sb.Ba(c, h);
                      if (k == null) continue;
                      l = k + m;
                      break;
                    case "center":
                      k = this.xb.sb.Ba(c, h);
                      if (k == null) continue;
                      l = k + h.width / 2;
                      k = l - m / 2;
                      l += m / 2;
                      break;
                    case "end":
                      k = this.xb.sb.Ba(c, h);
                      if (k == null) continue;
                      l = k + h.width;
                      k = l - m;
                      break;
                    default:
                      throw new z(k);
                  }
                  for (m = e.indexOf(h); m >= 0; m--) {
                    var n = e[m];
                    const q = this.xb.sb.Ba(c, n),
                      r = m - 1 < 0 || SE(c, this.xb, d, e[m - 1]);
                    if (
                      (n === h || SE(c, this.xb, d, n)) &&
                      q != null &&
                      k < q &&
                      q < l &&
                      r
                    )
                      g.set(n, 1);
                    else break;
                  }
                  for (h = e.indexOf(h) + 1; h < e.length; h++)
                    if (
                      ((m = e[h]),
                      (n = this.xb.sb.Ba(c, m)),
                      SE(c, this.xb, d, m) && n != null && k < n && n < l)
                    )
                      g.set(m, 1);
                    else break;
                }
                return g;
              });
              this.tNb = (c, d, e) => {
                const f = c.layout.cells.get(d, e);
                if (
                  f &&
                  (f.ref.content.ref || f.ref.Ja.ref) &&
                  f.span.Ec === f.span.Nd &&
                  f.span.Xc === f.span.Ve
                ) {
                  var g = this.Xi.Hn(c, d, e);
                  c = this.Xi.xfa(c, d, e, qad);
                  var { gj: h, textAlign: k } = __c.hg(Ml, c);
                  if (h === "overflow")
                    return __c.zUa(
                      k,
                      f.ref.content.ref?.type,
                      f.ref.Ja.ref?.type,
                      g ? () => g.Gl.type : void 0
                    );
                }
              };
            }
          },
          qad = __c.Tf({ gj: void 0, textAlign: void 0 });
        var rad = I5(function (a) {
          const b = a.sheet;
          var c = a.xb,
            d = a.b2;
          const e = a.Q$b,
            f = a.ga,
            g = a.uOa,
            h = a.gNb,
            k = a.overflow,
            l = a.Wi,
            m = __c.yy();
          t$c(
            () =>
              O5(() => {
                const v = y(m.current),
                  A = f?.get() ?? 1,
                  { width: B, height: C } = l.get();
                v.style.width = `${B * A}px`;
                v.style.height = `${C * A}px`;
              }),
            [m, f, l]
          );
          const n = J5((v) => g.ENb(b, v, e, h), [g, b, e, h]);
          a = J5((v, A) => n(v)?.get(A) ?? 0, [n]);
          const p = c.layout.dk.Uh(b),
            q = c.layout.dk.ei(b),
            r = c.layout.Fh.Uh(b);
          c = c.layout.Fh.ei(b);
          d = B9c(b, p, q, r, c, d, e, a);
          const { width: t, height: u } = l.get();
          c = b.direction === "rtl";
          return E5("svg", {
            ref: m,
            role: "presentation",
            className: G5("c6a1eQ", {
              H_CtIQ: !c,
              _8_56PQ: c,
              _3NnFzw: k === "visible",
              JMH1ng: k === "hidden",
            }),
            viewBox: `0 0 ${t} ${u}`,
            strokeLinecap: "butt",
            strokeLinejoin: "miter",
            children: d.map(({ lines: v, color: A, weight: B, uo: C, vo: D }) =>
              E5(
                "path",
                {
                  stroke: A,
                  strokeDasharray: C,
                  strokeDashoffset: D,
                  strokeWidth: B,
                  d: v
                    .map(
                      ({ p1: I, p2: J }) => `M ${I.x} ${I.y} L ${J.x} ${J.y}`
                    )
                    .join(" "),
                },
                `${A}-${B}-${C}-${D}`
              )
            ),
          });
        });
        var sad,
          tad,
          uad,
          vad,
          wad,
          xad,
          zad = class extends U5 {
            render() {
              const { Psa: a, Dfa: b, ...c } = this.props,
                d = this.props.sheet;
              return F5("div", {
                ref: this.Tqb,
                className: G5(
                  "ZTz_iA",
                  d.direction === "ltr" ? "TA4X7w" : "WvuqMw"
                ),
                children: [
                  a?.A3a &&
                    E5(f6, {
                      ...c,
                      sheet: d,
                      range: a.A3a.range,
                      IC: !0,
                      JC: !0,
                      className: "_0C8M3w",
                      Dy: this.Dy,
                    }),
                  a?.Vvb &&
                    E5(f6, {
                      ...c,
                      sheet: d,
                      range: a.Vvb.range,
                      IC: !1,
                      JC: !0,
                      className: "_7n44yg",
                      Dy: this.Dy,
                    }),
                  a?.gcb &&
                    E5(f6, {
                      ...c,
                      sheet: d,
                      range: a.gcb.range,
                      IC: !0,
                      JC: !1,
                      className: "fF5r6w",
                      Dy: this.Dy,
                    }),
                  a?.Dub &&
                    E5(f6, {
                      ...c,
                      sheet: d,
                      range: a.Dub.range,
                      IC: !1,
                      JC: !1,
                      className: "llILYw",
                      Dy: this.Dy,
                    }),
                  E5(this.Yyb, {}),
                ],
              });
            }
            componentDidMount() {
              const a = O5(() => {
                var b = this.props,
                  c = b.ga;
                b = b.Wi;
                const d = this.Tqb.current;
                if (d) {
                  c = c ? c.get() : 1;
                  const { width: e, height: f } = b.get();
                  d.style.width = `${e * c}px`;
                  d.style.height = `${f * c}px`;
                }
              });
              __c.pc(this, [a]);
            }
            constructor(...a) {
              super(...a);
              this.Tqb = xy();
              this.Dy = new yad();
              this.Yyb = I5(() => {
                const b = this.props.Dfa;
                var c = this.props.R6,
                  d = this.props.Vy;
                const e = this.props.container,
                  f = this.props.sheet;
                var g = this.props.xb,
                  h = this.props.ga;
                const k = f.layout.rows.first(),
                  l = f.layout.cols.first();
                var m = H5(() => k && l && b?.(e, f, k, l), [b, e, f, k, l]);
                if (!b || !k || !l) return null;
                m = m?.get();
                if (!m) return null;
                h = h.get();
                const n = g.sb.ta(f, k);
                g = g.sb.Ba(f, l);
                if (n == null || g == null) return null;
                const p = c?.();
                c = p?.fontSize ? p.fontSize * h : void 0;
                d = p?.fontFamily ? d?.M9(p.fontFamily) : void 0;
                return E5("div", {
                  className: "_6eq__A",
                  style: {
                    top: n * h + h,
                    left: g * h + h,
                    height: k.height * h - h * 2,
                    paddingLeft: `${__c.sV * h}px`,
                    fontSize: c,
                    fontFamily: d,
                  },
                  children: m,
                });
              });
            }
          };
        ({
          c: [xad, sad],
        } = c6(zad, [], [yc], U5));
        sad();
        var f6,
          Aad = class extends b6 {
            constructor() {
              super(f6);
              tad();
            }
          };
        new ((() => {
          const a = (uad = U5);
          class b extends a {
            static G(c) {
              M(c, { KWa: P5, bounds: P5 });
            }
            get KWa() {
              const c = this.props.viewport,
                d = this.props.IC,
                e = this.props.JC;
              return c == null || (!d && !e)
                ? c
                : P5(() => {
                    const f = c.get().ub();
                    return __c.Er({
                      top: e ? 0 : f.top,
                      left: d ? 0 : f.left,
                      width: f.width,
                      height: f.height,
                    });
                  });
            }
            render() {
              const c = this.props.sheet,
                d = this.props.Wi,
                e = this.props.container,
                f = this.props.range,
                g = this.props.uQ,
                h = this.props.IC,
                k = this.props.JC;
              return F5("div", {
                ref: this.ISa,
                className: G5("i0YQww", this.props.className),
                children: [
                  E5("div", {
                    ref: this.$kb,
                    className: "vUKoKg",
                    children: E5("div", {
                      ref: this.alb,
                      children: E5(g6, {
                        sheet: c,
                        container: e,
                        Wi: d,
                        bounds: f,
                        ru: this.props.ru,
                        Ty: this.props.Ty,
                        FL: this.props.FL,
                        Pk: this.props.Pk,
                        hda: this.props.hda,
                        xb: this.props.xb,
                        ga: this.props.ga,
                        b2: this.b2,
                        Ima: this.Ima,
                        R4: this.R4,
                        R6: this.props.R6,
                        Dy: this.props.Dy,
                      }),
                    }),
                  }),
                  E5(this.zDa, {}),
                  g && E5(g, { sheet: c, range: f, IC: h, JC: k }),
                ],
              });
            }
            componentDidMount() {
              const c = O5(() => {
                  var k = this.props,
                    l = k.ga,
                    m = k.sheet,
                    n = k.Wi,
                    p = k.xb,
                    q = this.ISa.current;
                  const r = this.$kb.current;
                  k = this.alb.current;
                  var t = this.bounds,
                    u = t.Xc;
                  const v = t.Ve,
                    A = t.Ec;
                  t = t.Nd;
                  l = l ? l.get() : 1;
                  const { width: B, height: C } = n.get();
                  p = (n =
                    A && u && t && v
                      ? iv(
                          p.sb,
                          m,
                          { oa: A, column: u },
                          { oa: t, column: v }
                        )?.ub()
                      : void 0)
                    ? n.width
                    : B;
                  u = n ? n.height : C;
                  q &&
                    ((q.style.width = `${p * l}px`),
                    (q.style.height = `${u * l}px`));
                  r &&
                    ((r.style.width = `${p * l}px`),
                    (r.style.height = `${u * l}px`));
                  m = m.direction === "rtl";
                  m = n ? n.left * l * (m ? 1 : -1) : 0;
                  q = n ? -n.top * l : 0;
                  k && (k.style.transform = `translate(${m}px, ${q}px)`);
                }),
                d = this.props.sheet;
              var e = this.props.Hfa;
              const f = this.props.IC,
                g = this.props.JC,
                h = f || g ? e?.(d, f, g) : void 0;
              e = O5(() => {
                const k = this.ISa.current;
                if (k != null) {
                  var l = f || g ? "sticky" : "relative",
                    m = g ? "0px" : "unset",
                    n = f ? "0px" : "unset",
                    p = f ? "0px" : "unset",
                    q = d.direction === "rtl";
                  if (h == null)
                    (k.style.position = l),
                      (k.style.top = m),
                      (k.style.left = q ? "unset" : n),
                      (k.style.right = q ? p : "unset");
                  else {
                    const r = h.get();
                    k.style.position = r.position ?? l;
                    k.style.top = r.top ?? m;
                    k.style.left = q ? "unset" : r.left ?? n;
                    k.style.right = q ? r.right ?? p : "unset";
                    k.style.transform = r.transform ?? "unset";
                  }
                }
              });
              __c.pc(this, [c, e]);
            }
            get bounds() {
              var c = this.props.sheet,
                d = this.props.xb,
                e = this.props.range;
              const f = d.layout.dk.Uh(c);
              c = d.layout.dk.ei(c);
              if (c.empty || f.empty)
                return { Xc: void 0, Ve: void 0, Ec: void 0, Nd: void 0 };
              d = e.Xc;
              const g = e.Ve,
                h = e.Ec;
              e = e.Nd;
              const k = c.first(),
                l = f.first(),
                m = c.last(),
                n = f.last();
              return {
                Xc: d ? (c.has(d) ? d : void 0) : k,
                Ve: g ? (c.has(g) ? g : void 0) : m,
                Ec: h ? (f.has(h) ? h : void 0) : l,
                Nd: e ? (f.has(e) ? e : void 0) : n,
              };
            }
            constructor(...c) {
              super(...c);
              this.ISa = (f6.G(this), xy());
              this.$kb = xy();
              this.alb = xy();
              this.R4 = new Bad();
              this.R$b = P5(
                () =>
                  [...this.b2.get().keys()].sort((d, e) =>
                    this.props.xb.layout.Fh.Uh(this.props.sheet).qf(d, e)
                  ),
                { equals: __c.Mq() }
              );
              this.P$b = P5(
                () =>
                  [...this.Ima.get().keys()].sort((d, e) =>
                    this.props.xb.layout.Fh.ei(this.props.sheet).qf(d, e)
                  ),
                { equals: __c.Mq() }
              );
              this.zDa = I5(() =>
                E5(this.props.rzb, {
                  b2: this.R$b,
                  Q$b: this.P$b,
                  gNb: this.R4.rS,
                  range: this.props.range,
                })
              );
              this.b2 = P5(
                () => {
                  const d = this.props.sheet;
                  var e = this.props.ga;
                  const f = this.props.xb;
                  var g = this.KWa?.get();
                  if (g && (g.height <= 0 || g.width <= 0)) return new Map();
                  const h = this.bounds;
                  e = e.get();
                  var k = 50 * e,
                    l =
                      !g && h.Ec && h.Xc && h.Nd && h.Ve
                        ? iv(
                            f.sb,
                            d,
                            { oa: h.Ec, column: h.Xc },
                            { oa: h.Nd, column: h.Ve }
                          )?.ub()
                        : void 0;
                  const m = g ? g.wa.y - k : l?.top ?? 0;
                  g = g ? g.br.y + k : (l?.top ?? 0) + (l?.height ?? 0);
                  k = new Map();
                  l = f.layout.dk.Uh(d);
                  for (
                    let n = h.Ec;
                    n != null && h.Nd != null && l.qf(n, h.Nd) <= 0;
                    n = l.next(n)
                  ) {
                    const p = f.sb.ta(d, n);
                    if (p != null && !(p + n.height < m)) {
                      if (p > g) break;
                      k.set(n, p * e);
                    }
                  }
                  return k;
                },
                { equals: R5.shallow }
              );
              this.Ima = P5(
                () => {
                  const d = this.props.sheet;
                  var e = this.props.ga;
                  const f = this.props.xb;
                  var g = this.KWa?.get();
                  if (g && (g.height <= 0 || g.width <= 0)) return new Map();
                  const h = this.bounds;
                  e = e.get();
                  var k = 50 * e,
                    l =
                      !g && h.Ec && h.Xc && h.Nd && h.Ve
                        ? iv(
                            f.sb,
                            d,
                            { oa: h.Ec, column: h.Xc },
                            { oa: h.Nd, column: h.Ve }
                          )?.ub()
                        : void 0;
                  const m = g ? g.wa.x - k : l?.left ?? 0;
                  g = g ? g.br.x + k : (l?.left ?? 0) + (l?.width ?? 0);
                  k = new Map();
                  l = f.layout.dk.ei(d);
                  for (
                    let n = h.Xc;
                    n != null && h.Ve != null && l.qf(n, h.Ve) <= 0;
                    n = l.next(n)
                  ) {
                    const p = f.sb.Ba(d, n);
                    if (p != null && !(p + n.width < m)) {
                      if (p > g) break;
                      k.set(n, p * e);
                    }
                  }
                  return k;
                },
                { equals: R5.shallow }
              );
            }
          }
          ({
            c: [f6, tad],
          } = c6(b, [], [yc], uad));
        })(),
        Aad)();
        var Bad = class {
            constructor() {
              this.cells = new o$c();
              this.ZTa = (a, b, c) => {
                let d = this.cells.get([a, b]);
                d == null &&
                  ((d = X5.box(void 0, { deep: !1 })),
                  this.cells.set([a, b], d));
                d.set(c);
                return () => {
                  const e = this.cells.get([a, b]);
                  e === d && (e.set(void 0), this.cells.delete([a, b]));
                };
              };
              this.rS = (a, b) => {
                let c = this.cells.get([a, b]);
                c == null &&
                  ((c = X5.box(void 0, { deep: !1 })),
                  this.cells.set([a, b], c));
                return c.get()?.THa;
              };
            }
          },
          g6,
          Cad = class extends b6 {
            constructor() {
              super(g6);
              vad();
            }
          };
        new ((() => {
          const a = (wad = U5);
          class b extends a {
            static G(c) {
              M(c, { PV: X5.shallow, $s: P5, V2a: Y5, uqa: Y5.bound, K4a: P5 });
            }
            get $s() {
              const c = this.props.ru?.get();
              if (c != null && c.length !== 0) return new __c.dB(c);
            }
            render() {
              return F5("div", {
                onMouseDown: this.props.Ty?.onMouseDown,
                onTouchStart: this.props.Ty?.onTouchStart,
                ref: __c.mw(this.se, this.$s?.Ql),
                children: [
                  E5("div", { ref: this.PGa, className: "_5YlOqQ" }),
                  E5("div", { ref: this.TGa, className: "_XCmKw" }),
                  this.PV.map((c) => c.t_b),
                ],
              });
            }
            componentDidMount() {
              const c = Q5(
                  () => [
                    this.props.sheet,
                    this.props.Ima.get(),
                    this.props.b2.get(),
                    this.K4a,
                  ],
                  ([f, g, h, k], l) => {
                    [l] = l || [];
                    f !== l && this.YDb();
                    this.V2a(g, h, k);
                  },
                  { fireImmediately: !0 }
                ),
                d = O5(() => {
                  var f = this.props,
                    g = f.ga;
                  f = f.Wi;
                  const h = this.se.current;
                  if (h) {
                    g = g ? g.get() : 1;
                    const { width: k, height: l } = f.get();
                    h.style.width = `${k * g}px`;
                    h.style.height = `${l * g}px`;
                  }
                }),
                e = this.PV.map((f) => j$c(f));
              __c.pc(this, [d, c, ...e]);
            }
            YDb() {
              const c = y(this.PGa.current),
                d = y(this.TGa.current);
              c.innerHTML = "";
              d.innerHTML = "";
              this.XZa.length = 0;
              this.PV.length = 0;
            }
            V2a(c, d, e) {
              const f = y(this.PGa.current),
                g = y(this.TGa.current),
                h = new Map(d),
                k = new Map();
              e.forEach(([p, q], { Ba: r, ta: t }) => {
                h.has(p) || h.set(p, t);
                t = k.get(p);
                t || ((t = new Map()), k.set(p, t));
                t.set(q, r);
              });
              e = [];
              const l = new Map();
              for (var m of this.XZa) h.has(m.oa) ? l.set(m.oa, m) : e.push(m);
              for (const [p, q] of h) {
                m = l.get(p) || e.pop();
                m ||
                  ((m = new Dad(this.uqa, p)),
                  f.appendChild(m.gpa),
                  g.appendChild(m.ipa),
                  this.XZa.push(m));
                var n = void 0;
                if (d.has(p))
                  if ((n = k.get(p)) && n.size > 0) {
                    const r = new Map(c);
                    for (const [t, u] of n) r.has(t) || r.set(t, u);
                    n = r;
                  } else n = c;
                else n = k.get(p) ?? new Map();
                m.update(q, p, n);
              }
              for (const p of e) p.hide();
            }
            uqa(c, d) {
              const e = this.props.hda,
                f = this.props.xb,
                g = this.props.sheet,
                h = this.props.container,
                k = this.props.R4,
                l = this.props.Dy;
              c = new Ead(
                this.props.FL,
                this.props.Pk,
                e(c, d),
                f,
                g,
                c,
                d,
                h,
                k.ZTa,
                this.lta,
                this.kta,
                l
              );
              __c.pc(this, j$c(c));
              this.PV.push(c);
              return c;
            }
            get K4a() {
              const c = this.props.sheet,
                d = this.props.xb;
              var e = this.props.bounds,
                f = this.props.Dy,
                g = e.Xc,
                h = e.Ve,
                k = e.Ec,
                l = e.Nd;
              e = new o$c();
              if (!(g && h && k && l)) return e;
              h = iv(d.sb, c, { oa: k, column: g }, { oa: l, column: h });
              if (!h) return e;
              g = h.wa.x;
              h = h.br.x;
              f = k$c(f);
              for (const { oa: n, col: p, I: q } of f) {
                var m = __c.jv(d.sb, c, p, n);
                if (!m) continue;
                f = m.wa.x;
                k = m.br.x;
                l = m.wa.y;
                m = this.FEb({
                  sheet: c,
                  oa: n,
                  col: p,
                  tDb: f,
                  sDb: k,
                  xDb: m.width,
                  I: q,
                });
                m = m.start < h && m.end > g;
                (k <= g || f >= h) && m && e.set([n, p], { Ba: f, ta: l });
              }
              return e;
            }
            FEb({ sheet: c, oa: d, col: e, tDb: f, sDb: g, xDb: h, I: k }) {
              c = c.layout.attrs.get(
                __c.Tf({ textAlign: void 0 }),
                d,
                e
              )?.textAlign;
              switch (c) {
                case "end":
                  return { start: g - k, end: g };
                case "center":
                  return (f += h / 2), { start: f - k / 2, end: f + k / 2 };
                case void 0:
                case "auto":
                case "justify":
                case "start":
                  return { start: f, end: f + k };
                default:
                  throw new z(c);
              }
            }
            constructor(...c) {
              super(...c);
              this.se = (g6.G(this), xy());
              this.PGa = xy();
              this.TGa = xy();
              this.XZa = [];
              this.PV = [];
              this.lta = $5((d) => {
                const e = this.props.b2.get();
                return d === "first"
                  ? e.keys().next().value
                  : [...e.keys()].pop();
              });
              this.kta = $5((d) => {
                const e = this.props.Ima.get();
                return d === "first"
                  ? e.keys().next().value
                  : [...e.keys()].pop();
              });
            }
          }
          ({
            c: [g6, vad],
          } = c6(b, [], [yc], wad));
        })(),
        Cad)();
        var Dad = class {
            static G(a) {
              M(a, { update: Y5 });
            }
            update(a, b, c) {
              [this.gpa, this.ipa].forEach((d) => {
                d.style.transform = `translateY(${a}px)`;
                d.classList.add("FPpqvg");
              });
              this.oa = b;
              for (const [d] of c)
                (c = this.PV.get(d)),
                  c ||
                    ((c = this.uqa(d, b)),
                    this.PV.set(d, c),
                    this.gpa.appendChild(c.fpa),
                    this.ipa.appendChild(c.aX)),
                  c.update(b);
            }
            hide() {
              [this.gpa, this.ipa].forEach((a) => {
                a.style.transform = "translate(-1000px, -1000px) scale(0)";
              });
            }
            constructor(a, b) {
              this.uqa = a;
              this.oa = b;
              this.gpa = (Dad.G(this), document.createElement("div"));
              this.ipa = document.createElement("div");
              this.PV = new Map();
            }
          },
          Ead = class {
            static G(a) {
              M(a, {
                Vpa: X5.ref,
                oa: X5.ref,
                update: Y5,
                Qz: P5,
                attrs: P5.struct,
                dPa: P5,
                sM: P5,
                renderer: P5,
                THa: P5.struct,
                vkb: P5,
              });
            }
            update(a) {
              a !== this.oa &&
                ((this.oa = a),
                (this.TD.oa = a),
                this.TJa && this.TJa(),
                (this.TJa = this.ZTa(this.oa, this.col, this)));
            }
            get t_b() {
              return this.Vpa;
            }
            get Qz() {
              const a = this.sheet.layout.cells.get(this.oa, this.col);
              return a ? a.ref : void 0;
            }
            get attrs() {
              const a = this.TD.attrs;
              return {
                gj: a?.gj,
                textAlign: a?.textAlign,
                direction: a?.direction,
                link: a?.link,
                fontSize: a?.fontSize,
                color: a?.color,
                PE: a?.PE,
              };
            }
            get dPa() {
              var a = this.TD.span;
              if (!a) return !1;
              if (a.Ec === a.Nd && a.Xc === a.Ve) return !0;
              const b = this.lta("first"),
                c = this.lta("last"),
                d = this.kta("first"),
                e = this.kta("last");
              if (!(b && c && d && e)) return !1;
              const f = this.xb.layout.dk.Uh(this.sheet),
                g = this.xb.layout.dk.ei(this.sheet),
                h = this.xb.layout.Fh.Uh(this.sheet),
                k = this.xb.layout.Fh.ei(this.sheet),
                l = B5(a.Ec, a.Nd, f);
              a = B5(a.Xc, a.Ve, g);
              let m;
              for (const p of l)
                if (h.has(p) && f.qf(p, b) >= 0 && f.qf(p, c) <= 0) {
                  m = p;
                  break;
                }
              let n;
              for (const p of a)
                if (k.has(p) && g.qf(p, d) >= 0 && g.qf(p, e) <= 0) {
                  n = p;
                  break;
                }
              return m === this.oa && n === this.col;
            }
            get sM() {
              const a = this.sheet,
                b = this.oa,
                c = this.col;
              if (!this.container)
                return {
                  type: void 0,
                  container: { config: a },
                  oa: b,
                  column: c,
                };
              switch (this.container.type) {
                case "fixed-page":
                  return this.container.KY(c, b);
                case "sheet-item":
                  return this.container.KY(c, b);
                case "sheet-element":
                  return this.container.KY(c, b);
                default:
                  throw new z(this.container);
              }
            }
            get renderer() {
              const a = this.Qz;
              if (a && this.dPa && (a.content.ref || a.Ja.ref))
                return this.FL({
                  context: { container: this.sM, attrs: this.attrs },
                  xy: this.zRa,
                  Pk: this.Pk,
                });
            }
            get THa() {
              this.U5a.reportObserved();
              var a = x$c(() => this.renderer);
              if (
                a &&
                ((a = a.type === "react" ? this.nja : this.yM),
                a.childNodes.length !== 0 &&
                  ((a = a.childNodes[0]), a instanceof HTMLElement))
              )
                return { width: a.clientWidth, height: a.clientHeight };
            }
            get vkb() {
              var a = this.THa;
              if (
                a &&
                this.TD.attrs?.gj === "overflow" &&
                ((a = a.width), !(a <= this.col.width))
              )
                return a;
            }
            constructor(a, b, c, d, e, f, g, h, k, l, m, n) {
              this.FL = a;
              this.TD = c;
              this.xb = d;
              this.sheet = e;
              this.col = f;
              this.container = h;
              this.ZTa = k;
              this.lta = l;
              this.kta = m;
              this.Dy = n;
              this.fpa = (Ead.G(this), document.createElement("div"));
              this.aX = document.createElement("div");
              this.mR = document.createElement("div");
              this.yM = document.createElement("div");
              this.nja = document.createElement("div");
              this.U5a = w$c("content size atom");
              this.zRa = Y5(() => this.U5a.reportChanged());
              this.oa = g;
              this.fpa.className = "_2JFriw";
              this.aX.className = "imy9ug";
              this.mR.className = G5("KDr0Vw", {
                _0yZ6Qg: this.Qz?.content.ref?.type !== "text3",
                qhF5uA:
                  this.Qz?.content.ref?.type !== "text3" &&
                  this.Qz?.content.ref?.type !== "text2",
              });
              this.yM.className = "_30B9pw";
              this.mR.appendChild(this.yM);
              this.aX.appendChild(this.mR);
              this.nja.className = "G7zH2w";
              this.TJa = k(this.oa, this.col, this);
              this.Pk = (p) => E5(b, { ...p, xy: this.zRa });
            }
          },
          yad = class {
            constructor() {
              this.Wia = new o$c();
              this.ZGa = w$c("overflowing-cells-registry");
              this.Q0b = Y5((a, b, c) => {
                let d = this.Wia.get([a, b]);
                d == null &&
                  ((d = X5.box(void 0, { deep: !1 })), this.Wia.set([a, b], d));
                d.set(c);
                this.ZGa.reportChanged();
                const e = d;
                return Y5(() => {
                  const f = this.Wia.get([a, b]);
                  f === e &&
                    (f.set(void 0),
                    this.Wia.delete([a, b]),
                    this.ZGa.reportChanged());
                });
              });
            }
          };
        var Fad,
          Gad,
          S5,
          Had = class extends b6 {
            constructor() {
              super(S5);
              Fad();
            }
          };
        new ((() => {
          const a = (Gad = U5);
          class b extends a {
            static G(c) {
              M(c, { Psa: P5 });
            }
            render() {
              const c = this.props.sheet,
                d = this.props.container,
                e = this.props.Wi,
                f = this.props.xb,
                g = this.props.ru,
                h = this.props.Ty,
                k = this.props.Hfa,
                l = this.props.FL,
                m = this.props.ph,
                n = this.props.Pk,
                p = this.props.viewport,
                q = this.props.uQ;
              var r = this.props.Lvb;
              const t = this.props.Dfa,
                u = this.props.Vy,
                v = this.props.R6,
                A = c.direction === "ltr" ? "TA4X7w" : "WvuqMw",
                B = f.layout.Fh.Uh(c);
              if (!f.layout.Fh.ei(c).empty && !B.empty)
                return (
                  (r = r?.get()),
                  E5("div", {
                    className: G5("SNkrHw", A, { sEBkig: r, Nby46g: !r }),
                    ...m,
                    children: E5(xad, {
                      FL: l,
                      Pk: n,
                      rzb: this.zDa,
                      hda: this.hda,
                      xb: f,
                      sheet: c,
                      container: d,
                      Wi: e,
                      ru: g,
                      Ty: h,
                      Hfa: k,
                      ga: this.ga,
                      viewport: p,
                      uQ: q,
                      Psa: this.Psa,
                      Dfa: t,
                      Vy: u,
                      R6: v,
                    }),
                  })
                );
            }
            get Psa() {
              var c = this.props.sheet,
                d = this.props.xb;
              const e = {},
                f = d.layout.dk.OY(c),
                g = d.layout.dk.NY(c);
              var h = d.layout.dk.Uh(c),
                k = d.layout.dk.ei(c);
              c = h.first();
              d = h.last();
              const l = k.first(),
                m = k.last();
              if (c != null && d != null && l != null && m != null)
                return (
                  (k = g ? k.next(g) : l),
                  (h = f ? h.next(f) : c),
                  f && g && (e.A3a = { range: { Xc: l, Ec: c, Ve: g, Nd: f } }),
                  f && k && (e.Vvb = { range: { Xc: k, Ec: c, Ve: m, Nd: f } }),
                  g && h && (e.gcb = { range: { Xc: l, Ec: h, Ve: g, Nd: d } }),
                  h && k && (e.Dub = { range: { Xc: k, Ec: h, Ve: m, Nd: d } }),
                  e
                );
            }
            get ga() {
              return this.props.ga ? this.props.ga : P5(() => 1);
            }
            constructor(...c) {
              super(...c);
              this.zDa =
                (S5.G(this),
                I5((d) => {
                  const {
                    sheet: e,
                    Wi: f,
                    xb: g,
                    uOa: h,
                    ga: k,
                    Ioa: l = "hidden",
                  } = this.props;
                  return E5(d6, {
                    sheet: e,
                    xb: g,
                    range: d.range,
                    Wi: f,
                    ga: k,
                    children: E5(rad, {
                      ...d,
                      sheet: e,
                      xb: g,
                      ga: this.ga,
                      uOa: h,
                      overflow: l,
                      Wi: f,
                    }),
                  });
                }));
              this.hda = (d, e) =>
                new __c.SUa(
                  this.props.Xi,
                  this.props.xb,
                  this.props.Vy,
                  this.props.sheet,
                  d,
                  e,
                  this.ga,
                  this.mA,
                  this.pA
                );
              this.mA = (d, e) => this.props.mA?.(this.props.sheet, d, e);
              this.pA = (d, e) => this.props.pA?.(this.props.sheet, d, e);
            }
          }
          ({
            c: [S5, Fad],
          } = c6(b, [], [yc], Gad));
        })(),
        Had)();
        __c.$Ua = {
          MQb: function (a) {
            const b = a.Wx,
              c = a.zC,
              d = a.$e,
              e = a.Yr,
              f = a.Xi,
              g = a.xb,
              h = a.Vy,
              k = a.Xaa;
            M9c({
              ig: a.ig,
              embeds: a.embeds,
              hH: a.hH,
              xb: g,
              Ng: a.Ng,
              v6b: a.p0,
              ht: a.ht,
              eb: a.eb,
            });
            const l = m$c({ FL: k, xb: g, Xi: f, Vy: h });
            b.VDa = f$c({ mv: l, xb: g });
            c.ADa = V9c({ mv: l });
            ({ vzb: a } = d$c({ mv: l, Mg: e(), Pqb: new gad(), xb: g }));
            d.$q.UDa = a;
            const { mxb: m, nxb: n, lxb: p } = U9c({ xb: g });
            return {
              a1a: I5((q) =>
                E5(B$c, {
                  ...q,
                  container: void 0,
                  mv: l,
                  uzb: m,
                  wzb: n,
                  szb: p,
                  Pk: C$c,
                })
              ),
            };
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/6082560c7141270f.js.map
