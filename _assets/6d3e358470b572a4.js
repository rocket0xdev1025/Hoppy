(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [33684],
  {
    /***/ 167582: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var B_;
        var D_;
        var x_;
        var OEc, REc, SEc, z_, WEc, XEc, A_;
        OEc = function (a, b, c) {
          return b > a
            ? {
                width: "100%",
                height: `calc((((100% + ${c * 2}px) * ${a}) - ${
                  c * 2
                }px) / ${b})`,
              }
            : {
                width: `calc((((100% + ${c * 2}px) / ${a}) - ${
                  c * 2
                }px) * ${b})`,
                height: "100%",
              };
        };
        __c.QEc = function ({
          tone: a = "secondary",
          wb: b,
          size: c,
          background: d = "secondary",
          border: e = "low",
          padding: f = "none",
          borderRadius: g = "elementSmall",
          aspectRatio: h,
          width: k,
          height: l,
        }) {
          return x_(__c.y_, {
            aspectRatio: h,
            width: k,
            height: l,
            border: e,
            borderRadius: g,
            children: x_(__c.PEc, {
              background: d,
              padding: f,
              children: x_(b, { tone: a, size: c || "medium" }),
            }),
          });
        };
        REc = function (a) {
          return new Promise((b, c) => {
            const d = new Image();
            d.src = a;
            d.onload = () => {
              b();
            };
            d.onerror = () => {
              c();
            };
          });
        };
        SEc = function (a) {
          return new Promise((b, c) => {
            const d = () => {
                f.removeEventListener("loadeddata", d);
                b(f);
              },
              e = () => {
                f.removeEventListener("error", e);
                c();
              },
              f = document.createElement("video");
            f.src = a;
            f.addEventListener("error", e);
            f.addEventListener("loadeddata", d);
            f.load();
          });
        };
        __c.VEc = function (a) {
          a.Lyc(TEc);
          return __c.UEc;
        };
        z_ = (a) =>
          a == null || typeof a === "number" ? a : parseFloat(a) * __c.rx;
        WEc = (a) => {
          const {
            loading: b,
            animate: c,
            jec: d = "fast",
            content: e,
            placeholder: f,
            expand: g,
            mlc: h,
          } = a;
          a = __c.yb();
          a = c ?? a;
          var k = (0, __c.jb)(null);
          const l = (0, __c.jb)(null);
          var m = d === "slow";
          const n = (0, __c.Hu)({ qyOqcQ: g, JIOUKA: !g && h }),
            p = a ? (0, __c.Hu)({ eueQpQ: m }) : null,
            q = (r) =>
              (0, __c.H)("div", { ref: r, className: n, children: b ? f : e });
          m = m ? __c.$$b : __c.Z$b;
          k = b ? l : k;
          return (0, __c.H)("div", {
            className: (0, __c.Hu)("DUDBPQ", n, p),
            children: a
              ? (0, __c.H)(__c.eN, {
                  component: null,
                  children: (0, __c.H)(
                    __c.zE,
                    {
                      timeout: m,
                      classNames: {
                        enter: "SK4LUw",
                        enterActive: "jg_SuQ",
                        exit: "oFR_Ag",
                        exitActive: "S0zE2Q",
                      },
                      mountOnEnter: !0,
                      unmountOnExit: !0,
                      nodeRef: k,
                      children: q(k),
                    },
                    b ? "placeholder" : "component"
                  ),
                })
              : q(k),
          });
        };
        XEc = __webpack_require__(296713);
        A_ = XEc.Fragment;
        x_ = __c.x_ = XEc.jsx;
        B_ = __c.B_ = XEc.jsxs;
        var C_, YEc, aFc, bFc;
        C_ = __webpack_require__(978109);
        YEc = C_.createContext;
        __c.ZEc = C_.useCallback;
        __c.$Ec = C_.useContext;
        aFc = C_.useEffect;
        bFc = C_.useState;
        var cFc, dFc;
        cFc = __webpack_require__;
        dFc = cFc(208463);
        D_ = __c.D_ = cFc.n_x(dFc)();
        var eFc = __webpack_require__(815703).F;
        var fFc = __webpack_require__(929846)._;
        var gFc = __webpack_require__(270531),
          hFc = gFc.iz,
          iFc = gFc.PA;
        var jFc = __webpack_require__(186901).XI;
        __c.kFc = ({ ratio: a, children: b, width: c, height: d }) => {
          __c.w(a > 0, "Ratio must be greater than 0");
          if (c == null && d == null)
            return x_("div", {
              className: "ljQyXw",
              style: { paddingTop: `${(1 / a) * 100}%` },
              children: x_("div", { className: "_3uQMbQ", children: b }),
            });
          c = z_(c);
          d = z_(d);
          return c != null
            ? x_("div", {
                style: { width: c, height: c / a, flexShrink: 0 },
                children: b,
              })
            : x_("div", {
                style: { height: d, width: d * a, flexShrink: 0 },
                children: b,
              });
        };
        var oFc, nFc, mFc;
        __c.lFc = YEc(void 0);
        __c.PEc = ({
          children: a,
          className: b,
          background: c = "secondary",
          border: d = "none",
          borderRadius: e = "elementSmall",
          fit: f = "cover",
          padding: g = "2u",
          height: h,
          width: k,
          aspectRatio: l,
        }) => {
          l = mFc({ width: k, height: h, aspectRatio: l });
          return x_(nFc, {
            height: h,
            width: k,
            aspectRatio: l,
            children: x_("div", {
              className: D_(
                "XkVKzg",
                b,
                oFc({ background: c, border: d, borderRadius: e, padding: g })
              ),
              children: x_(__c.lFc, {
                value: { aspectRatio: l, padding: g, fit: f },
                children: a,
              }),
            }),
          });
        };
        oFc = ({ background: a, border: b, borderRadius: c, padding: d }) =>
          D_(
            {
              dUWjTg: a === "secondary",
              wUapkg: a === "contrastOnLight",
              CdiZ5g: a === "contrastOnDark",
              HRBU9g: a === "secondaryHover",
              duleYA: a === "contrastOnLightHover",
              _05M0zQ: a === "contrastOnDarkHover",
            },
            {
              PUHi3w: b !== "none",
              y_YfRw: b === "low",
              iedMZA: c === "elementSmall",
              sMv3zw: c === "element",
              Ol3xtA: c === "elementRelaxed",
              S0rWsg: c === "elementSoftest",
              sShiRg: c === "elementRound",
            },
            { _8z_brA: d === "1u", _4VVG1Q: d === "2u" }
          );
        nFc = ({ aspectRatio: a, width: b, height: c, children: d }) => {
          const e = z_(b),
            f = z_(c);
          return a != null
            ? x_(__c.kFc, { ratio: a, width: b, height: c, children: d })
            : b != null || c != null
            ? x_("div", {
                style: {
                  width: e ?? "100%",
                  height: f ?? "100%",
                  flexShrink: 0,
                },
                children: d,
              })
            : d;
        };
        mFc = ({ aspectRatio: a, width: b, height: c }) => {
          b = z_(b);
          c = z_(c);
          return a ?? (b != null && c != null ? b / c : void 0);
        };
        __c.y_ = ({
          width: a,
          height: b,
          aspectRatio: c,
          border: d = "low",
          borderRadius: e = "elementSmall",
          children: f,
          sQb: g,
        }) => {
          var h = (0, __c.$Ec)(__c.lFc);
          c = mFc({ width: a, height: b, aspectRatio: c });
          const { aspectRatio: k, padding: l, fit: m } = h || {};
          h = c != null && k != null;
          if (!h && d === "none" && e === "none" && g == null)
            return x_(nFc, {
              height: b,
              width: a,
              aspectRatio: c,
              children: f,
            });
          var n = l === "none" ? 0 : z_(l);
          n = h
            ? m == null || m === "cover"
              ? OEc(k, c, n)
              : c > 100 / 15
              ? OEc(k, 100 / 15, n)
              : c < k * 0.75
              ? {
                  width: `calc((100% + ${n * 2}px) * 0.75)`,
                  height: `calc((100% + ${n * 2}px) * 0.75 * ${k} / ${c})`,
                  transform: "translateY(50%)",
                  marginTop: `calc(((100% + ${n * 2}px) / ${k}  * -1) + ${
                    n * 2
                  }px)`,
                }
              : OEc(k, c, n)
            : void 0;
          return x_(nFc, {
            height: b,
            width: a,
            aspectRatio: h ? void 0 : c,
            children: x_("div", {
              className: D_("gVI_3Q", g, {
                iedMZA: e === "elementSmall",
                sMv3zw: e === "element",
                Ol3xtA: e === "elementRelaxed",
                S0rWsg: e === "elementSoftest",
                sShiRg: e === "elementRound",
                PUHi3w: d !== "none",
                y_YfRw: d === "low",
              }),
              style: n,
              children: f,
            }),
          });
        };
        var rFc, qFc, pFc;
        rFc = ({ hG: a, src: b, a8: c = REc, J8: d, SG: e = __c.E_, ...f }) =>
          a === "none"
            ? e({ src: b, ...f })
            : a == null && b != null
            ? x_(pFc, {
                src: b,
                a8: c,
                callback: d,
                children: (g) => x_(qFc, { hG: g, src: b, SG: e, ...f }),
              })
            : x_(qFc, { hG: a, src: b, SG: e, ...f });
        qFc = ({
          src: a,
          hG: b,
          placeholder: c = x_(__c.sFc, { src: a }),
          fallback: d = x_(__c.QEc, { wb: __c.FL, border: "none" }),
          SG: e = __c.E_,
          ...f
        }) =>
          x_(WEc, {
            loading: b === "loading",
            expand: !0,
            placeholder: c,
            content: b === "error" ? d : e({ src: a, ...f }),
          });
        __c.E_ = ({
          id: a,
          className: b,
          alt: c,
          crossOrigin: d,
          src: e,
          nea: f,
          style: g,
          objectFit: h,
        }) =>
          x_("img", {
            id: a,
            className: D_(b, "ccn7hg", {
              BUSKzw: h === "contain",
              _4WF0QQ: h === "cover",
            }),
            crossOrigin: d,
            src: e,
            alt: c,
            draggable: !1,
            elementtiming: f,
            style: g,
          });
        __c.sFc = ({
          src: a,
          index: b,
          shape: c = "sharpRectangle",
          Lv: d,
        }) => {
          b = x_(__c.LL, { shape: c, index: b, Lv: d });
          return a == null
            ? b
            : B_(A_, {
                children: [
                  b,
                  x_("noscript", {
                    children: x_("img", {
                      src: a,
                      className: "_1zLfwg",
                      draggable: !1,
                      alt: "",
                    }),
                  }),
                ],
              });
        };
        pFc = ({ src: a, callback: b, children: c, a8: d }) => {
          const [e, f] = bFc("loading");
          aFc(() => {
            (async () => {
              const g = fFc()();
              try {
                b && b("loading"),
                  g.r(
                    await g.s(
                      d(a)
                        .then(
                          eFc.wrap(() => {
                            f("loaded");
                            b && b("loaded");
                          })
                        )
                        .catch(
                          eFc.wrap(() => {
                            f("error");
                            b && b("error");
                          })
                        )
                    )
                  );
              } finally {
                g.s();
              }
            })();
          }, [a, b, d]);
          return c(e);
        };
        __c.tFc = ({
          aspectRatio: a,
          border: b,
          borderRadius: c,
          width: d,
          height: e,
          ...f
        }) =>
          x_(__c.y_, {
            aspectRatio: a,
            borderRadius: c,
            border: b,
            width: d,
            height: e,
            children: x_(rFc, {
              objectFit: "cover",
              id: f.id,
              crossOrigin: f.crossOrigin,
              nea: f.nea,
              src: f.src,
              alt: f.alt || "",
              className: f.className,
              style: f.style,
              a8: f.a8,
              hG: f.hG,
              J8: f.J8,
              placeholder: f.placeholder,
              fallback: f.fallback,
              SG: f.SG,
            }),
          });
        __c.uFc = iFc(function ({
          src: a,
          delay: b,
          callback: c,
          Gva: d = SEc,
          children: e,
        }) {
          const f = hFc(() => ({
            hG: "loading",
            iWa: jFc((g) => {
              f.hG = g;
            }),
          }));
          aFc(() => {
            (async () => {
              const g = fFc()();
              try {
                try {
                  g.r(await g.s(__c.vs(b))),
                    f.iWa("loading"),
                    c && c("loading"),
                    g.r(await g.s(d(a))),
                    f.iWa("loaded");
                } catch (h) {
                  g.r(), f.iWa("error");
                } finally {
                  c && c(f.hG);
                }
              } finally {
                g.s();
              }
            })();
          }, [a, f, c, d, b]);
          return e(f.hG);
        });
        var vFc = __c.PA(({ width: a }) => ({ narrow: a < 600 }))(
          ({ image: a, title: b, children: c, iic: d, Uic: e, narrow: f }) =>
            B_("div", {
              className: D_("euHahQ aWBg0w", { sfqYeg: f }),
              children: [
                a &&
                  x_("img", {
                    src: a,
                    className: D_("qtQ8Mg", { SKIsyQ: e }),
                    alt: "",
                    draggable: !1,
                  }),
                b &&
                  x_(__c.$U, {
                    size: "small",
                    alignment: "center",
                    tone: "secondary",
                    className: D_("_2hi6Jg", { "f4qJng fs-hide": d }),
                    Ca: "legacy",
                    children: b,
                  }),
                c,
              ],
            })
        );
        var wFc = ({ start: a, title: b, description: c, end: d }) =>
          B_(vFc, {
            children: [
              a && B_(A_, { children: [a, x_(__c.WA, { size: "0.5u" })] }),
              b && B_(A_, { children: [b, x_(__c.WA, { size: "0.5u" })] }),
              c,
              d && B_(A_, { children: [x_(__c.WA, { size: "3u" }), d] }),
            ],
          });
        var TEc =
          __webpack_require__.p + "images/d3c753601235742fdc067bc1269cc654.png";
        var xFc = __c.Ic.bN ? { container: "109jcur" } : {};
        __c.UEc = ({
          xcb: a = "large",
          title: b = __c.K("aCYw+w"),
          description: c = __c.K("W8BHNQ"),
          end: d,
        }) => {
          const e = a === "large" ? "16u" : "8u";
          return x_(__c.Ew, {
            zB: xFc.container,
            height: "full",
            width: "full",
            children: x_(wFc, {
              start:
                a !== "none" &&
                x_(__c.tFc, {
                  border: "none",
                  hG: "loaded",
                  height: e,
                  width: e,
                  src: TEc,
                }),
              title: x_(__c.$U, {
                alignment: "center",
                size: "small",
                children: b,
              }),
              description: x_(__c.px, {
                alignment: "center",
                tone: "secondary",
                children: c,
              }),
              end: d,
            }),
          });
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/6d3e358470b572a4.js.map
