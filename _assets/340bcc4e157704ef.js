(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [2203],
  {
    /***/ 658600: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var F6c = class {
          name(a) {
            const b = a.C;
            if (a.container.type !== "shape-path" || b.Sg)
              if (((a = __c.aR.snapshot(b)), (a = __c.Aq(a)?.text))) return a;
          }
          description(a) {
            a = a.C;
            a = a.color ?? a.La.ref;
            return { color: a ? __c.lw(this.Xo, a) : void 0 };
          }
          Lp(a) {
            if (!this.tl) return "";
            a = __c.aR.snapshot(a.C);
            a = __c.ME(a);
            return a.type === "empty" ? __c.K("Ogs9bQ") : a.name;
          }
          constructor(a, b, c) {
            this.Xo = a;
            this.Hh = b;
            this.tl = c;
            this.createNode = (d, e) => ({
              ...d,
              type: 15,
              role: "img",
              name: this.name(e),
              description: this.description(e),
              Lp: this.Lp(e),
            });
          }
        };
        __c.DOa = {
          zQb: function (a) {
            const b = a.Ed;
            b.cq.vs.fqa = new F6c(b.Xo, a.Hh, a.tl).createNode;
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/340bcc4e157704ef.js.map
