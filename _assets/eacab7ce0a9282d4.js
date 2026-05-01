(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [96846],
  {
    /***/ 289783: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var Rad = __webpack_require__(296713).jsx;
        var Sad = __webpack_require__(270531).PA;
        __webpack_require__(978109);
        var Tad = class {
          name(a) {
            return __c.WV(a.text);
          }
          role() {
            return "group";
          }
          constructor() {
            this.createNode = (a, b) => ({
              ...a,
              type: 10,
              name: this.name(b.C),
              role: this.role(),
            });
          }
        };
        var Uad = Sad(({ element: a, wj: b, Ok: c }) => {
          const d = b.id,
            e = b.role,
            f = b.name,
            g = b.Lp;
          b = __c.dC(__c.eC(Object.values({ ...b.state, ...b.description })));
          return Rad("div", {
            id: d,
            role: e,
            "aria-label": f,
            "aria-roledescription": g,
            ...b,
            className: "_pFsfA",
            children: Rad(c, { text: a.C.text }),
          });
        });
        __c.vWa = {
          OQb: ({ Ed: a, Ok: b }) => {
            const c = a.wx;
            a.cq.vs.rqa = new Tad().createNode;
            c.Dd.Yt = (d) => Rad(Uad, { ...d, Ok: b });
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/eacab7ce0a9282d4.js.map
