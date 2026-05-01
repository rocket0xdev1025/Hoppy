(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [4200],
  {
    /***/ 272435: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var W7c = function (a) {
            a = __c.aR.snapshot(a.fill);
            return __c.Aq(a);
          },
          X7c = __webpack_require__(296713).jsx;
        var Y7c = __webpack_require__(270531).PA;
        __webpack_require__(978109);
        var Z7c = Y7c(({ wj: a }) => {
          const b = a.id,
            c = a.role,
            d = a.Lp,
            e = a.name;
          a = __c.dC(__c.eC(Object.values({ ...a.state, ...a.description })));
          return X7c("div", {
            className: "_pFsfA",
            id: b,
            role: c,
            "aria-roledescription": d,
            "aria-label": e,
            ...a,
          });
        });
        var $7c = class {
          role(a) {
            const b = this.Ara(a) ?? W7c(a);
            return b && b.hj
              ? "presentation"
              : a.fill.video.ref
              ? "figure"
              : "img";
          }
          name(a, b) {
            return (b = (this.Ara(b) ?? W7c(b))?.text) ? b : a.name;
          }
          Ara(a) {
            a = __c.LH.snapshot(a);
            return __c.zq(a);
          }
          state(a, b) {
            return {
              ...a.state,
              autoplay: b.fill.video.ref?.autoplay ? __c.K("jFg4Bw") : void 0,
            };
          }
          constructor(a) {
            this.Hh = a;
            this.createNode = (b, c) => {
              c = c.C;
              return {
                ...b,
                type: 8,
                role: this.role(c),
                name: this.name(b, c),
                state: this.state(b, c),
              };
            };
          }
        };
        __c.BTa = {
          JQb: ({ Ed: a, Hh: b }) => {
            const c = a.wx;
            a.cq.vs.mqa = new $7c(b).createNode;
            c.Dd.qx = Z7c;
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/3eb2437f193809ea.js.map
