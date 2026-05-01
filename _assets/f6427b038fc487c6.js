(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [27560],
  {
    /***/ 403505: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(734120);
      __web_req__(167582);
      __web_req__(559274);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var f0 = __c.f0;
        var s0 = __c.s0;
        var z = __c.z;
        var Vbd = function (a) {
            if (a.image.ref?.media.type === "RESOLVED")
              return `canva://${a.image.ref.media.id}/${a.image.ref.media.version}`;
            if (a.color === "transparent") return "transparent";
            if (a.color) {
              const b = Math.round((1 - a.qa) * 255)
                .toString(16)
                .padStart(2, "0");
              return `${a.color}${b}`;
            }
            if (a.La.ref) {
              a: switch (((a = a.La.ref), a.type)) {
                case "linear":
                  a = `linear-gradient(${a.rotation}deg, ${a.Cd.map(Ubd).join(
                    ", "
                  )})`;
                  break a;
                case "radial":
                  a = `radial-gradient(${a.Cd.map(Ubd).join(", ")})`;
                  break a;
                default:
                  throw new z(a);
              }
              return a;
            }
            if (!a.color && !a.La.ref) return "transparent";
          },
          Ubd = function (a) {
            return __c.hw(__c.bw(__c.Vv(a.color), 1 - a.qa));
          },
          Wbd = function () {
            return () => {};
          },
          Xbd = function (a) {
            const b = __c.VEc(a);
            return function () {
              return n6(__c.Ew, {
                position: "absolute",
                start: "0",
                end: "0",
                className: "E2eetA",
                children: n6(b, { xcb: "large", description: __c.K("aH0X5Q") }),
              });
            };
          },
          $bd = function (a) {
            const b = Ybd(a);
            Zbd(() => {
              if (b.current === !0 && a === !1)
                try {
                  document.dispatchEvent(
                    new PointerEvent("pointerup", {
                      bubbles: !0,
                      cancelable: !0,
                      view: window,
                      pointerId: 1,
                      pointerType: "mouse",
                    })
                  ),
                    document.dispatchEvent(
                      new MouseEvent("mouseup", {
                        bubbles: !0,
                        cancelable: !0,
                        view: window,
                      })
                    );
                } catch (c) {
                  throw Error(
                    `Failed to dispatch pointer release events for codelet iframe: ${c}`
                  );
                }
              b.current = a;
            }, [a]);
          },
          o6 = __webpack_require__(186901),
          acd = o6.h5,
          bcd = o6.mJ,
          p6 = o6.sH,
          ccd = o6.z7;
        var dcd = __webpack_require__(929846)._;
        var ecd = __webpack_require__(536618).Aj;
        var fcd = __webpack_require__(296713),
          gcd = fcd.Fragment,
          n6 = fcd.jsx,
          hcd = fcd.jsxs;
        var icd = __webpack_require__(270531).PA;
        var q6 = __webpack_require__(978109),
          Zbd = q6.useEffect,
          jcd = q6.useMemo,
          Ybd = q6.useRef,
          kcd = q6.useState;
        var lcd = __webpack_require__(815703).F;
        var mcd = __c.x0({
          C: __c.c0.of({
            dm: __c.v0(
              1,
              __c.c0.of({
                Cca: __c.p0(1, "EmbedRef"),
                config: __c.r0(
                  2,
                  s0({
                    textContent: __c.l0(1),
                    background: __c.Z_(5, __c.o0("Fill")),
                    color: __c.Z_(6, __c.o0("Fill")),
                    fontFamily: __c.w0(
                      4,
                      { type: void 0 },
                      s0({ type: f0(1, 1), fontFamily: __c.g0(2) }),
                      s0({ type: f0(1, 2), fontFamily: __c.p0(2, "FontRef") })
                    ),
                    fontWeight: __c.n0(
                      7,
                      "normal",
                      "thin",
                      "extralight",
                      "light",
                      "medium",
                      "semibold",
                      "bold",
                      "ultrabold",
                      "heavy"
                    ),
                    fontStyle: __c.n0(8, "normal", "italic"),
                    fontSize: __c.m0(11),
                    letterSpacing: __c.m0(12),
                    lineHeight: __c.m0(13),
                    xk: __c.w0(
                      9,
                      { type: void 0 },
                      s0({ type: f0(1, 1), src: __c.g0(2) }),
                      s0({ type: f0(1, 2), media: __c.p0(2, "MediaRef") }),
                      s0({ type: f0(1, 3), fill: __c.p0(2, "Fill") })
                    ),
                    Da: __c.l0(10),
                  })
                ),
              })
            ),
          }),
        });
        var ncd = class extends __c.x1 {
          rz(a, b) {
            return { ...b, textContent: a };
          }
          gx(a, b) {
            return { ...b, background: a };
          }
          hx(a, b) {
            return { ...b, color: a };
          }
          LH({ fontFamily: a, fontWeight: b, fontStyle: c, fontSize: d }, e) {
            if (a != null)
              a: switch (a.type) {
                case 1:
                  a = {
                    type: 2,
                    fontFamily: {
                      type: "font",
                      id: a.fontFamily.id,
                      version: a.fontFamily.version,
                    },
                  };
                  break a;
                case 2:
                  a = { type: 1, fontFamily: a.fontFamily };
                  break a;
                default:
                  throw new z(a);
              }
            else a = void 0;
            return {
              ...e,
              fontFamily: a,
              fontWeight: b,
              fontStyle: c,
              fontSize: d,
            };
          }
          uL(a, b) {
            return { ...b, fontSize: a };
          }
          oz(a, b) {
            return { ...b, letterSpacing: a == null ? void 0 : a * 1e3 };
          }
          qz(a, b) {
            return { ...b, lineHeight: a };
          }
          jx(a, b) {
            if (a)
              a: switch (a.type) {
                case 1:
                  a = {
                    type: 3,
                    fill: {
                      ...__c.zG,
                      image: {
                        ...__c.OH,
                        kb: void 0,
                        media: {
                          type: "RESOLVED",
                          id: a.media.id,
                          version: a.media.version,
                        },
                      },
                    },
                  };
                  break a;
                case 2:
                  a = { type: 1, src: a.media };
                  break a;
                default:
                  throw new z(a);
              }
            else a = void 0;
            return { ...b, xk: a };
          }
          nz(a, b) {
            return { ...b, Da: a };
          }
          NH(a, b) {
            return b;
          }
          OH(a, b) {
            return b;
          }
          PH(a, b) {
            return b;
          }
          MH(a, b) {
            return b;
          }
          fE(a, b) {
            return b;
          }
          gE(a, b) {
            return b;
          }
        };
        var ocd = class {
            static G(a) {
              __c.M(a, { gY: p6.ref });
            }
            constructor() {
              this.gY = (ocd.G(this), void 0);
            }
          },
          pcd = class {
            static G(a) {
              __c.M(a, { jg: p6.ref, Qaa: p6.ref, lW: p6.ref });
            }
            constructor() {
              this.jg = (pcd.G(this), void 0);
            }
          };
        var qcd = class {},
          rcd = class extends qcd {
            map(a, b) {
              b = this.rz(a.textContent, b);
              b = this.gx(a.background, b);
              b = this.hx(a.color, b);
              b = this.LH(a, b);
              b = this.oz(a.letterSpacing, b);
              b = this.qz(a.lineHeight, b);
              b = this.jx(a.xk, b);
              return (b = this.nz(a.Da, b));
            }
          },
          scd = class extends rcd {
            oz(a, b) {
              return { ...b, letterSpacing: a == null ? void 0 : a / 1e3 };
            }
            qz(a, b) {
              return { ...b, lineHeight: a };
            }
            rz(a, b) {
              return { ...b, textContent: a };
            }
            gx(a, b) {
              return { ...b, background: a != null ? Vbd(a) : void 0 };
            }
            hx(a, b) {
              return { ...b, color: a != null ? Vbd(a) : void 0 };
            }
            LH({ fontFamily: a, fontWeight: b, fontStyle: c, fontSize: d }, e) {
              b = {
                ...e,
                fontWeight: b != null ? __c.Ss(b)?.toString() : void 0,
                fontStyle: c,
                fontSize: d,
              };
              switch (a.ref?.type) {
                case void 0:
                  return b;
                case 1:
                  return { ...b, fontFamily: a.ref.fontFamily };
                case 2:
                  return { ...b, fontFamily: __c.Dq(a.ref.fontFamily) };
                default:
                  throw new z(a.ref);
              }
            }
            jx(a, b) {
              a: {
                switch (a.ref?.type) {
                  case void 0:
                    break;
                  case 1:
                    a = a.ref.src;
                    break a;
                  case 2:
                    a = `canva://${a.ref.media.id}/${a.ref.media.version}`;
                    break a;
                  case 3:
                    a = __c.y(a.ref.fill.image.ref);
                    __c.x(a.media.type === "RESOLVED");
                    a = `canva://${a.media.id}/${a.media.version}`;
                    break a;
                  default:
                    throw new z(a.ref);
                }
                a = void 0;
              }
              return { ...b, xk: a };
            }
            nz(a, b) {
              return { ...b, Da: a };
            }
          };
        var tcd = class {
          subscribe(a) {
            this.Kj.add(a);
            return () => {
              this.Kj.delete(a);
            };
          }
          dispose() {
            this.Oi.forEach((a) => a());
            this.Oi = [];
          }
          FWa(a, b) {
            const c = new Map();
            return bcd(
              () => {
                const d = this.sj(a.config).filter(
                  ({ key: e, snapshot: f }) => {
                    const g = c.get(e);
                    c.set(e, f);
                    return new (class extends __c.aTc {
                      rz(h, k) {
                        return k || h !== g?.textContent;
                      }
                      gx(h, k) {
                        return k || h !== g?.background;
                      }
                      hx(h, k) {
                        return k || h !== g?.color;
                      }
                      d_a(h, k) {
                        return k || h !== g?.fontFamily;
                      }
                      f_a(h, k) {
                        return k || h !== g?.fontWeight;
                      }
                      e_a(h, k) {
                        return k || h !== g?.fontStyle;
                      }
                      uL(h, k) {
                        return k || h !== g?.fontSize;
                      }
                      oz(h, k) {
                        return k || h !== g?.letterSpacing;
                      }
                      qz(h, k) {
                        return k || h !== g?.lineHeight;
                      }
                      jx(h, k) {
                        return k || h !== g?.xk;
                      }
                      nz(h, k) {
                        return k || h !== g?.Da;
                      }
                      NH(h, k) {
                        return k || h !== g?.left;
                      }
                      OH(h, k) {
                        return k || h !== g?.top;
                      }
                      PH(h, k) {
                        return k || h !== g?.width;
                      }
                      MH(h, k) {
                        return k || h !== g?.height;
                      }
                      fE(h, k) {
                        return k || h !== g?.rotation;
                      }
                      gE(h, k) {
                        return k || h !== g?.visibility;
                      }
                    })().map(f, !1);
                  }
                );
                return Promise.all(
                  d.map(async ({ key: e, snapshot: f }) => {
                    const g = dcd()();
                    try {
                      const h = __c.xKc(e, a.config) ? 7 : 6;
                      return [
                        e,
                        g.r(
                          await g.s(__c.OKc(f, { xa: this.xa, Uk: this.Uk }, h))
                        ),
                      ];
                    } finally {
                      g.s();
                    }
                  })
                );
              },
              async (d) => {
                const e = dcd()();
                try {
                  try {
                    e.r(
                      await e.s(
                        b.Ft(
                          new __c.HRc({ config: new Map(e.r(await e.s(d))) })
                        )
                      )
                    );
                  } catch (f) {
                    e.r(), this.J.Ob(f);
                  }
                } finally {
                  e.s();
                }
              },
              { fireImmediately: !0 }
            );
          }
          constructor(a, b, c, d, e) {
            this.config = a;
            this.xa = b;
            this.Uk = c;
            this.Tj = d;
            this.J = e;
            this.Kj = new Set();
            this.Oi = [];
            this.Qza = (f, g, h) => {
              this.dispose();
              this.Oi.push(this.FWa(f, h));
              g.Jb > 10 &&
                g.Zm &&
                ccd(
                  () => this.config.jg != null,
                  () => {
                    this.config.jg.M0b(f, h);
                  }
                );
              return {
                V8a: {
                  gka: async (k) => {
                    this.config.jg?.NXb(f, k);
                    return new __c.zJc();
                  },
                  mka: async (k) => {
                    if (g.Fe == null) return new __c.g1();
                    this.config.jg?.KXb(f, g.Fe, k);
                    return new __c.g1();
                  },
                  hga: async (k) => {
                    if (g.Fe == null) return new __c.h1();
                    this.config.jg?.HXb(f, g.Fe, k.rect);
                    return new __c.h1();
                  },
                  tla: async (k) => {
                    this.config.jg?.uYb(f, k.qq, k.textContent);
                    return new __c.DJc();
                  },
                  ula: async (k) => {
                    if (g.Fe == null) return new __c.i1();
                    this.config.jg?.vYb(f, g.Fe, k);
                    return new __c.i1();
                  },
                  w$: async (k) => {
                    this.config.jg?.w$(k.qq);
                    return new __c.GJc();
                  },
                  x4: async () => {
                    this.config.jg?.x4(f);
                    return new __c.IJc();
                  },
                },
              };
            };
            this.t$ = () => ({ zUa: { yUa: this.X6 } });
            this.X6 = async (f) => {
              const g = {
                height: f.body.scrollHeight,
                width: f.body.scrollWidth,
              };
              this.Kj.forEach((h) => h(g));
              return new __c.n1();
            };
            this.VU = (f) => {
              const g =
                this.Tj && new __c.h2({ C5: this.Tj.id, Jd: this.Tj.Jd });
              return {
                Dqa: {
                  vta: () =>
                    new __c.e1({
                      zi: f.page?.container?.id,
                      Fe: f.Fe,
                      Bp: f.page?.id,
                      t_a: g,
                      KR: f.page?.container.extension,
                    }),
                  W6: () => new __c.f1(),
                },
              };
            };
            this.WU = (f) => ({
              YAa: {
                xta: () => new __c.o1({ zi: f.page?.container?.id, Fe: f.Fe }),
                tta: () => new __c.p1(),
              },
            });
            this.NA = () => {
              this.dispose();
            };
            this.LWa = (f, g) =>
              g.Jb === 10
                ? !0
                : g.page.type === "controlled"
                ? !1
                : ((f = f.dm.ref) && this.config.jg?.l4b(f)) ?? !1;
            this.sj = ecd((f) => [...f.entries()].map(this.LYa));
            this.LYa = ecd(([f, g]) => ({
              key: f,
              snapshot: new scd().map(g, {
                textContent: void 0,
                backgroundColor: void 0,
                background: void 0,
                color: void 0,
                fontFamily: void 0,
                fontWeight: void 0,
                fontStyle: void 0,
                fontSize: void 0,
                letterSpacing: void 0,
                lineHeight: void 0,
                xk: void 0,
                Da: void 0,
                left: void 0,
                top: void 0,
                width: void 0,
                height: void 0,
                rotation: void 0,
                visibility: void 0,
              }),
            }));
          }
        };
        var ucd = icd(
          ({
            local: a,
            dm: b,
            Fa: c,
            configuration: d,
            Qa: e,
            xi: f,
            Xt: g,
            ce: h,
          }) => {
            const k = jcd(
              () => ({
                data: () => e.VU(c),
                jg: (l) => e.Qza(b, c, l),
                CU: () => e.t$(),
                telemetry: () => e.WU(c),
              }),
              [c, b, e]
            );
            return hcd(gcd, {
              children: [
                n6(g, {
                  Wfa: k,
                  url: b.Cca.id,
                  NA: e.NA,
                  xi: f || a.gY != null,
                  nx: h.nx,
                }),
                d.lW && c.Jb > 10 && c.Zm ? n6(d.lW, { dm: b }) : null,
                n6(h.GL, { hPb: a.gY?.HIb != null }),
              ],
            });
          }
        );
        __c.bLc = {
          Td: () => ({
            MFb(a) {
              var b;
              if ((b = a)) {
                b = { type: "embed", id: a.hEb, version: 0 };
                a = a.config;
                const c = new Map(),
                  d = new ncd();
                for (const [e, f] of a.entries())
                  c.set(
                    e,
                    d.map(__c.v1(f), {
                      textContent: void 0,
                      background: void 0,
                      color: void 0,
                      fontFamily: void 0,
                      fontWeight: void 0,
                      fontStyle: void 0,
                      fontSize: void 0,
                      letterSpacing: void 0,
                      lineHeight: void 0,
                      xk: void 0,
                      Da: void 0,
                    })
                  );
                b = { Cca: b, config: c };
              }
              return {
                data: { C: { dm: b }, document: {} },
                L: { width: 1366, height: 768 },
              };
            },
          }),
          pk: __c.vA()(({ Wz: a, bg: b }) => {
            const c = a.cb;
            let { J: d } = a;
            const e = b.Xt;
            a = b.xa;
            const f = b.FZ,
              g = b.yL,
              h = b.Tj,
              k = new pcd();
            k.Uk = g ? new __c.ZSc(g) : void 0;
            k.Uz = a;
            h != null &&
              ((k.Uk = k.Uk && new __c.UAc(h, k.Uk)),
              (k.Uz = k.Uz && new __c.TAc(h, k.Uz)));
            const l = p6.box(void 0, { deep: !1 });
            f != null &&
              f().then(
                lcd.wrap((m) => {
                  acd(() => {
                    l.set(Xbd(m));
                  });
                })
              );
            d = d.Md("codelet2Widget");
            return {
              ...__c.qV,
              SHa: Wbd(),
              metadata: { type: "codelet2", name: __c.K("Iub/AA") },
              Yz: () => new ocd(),
              C: __c.uA(
                icd(({ data: { C: m, local: n }, Fa: p, mB: q, ce: r }) => {
                  const [t] = kcd(
                    () => new tcd(k, __c.y(k.Uz), __c.y(k.Uk), h, d)
                  );
                  Zbd(() => {
                    q?.(t);
                  }, [t, q]);
                  Zbd(() => {
                    const B = [];
                    B.push(
                      ccd(
                        () => k.jg != null,
                        () => {
                          p.Jb > 10 && p.Zm && B.push(k.jg.N0b(m));
                        }
                      )
                    );
                    return () => {
                      B.forEach((C) => C());
                    };
                  }, [m, p]);
                  const u = t.LWa(m, p);
                  $bd(u);
                  a: if (c == null) var v = !1;
                  else
                    switch (c.status) {
                      case 1:
                        v = !1;
                        break a;
                      case 2:
                        v = !0;
                        break a;
                      default:
                        throw new z(c.status);
                    }
                  const A = l.get();
                  return v && A != null
                    ? n6(A, {})
                    : m.dm.ref != null
                    ? n6(ucd, {
                        Fa: p,
                        C: m,
                        local: n,
                        dm: m.dm.ref,
                        configuration: k,
                        Qa: t,
                        xi: u,
                        Xt: e,
                        ce: r,
                      })
                    : k.Qaa != null
                    ? n6(k.Qaa, {})
                    : null;
                })
              ),
              exports: { configuration: k },
            };
          }),
          Ud: mcd,
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/f6427b038fc487c6.js.map
