(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [98101],
  {
    /***/ 998480: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var Iad = __webpack_require__(296713),
          h6 = Iad.jsx,
          Jad = Iad.jsxs;
        var Kad = __webpack_require__(270531).PA;
        __webpack_require__(978109);
        var Lad = class {
          name(a) {
            return a.Da?.text;
          }
          role() {
            return "table";
          }
          constructor() {
            this.createNode = (a, b) => ({
              ...a,
              type: 11,
              name: this.name(b.C),
              role: this.role(),
            });
          }
        };
        var Pad = Kad(({ element: a, wj: b, zZ: c, Ok: d }) => {
            const e = b.id,
              f = b.name,
              g = b.role;
            var h = b.description;
            b = __c.eC(Object.values(b.state), Object.values(h));
            b = __c.dC(b);
            const k = a.C,
              l = k.layout.rows.toArray();
            a = k.layout.direction === 2 ? "rtl" : "ltr";
            h = __c.bs(k);
            const m = __c.as(k),
              n = __c.cs(k);
            return Jad("table", {
              id: e,
              role: g,
              dir: a,
              className: "_pFsfA",
              ...b,
              children: [
                f && h6("caption", { children: f }),
                h6(Mad, {}),
                h6("tbody", {
                  children: h.map((p, q) =>
                    h6(
                      "tr",
                      {
                        children: p.map((r, t) =>
                          h6(
                            Nad,
                            {
                              table: k,
                              Cg: r?.Cg,
                              wDb: m,
                              vAb: c,
                              rowIndex: q,
                              tEb: t,
                              children: (u, v, A) =>
                                h6(Oad, {
                                  element: u,
                                  rowSpan: v.rows.length,
                                  colSpan: v.columns.length,
                                  wj: A,
                                  Ok: d,
                                }),
                            },
                            n(q, t)
                          )
                        ),
                      },
                      k.layout.rows.Br(l[q])
                    )
                  ),
                }),
              ],
            });
          }),
          Nad = ({
            table: a,
            Cg: b,
            wDb: c,
            vAb: d,
            rowIndex: e,
            tEb: f,
            children: g,
          }) => {
            c = (a = b != null && a.cells.get(b)) && c.get(a);
            b = b && d.get(b);
            e = c && c.rows[0] === e && c.columns[0] === f;
            return b && e ? g(a, c, b) : null;
          },
          Oad = Kad(({ element: a, rowSpan: b, colSpan: c, wj: d, Ok: e }) => {
            a = a.content.text;
            const f = a.stream.isEmpty,
              g = d.id;
            d = __c.dC(d.description.color);
            return h6("td", {
              id: g,
              rowSpan: b,
              colSpan: c,
              ...d,
              children: f ? __c.K("ecweuA") : h6(e, { text: a }),
            });
          }),
          Mad = () => h6("thead", {});
        var Qad = class {
          description(a) {
            a = (a = a.fill.color ?? a.fill.La.ref)
              ? __c.lw(this.Xo, a)
              : void 0;
            return { color: a ? __c.Fb("MGxQjQ", [a]) : void 0 };
          }
          constructor(a) {
            this.Xo = a;
            this.createNode = (b, c) => {
              c = c.C;
              return {
                ...b,
                type: 12,
                role: "cell",
                name: __c.WV(c.content.text) || void 0,
                description: this.description(c),
              };
            };
          }
        };
        __c.qVa = {
          NQb: ({ Ed: a, Ok: b }) => {
            const c = a.cq,
              d = a.wx;
            a = a.Xo;
            c.vs.qqa = new Lad().createNode;
            c.vs.pqa = new Qad(a).createNode;
            d.Dd.vQ = (e) => h6(Pad, { ...e, Ok: b });
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/36010080593ca53f.js.map
