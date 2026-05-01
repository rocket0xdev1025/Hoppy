(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [14243],
  {
    /***/ 893032: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(385418);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var Fvc;
        Fvc = function (a, { C: b }) {
          if (a.Hc.Fub !== 1 && (a = a.Hc.sS(b)) && a !== "inline")
            return a.name;
        };
        __c.Gvc = class {
          name(a) {
            var b = a.C;
            b = b.title ? __c.zec(b.title, 50) : void 0;
            const c = Fvc(this, a);
            a = this.gbb(a);
            return __c.eC(a, b, c) || __c.K("ITH8Bg");
          }
          description(a) {
            a = this.yab(a);
            return { backgroundColor: a ? __c.Fb("ukWrXw", [a]) : void 0 };
          }
          constructor(a, b) {
            this.Xo = a;
            this.Hc = b;
            this.createNode = (c, d) => ({
              ...c,
              type: this.type,
              role: "group",
              name: this.name(d),
              description: this.description(d),
            });
          }
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/f3cfd7fbc3e4560b.js.map
