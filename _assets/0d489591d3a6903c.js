(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [97857],
  {
    /***/ 494294: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(795488);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var cbd = function (a, b) {
            b = a.Og.get(__c.vv(b));
            return b != null ? a.g4.get(__c.vv(b.ref)) : void 0;
          },
          dbd = __webpack_require__(186901).fm;
        var ebd = ({ expr: a, resource: b, jI: c, lf: d, xIa: e }) => {
          const f = dbd(() => {
            __c.Oza(c, b.ref.ref);
          });
          return {
            Oa: a.list(() => {
              const g = cbd(c, b.ref.ref);
              if (!g) return [];
              __c.x(g.type === "group", "Expected group element");
              const h = g.gq,
                k = d.ref;
              return k && h != null
                ? g.Oa.filter(__c.Cb).map((l) => e.create(l, k, h.dE))
                : g.Oa.filter(__c.Cb).map((l) =>
                    __c.LH.create({ ...l, locked: !0, $f: !0 })
                  );
            }),
            hl: f,
          };
        };
        __c.hLc = {
          pk: __c.vA()(({ Wz: { expr: a }, bg: { jI: b } }) => {
            const c = new __c.EEc(a);
            return {
              ...__c.qV,
              metadata: {
                type: "blueprint",
                vP: (d) => d.ko.resource.ref.id,
                name: __c.K("IqoIzw"),
              },
              C: {
                type: 0,
                Ss: ({ C: d }) =>
                  ebd({
                    expr: a,
                    resource: d.ko.resource,
                    jI: b,
                    lf: d.ko.lf,
                    xIa: c,
                  }),
              },
            };
          }),
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/0d489591d3a6903c.js.map
