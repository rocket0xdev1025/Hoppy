(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [20716],
  {
    /***/ 256115: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var gbd = function (a, b, c = 1) {
            b = Math.min(a.weight, b);
            if (b !== 0) {
              a: {
                var d = a.Oc;
                if (d.length > 0) {
                  if (d[0] === 1) {
                    d = "dotted";
                    break a;
                  }
                  if (d[0] > 1) {
                    d = "dashed";
                    break a;
                  }
                }
                d = "solid";
              }
              return {
                borderWidth: `${b * c}px`,
                borderStyle: d,
                borderColor:
                  a.color ??
                  a.fill.color ??
                  a.fill.La.ref?.Cd[0]?.color ??
                  "transparent",
              };
            }
          },
          hbd = function (a) {
            if (a.color) return { backgroundColor: a.color };
            if (a.La.ref && a.La.ref.type === "linear")
              return {
                backgroundColor: a.La.ref?.Cd[0]?.color,
                background: `linear-gradient(${
                  a.La.ref.rotation
                }deg, ${a.La.ref?.Cd.map((b) => `${b.color}`).join(",")})`,
              };
            if (a.La.ref && a.La.ref.type === "radial") {
              const b = a.La.ref.center.left,
                c = a.La.ref.center.top,
                d = a.La.ref?.Cd.map((e) => `${e.color}`).join(",");
              return {
                backgroundColor: a.La.ref?.Cd[0]?.color,
                background: `radial-gradient(circle at ${`${Math.round(
                  b * 100
                )}%`} ${`${Math.round(c * 100)}%`}, ${d})`,
              };
            }
            return {};
          },
          ibd = __webpack_require__(296713),
          i6 = ibd.jsx,
          jbd = ibd.jsxs;
        __webpack_require__(186901);
        var kbd = __webpack_require__(270531).PA;
        __webpack_require__(978109);
        __c.CLc = {
          pk: __c.vA()(() => ({
            ...__c.qV,
            metadata: { type: "button", name: __c.K("xdElgQ") },
            C: __c.uA(
              kbd(({ data: { C: a }, Fa: { L: b }, ce: c }) =>
                i6(c.hW, {
                  link: a.link,
                  TBa: !1,
                  children: jbd("div", {
                    className: "_2Z_Fmg",
                    children: [
                      i6("div", {
                        className: "_0mvZOQ",
                        style: {
                          borderRadius: `${a.W}px`,
                          border: a.border.ref
                            ? `solid ${a.border.ref.weight}px  ${a.border.ref.color}`
                            : void 0,
                        },
                        children: i6(c.Lg, { fill: a.background }),
                      }),
                      i6("div", {
                        className: "ZcsBDg",
                        children: i6("div", {
                          className: "vyKiIw",
                          style: {
                            transform: `translateY(min(calc(${
                              b.O / 2
                            }px - 50%), 0px))`,
                          },
                          children: i6(c.cj, { text: a.label }),
                        }),
                      }),
                    ],
                  }),
                })
              )
            ),
            email: {
              type: 2,
              Component: kbd(
                ({ data: { C: a }, ce: b, Fa: { L: c }, scale: d }) => {
                  var e = c.I * d;
                  c = Math.round(c.O * d);
                  e = (e = a.border.ref ? gbd(a.border.ref, e / 2, d) : void 0)
                    ? `${e.borderWidth} ${e.borderStyle} ${e.borderColor}`
                    : void 0;
                  d = a.W ? a.W * d : 0;
                  return i6("table", {
                    cellPadding: 0,
                    cellSpacing: 0,
                    style: {
                      width: "100%",
                      borderSpacing: 0,
                      borderCollapse: "separate",
                    },
                    children: i6("tbody", {
                      children: i6("tr", {
                        children: i6("td", {
                          valign: "middle",
                          height: c,
                          style: {
                            height: c,
                            verticalAlign: "middle",
                            boxSizing: "border-box",
                            ...hbd(a.background),
                            ...(e
                              ? {
                                  borderTop: e,
                                  borderBottom: e,
                                  borderLeft: e,
                                  borderRight: e,
                                }
                              : {}),
                            ...(d > 0
                              ? {
                                  borderTopLeftRadius: `${d}px`,
                                  borderTopRightRadius: `${d}px`,
                                  borderBottomLeftRadius: `${d}px`,
                                  borderBottomRightRadius: `${d}px`,
                                }
                              : {}),
                          },
                          children: i6("a", {
                            href: a.link ?? "#",
                            "ses:no-track": "",
                            target: "_blank",
                            rel: "noopener",
                            style: { textDecoration: "none", display: "block" },
                            children: i6(b.cj, { text: a.label }),
                          }),
                        }),
                      }),
                    }),
                  });
                }
              ),
            },
            HR: ["controlled"],
          })),
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/6f3d9d8050c4af27.js.map
