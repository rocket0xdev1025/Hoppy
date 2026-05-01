(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [43432],
  {
    /***/ 510547: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(734120);
      __web_req__(63272);
      __web_req__(732954);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var M = __c.M;
        var y = __c.y;
        var x7 = async function (a, b) {
            return a.yCa(b, async () => {
              const c = (0, __c.Cc)()();
              try {
                if (a.L8a == null)
                  throw Error("Scene document resources are not supported");
                const d = c.r(
                    await c.s(a.L8a.Wm({ id: b, version: 1 }, void 0))
                  ),
                  e = {
                    id: d.id,
                    files: { mta: d.content.url, Hq: d.Bd?.url },
                    qU: d.qU,
                  };
                (0, __c.ic)(() => {
                  a.scenes.set(e.id, e);
                });
                return e;
              } finally {
                c.s();
              }
            });
          },
          aid = function (a, b) {
            a.yfb ||
              (a.yfb = (async () => {
                const c = y7()();
                try {
                  const [d, e] = c.r(
                    await c.s(Promise.all([z7(Yhd), z7(Zhd)]))
                  );
                  return $hd(b, d, e);
                } finally {
                  c.s();
                }
              })());
            return a.yfb;
          },
          bid = async function (a, b) {
            a = y(a.Tf.s_a);
            return b.load(a);
          },
          did = async function (a, b) {
            const c = y7()();
            try {
              const d = c.r(await c.s(z7(b))),
                e = y(a.Tf.s_a),
                f = c.r(await c.s(aid(a, e)));
              return new cid(d, f);
            } finally {
              c.s();
            }
          },
          z7 = async function (a) {
            const b = y7()();
            try {
              const c = b.r(await b.s(fetch(a)));
              if (!c.ok) throw Error(`status: ${c.status} for url: ${a}`);
              return new Uint8Array(b.r(await b.s(c.arrayBuffer())));
            } finally {
              b.s();
            }
          },
          eid = function (a, b, c) {
            let d = b - 1,
              e = 0,
              f = c - 1,
              g = 0;
            for (let h = 0; h < c; h++)
              for (let k = 0; k < b; k++)
                a[3 + (h * b + k) * 4] !== 0 &&
                  ((d = Math.min(d, k)),
                  (e = Math.max(e, k)),
                  (f = Math.min(f, h)),
                  (g = Math.max(g, h)));
            a = g - f + 1;
            return { left: d, top: c - (f + a), width: e - d + 1, height: a };
          },
          fid = async function (a, b) {
            const c = y7()();
            try {
              c.r(await c.s(a.Tf.qwb));
              const d = c.r(await c.s(did(a.MF, b)));
              a.store.pbb = d;
              const e = c.r(await c.s(bid(a.MF, d)));
              a.store.xS = e;
              return !0;
            } finally {
              c.s();
            }
          },
          gid = function (a, b) {
            a.store.xS = b;
            a.Tf.y9.push(a.Sfa);
            A7(() => {
              a.store.isInitialized = !0;
              a.store.$d = !1;
            });
          },
          iid = function (a) {
            if (a.store.Ff) {
              const b = requestAnimationFrame(hid.wrap(() => iid(a)));
              a.store.goa = b;
              a.render({ jH: a.store.jH });
            }
          },
          lid = function ({ MF: a, Tf: b }) {
            const c = new jid();
            return new kid(c, a, b);
          },
          B7 = function (a, b, c) {
            a.canvas.width = b;
            a.canvas.height = c;
          },
          mid = function (a, b) {
            a.y9 = a.y9.filter((c) => c !== b);
          },
          nid = function (a) {
            return { width: a.canvas.width, height: a.canvas.height };
          },
          qid = async function (a) {
            const b = y7()();
            try {
              a.i3 || (a.i3 = oid(a));
              try {
                const [{ default: c, WebGlRenderer: d }, { default: e }] = b.r(
                  await b.s(
                    Promise.all([
                      __webpack_require__.me(328611),
                      __webpack_require__.me(752636),
                    ])
                  )
                );
                b.r(await b.s(c({ path: e })));
                a.x0a = d;
              } catch (c) {
                throw (
                  (b.r(),
                  (a.Lna = void 0),
                  Error("Failed to initialize renderer", { cause: c }))
                );
              }
              try {
                a.B3 = pid(a);
              } catch (c) {
                a.J.info(`Unable to initialize WebGL context error: ${c}`),
                  A7(() => {
                    a.mEa = !0;
                  });
              }
            } finally {
              b.s();
            }
          },
          oid = function (a) {
            const b = document.createElement("canvas");
            b.width = 1e3;
            b.height = 1e3;
            b.style.width = "100%";
            b.style.visibility = "visible";
            b.addEventListener("webglcontextlost", () => rid(a));
            return b;
          },
          sid = function (a, b) {
            a.store.container = b;
            b.contains(a.canvas) || b.appendChild(a.canvas);
          },
          pid = function (a) {
            if (a.a3a > 5) throw Error("Unable to recreate context");
            const b = tid(a);
            a.B3 = new (y(a.x0a))(b);
            return a.B3;
          },
          tid = function (a) {
            a = a.canvas;
            let b;
            const c = (e) => {
              b = e.statusMessage ?? "Unknown";
            };
            a.addEventListener("webglcontextcreationerror", c);
            const d = a.getContext("webgl");
            a.removeEventListener("webglcontextcreationerror", c);
            if (d != null) return d;
            throw Error(b);
          },
          rid = function (a) {
            a.J.info("WebGL context lost for scene widget");
            a.B3 = void 0;
            a.Lna = void 0;
            a.a3a++;
            a.xQa = () => {
              const b = a.canvas;
              a.i3 = oid(a);
              a.x0a && pid(a);
              const c = a.store.container;
              c && (c.contains(b) && c.removeChild(b), sid(a, c));
              a.y9.forEach((d) => d(b));
              a.xQa = void 0;
            };
          },
          wid = function ({ J: a }) {
            return new uid(new vid(), a);
          },
          xid = function ({ local: a }, b) {
            const c = y(
              a.trb,
              "Missing sizeAfterFinishResize which represents new bounding box."
            );
            a = y(
              a.zxa,
              "Missing originalSizeBeforeFinishResize which represents original bounding box."
            );
            const { x: d, y: e } = {
              x: b.left + (b.width / a.width) * (c.left - a.left),
              y: b.top + (b.height / a.height) * (c.top - a.top),
            };
            a = b.width / a.width;
            const { width: f, height: g } = {
              width: c.width * a,
              height: c.height * a,
            };
            return __c
              .Er({ top: e, left: d, width: f, height: g })
              .translate(-b.left, -b.top)
              .scale(b.I / b.width);
          },
          Aid = function ({ cH: a }) {
            const b = new yid();
            return new zid(b, a);
          },
          C7 = async function (a) {
            const b = y7()();
            try {
              return b.r(await b.s(a.Tf.qwb)), !a.Tf.xeb;
            } finally {
              b.s();
            }
          },
          Cid = async function (a, b) {
            const c = y7()();
            try {
              const d = c.r(await c.s(x7(a.Fk, b.C.scene.id))),
                e = d?.files.mta;
              A7(() => {
                b.local.qU = d.qU;
              });
              if (!e) throw Error("Resolved scene missing glbUrl");
              a.store.Kfa.set(b, e);
              if (!c.r(await c.s(C7(a))))
                throw Error("Unable to initialize webgl renderer");
              const f = a.MF.Wm(e);
              a.store.resources.set(e, f);
              c.r(await c.s(f));
              const g = {
                  rotation: {
                    Bk: b.C.config.ref.rotationPhi,
                    Jk: b.C.config.ref.rotationTheta,
                  },
                },
                h = Bid(b.C.config.ref.kc);
              b.local.Wg.SK(g);
              b.local.Wg.N0(h);
            } finally {
              c.s();
            }
          },
          Did = function (a, b) {
            a.store.FQ.delete(b);
            a.store.Kfa.delete(b);
            a.store.zga.delete(b);
          },
          Eid = async function (a, b) {
            const c = y7()();
            try {
              const d = a.store.zga.get(b);
              if (d) return d;
              try {
                const e = Cid(a, b);
                a.store.zga.set(b, e);
                return c.r(await c.s(e));
              } catch (e) {
                throw (c.r(), Did(a, b), Error("Unable to initialize scene"));
              }
            } finally {
              c.s();
            }
          },
          Fid = async function (a, b) {
            const c = y7()();
            try {
              c.r(await c.s(Eid(a, b)));
              var d = c.r,
                e = c.s;
              const n = a.store.Kfa.get(b);
              var f = n ? a.store.resources.get(n) : void 0;
              const p = d.call(c, await e.call(c, y(f, "Resource is missing")));
              if (a.store.FQ.has(b)) {
                var g = c.r,
                  h = c.s,
                  k = a.MF;
                const q = new cid(p.gltf, p.FKb);
                var l = bid(k, q);
                var m = g.call(c, await h.call(c, l));
                a.store.FQ.has(b) ? b.local.Wg.uW(m) : m.free();
              }
            } finally {
              c.s();
            }
          },
          Gid = function (a) {
            a.store.zga.forEach((b, c) => {
              a.UX(c);
            });
          },
          Bid = function (a) {
            return Array.from(a ?? [], ([b, c]) => ({
              type: "solid",
              id: b,
              override: c.color,
            }));
          },
          Jid = function ({ Fk: a, MF: b, Tf: c }) {
            return new Hid(new Iid(), a, b, c);
          },
          Kid = function (a, b) {
            if (a.QY) return a.ob.startSpan(b, a.QY);
          },
          Lid = function (a) {
            a.QY && (a.QY.end(), (a.QY = null));
          },
          Mid = function (a) {
            const b = a.Lg;
            a = __c.aR.create({
              ...__c.zG,
              image: {
                ...__c.OH,
                media: { ...__c.Nma, id: a.nG, version: 1 },
                kb: void 0,
              },
            });
            return D7(b, { fill: a });
          },
          Pid = function ({
            mE: a,
            Taa: b,
            qDa: c,
            Ox: d,
            WNa: e,
            Lg: f,
            It: g,
          }) {
            switch (d) {
              case 1:
                return D7(c, {});
              case 3:
                return D7(Nid, { TF: e || "" });
              case 0:
                return D7(b, {});
              case 2:
                return D7(Mid, { Lg: f, nG: g || "" });
              case 4:
                return D7(a, {});
              case 5:
                return D7(Oid, {});
              default:
                throw new __c.z(d);
            }
          },
          Uid = function ({
            wf: a,
            Lg: b,
            Fk: c,
            Tf: d,
            Ek: e,
            g$: f,
            exports: g,
            cb: h,
            L: k,
            Taa: l,
            mE: m,
          }) {
            const n = new Qid(),
              p = new Rid(n, a, c, d, e, f, h, g.o2a),
              q = Sid({ local: a.local, Tf: d, L: k });
            return E7(() => {
              F7(() => {
                p.initialize();
                return () => {
                  p.destroy();
                };
              }, []);
              return D7(Tid, {
                $d: p.$d,
                children: D7(Pid, {
                  Ox: p.Ox,
                  WNa: p.TF,
                  selected: p.ck,
                  It: p.It,
                  Lg: b,
                  qDa: q,
                  Taa: l,
                  mE: m,
                }),
              });
            });
          },
          Yid = function ({ wf: a, L: b, Hy: c, Ek: d, wK: e, yea: f }) {
            const g = new Vid();
            a = new Wid(g, a, b, c, d, e, f);
            const h = new __c.nlc({
              onDragStart: a.Dbb,
              $J: a.Cbb,
              onDragEnd: a.Bbb,
            });
            return ({ children: k }) =>
              D7(Xid, {
                onMouseDown: h.onMouseDown,
                onTouchStart: h.onTouchStart,
                children: k,
              });
          },
          Zid = function ({
            Lg: a,
            mE: b,
            qDa: c,
            Taa: d,
            Ox: e,
            WNa: f,
            It: g,
          }) {
            switch (e) {
              case 0:
                return D7(d, {});
              case 1:
                return D7(c, {});
              case 3:
                return D7(Nid, { TF: f || "" });
              case 2:
                return D7(Mid, { Lg: a, nG: g || "" });
              case 4:
                return D7(b, {});
              case 5:
                return D7(Oid, {});
              default:
                throw new __c.z(e);
            }
          },
          djd = function ({
            wf: a,
            Fk: b,
            Tf: c,
            L: d,
            wK: e,
            Ek: f,
            Lg: g,
            mE: h,
          }) {
            const k = new $id(),
              l = new ajd(k, a, b, f, bjd),
              m = Yid({ wf: a, L: d, Hy: k, Ek: f, wK: e, yea: bjd }),
              n = cjd({ Hy: k, L: d }),
              p = Sid({ local: a.local, Tf: c, L: d, vk: () => k.Lo });
            return E7(() => {
              F7(() => {
                l.initialize();
                return () => {
                  l.destroy();
                };
              }, []);
              return D7(m, {
                children: D7(Tid, {
                  $d: l.$d,
                  bXa: !0,
                  children: D7(Zid, {
                    Ox: l.Ox,
                    WNa: l.TF,
                    It: l.It,
                    Lg: g,
                    qDa: p,
                    Taa: n,
                    mE: h,
                  }),
                }),
              });
            });
          },
          ejd = function (a) {
            try {
              const b = document.createElement("canvas");
              a.Wg.bqa(2e3, b);
              return b;
            } catch (b) {
              throw Error("Unable to generate snapshot");
            }
          },
          fjd = function ({ Ox: a, Hq: b, Lg: c, cyb: d, mE: e, It: f }) {
            switch (a) {
              case 1:
                return D7(Nid, { TF: b || "" });
              case 0:
                return D7(Mid, { Lg: c, nG: f || "" });
              case 2:
                return D7(d, {});
              case 4:
                return D7(Oid, {});
              case 3:
                return D7(e, {});
              default:
                throw new __c.z(a);
            }
          },
          jjd = function ({ wf: a, Fk: b, Lg: c, Ek: d, fka: e, mE: f }) {
            const g = new gjd(),
              h = new hjd(g, a, b, d, e),
              k = ijd({ local: a.local });
            return E7(() => {
              F7(() => {
                h.initialize();
              }, []);
              return D7(fjd, {
                Lg: c,
                Ox: h.Ox,
                Hq: h.Hq,
                It: h.It,
                mE: f,
                cyb: k,
              });
            });
          },
          ojd = function ({
            wf: a,
            Jb: b,
            L: c,
            Lg: d,
            Fk: e,
            Tf: f,
            Ek: g,
            g$: h,
            fka: k,
            exports: l,
            cb: m,
            Zm: n,
            Hsa: p = !1,
            na: q,
            ob: r,
            yg: t,
          }) {
            q = kjd({ na: q, ob: r, yg: t });
            const u = new ljd(b, mjd, n, p);
            b = njd({ local: a.local, L: c });
            n = () => D7("div", { children: "Error" });
            const v = Uid({
                wf: a,
                Lg: d,
                Fk: e,
                Tf: f,
                Ek: g,
                g$: h,
                exports: l,
                cb: m,
                L: c,
                Taa: b,
                mE: n,
              }),
              A = jjd({ wf: a, Lg: d, Fk: e, Ek: g, fka: k, mE: n }),
              B = djd({
                wf: a,
                Fk: e,
                Tf: f,
                Ek: g,
                L: c,
                wK: q,
                Lg: d,
                mE: n,
              });
            return E7(() => {
              switch (u.GIa) {
                case 0:
                  return D7(v, {});
                case 1:
                  return D7(B, {});
                case 2:
                  return D7(A, {});
                default:
                  throw new __c.z(u.GIa);
              }
            });
          },
          tjd = function (a) {
            return pjd(
              ({
                data: b,
                ce: { Lg: c },
                Fa: { Jb: d, L: e, Zm: f, page: g },
              }) => {
                var h = qjd(__c.e_);
                const k = rjd && h !== window;
                h = sjd(
                  () =>
                    ojd({
                      wf: b,
                      Jb: d,
                      Zm: f,
                      L: e,
                      Lg: c,
                      Hsa: k,
                      yg: g.container.id,
                      ...a,
                    }),
                  [b, d, c, e, f, k, g.container.id]
                );
                return D7("div", { className: "N73IPQ", children: D7(h, {}) });
              }
            );
          },
          vjd = function (a, b, c) {
            a = a.startSpan("load_resource", c);
            return ujd(a, b);
          },
          ujd = function (a, b) {
            return (typeof b === "function" ? b() : b)
              .catch(
                hid.wrap((c) => {
                  a.setStatus("error");
                  throw c;
                })
              )
              .finally(
                hid.wrap(() => {
                  a.end();
                })
              );
          };
        __c.yv.prototype.yCa = __c.ba(32, function (a, b) {
          const c = this.Og.get(__c.vv(a));
          if (c != null && c.unb != null) {
            const e = this.g4.get(__c.vv(c.ref));
            if (e != null) return Promise.resolve({ ...c, element: e });
          }
          const d = __c.vv(a);
          if ((a = this.pending.get(d))) return a;
          c != null &&
            c.unb != null &&
            (b = async () => {
              const e = (0, __c.Cc)()();
              try {
                const f = e.r(await e.s(__c.xv(this, c)));
                return { ...c, element: f };
              } finally {
                e.s();
              }
            });
          b = b().finally(__c.Aa.wrap(() => this.pending.delete(d)));
          this.pending.set(d, b);
          return b;
        });
        __c.Av.prototype.yCa = __c.ba(31, function (a, b) {
          var c = this.scenes.get(a);
          if (c) return Promise.resolve(c);
          if ((c = this.pending.get(a))) return c;
          b = b().finally(__c.Aa.wrap(() => this.pending.delete(a)));
          this.pending.set(a, b);
          return b;
        });
        var y7 = __webpack_require__(929846)._;
        var wjd = __webpack_require__(328611),
          $hd = wjd.loadEnvTextures,
          cid = wjd.MeshResource;
        var hid = __webpack_require__(815703).F;
        var G7 = __webpack_require__(186901),
          H7 = G7.EW,
          A7 = G7.h5,
          I7 = G7.mJ,
          J7 = G7.sH,
          K7 = G7.XI;
        var xjd = __webpack_require__(296713),
          D7 = xjd.jsx,
          yjd = xjd.jsxs;
        var zjd = __webpack_require__,
          Ajd = zjd(208463),
          Bjd = zjd.n_x(Ajd)();
        var L7 = __webpack_require__(978109),
          pjd = L7.memo,
          qjd = L7.useContext,
          F7 = L7.useEffect,
          sjd = L7.useMemo,
          M7 = L7.useRef,
          Cjd = L7.useState;
        var E7 = __webpack_require__(270531).PA;
        var Zhd =
          __webpack_require__.p + "images/2c85eef4a2aebfa503e4c75ec38b39d7.png";
        var Yhd =
          __webpack_require__.p + "images/5231af3dca25f08da672bcfd989db529.png";
        var Djd = class {
          async Wm(a) {
            const b = y7()();
            try {
              const c = z7(a),
                d = y(this.Tf.s_a),
                e = aid(this, d),
                [f, g] = b.r(await b.s(Promise.all([c, e])));
              return { gltf: f, FKb: g };
            } finally {
              b.s();
            }
          }
          constructor(a) {
            this.Tf = a;
          }
        };
        var N7 = Math.PI / 4,
          O7 = Math.PI / 2,
          Ejd = Math.PI,
          Fjd = 2 * Math.PI - N7,
          Gjd = {
            default: { rotation: { Bk: 6.02138592, Jk: 0.08726646 } },
            front: { rotation: { Bk: 0, Jk: 0 } },
            left: { rotation: { Bk: O7, Jk: 0 } },
            right: { rotation: { Bk: O7 + Ejd, Jk: 0 } },
            back: { rotation: { Bk: Ejd, Jk: 0 } },
            top: { rotation: { Bk: 0, Jk: O7 } },
            bottom: { rotation: { Bk: 0, Jk: -O7 } },
            "top-left": { rotation: { Bk: N7, Jk: N7 } },
            "top-front": { rotation: { Bk: 0, Jk: N7 } },
            "top-right": { rotation: { Bk: Fjd, Jk: N7 } },
            "bottom-left": { rotation: { Bk: N7, Jk: -N7 } },
            "bottom-front": { rotation: { Bk: 0, Jk: -N7 } },
            "bottom-right": { rotation: { Bk: Fjd, Jk: -N7 } },
          };
        Object.entries(Gjd)
          .map(([a, b]) => ({ name: a, ...b }))
          .map((a) => [`${a.rotation.Bk},${a.rotation.Jk}`, a.name]);
        var kid = class {
          static G(a) {
            M(a, {
              initialize: K7,
              C3b: K7,
              fsa: K7,
              F3b: K7,
              E$: K7,
              SK: K7,
              dispose: K7,
              SY: K7,
              Sfa: K7,
              Prb: K7,
            });
          }
          async initialize({ mta: a, a0: b = Gjd["default"], Eya: c = [] }) {
            const d = y7()();
            try {
              this.store.isInitialized ||
                this.store.$d ||
                ((this.store.$d = !0),
                d.r(await d.s(fid(this, a))) &&
                  (this.Tf.y9.push(this.Sfa),
                  this.SK(b),
                  this.render({ jH: !1 }),
                  c.length > 0 && this.N0(c),
                  A7(() => {
                    this.store.isInitialized = !0;
                    this.store.$d = !1;
                  })));
            } finally {
              d.s();
            }
          }
          C3b(a) {
            B7(this.Tf, a, a);
          }
          fsa({ jH: a } = { jH: !0 }) {
            this.store.yY = this.SY();
            this.store.jH = a;
            this.Prb();
          }
          get yY() {
            return this.store.yY;
          }
          F3b(a) {
            this.store.jH = a;
          }
          E$() {
            this.store.Ff = !1;
            this.store.goa != null &&
              (cancelAnimationFrame(this.store.goa), (this.store.goa = void 0));
          }
          SK(a) {
            this.store.KX = a;
          }
          hbb() {
            return this.store.KX;
          }
          async dispose() {
            this.E$();
            this.store.xS?.free();
            A7(() => {
              this.store.$d = !1;
              this.store.isInitialized = !1;
              this.store.xS = void 0;
              this.store.pbb = void 0;
              mid(this.Tf, this.Sfa);
            });
          }
          SY() {
            if (this.store.Koa && this.store.KX === this.store.Koa?.a0)
              return this.store.Koa.ua;
            var a = nid(this.Tf);
            B7(this.Tf, 2e3, 2e3);
            this.render({ jH: !1 });
            const b = this.Tf.getImageData();
            B7(this.Tf, a.width, a.height);
            a = this.cNb(b.data, b.width, b.height);
            this.store.Koa = { a0: this.store.KX, ua: a };
            return a;
          }
          get isInitialized() {
            return this.store.isInitialized;
          }
          get $d() {
            return this.store.$d;
          }
          get Ff() {
            return this.store.Ff;
          }
          N0(a) {
            this.store.xS?.setColors(
              a.map((b) => ({
                type: "solid",
                recoloringId: parseInt(b.id, 10),
                color: b.override,
              }))
            );
          }
          bqa(a, b) {
            const c = b.getContext("2d");
            if (!c) throw Error("Unable to create 2d context");
            const d = a / 2e3,
              e = this.SY();
            b.width = d * e.width;
            b.height = d * e.height;
            b = nid(this.Tf);
            B7(this.Tf, a, a);
            this.render({ jH: !1 });
            c.drawImage(
              this.Tf.canvas,
              e.left * d,
              e.top * d,
              e.width * d,
              e.height * d,
              0,
              0,
              e.width * d,
              e.height * d
            );
            B7(this.Tf, b.width, b.height);
          }
          Prb() {
            this.E$();
            this.store.Ff = !0;
            iid(this);
          }
          render({ jH: a }) {
            this.store.xS?.render({
              width: this.Tf.canvas.width,
              height: this.Tf.canvas.height,
              rotationPhi: this.store.KX.rotation.Bk,
              rotationTheta: this.store.KX.rotation.Jk,
              enableGrid: a,
            });
          }
          constructor(a, b, c, d = eid) {
            this.store = a;
            this.MF = b;
            this.Tf = c;
            this.cNb = d;
            this.Sfa =
              (kid.G(this),
              () => {
                A7(async () => {
                  const e = y7()();
                  try {
                    const g = this.store.pbb;
                    if (this.store.isInitialized && g) {
                      this.store.xS?.free();
                      this.store.xS = void 0;
                      var f = e.r(await e.s(bid(this.MF, g)));
                      this.store.xS = f;
                      this.Tf.y9.push(this.Sfa);
                      this.store.isInitialized = !0;
                    }
                  } finally {
                    e.s();
                  }
                });
              });
          }
        };
        var jid = class {
          static G(a) {
            M(a, {
              Ff: J7.ref,
              KX: J7.ref,
              goa: J7.ref,
              Koa: J7.ref,
              isInitialized: J7.ref,
              $d: J7.ref,
              yY: J7.ref,
            });
          }
          constructor() {
            this.Ff = (jid.G(this), !1);
            this.jH = !1;
            this.KX = { rotation: { Bk: 0, Jk: 0 } };
            this.$d = this.isInitialized = !1;
            this.yY = { left: 0, top: 0, width: 1, height: 1 };
          }
        };
        var uid = class {
          static G(a) {
            M(a, { mEa: J7.ref });
          }
          get xeb() {
            return this.mEa;
          }
          get qwb() {
            this.xQa && this.xQa();
            this.Lna || (this.Lna = qid(this));
            return this.Lna;
          }
          get canvas() {
            this.i3 || (this.i3 = oid(this));
            return this.i3;
          }
          get s_a() {
            return this.B3;
          }
          getImageData() {
            __c.x(this.B3 != null, "WebGlRenderer is not initialized");
            return this.B3.readPixels();
          }
          constructor(a, b) {
            this.store = a;
            this.J = b;
            this.i3 = (uid.G(this), void 0);
            this.y9 = [];
            this.mEa = !1;
            this.a3a = 0;
          }
        };
        var vid = class {};
        var Hjd = class {
          static G(a) {
            M(a, {
              selected: J7.ref,
              jua: J7.ref,
              XRb: J7.ref,
              qU: J7.shallow,
              Avb: J7.ref,
              zxa: J7.ref,
              trb: J7.ref,
              uva: J7.ref,
              TRb: J7.ref,
              URb: J7.ref,
            });
          }
          constructor(a) {
            this.Wg = a;
            this.selected = (Hjd.G(this), !1);
            this.jua = 0;
            this.Avb = this.XRb = !1;
            this.uva = this.trb = this.zxa = void 0;
            this.URb = this.TRb = !1;
          }
        };
        var zid = class {
          static G(a) {
            M(a, { uW: K7, UX: K7, SK: K7, N0: K7, SS: H7 });
          }
          uW(a) {
            gid(this.cH, a);
            this.cH.SK(this.store.a0);
            this.cH.N0(this.store.Eya);
            this.store.D3 = !0;
          }
          UX() {
            this.cH.dispose();
            this.store.D3 = !1;
          }
          SK(a) {
            this.store.a0 = a;
            this.store.D3 && this.cH.SK(a);
          }
          hbb() {
            return this.store.a0;
          }
          N0(a) {
            this.store.Eya = a;
            this.store.D3 && this.cH.N0(a);
          }
          get Ff() {
            return this.SS && this.cH.Ff;
          }
          E$() {
            this.cH.E$();
          }
          fsa(a) {
            this.Pna.fsa(a);
          }
          get yY() {
            return this.Pna.yY;
          }
          SY() {
            return this.Pna.SY();
          }
          bqa(a, b) {
            this.Pna.bqa(a, b);
          }
          get SS() {
            return this.store.D3;
          }
          get Pna() {
            __c.x(this.SS, "Scene renderer is not active in GPU");
            return this.cH;
          }
          constructor(a, b) {
            this.store = a;
            this.cH = b;
            zid.G(this);
          }
        };
        var yid = class {
          static G(a) {
            M(a, { a0: J7.ref, Eya: J7.ref, D3: J7.ref });
          }
          constructor() {
            this.a0 = (yid.G(this), { rotation: { Bk: 0, Jk: 0 } });
            this.Eya = [];
            this.D3 = !1;
          }
        };
        var Hid = class {
          static G(a) {
            M(a, { UX: K7, Uda: K7, UHb: K7 });
          }
          async uW(a) {
            const b = y7()();
            try {
              if (this.store.FQ.has(a)) return this.store.FQ.get(a);
              try {
                const c = Fid(this, a);
                this.store.FQ.set(a, c);
                return b.r(await b.s(c));
              } catch (c) {
                throw (
                  (b.r(),
                  this.store.FQ.delete(a),
                  Error("Unable to activate rendering"))
                );
              }
            } finally {
              b.s();
            }
          }
          UX(a) {
            a.local.Wg.UX();
            this.store.FQ.delete(a);
          }
          Uda(a) {
            this.UX(a);
            const b = this.store.Kfa.get(a);
            Did(this, a);
            if (b) {
              var c = !1;
              this.store.Kfa.forEach((d) => {
                d === b && (c = !0);
              });
              c || this.store.resources.delete(b);
            }
          }
          UHb() {
            this.store.zga.forEach((a, b) => {
              this.Uda(b);
            });
          }
          constructor(a, b, c, d) {
            this.store = a;
            this.Fk = b;
            this.MF = c;
            this.Tf = d;
            Hid.G(this);
          }
        };
        var Iid = class {
          constructor() {
            this.zga = new Map();
            this.FQ = new Map();
            this.Kfa = new Map();
            this.resources = new Map();
          }
        };
        var Ijd = {
          Xe: "fullscreen_element_orbit_rotated",
          ag(a) {
            return __c.gt({
              resource_id: a.resourceId,
              action: a.action,
              selected_element_type: a.I2b,
              document_id: a.zi,
              performance_context: a.Je == null ? void 0 : __c.it(a.Je),
              design_id: a.yg,
            });
          },
        };
        var Jjd = class {
          constructor(a, b, c) {
            this.na = a;
            this.ob = b;
            this.yg = c;
            this.QY = null;
          }
        };
        var kjd = ({ na: a, ob: b, yg: c }) => new Jjd(a, b, c);
        var Kjd = ({ DRb: a, bXa: b }) =>
            yjd("div", {
              className: "Wfem7A",
              children: [
                D7("div", { className: Bjd("CSoSRg", { PGQGgw: b }) }),
                D7("div", {
                  className: "__J59g",
                  style: {
                    width: a ? "100%" : "init",
                    height: a ? "init" : "100%",
                    aspectRatio: "1",
                  },
                  children: D7("div", {
                    className: Bjd("tEhdig", { PGQGgw: b }),
                  }),
                }),
              ],
            }),
          Tid = ({ children: a, $d: b, bXa: c }) => {
            const d = M7(null),
              [e, f] = Cjd(!1);
            F7(() => {
              d.current && f(d.current.clientWidth >= d.current.clientHeight);
            }, [d]);
            return b
              ? D7("div", {
                  ref: d,
                  className: "uDEnGQ",
                  children: yjd("div", {
                    className: "E8BDLQ",
                    children: [
                      D7("div", { className: "II7r4Q", children: a }),
                      D7(Kjd, { DRb: e, bXa: c }),
                    ],
                  }),
                })
              : a;
          };
        var Ljd = ({ eXb: a, dXb: b }) => {
          const c = M7(null);
          F7(() => {
            const d = c.current;
            c.current && a(c.current);
            return () => {
              d && b();
            };
          }, [c, a, b]);
          return D7("div", {
            ref: c,
            style: { display: "block", position: "absolute" },
          });
        };
        var Mjd = class {
          get ua() {
            return this.vk?.() ?? this.Wg.yY;
          }
          get Wg() {
            return this.local.Wg;
          }
          constructor(a, b, c, d) {
            this.local = a;
            this.Tf = b;
            this.L = c;
            this.vk = d;
            this.GOb = (e) => {
              const f = this.ua;
              var g = Math.round(Math.min((this.L.width * 2e3) / f.width, 2e3));
              B7(this.Tf, g, g);
              g = this.L.I / f.width;
              e.style.width = 2e3 * g + "px";
              e.style.height = 2e3 * g + "px";
              e.style.left = `-${f.left * g}px`;
              e.style.top = `-${f.top * g}px`;
              sid(this.Tf, e);
            };
            this.FOb = () => {
              var e = this.Tf;
              e.store.container?.removeChild(e.canvas);
              e.store.container = void 0;
            };
          }
        };
        var Sid = ({ local: a, Tf: b, L: c, vk: d }) => {
          const e = new Mjd(a, b, c, d);
          return () => D7(Ljd, { eXb: e.GOb, dXb: e.FOb });
        };
        var Oid = () => D7("div", { className: "_7SJjPA" });
        var Nid = ({ TF: a }) =>
          D7("img", {
            src: a,
            style: {
              maxWidth: "100%",
              maxHeight: "100%",
              width: "auto",
              height: "auto",
            },
          });
        var Rid = class {
          static G(a) {
            M(a, {
              initialize: K7,
              destroy: K7,
              Ox: H7,
              TF: H7,
              $d: H7,
              isError: H7,
              hPa: H7,
              G7: H7,
              Kbb: K7,
            });
          }
          async initialize() {
            const a = y7()();
            try {
              this.wf.local.jua++;
              this.store.YHb = I7(
                () => ({ selected: this.ck, scene: this.store.scene }),
                ({ selected: c, scene: d }) => this.Kbb(c, d),
                { fireImmediately: !0 }
              );
              this.store.B8a = I7(
                () => [
                  this.wf.C.config.ref.rotationPhi,
                  this.wf.C.config.ref.rotationTheta,
                ],
                this.Ibb,
                { fireImmediately: !0 }
              );
              this.store.XHb = I7(() => [this.wf.C.config.ref.kc], this.Hbb, {
                fireImmediately: !0,
              });
              const b = a.r(await a.s(x7(this.Fk, this.wf.C.scene.id)));
              A7(() => {
                this.store.scene = b;
              });
              if (a.r(await a.s(C7(this.Ek))))
                try {
                  a.r(await a.s(Eid(this.Ek, this.wf)));
                } catch (c) {
                  a.r();
                }
            } finally {
              a.s();
            }
          }
          destroy() {
            this.wf.local.jua--;
            this.wf.local.jua === 0 && this.Ek.Uda(this.wf);
            this.store.gic?.();
            this.store.YHb?.();
            this.store.B8a?.();
            this.store.XHb?.();
          }
          get Ox() {
            return (this.G7 && this.hPa && !this.Wg.Ff) ||
              (this.G7 && this.hPa && !this.ck)
              ? 0
              : this.G7 && this.ck && this.Wg.SS && this.Wg.Ff
              ? 1
              : this.It
              ? 2
              : this.TF
              ? 3
              : this.isError
              ? 4
              : 5;
          }
          get TF() {
            return this.store.scene?.files.Hq;
          }
          get It() {
            return this.wf.C.config.ref.snapshot?.id;
          }
          get $d() {
            return this.G7 && this.ck && !this.Wg.SS;
          }
          get ck() {
            return this.wf.local.selected;
          }
          get isError() {
            return !!this.store.scene && !this.store.scene.files.Hq;
          }
          get hPa() {
            return !!this.wf.local.Avb;
          }
          get G7() {
            return this.cb?.status !== 2 && !this.Tf.xeb;
          }
          get Wg() {
            return this.wf.local.Wg;
          }
          constructor(a, b, c, d, e, f, g, h) {
            this.store = a;
            this.wf = b;
            this.Fk = c;
            this.Tf = d;
            this.Ek = e;
            this.g$ = f;
            this.cb = g;
            this.o2a = h;
            this.Kbb =
              (Rid.G(this),
              async (k, l) => {
                const m = y7()();
                try {
                  if (l != null)
                    if (!k) this.Ek.UX(this.wf);
                    else if (!m.r(await m.s(C7(this.Ek)))) this.o2a?.();
                    else if (this.G7) {
                      var n = this.g$.startSpan("select");
                      m.r(
                        await m.s(
                          vjd(
                            this.g$,
                            async () => {
                              const p = y7()();
                              try {
                                try {
                                  p.r(await p.s(this.Ek.uW(this.wf))),
                                    this.Ibb(),
                                    this.Hbb();
                                } catch (q) {
                                  p.r();
                                }
                              } finally {
                                p.s();
                              }
                            },
                            n
                          )
                        )
                      );
                      n.end();
                    }
                } finally {
                  m.s();
                }
              });
            this.Ibb = () => {
              this.Wg.Ff ||
                this.Wg.SK({
                  rotation: {
                    Bk: this.wf.C.config.ref.rotationPhi,
                    Jk: this.wf.C.config.ref.rotationTheta,
                  },
                });
            };
            this.Hbb = () => {
              const k = [];
              this.wf.C.config.ref.kc?.forEach((l, m) => {
                l.color && k.push({ type: "solid", id: m, override: l.color });
              });
              this.Wg.N0(k);
            };
          }
        };
        var Qid = class {
          static G(a) {
            M(a, { scene: J7.ref });
          }
          constructor() {
            this.B8a = (Qid.G(this), void 0);
          }
        };
        var Njd = ({ ew: a, zia: b, onDispose: c }) => {
          const d = M7(null);
          F7(() => {
            d.current && b(d.current);
            return () => c();
          }, [d, b, c]);
          F7(() => {
            d.current &&
              a &&
              ((a.style.width = "100%"),
              (a.style.height = "100%"),
              d.current.firstChild &&
                d.current.removeChild(d.current.firstChild),
              d.current.appendChild(a));
          }, [d, a]);
          return D7("div", {
            ref: d,
            style: { width: "100%", height: "100%" },
          });
        };
        var Ojd = class {
          static G(a) {
            M(a, { initialize: K7.bound, dispose: K7.bound, A8a: K7 });
          }
          initialize(a) {
            this.store.container = a;
            this.store.z8a = I7(
              () => this.local.uva,
              () => {
                var b = y(this.store.container, "Missing container");
                if (this.local.zxa && this.local.uva) {
                  var c = this.local.zxa,
                    d = this.L.I / c.width;
                  b.style.width = 2e3 * d + "px";
                  b.style.height = 2e3 * d + "px";
                  b.style.left = `-${c.left * d}px`;
                  b.style.top = `-${c.top * d}px`;
                  b.style.position = "absolute";
                  b = new Image();
                  b.src = this.local.uva;
                  this.store.ew = b;
                }
              },
              { fireImmediately: !0 }
            );
          }
          dispose() {
            this.A8a();
            this.store.z8a?.();
            this.store.z8a = void 0;
          }
          get ew() {
            return this.store.ew;
          }
          A8a() {
            this.store.ew = void 0;
          }
          constructor(a, b, c) {
            this.store = a;
            this.local = b;
            this.L = c;
            Ojd.G(this);
          }
        };
        var Pjd = class {
          static G(a) {
            M(a, { ew: J7.ref });
          }
          constructor() {
            this.container = (Pjd.G(this), void 0);
          }
        };
        var njd = ({ local: a, L: b }) => {
          const c = new Pjd(),
            d = new Ojd(c, a, b);
          return E7(() =>
            D7(Njd, { zia: d.initialize, onDispose: d.dispose, ew: d.ew })
          );
        };
        var Xid = ({ children: a, onMouseDown: b, onTouchStart: c }) => {
          const d = M7(null),
            e = M7(c);
          e.current = c;
          F7(() => {
            const f = d.current;
            if (f) {
              var g = (h) => {
                h.stopPropagation();
                e.current(h);
              };
              f.addEventListener("touchstart", g);
              return () => f.removeEventListener("touchstart", g);
            }
          }, []);
          return D7("div", {
            ref: d,
            role: "none",
            className: "EBsZEg",
            onMouseDown: b,
            children: D7("div", { className: "wwL4Zg", children: a }),
          });
        };
        var Qjd = Math.PI / 2 - 0.001,
          Rjd = -Math.PI / 2 + 0.001;
        var Wid = class {
          static G(a) {
            M(a, {
              Dbb: K7.bound,
              Trb: K7.bound,
              Cbb: K7.bound,
              Bbb: K7.bound,
            });
          }
          async Dbb() {
            const a = y7()();
            try {
              this.store.IZ = !0;
              this.Hy.nha = !0;
              var b = this.wK,
                c = {
                  action: "drag",
                  I2b: "scene",
                  resourceId: this.wf.C.scene.id,
                };
              if (b.na) {
                var d = b.na;
                b.QY = b.ob.pj("fullscreen_element_orbit_rotated", {
                  es: {
                    name: "rendering.scene.fullscreen_element_orbit_rotated",
                    performance: { Xla: !0, ZJ: !0 },
                  },
                });
                __c.mZ({
                  be: b.QY.be(),
                  na: d,
                  event: Ijd,
                  props: { ...c, yg: b.yg },
                });
              }
              const e = Kid(this.wK, "drag_start");
              try {
                !this.Wg.SS && this.yea && Gid(this.Ek),
                  a.r(await a.s(this.Ek.uW(this.wf))),
                  this.store.IZ && this.Wg.SS && this.Trb();
              } catch (f) {
                a.r(), (this.Hy.nha = !1);
              } finally {
                e?.end();
              }
            } finally {
              a.s();
            }
          }
          Trb() {
            try {
              this.Hy.Lo || (this.Hy.Lo = this.Wg.SY());
              if (!this.store.rotation) {
                const a = this.Wg.hbb();
                this.store.rotation = { Bk: a.rotation.Bk, Jk: a.rotation.Jk };
              }
              this.store.Ucb = this.store.rotation;
              this.Wg.SK({
                rotation: {
                  Bk: this.store.rotation?.Bk,
                  Jk: this.store.rotation?.Jk,
                },
              });
              this.Wg.fsa({ jH: !1 });
              this.store.rra = !0;
            } catch (a) {
              throw (Lid(this.wK), a);
            }
          }
          Cbb(a) {
            if (this.store.rra) {
              var b = a.clientX;
              a = a.clientY;
              if (this.store.uZ) {
                b -= this.store.uZ.x;
                a -= this.store.uZ.y;
                var c = -(((this.L.rotation ?? 0) * Math.PI) / 180),
                  [d, e] = [
                    b * Math.cos(c) - a * Math.sin(c),
                    b * Math.sin(c) + a * Math.cos(c),
                  ];
                a = this.store.Ucb;
                b = (a.Bk + d * 0.01) % (2 * Math.PI);
                a = a.Jk + e * 0.01;
                this.store.rotation = {
                  Bk: b < 0 ? b + 2 * Math.PI : b,
                  Jk: a > Qjd ? Qjd : a < Rjd ? Rjd : a,
                };
                this.Wg.SK({
                  rotation: {
                    Bk: this.store.rotation?.Bk,
                    Jk: this.store.rotation?.Jk,
                  },
                });
              } else this.store.uZ = { x: b, y: a };
            }
          }
          Bbb() {
            this.store.IZ = !1;
            if (this.store.rra) {
              var a = Kid(this.wK, "drag_end");
              this.Hy.EIa = this.Wg.SY();
              var b = document.createElement("canvas");
              this.Wg.bqa(2e3, b);
              this.Hy.zcb = b;
              this.Wg.E$();
              a?.end();
              Lid(this.wK);
              this.store.uZ = void 0;
              this.store.IZ = !1;
              this.store.rra = !1;
            } else (this.store.uZ = void 0), Lid(this.wK);
          }
          get Wg() {
            return this.wf.local.Wg;
          }
          constructor(a, b, c, d, e, f, g) {
            this.store = a;
            this.wf = b;
            this.L = c;
            this.Hy = d;
            this.Ek = e;
            this.wK = f;
            this.yea = g;
            Wid.G(this);
          }
        };
        var Vid = class {
          static G(a) {
            M(a, { uZ: J7.ref, rotation: J7.ref, IZ: J7.ref });
          }
          constructor() {
            this.uZ = (Vid.G(this), void 0);
            this.IZ = !1;
            this.Ucb = { Bk: 0, Jk: 0 };
            this.rra = !1;
          }
        };
        var Sjd = ({ canvas: a, zia: b }) => {
          const c = M7(null);
          F7(() => {
            c.current && b(c.current);
          }, [c, b]);
          F7(() => {
            c.current &&
              a &&
              ((a.style.width = "100%"),
              (a.style.height = "100%"),
              c.current.firstChild &&
                c.current.removeChild(c.current.firstChild),
              c.current.appendChild(a));
          }, [c, a]);
          return D7("div", {
            ref: c,
            style: { width: "100%", height: "100%" },
          });
        };
        var Tjd = class {
          static G(a) {
            M(a, { initialize: K7.bound, canvas: H7 });
          }
          initialize(a) {
            this.store.container = a;
            a = this.Hy.Lo;
            var b = this.Hy.EIa,
              c = this.Hy.zcb;
            const d = y(this.store.container, "Missing container");
            if (a && b && c) {
              const k = this.L.I / a.width;
              var {
                left: e,
                top: f,
                width: g,
                height: h,
              } = {
                left:
                  ((a.width - b.width) / 2 +
                    (b.left + b.width / 2 - (a.left + a.width / 2))) *
                  k,
                top:
                  ((a.height - b.height) / 2 +
                    (b.top + b.height / 2 - (a.top + a.height / 2))) *
                  k,
                width: b.width * k,
                height: b.height * k,
              };
              d.style.width = `${g}px`;
              d.style.height = `${h}px`;
              d.style.left = `${e}px`;
              d.style.top = `${f}px`;
              d.style.position = "absolute";
              this.store.canvas = c;
            }
          }
          get canvas() {
            return this.store.canvas;
          }
          constructor(a, b, c) {
            this.store = a;
            this.Hy = b;
            this.L = c;
            Tjd.G(this);
          }
        };
        var Ujd = class {
          static G(a) {
            M(a, { canvas: J7.ref });
          }
          constructor() {
            this.container = (Ujd.G(this), void 0);
          }
        };
        var cjd = ({ Hy: a, L: b }) => {
          const c = new Ujd(),
            d = new Tjd(c, a, b);
          return E7(() => D7(Sjd, { zia: d.initialize, canvas: d.canvas }));
        };
        var ajd = class {
          static G(a) {
            M(a, {
              initialize: K7,
              destroy: K7,
              Ox: H7,
              $db: H7,
              $d: H7,
              It: H7,
              TF: H7,
              isError: H7,
            });
          }
          async initialize() {
            const a = y7()();
            try {
              const b = a.r(await a.s(x7(this.Fk, this.wf.C.scene.id)));
              A7(() => {
                this.store.scene = b;
              });
              if (a.r(await a.s(C7(this.Ek))))
                try {
                  a.r(await a.s(Eid(this.Ek, this.wf))),
                    this.yea || a.r(await a.s(this.Ek.uW(this.wf))),
                    A7(() => {
                      this.store.isLoaded = !0;
                    });
                } catch (c) {
                  a.r();
                }
            } finally {
              a.s();
            }
          }
          destroy() {
            this.Ek.Uda(this.wf);
            this.store.nQb = void 0;
            this.store.nha = !1;
            this.store.Lgc = void 0;
          }
          get Ox() {
            return this.$db
              ? 1
              : this.store.EIa
              ? 0
              : this.It
              ? 2
              : this.TF
              ? 3
              : this.isError
              ? 4
              : 5;
          }
          get $db() {
            return this.Wg.Ff;
          }
          get $d() {
            return this.store.nha && !this.store.isLoaded;
          }
          get It() {
            return this.wf.C.config.ref.snapshot?.id;
          }
          get TF() {
            return this.store.scene?.files.Hq;
          }
          get isError() {
            return !!this.store.scene && !this.store.scene.files.Hq;
          }
          get Wg() {
            return this.wf.local.Wg;
          }
          constructor(a, b, c, d, e) {
            this.store = a;
            this.wf = b;
            this.Fk = c;
            this.Ek = d;
            this.yea = e;
            ajd.G(this);
          }
        };
        var $id = class {
          static G(a) {
            M(a, {
              scene: J7.ref,
              Lo: J7.ref,
              EIa: J7.ref,
              isLoaded: J7.ref,
              zcb: J7.ref,
              nQb: J7.ref,
              nha: J7.ref,
            });
          }
          constructor() {
            this.scene = ($id.G(this), void 0);
            this.nha = this.isLoaded = !1;
          }
        };
        var bjd = __c.sb("8e3ee1f", !1);
        var ljd = class {
          static G(a) {
            M(a, { GIa: H7, Fua: H7, Aeb: H7, Tdb: H7 });
          }
          get GIa() {
            return this.Aeb ? 1 : this.Tdb ? 0 : 2;
          }
          get Fua() {
            return this.Jb === 30;
          }
          get Aeb() {
            return this.lKb && this.Fua && !this.Zm && !this.Hsa;
          }
          get Tdb() {
            return this.Jb === 30 && !this.Hsa;
          }
          constructor(a, b, c, d = !1) {
            this.Jb = a;
            this.lKb = b;
            this.Zm = c;
            this.Hsa = d;
            ljd.G(this);
          }
        };
        var Vjd = ({ zia: a, onDispose: b, ew: c }) => {
          const d = M7(null);
          F7(() => {
            d.current && a(d.current);
            return () => b();
          }, [d, a, b]);
          F7(() => {
            d.current &&
              c &&
              ((c.style.width = "100%"),
              (c.style.height = "100%"),
              (c.style.objectFit = "contain"),
              d.current.firstChild &&
                d.current.removeChild(d.current.firstChild),
              d.current.appendChild(c));
          }, [d, c]);
          return D7("div", {
            ref: d,
            style: { width: "100%", height: "100%" },
          });
        };
        var Wjd = class {
          static G(a) {
            M(a, { initialize: K7.bound, dispose: K7.bound });
          }
          initialize(a) {
            this.store.container = a;
            const b = ejd(this);
            A7(() => {
              this.store.ew = b;
            });
          }
          dispose() {
            this.store.ew = void 0;
            this.store.container = void 0;
          }
          get ew() {
            return this.store.ew;
          }
          get Wg() {
            return this.local.Wg;
          }
          constructor(a, b) {
            this.store = a;
            this.local = b;
            Wjd.G(this);
          }
        };
        var Xjd = class {
          static G(a) {
            M(a, { ew: J7.ref });
          }
          constructor() {
            this.container = (Xjd.G(this), void 0);
          }
        };
        var ijd = ({ local: a }) => {
          const b = new Xjd(),
            c = new Wjd(b, a);
          return E7(() =>
            D7(Vjd, { zia: c.initialize, onDispose: c.dispose, ew: c.ew })
          );
        };
        var hjd = class {
          static G(a) {
            M(a, { Ox: H7, It: H7, Hq: H7, isError: H7 });
          }
          async initialize() {
            const a = y7()();
            try {
              try {
                const b = a.r(await a.s(x7(this.Fk, this.wf.C.scene.id))),
                  c = !b.files.Hq && !this.It;
                A7(() => {
                  this.store.Hq = b.files.Hq;
                  this.store.xua = c;
                });
                c && b.files.mta && this.Ek.uW(this.wf);
              } catch (b) {
                a.r(),
                  this.fka.info(`Unable to fetch scene: ${b}`),
                  A7(() => {
                    this.store.isError = !0;
                  });
              }
            } finally {
              a.s();
            }
          }
          dispose() {
            this.store.xua && this.Ek.Uda(this.wf);
          }
          get Ox() {
            return this.It
              ? 0
              : this.store.Hq
              ? 1
              : this.store.isError
              ? 3
              : this.Wg.SS && this.store.xua
              ? 2
              : 4;
          }
          get It() {
            return this.wf.C.config.ref.snapshot?.id;
          }
          get Hq() {
            return this.store.Hq;
          }
          get isError() {
            return this.store.isError;
          }
          get Wg() {
            return this.wf.local.Wg;
          }
          constructor(a, b, c, d, e) {
            this.store = a;
            this.wf = b;
            this.Fk = c;
            this.Ek = d;
            this.fka = e;
            hjd.G(this);
          }
        };
        var gjd = class {
          static G(a) {
            M(a, { Hq: J7.ref, isError: J7.ref, xua: J7.ref });
          }
          constructor() {
            this.Hq = (gjd.G(this), void 0);
            this.xua = this.isError = !1;
          }
        };
        var mjd = __c.sb("91e25338", !1);
        var rjd = __c.sb("d60f02cd", !1);
        var Yjd = class {
          startSpan(a, b) {
            a = `scene.${a}`;
            return b
              ? this.ob.startSpan(a, b)
              : this.ob.pj(a, {
                  es: { name: `editor.${a}`, performance: { ZJ: !0 } },
                });
          }
          constructor(a) {
            this.ob = a;
          }
        };
        var Zjd;
        Zjd = __c.vA()(({ bg: a, Wz: b }) => {
          const c = b.ob,
            d = b.cb,
            e = b.na,
            f = b.J.Md("scene_widget_rendering"),
            g = new Yjd(c),
            h = wid({ J: f }),
            k = new Djd(h);
          b = {};
          const l = Jid({ Fk: a.Fk, MF: k, Tf: h });
          a = tjd({
            Fk: a.Fk,
            Tf: h,
            Ek: l,
            g$: g,
            fka: f,
            exports: b,
            cb: d,
            MF: k,
            na: e,
            ob: c,
          });
          return {
            ...__c.qV,
            metadata: {
              type: "scene",
              name: __c.K("6XoKOg"),
              vP: (m) => m.scene.id,
            },
            Yz: () => {
              const m = lid({ MF: k, Tf: h });
              return new Hjd(Aid({ cH: m }));
            },
            C: __c.uA(a),
            exports: b,
            vk: __c.sb("9f26448d", !1) ? xid : void 0,
          };
        });
        __c.z1 = {};
        __c.z1.edc = Hjd;
        __c.z1.Td = __c.nQc;
        __c.z1.pk = Zjd;
        __c.z1.Ud = __c.uQc;
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/a844d8aebb0ae560.js.map
