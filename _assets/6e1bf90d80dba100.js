(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [91791],
  {
    /***/ 643242: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var v7c = __webpack_require__(296713),
          p5 = v7c.jsx,
          w7c = v7c.jsxs;
        var x7c = __webpack_require__(270531).PA;
        var y7c = __webpack_require__(978109).useId;
        var z7c = class {
          name(a) {
            a = __c.aR.snapshot(a.fill);
            const b = __c.Aq(a)?.text;
            if (b) return b;
            a = __c.ME(a);
            if (a.type !== "empty") return a.name;
          }
          Lp(a) {
            a = __c.aR.snapshot(a.fill);
            a = __c.ME(a);
            return a.type === "empty" ? __c.K("IBRJnQ") : a.name;
          }
          description(a) {
            a = a.fill.color ?? a.fill.La.ref;
            return { color: a ? __c.lw(this.Xo, a) : void 0 };
          }
          constructor(a, b, c) {
            this.Xo = a;
            this.Hh = b;
            this.tl = c;
            this.createNode = (d, e) => {
              e = e.C;
              return {
                ...d,
                type: 14,
                role: "figure",
                name: this.name(e),
                Lp: this.Lp(e),
                description: this.description(e),
              };
            };
          }
        };
        var B7c = x7c(({ wj: a, zZ: b }) => {
            const c = a.id,
              d = a.role,
              e = a.Lp;
            var f = a.state;
            const g = a.description;
            a = a.name;
            const h = y7c();
            f = __c.eC(Object.values({ ...f, ...g }));
            b = Array.from(b.entries());
            return w7c("div", {
              id: c,
              role: d,
              className: "_pFsfA",
              "aria-roledescription": e,
              "aria-label": a,
              "aria-describedby": h,
              children: [
                p5("div", { id: h, children: f }),
                b.map(([k, l]) => p5(A7c, { sca: l }, k)),
              ],
            });
          }),
          A7c = x7c(({ sca: a }) => {
            const b = a.id,
              c = a.role,
              d = a.Lp,
              e = a.name;
            a = __c.dC(__c.eC(Object.values(a.description)));
            return p5("div", {
              id: b,
              role: c,
              className: "_pFsfA",
              "aria-roledescription": d,
              "aria-label": e,
              ...a,
            });
          });
        var C7c = class {
          name(a) {
            return a.Da?.text;
          }
          description(a, b) {
            return {
              ...a.description,
              cells: __c.Fb("o+uW+w", [b.cells.size]),
              spacing: this.spacing(b),
            };
          }
          spacing(a) {
            const b = a.layout.Av;
            a = a.layout.Dw;
            return b > 12 || a > 12
              ? __c.K("A6f9oQ")
              : b > 0 || a > 0
              ? __c.K("exwHVg")
              : __c.K("Sc4vUA");
          }
          constructor() {
            this.createNode = (a, b) => {
              b = b.C;
              return {
                ...a,
                type: 13,
                name: this.name(b),
                role: "group",
                description: this.description(a, b),
              };
            };
          }
        };
        __c.ZOa = {
          BQb: function ({ Ed: a, Hh: b, tl: c }) {
            const d = a.cq,
              e = a.wx;
            a = a.Xo;
            d.vs.iqa = new C7c().createNode;
            d.vs.hqa = new z7c(a, b, c).createNode;
            e.Dd.yz = (f) => p5(B7c, { ...f });
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/6e1bf90d80dba100.js.map
