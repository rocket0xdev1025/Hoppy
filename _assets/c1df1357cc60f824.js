(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [20814],
  {
    /***/ 285983: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(734120);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var W = __c.W;
        var G = __c.G;
        var lbd = function (a, b) {
            if (!a.ok)
              throw Error(
                `Encountered an error while sending ${b} request: ${a.error}`
              );
            if (a.value == null) throw Error(`${b}: Result cannot be empty`);
            return a.value;
          },
          obd = async function (a, b) {
            const c = (0, __c.b1)()();
            try {
              const d = c.r(
                  await c.s(a.EHa.request("RENDER_ELEMENT", mbd.serialize(b)))
                ),
                e = lbd(d, "RENDER_ELEMENT");
              return nbd.V(e);
            } finally {
              c.s();
            }
          },
          rbd = async function (a, b) {
            const c = (0, __c.b1)()();
            try {
              const d = c.r(
                  await c.s(a.EHa.request("SET_CAPABILITY", pbd.serialize(b)))
                ),
                e = lbd(d, "SET_CAPABILITY");
              return qbd.V(e);
            } finally {
              c.s();
            }
          },
          ubd = async function (a, b) {
            const c = (0, __c.b1)()();
            try {
              const d = c.r(
                  await c.s(
                    a.EHa.request("SET_EDIT_PANEL_VALUE", sbd.serialize(b))
                  )
                ),
                e = lbd(d, "SET_EDIT_PANEL_VALUE");
              return tbd.V(e);
            } finally {
              c.s();
            }
          },
          k6 = async function (a, b) {
            const c = j6()();
            try {
              const [d] = c.r(await c.s(a.dN([b])));
              return new __c.j2({ id: b.id, url: d.fonts[0].files[0].url });
            } finally {
              c.s();
            }
          },
          vbd = async function (a, b, c) {
            const d = j6()();
            try {
              const e = d.r(await d.s(k6(a, c)));
              return rbd(b, e);
            } finally {
              d.s();
            }
          },
          ybd = async function (a, b, c, d, e, f, g) {
            const h = j6()();
            try {
              try {
                wbd >= 0 &&
                  setTimeout(
                    xbd.wrap(() => a.Lza()),
                    wbd
                  );
                const k = b.Dsa.ref?.first(),
                  l = a.xa,
                  m = h.r(
                    await h.s(
                      obd(c, {
                        config: b.config,
                        EY:
                          l != null && k != null
                            ? h.r(await h.s(k6(l, k)))
                            : void 0,
                      })
                    )
                  );
                a.config.jg?.YBa({ ...m, kN: m.kN?.size }, b, d, e, f, g);
              } catch (k) {
                h.r(), a.J.xL(k);
              } finally {
                a.Lza();
              }
            } finally {
              h.s();
            }
          },
          mbd = G(
            () => ({
              config: __c.X("config", 1),
              EY: __c.F("fontEditable", 2, __c.j2),
            }),
            { mc: 0 }
          ),
          nbd = G(
            () => ({
              config: W("config", 1),
              x9: __c.Pa("recolorables", 4, __c.k2),
              CCb: __c.Pa("borderables", 5, __c.mSc),
              RIb: __c.Pa("editPanelValues", 6, __c.nSc),
              kN: __c.F("fontSizeable", 7, __c.l2),
              EY: __c.F("fontEditable", 8, __c.j2),
            }),
            { mc: 0 }
          ),
          pbd = __c.eb(
            () => ({ type: [1, __c.k2, 2, __c.mSc, 3, __c.j2, 5, __c.l2] }),
            () => ({}),
            { mc: 0 }
          ),
          qbd = G(() => ({ config: W("config", 1) }), { mc: 0 }),
          sbd = G(() => ({ id: W(1), value: W(2) })),
          tbd = G(() => ({ config: W(1) })),
          l6 = __webpack_require__(186901),
          zbd = l6.h5,
          Abd = l6.mJ,
          Bbd = l6.sH,
          Cbd = l6.XI;
        var xbd = __webpack_require__(815703).F;
        var j6 = __webpack_require__(929846)._;
        var Dbd = __webpack_require__(296713),
          m6 = Dbd.jsx,
          Ebd = Dbd.jsxs;
        var Fbd = __webpack_require__(270531).PA;
        var Gbd = __webpack_require__(978109),
          Hbd = Gbd.useEffect,
          Ibd = Gbd.useMemo,
          Jbd = Gbd.useState;
        var Kbd = class {
          static G(a) {
            __c.M(a, { Fe: Bbd.ref });
          }
          constructor(a) {
            this.Fe = (Kbd.G(this), void 0);
            this.Fe = a;
          }
        };
        var Lbd = class {};
        var wbd = __c.sb("629bde84", 3e3),
          Mbd = class {
            static G(a) {
              __c.M(a, { yZ: Bbd.ref, Lza: Cbd });
            }
            subscribe(a) {
              this.Kj.add(a);
              return () => {
                this.Kj.delete(a);
              };
            }
            async wta(a, b, c, d, e, f) {
              const g = j6()();
              try {
                const h = a.Dsa.ref?.first(),
                  k = this.xa,
                  l = a.config != null && a.config !== "" ? a.config : b.config;
                this.config.jg?.YBa({ config: l }, a, c, d, e, f);
                let m;
                try {
                  m =
                    k != null && h != null ? g.r(await g.s(k6(k, h))) : void 0;
                } catch (n) {
                  g.r(), this.J.Ob(n);
                }
                return new __c.LJc({
                  config:
                    a.config != null && a.config !== "" ? a.config : void 0,
                  EY: m,
                });
              } finally {
                g.s();
              }
            }
            constructor(a, b, c, d) {
              this.config = a;
              this.xa = b;
              this.J = c;
              this.Tj = d;
              this.Kj = (Mbd.G(this), new Set());
              this.yZ = !1;
              this.notifyListeners = (e) => {
                this.Kj.forEach((f) => f(e));
              };
              this.Rza = (e, f) => {
                this.oq?.();
                this.oq = void 0;
                const g = (r) => rbd(f, new __c.k2(r)),
                  h = this.xa,
                  k = h ? (r) => vbd(h, f, r) : void 0,
                  l = (r) => ubd(f, new sbd(r)),
                  m = (r) => rbd(f, new __c.l2({ size: r })),
                  n = {
                    wta: async (r) => this.wta(e, r, g, k, m, l),
                    zta: (r) => {
                      this.config.jg?.YBa(
                        { ...r, kN: r.kN?.size },
                        e,
                        g,
                        k,
                        m,
                        l
                      );
                      return new __c.NJc();
                    },
                    X6: this.EOb,
                  },
                  p = Abd(
                    () => e.config,
                    async (r) => {
                      const t = j6()();
                      try {
                        const u = t.r(
                          await t.s(obd(f, { config: r, EY: void 0 }))
                        );
                        u.config &&
                          u.config !== r &&
                          this.config.jg?.YBa(
                            { ...u, kN: u.kN?.size },
                            e,
                            g,
                            k,
                            m,
                            l
                          );
                      } finally {
                        t.s();
                      }
                    }
                  ),
                  q = Abd(
                    () => e.Dsa.ref?.first(),
                    async (r) => {
                      const t = j6()();
                      try {
                        const u = e.config,
                          v = this.xa,
                          A = t.r(
                            await t.s(
                              obd(f, {
                                config: u,
                                EY:
                                  v != null && r != null
                                    ? t.r(await t.s(k6(v, r)))
                                    : void 0,
                              })
                            )
                          );
                        A.config &&
                          A.config !== u &&
                          this.config.jg?.YBa(
                            { ...A, kN: A.kN?.size },
                            e,
                            g,
                            k,
                            m,
                            l
                          );
                      } finally {
                        t.s();
                      }
                    }
                  );
                this.oq = () => {
                  p();
                  q();
                };
                ybd(this, e, f, g, k, m, l);
                return { Y8a: n };
              };
              this.VU = (e) => {
                const f =
                  this.Tj && new __c.h2({ C5: this.Tj.id, Jd: this.Tj.Jd });
                return {
                  Dqa: {
                    vta: () =>
                      new __c.e1({
                        zi: e.page?.container?.id,
                        Fe: e.Fe,
                        t_a: f,
                        KR: e.page?.container?.extension,
                      }),
                    W6: () => new __c.f1(),
                  },
                };
              };
              this.WU = (e) => ({
                YAa: {
                  xta: () =>
                    new __c.o1({ zi: e.page?.container?.id, Fe: e.Fe }),
                  tta: () => new __c.p1(),
                },
              });
              this.Lza = () => {
                this.yZ = !0;
              };
              this.NA = () => {
                this.oq?.();
              };
              this.EOb = (e) => {
                this.notifyListeners({
                  height: e.body.scrollHeight,
                  width: e.body.scrollWidth,
                });
              };
            }
          };
        var Nbd = __c.c0,
          Obd = Nbd.of,
          Pbd = __c.p0(1, "EmbedRef"),
          Qbd = __c.d0(35),
          Rbd = __c.l0(29),
          Sbd;
        Sbd = __c.a0(6, __c.c0.LJ(__c.o0("FontRef")));
        var Tbd = __c.x0({
          C: Obd.call(Nbd, { tHa: Pbd, f5a: Qbd, config: Rbd, Dsa: Sbd }),
        });
        __c.aLc = {
          Td: () => ({
            Ggc(a, b) {
              return {
                data: {
                  C: {
                    tHa: { type: "embed", id: a, version: 0 },
                    f5a: b,
                    config: void 0,
                    Dsa: void 0,
                  },
                  document: {},
                },
                L: { width: 1366, height: 768 },
              };
            },
          }),
          pk: __c.vA()(({ bg: a, Wz: b }) => {
            const c = a.Xt,
              d = a.xa,
              e = a.Tj,
              f = b.J,
              g = new Lbd();
            return {
              ...__c.qV,
              metadata: {
                type: "codelet",
                name: __c.K("4kcGvw"),
                vP: (h) => h.f5a,
              },
              Yz: () => new Kbd(void 0),
              C: __c.uA(
                Fbd(
                  ({
                    data: { C: h, local: k },
                    ce: { $Ca: l, oDa: m, nx: n },
                    Fa: p,
                    mB: q,
                  }) => {
                    zbd(() => {
                      k.Fe = p.Fe;
                    });
                    const [r] = Jbd(() => new Mbd(g, d, f, e));
                    Hbd(() => {
                      q?.(r);
                    }, [r, q]);
                    const t = Ibd(
                      () => ({
                        data: () => r.VU(p),
                        element: (u) => r.Rza(h, u),
                        telemetry: () => r.WU(p),
                      }),
                      [p, h, r]
                    );
                    return Ebd("div", {
                      className: "guWTXA",
                      children: [
                        m6(l, {
                          url: h.tHa.id,
                          children: ({ xi: u }) =>
                            m6(c, {
                              url: h.tHa.id,
                              xi: u,
                              Wfa: t,
                              NA: r.NA,
                              Ewc: r.Lza,
                              nx: n,
                            }),
                        }),
                        p.Jb > 10 &&
                          h.config != null &&
                          !r.yZ &&
                          m6("div", {
                            className: "djA3nQ",
                            children: m6(m, {}),
                          }),
                      ],
                    });
                  }
                )
              ),
              exports: { config: g },
            };
          }),
          Ud: Tbd,
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/c1df1357cc60f824.js.map
