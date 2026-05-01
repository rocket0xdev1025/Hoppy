(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [74934],
  {
    /***/ 377279: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(92846);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var D7c = __webpack_require__(296713),
          E7c = D7c.Fragment,
          q5 = D7c.jsx,
          F7c = D7c.jsxs;
        var G7c = __webpack_require__(270531).PA;
        var H7c = __webpack_require__(978109).useId;
        var I7c = G7c(({ element: a, wx: b, OB: c }) => {
          var d = { width: a.C.width, height: a.C.height, units: 4 };
          d = __c.Lvc(a.C.Oa.toArray(), d, __c.Ic.direction);
          return q5(E7c, {
            children: d.map((e) => {
              e = a.Wf(e);
              return q5(c, { element: e, config: b }, e.C.id);
            }),
          });
        });
        G7c((a) => {
          var b = a.wj;
          const c = b.id,
            d = b.role,
            e = b.Lp,
            f = b.state,
            g = b.description;
          b = b.name;
          const h = H7c();
          return F7c("div", {
            id: c,
            role: d,
            className: "_pFsfA",
            "aria-roledescription": e,
            "aria-label": b,
            "aria-describedby": h,
            children: [
              q5("div", {
                id: h,
                children: __c.eC(Object.values({ ...f, ...g })),
              }),
              q5(I7c, { ...a }),
            ],
          });
        });
        var J7c = class {
          description(a, b) {
            b = b.Oa.count();
            return {
              ...a.description,
              elements: __c.Fb("yNO6Ww", [b]),
              dnc: __c.K("ZpUBgQ"),
            };
          }
          constructor() {
            this.createNode = (a, b) => {
              b = b.C;
              return {
                ...a,
                type: 5,
                name: __c.K("xc+QRw"),
                role: "group",
                description: this.description(a, b),
              };
            };
          }
        };
        __c.bPa = {
          CQb: function ({ Ed: a, Df: b }) {
            const c = b.OB,
              d = a.wx.Dd;
            a.cq.vs.jqa = new J7c().createNode;
            d.pQ = (e) => q5(I7c, { ...e, wx: d, OB: c });
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/84f54c6133ce0b77.js.map
