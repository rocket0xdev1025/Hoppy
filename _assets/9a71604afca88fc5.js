(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [97633],
  {
    /***/ 460564: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(734120);
      __web_req__(167582);
      __web_req__(559274);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var c0 = __c.c0;
        var s0 = __c.s0;
        var p0 = __c.p0;
        var f0 = __c.f0;
        var z = __c.z;
        var wcd = function (a) {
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
                  a = `linear-gradient(${a.rotation}deg, ${a.Cd.map(vcd).join(
                    ", "
                  )})`;
                  break a;
                case "radial":
                  a = `radial-gradient(${a.Cd.map(vcd).join(", ")})`;
                  break a;
                default:
                  throw new z(a);
              }
              return a;
            }
            if (!a.color && !a.La.ref) return "transparent";
          },
          vcd = function (a) {
            return __c.hw(__c.bw(__c.Vv(a.color), 1 - a.qa));
          },
          xcd = function () {
            return () => {};
          },
          ycd = function (a) {
            const b = __c.VEc(a);
            return function () {
              return r6(__c.Ew, {
                position: "absolute",
                start: "0",
                end: "0",
                className: "mOmbKA",
                children: r6(b, { xcb: "large", description: __c.K("aH0X5Q") }),
              });
            };
          },
          Bcd = function (a) {
            const b = zcd(a);
            Acd(() => {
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
          s6 = __webpack_require__(186901),
          Ccd = s6.EW,
          Dcd = s6.h5,
          Ecd = s6.mJ,
          t6 = s6.sH,
          Fcd = s6.z7;
        var Gcd = __webpack_require__(929846)._;
        var Hcd = __webpack_require__(536618).Aj;
        var Icd = __webpack_require__(296713),
          r6 = Icd.jsx,
          Jcd = Icd.jsxs;
        var Kcd = __webpack_require__(270531).PA;
        var u6 = __webpack_require__(978109),
          Acd = u6.useEffect,
          Lcd = u6.useMemo,
          zcd = u6.useRef,
          Mcd = u6.useState;
        var Ncd = __webpack_require__(815703).F;
        var Ocd = { type: f0(1, 1), element: p0(2, "TextElement") },
          Pcd = s0(Ocd),
          Qcd = { type: f0(1, 2), element: p0(2, "RectElement") },
          Rcd = s0(Qcd),
          Scd = { type: f0(1, 3), element: p0(2, "ShapeElement") },
          Tcd = __c.u0({ type: void 0 }, Pcd, Rcd, s0(Scd)),
          Ucd = __c.x0({
            C: c0.of({
              dm: __c.v0(
                1,
                c0.of({
                  Cca: p0(1, "EmbedRef"),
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
                        s0({ type: f0(1, 2), fontFamily: p0(2, "FontRef") })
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
                        s0({ type: f0(1, 2), media: p0(2, "MediaRef") }),
                        s0({ type: f0(1, 3), fill: p0(2, "Fill") })
                      ),
                      Da: __c.l0(10),
                      position: __c.v0(
                        15,
                        c0.of({ left: __c.e0(1), top: __c.e0(2) })
                      ),
                      L: __c.v0(
                        16,
                        c0.of({ width: __c.e0(1), height: __c.e0(2) })
                      ),
                      rotation: __c.m0(17),
                      visibility: __c.n0(18, "hidden"),
                    })
                  ),
                  elements: c0.listRef(14, Tcd),
                })
              ),
            }),
          });
        var Vcd = class extends __c.x1 {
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
            const c = b.position?.top;
            return a == null && c == null
              ? { ...b, position: void 0 }
              : { ...b, position: { left: a ?? 0, top: c ?? 0 } };
          }
          OH(a, b) {
            const c = b.position?.left;
            return c == null && a == null
              ? { ...b, position: void 0 }
              : { ...b, position: { left: c ?? 0, top: a ?? 0 } };
          }
          PH(a, b) {
            const c = b.L?.height;
            return a == null && c == null
              ? { ...b, L: void 0 }
              : { ...b, L: { width: a ?? 0, height: c ?? 0 } };
          }
          MH(a, b) {
            const c = b.L?.width;
            return c == null && a == null
              ? { ...b, L: void 0 }
              : { ...b, L: { width: c ?? 0, height: a ?? 0 } };
          }
          fE(a, b) {
            return { ...b, rotation: a };
          }
          gE(a, b) {
            return { ...b, visibility: a };
          }
        };
        var Wcd = class {
            static G(a) {
              __c.M(a, { gY: t6.ref });
            }
            constructor() {
              this.gY = (Wcd.G(this), void 0);
            }
          },
          Xcd = class {
            static G(a) {
              __c.M(a, { jg: t6.ref, Qaa: t6.ref, lW: t6.ref, C0a: t6.ref });
            }
            constructor() {
              this.jg = (Xcd.G(this), void 0);
            }
          };
        var Ycd = class {},
          Zcd = class extends Ycd {
            map(a, b) {
              b = this.rz(a.textContent, b);
              b = this.gx(a.background, b);
              b = this.hx(a.color, b);
              b = this.LH(a, b);
              b = this.oz(a.letterSpacing, b);
              b = this.qz(a.lineHeight, b);
              b = this.jx(a.xk, b);
              b = this.nz(a.Da, b);
              var c = a.position?.ref;
              b =
                c == null
                  ? { ...b, left: void 0, top: void 0 }
                  : { ...b, left: c.left, top: c.top };
              c = a.L?.ref;
              b =
                c == null
                  ? { ...b, width: void 0, height: void 0 }
                  : { ...b, width: c.width, height: c.height };
              b = this.fE(a.rotation, b);
              return (b = this.gE(a.visibility, b));
            }
          },
          $cd = class extends Zcd {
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
              return { ...b, background: a != null ? wcd(a) : void 0 };
            }
            hx(a, b) {
              return { ...b, color: a != null ? wcd(a) : void 0 };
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
            fE(a, b) {
              return { ...b, rotation: a };
            }
            gE(a, b) {
              return { ...b, visibility: a === "hidden" ? "hidden" : void 0 };
            }
          };
        var add = class {
          static G(a) {
            __c.M(a, { MWa: Ccd });
          }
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
          get MWa() {
            return this.config.jg?.MWa() ?? !1;
          }
          FWa(a, b) {
            const c = new Map();
            return Ecd(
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
                    const g = Gcd()();
                    try {
                      const h = __c.xKc(e, a.config) ? 7 : 6;
                      return [
                        e,
                        g.r(
                          await g.s(__c.VKc(f, { xa: this.xa, Uk: this.Uk }, h))
                        ),
                      ];
                    } finally {
                      g.s();
                    }
                  })
                );
              },
              async (d) => {
                const e = Gcd()();
                try {
                  try {
                    e.r(
                      await e.s(
                        b.Ft(
                          new __c.rSc({ config: new Map(e.r(await e.s(d))) })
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
            this.Kj = (add.G(this), new Set());
            this.Oi = [];
            this.Sza = (f, g, h) => {
              this.dispose();
              this.Oi.push(this.FWa(f, h));
              g.Jb > 10 &&
                g.Zm &&
                Fcd(
                  () => this.config.jg != null,
                  () => {
                    this.config.jg.M0b(f, h);
                  }
                );
              return {
                knb: {
                  gka: async (k) => {
                    this.config.jg?.NXb(f, k);
                    return new __c.RJc();
                  },
                  mka: async (k) => {
                    if (g.Fe == null) return new __c.j1();
                    this.config.jg?.KXb(f, g.Fe, k);
                    return new __c.j1();
                  },
                  hga: async (k) => {
                    if (g.Fe == null) return new __c.k1();
                    this.config.jg?.HXb(f, g.Fe, k.rect);
                    return new __c.k1();
                  },
                  tla: async (k) => {
                    this.config.jg?.uYb(f, k.qq, k.textContent);
                    return new __c.VJc();
                  },
                  R9a: async (k) => {
                    this.config.jg?.Fwc(f, k.qq, k.hGa, k.OSb);
                    return new __c.l1();
                  },
                  ula: async (k) => {
                    if (g.Fe == null) return new __c.m1();
                    this.config.jg?.vYb(f, g.Fe, k);
                    return new __c.m1();
                  },
                  w$: async (k) => {
                    this.config.jg?.w$(k.qq);
                    return new __c.ZJc();
                  },
                  x4: async () => {
                    this.config.jg?.x4(f);
                    return new __c.aKc();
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
            this.sj = Hcd((f) => [...f.entries()].map(this.LYa));
            this.LYa = Hcd(([f, g]) => ({
              key: f,
              snapshot: new $cd().map(g, {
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
        var bdd = Kcd(
          ({
            C: a,
            local: b,
            dm: c,
            Fa: d,
            configuration: e,
            Qa: f,
            xi: g,
            Xt: h,
            ce: k,
            fK: l,
          }) => {
            const m = Lcd(
              () => ({
                data: () => f.VU(d),
                cB: (n) => f.Sza(c, d, n),
                CU: () => f.t$(),
                telemetry: () => f.WU(d),
              }),
              [d, c, f]
            );
            return Jcd("div", {
              style: { position: "relative", width: "100%", height: "100%" },
              children: [
                r6(h, {
                  Wfa: m,
                  url: c.Cca.id,
                  NA: f.NA,
                  xi: g || b.gY != null,
                  nx: k.nx,
                }),
                e.C0a && l?.layout === 2 ? r6(e.C0a, {}) : null,
                e.lW && d.Jb > 10 && d.Zm
                  ? r6(e.lW, { dm: c, local: b, ce: k })
                  : null,
                r6(k.GL, { hPb: b.gY?.HIb != null }),
                a.dm.ref?.elements
                  .toArray()
                  .map(({ element: n }) =>
                    r6(
                      "div",
                      {
                        style: { position: "absolute", top: 0 },
                        children: r6(k.R2, { element: n, C0: !f.MWa }),
                      },
                      n.id
                    )
                  ),
              ],
            });
          }
        );
        __c.cLc = {
          Td: () => ({
            MFb(a) {
              var b;
              if ((b = a)) {
                b = { type: "embed", id: a.hEb, version: 0 };
                var c = a.config;
                const d = new Map(),
                  e = new Vcd();
                for (const [f, g] of c.entries())
                  d.set(
                    f,
                    e.map(__c.v1(g), {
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
                      position: void 0,
                      L: void 0,
                      rotation: void 0,
                      visibility: void 0,
                    })
                  );
                b = { Cca: b, config: d, elements: [] };
              }
              return {
                data: { C: { dm: b }, document: {} },
                L: { width: a?.L?.width ?? 1920, height: a?.L?.height ?? 1080 },
              };
            },
          }),
          pk: __c.vA()(({ Wz: a, bg: b }) => {
            const c = a.cb,
              d = a.fK;
            let { J: e } = a;
            const f = b.Xt;
            a = b.xa;
            const g = b.FZ,
              h = b.yL,
              k = b.Tj,
              l = new Xcd();
            l.Uk = h ? new __c.ZSc(h) : void 0;
            l.Uz = a;
            k != null &&
              ((l.Uk = l.Uk && new __c.UAc(k, l.Uk)),
              (l.Uz = l.Uz && new __c.TAc(k, l.Uz)));
            const m = t6.box(void 0, { deep: !1 });
            g != null &&
              g().then(
                Ncd.wrap((n) => {
                  Dcd(() => {
                    m.set(ycd(n));
                  });
                })
              );
            e = e.Md("codelet3Widget");
            return {
              ...__c.qV,
              SHa: xcd(),
              metadata: { type: "codelet3", name: __c.K("lr1RzQ") },
              Yz: () => new Wcd(),
              C: __c.uA(
                Kcd(({ data: { C: n, local: p }, Fa: q, mB: r, ce: t }) => {
                  const [u] = Mcd(
                    () => new add(l, __c.y(l.Uz), __c.y(l.Uk), k, e)
                  );
                  Acd(() => {
                    r?.(u);
                  }, [u, r]);
                  Acd(() => {
                    const C = [];
                    C.push(
                      Fcd(
                        () => l.jg != null,
                        () => {
                          q.Jb > 10 && q.Zm && C.push(l.jg.N0b(n));
                        }
                      )
                    );
                    return () => {
                      C.forEach((D) => D());
                    };
                  }, [n, q]);
                  const v = u.LWa(n, q);
                  Bcd(v);
                  a: if (c == null) var A = !1;
                  else
                    switch (c.status) {
                      case 1:
                        A = !1;
                        break a;
                      case 2:
                        A = !0;
                        break a;
                      default:
                        throw new z(c.status);
                    }
                  const B = m.get();
                  return A && B != null
                    ? r6(B, {})
                    : n.dm.ref != null
                    ? r6(bdd, {
                        Fa: q,
                        C: n,
                        local: p,
                        dm: n.dm.ref,
                        configuration: l,
                        Qa: u,
                        xi: v,
                        Xt: f,
                        ce: t,
                        fK: d,
                      })
                    : l.Qaa != null
                    ? r6(l.Qaa, {})
                    : null;
                }),
                {
                  $sa: (n) =>
                    __c.Pq(() => {
                      const p = n.C.dm.ref;
                      return p != null ? p.elements.map((q) => q.element) : [];
                    }),
                }
              ),
              exports: { configuration: l },
            };
          }),
          Ud: Ucd,
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/9a71604afca88fc5.js.map
