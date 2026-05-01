(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [70930],
  {
    /***/ 437423: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(893032);
      __web_req__(92846);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var G6c = __webpack_require__(296713).jsx;
        var H6c = __webpack_require__(270531).PA;
        __webpack_require__(978109);
        var I6c = class extends __c.Gvc {
          yab({ C: a, type: b }) {
            if (
              b !== "concatenated-fixed-page" &&
              ((b = this.Hc.wN(a)), !__c.li(a) && !__c.Zi(b))
            )
              return (
                (a = a.Pc.first()),
                (a = a?.color ?? a?.La?.ref) ? __c.lw(this.Xo, a) : void 0
              );
          }
          gbb(a) {
            if (a.container.type === "fixed-document") {
              var b = this.nA(a.container, a.C);
              return b ? __c.Fb("zrHaBw", [b]) : void 0;
            }
            if (
              a.container.type === "concatenated-fixed-page" &&
              ((b = a.container),
              (a = this.nA(b, a.C)),
              (b = this.nA(b.container, b.C)) && a)
            )
              return __c.Fb("gbXX9g", [b, a]);
          }
          nA(a, b) {
            a = a.C.Z.toArray().indexOf(b);
            return a === -1 ? void 0 : a + 1;
          }
          constructor(...a) {
            super(...a);
            this.type = 3;
          }
        };
        var J6c = H6c(({ page: a, wj: b, Hc: c, U1a: d, OB: e }) => {
          const f = b.id,
            g = b.role,
            h = b.name;
          b = __c.dC(__c.eC(Object.values(b.description)));
          const k = a.C.elements.toArray();
          c = c.wN(a.C);
          c = __c.Lvc(k, c, __c.Ic.direction);
          return G6c("div", {
            id: f,
            role: g,
            "aria-label": h,
            ...b,
            className: "_pFsfA",
            children: c.map((l) => {
              const m = l.id ?? a.C.elements.Br(l);
              l = a.Wf(l);
              return G6c(e, { element: l, config: d }, m);
            }),
          });
        });
        __c.OOa = {
          AQb: ({ Ed: a, Hc: b, OB: c }) => {
            const d = a.cq,
              e = a.wx;
            a = new I6c(a.Xo, b);
            d.vs.gqa = a.createNode;
            e.Ixa.xd = (f) => G6c(J6c, { ...f, Hc: b, OB: c });
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/8dcfebb1f13bf736.js.map
