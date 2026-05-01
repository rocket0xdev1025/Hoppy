(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [47469],
  {
    /***/ 160092: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var K = __c.K;
        var K7c = function (a) {
            if (!a) return "";
            a = a.filter((b) => !!b);
            return a.length > 0 ? a.join(" ") : "";
          },
          r5 = function (a, b) {
            if (b) {
              switch (b) {
                case 1:
                  b = K("bn3I1g");
                  break;
                case 2:
                  b = K("qOQouQ");
                  break;
                case 3:
                  b = K("soFr1g");
                  break;
                case 4:
                  b = K("Ixn8Uw");
                  break;
                case 5:
                  b = K("5VkcJQ");
                  break;
                case 6:
                  b = K("Rz7hcw");
                  break;
                case 7:
                  b = K("TX/OSQ");
                  break;
                case 8:
                  b = K("2CYO9g");
                  break;
                case 9:
                  b = K("OonDog");
                  break;
                default:
                  throw new __c.z(b);
              }
              return a === "start"
                ? __c.Fb("Zqw16A", [b])
                : __c.Fb("8DkxDA", [b]);
            }
          },
          L7c = __webpack_require__(296713),
          s5 = L7c.jsx,
          M7c = L7c.jsxs;
        var N7c = __webpack_require__(270531).PA;
        var t5 = __webpack_require__(978109).useId;
        var Q7c = N7c(({ element: a, wj: b, Ok: c }) =>
            s5(b.role === "img" ? O7c : P7c, { element: a, wj: b, Ok: c })
          ),
          O7c = N7c(({ wj: a }) => {
            const b = a.id,
              c = a.role,
              d = a.Lp,
              e = a.name;
            a = __c.dC(__c.eC(Object.values({ ...a.state, ...a.description })));
            return s5("div", {
              id: b,
              role: c,
              className: "_pFsfA",
              "aria-roledescription": d,
              "aria-label": e,
              ...a,
            });
          }),
          P7c = N7c(({ element: a, wj: b, Ok: c }) => {
            const d = t5(),
              e = t5(),
              f = t5(),
              g = t5(),
              h = b.id,
              k = b.role,
              l = b.Lp;
            var m = b.description;
            b = b.state;
            a = a.C.Ab.first()?.text;
            const n = m.qH,
              p = m.sF,
              q = K7c([n ? d : void 0, g, p ? e : void 0]);
            m = { color: m.color, U6a: m.U6a, weight: m.weight };
            return s5("div", {
              id: h,
              role: k,
              className: "_pFsfA",
              "aria-roledescription": l,
              "aria-describedby": q,
              "aria-labelledby": f,
              children: M7c("div", {
                role: "caption",
                children: [
                  n && s5("span", { id: d, children: n }),
                  a && s5("div", { id: f, children: s5(c, { text: a }) }),
                  p && s5("span", { id: e, children: p }),
                  s5("div", {
                    id: g,
                    children: s5("p", {
                      children: __c.eC(Object.values({ ...b, ...m })),
                    }),
                  }),
                ],
              }),
            });
          });
        var R7c = class {
          name(a) {
            var b = a.Da;
            if (b && b.text) return b.text;
            if ((b = this.innerText(a))) return __c.WV(b);
            b = r5("start", a.start.marker);
            const c = r5("end", a.end.marker),
              d = b || c ? void 0 : K("urY8kQ");
            a = a.weight >= 12 ? K("BAPKdQ") : K("07M6Aw");
            return [d, b, c, a].filter(__c.Cb).join(", ");
          }
          innerText(a) {
            a = a.Ab.first()?.text;
            return a?.stream.isEmpty ? void 0 : a;
          }
          role(a) {
            return (a = this.innerText(a)) && a.stream.charLength > 0
              ? "group"
              : "img";
          }
          description(a, b) {
            var c = b.color ?? b.fill.La.ref;
            c = c ? __c.lw(this.Xo, c) : void 0;
            const d = b.Oc && b.Oc.length > 0 ? K("NpJKaw") : void 0,
              e = b.weight >= 12 ? K("BAPKdQ") : K("07M6Aw");
            b = this.innerText(b)
              ? {
                  qH: r5("start", b.start.marker),
                  sF: r5("end", b.end.marker),
                  weight: e,
                }
              : { qH: void 0, sF: void 0, weight: void 0 };
            return { ...a.description, ...b, color: c, U6a: d };
          }
          state(a) {
            return a.state;
          }
          constructor(a) {
            this.Xo = a;
            this.createNode = (b, c) => {
              c = c.C;
              return {
                ...b,
                type: 7,
                description: this.description(b, c),
                role: this.role(c),
                name: this.name(c),
                state: this.state(b),
              };
            };
          }
        };
        __c.NRa = {
          EQb: ({ Ed: a, Ok: b }) => {
            const c = a.wx;
            a.cq.vs.lqa = new R7c(a.Xo).createNode;
            c.Dd.Az = (d) => s5(Q7c, { ...d, Ok: b });
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/5d5e1888f8459546.js.map
