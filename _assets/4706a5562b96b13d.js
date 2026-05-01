(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [37486],
  {
    /***/ 559274: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var QAc = function (a, b) {
            return {
              ...b,
              files: b.files.map((c) => ({ ...c, url: PAc(a, c.url) })),
              gV: b.gV?.map((c) => ({ ...c, url: PAc(a, c.url) })),
              hob: b.hob?.map((c) => ({ ...c, url: PAc(a, c.url) })),
            };
          },
          RAc = function (a, b) {
            return { ...b, fonts: b.fonts.map((c) => QAc(a, c)) };
          },
          PAc = function (a, b) {
            b = new URL(b);
            b.pathname = `/_framed/${encodeURIComponent(a.Tj.Jd)}${b.pathname}`;
            return b.toString();
          },
          SAc = __webpack_require__(929846)._;
        __c.TAc = class {
          async dN(a) {
            const b = SAc()();
            try {
              return b.r(await b.s(this.Uz.dN(a))).map((c) => RAc(this, c));
            } finally {
              b.s();
            }
          }
          Yv(a) {
            return (a = this.Uz.Yv(a)) && RAc(this, a);
          }
          CK(a) {
            return this.Uz.CK(a);
          }
          constructor(a, b) {
            this.Tj = a;
            this.Uz = b;
          }
        };
        __c.UAc = class {
          async iT(a) {
            return this.Uk.iT(a);
          }
          AN(a, b) {
            a = this.Uk.AN(a, b);
            if (a != null)
              return (
                (b = new URL(a.url)),
                (b.pathname = `/_framed/${encodeURIComponent(this.Tj.Jd)}${
                  b.pathname
                }`),
                { ...a, url: b.toString() }
              );
          }
          constructor(a, b) {
            this.Tj = a;
            this.Uk = b;
          }
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/4706a5562b96b13d.js.map
