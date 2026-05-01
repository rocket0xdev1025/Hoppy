(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [61869],
  {
    /***/ 14646: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(795488);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var fbd = ({ data: a, Gs: b, expr: c, xIa: d }) => {
          const e = b.z$a(a.ko.ref.id);
          if (!e)
            throw Error(`Blueprint ${a.ko.ref.id} not found in the document`);
          return {
            Oa: c.list(() =>
              e.element.Oa.filter(__c.Cb).map((f) =>
                d.create(f, a.ko.Tb.lf, e.element.gq?.dE)
              )
            ),
          };
        };
        __c.iLc = {
          pk: __c.vA()(({ Wz: { expr: a }, bg: { Gs: b } }) => {
            const c = new __c.EEc(a);
            return {
              ...__c.qV,
              metadata: {
                type: "document-blueprint",
                vP: (d) => d.ko.ref.id,
                name: __c.K("IqoIzw"),
              },
              C: {
                type: 0,
                Ss: ({ C: d }) => fbd({ data: d, Gs: b, expr: a, xIa: c }),
              },
              HKb: __c.K("ZogrPA"),
            };
          }),
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/3775dc95b770752a.js.map
