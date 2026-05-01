(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [58205],
  {
    /***/ 795488: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var m_ = function (a, b) {
            return {
              top: a.top,
              left: a.left,
              width: a.width,
              height: a.height,
              rotation: a.rotation,
              qa: a.qa,
              Yi: a.Yi,
              aa: a.aa,
              K: a.K,
              link: a.link,
              $f: a.$f,
              Bj: a.Bj,
              Da: a.Da,
              anchor: a.anchor,
              animation: a.animation,
              Qd: b,
              locked: !0,
            };
          },
          nEc = function (a, b, c) {
            return {
              mb: lEc(a, b.mb, (d) => a.createPath(d, c)),
              Ab: lEc(a, b.Ab, (d) =>
                a.e.classes.xDa.create(
                  {},
                  {
                    S: { ...mEc(a, d, c) },
                    attributes: { box: d.box, Km: d.Km, Sc: d.Sc, Hb: d.Hb },
                  }
                )
              ),
            };
          },
          mEc = function (a, b, c) {
            return { text: oEc(a, () => pEc(c, b.text, b.Xa.text)) };
          },
          rEc = function (a, b, c) {
            return {
              Ab: lEc(a, b.Ab, (d) =>
                a.e.classes.mDa.create(
                  {},
                  {
                    S: { ...qEc(a, d, c) },
                    attributes: {
                      Kf: d.Kf,
                      position: d.position,
                      nh: d.nh,
                      orientation: d.orientation,
                      width: n_(a, o_(c, d.width, d.Xa.width)),
                      height: n_(a, o_(c, d.height, d.Xa.height)),
                    },
                  }
                )
              ),
            };
          },
          qEc = function (a, b, c) {
            return { text: oEc(a, () => pEc(c, b.text, b.Xa.text)) };
          },
          sEc = function (a, b, c) {
            return { text: oEc(a, () => pEc(c, b.text, b.Xa.text)) };
          },
          uEc = function (a, b, c) {
            return {
              cells: tEc(a, b.cells, (d) => {
                var e = { fill: p_(a, d.fill, c), stroke: d.stroke };
                const { stroke: f, ...g } = e;
                return a.e.classes.eDa.create(
                  {},
                  {
                    S: { ...g, stroke: q_(f ? __c.bR.create(f) : void 0) },
                    attributes: { W: d.W },
                  }
                );
              }),
            };
          },
          vEc = function (a, b, c, d) {
            return {
              Sg: b.Sg,
              color: b.color,
              qa: b.qa,
              locked: b.locked,
              $f: b.$f,
              Bj: b.Bj,
              Hb: b.Hb,
              flipX: n_(a, {
                get: () => d()?.flipX ?? b.flipX,
                set: (e) => c({ flipX: e }),
              }),
              flipY: n_(a, {
                get: () => d()?.flipY ?? b.flipY,
                set: (e) => c({ flipY: e }),
              }),
            };
          },
          t_ = function (a, b, c) {
            return {
              get: () => {
                if (!c) return b;
                var d = a.lf.get(c);
                d = d && r_(d, "double");
                return d != null ? d : b;
              },
              set: (d) => s_(a, { type: "double", value: d }, c, b),
            };
          },
          o_ = function (a, b, c, d) {
            return {
              get: () => {
                if (!c) return b;
                var e = a.lf.get(c);
                e = e && r_(e, "non-negative-double");
                return e != null || d ? e : b;
              },
              set: (e) =>
                s_(
                  a,
                  { type: "non-negative-double", value: e },
                  c,
                  d ? void 0 : b
                ),
            };
          },
          pEc = function (a, b, c) {
            if (!c) return __c.Qj.create(b);
            a = __c.y(
              a.lf.get(c),
              "Text overrides must always have an associated value"
            );
            return r_(a, "richtext2")?.text;
          },
          wEc = function (a, b, c) {
            return {
              get: () => {
                if (!c) return b;
                var d = a.lf.get(c);
                d = d && r_(d, "boolean");
                return d != null ? d : b;
              },
              set: (d) => s_(a, { type: "boolean", value: d }, c, b),
            };
          },
          yEc = function (a, b, c, d, e) {
            const f = xEc(a, c);
            let g, h;
            f?.image.ref
              ? ((g = f.image.ref), (h = void 0))
              : f?.video.ref
              ? ((h = f.video.ref), (g = void 0))
              : ((g = b.image ? __c.sC.create(b.image) : void 0),
                (h = b.video ? __c.uC.create(b.video) : void 0));
            const k = (l) => {
              var m = (m = xEc(a, c))
                ? { ...__c.zG, ...__c.aR.snapshot(m) }
                : __c.zG;
              var n = c ? a.lf.get(c) : void 0;
              n = n && n.type === "image_or_video" ? n.value : void 0;
              s_(
                a,
                n != null && l.image == null && l.video == null
                  ? {
                      type: "image_or_video",
                      value: { ...m, ...__c.aR.snapshot(n), ...l },
                    }
                  : { type: "image_or_video", value: { ...m, ...l } },
                c
              );
            };
            b = g
              ? d(g, (l) => k({ image: { ...__c.sC.snapshot(g), ...l } }))
              : void 0;
            d = h
              ? e(h, (l) =>
                  k({ video: { ...__c.uC.snapshot(e(h, (m) => m)), ...l } })
                )
              : void 0;
            return {
              image: { ref: b, set: (l) => k({ image: l }) },
              video: { ref: d, set: (l) => k({ video: l }) },
              VVa: k,
              vMa: () => xEc(a, c),
            };
          },
          r_ = function (a, b) {
            if (a.type !== b)
              throw Error(`Expected override type ${b} but got ${a.type}`);
            return a.value;
          },
          s_ = function (a, b, c, d) {
            if (!c)
              throw Error(
                "No override key is available, but this is being set on an instance. This is likely an error with the locking logic."
              );
            var e = b.value;
            (
              typeof e === "number" && typeof d === "number"
                ? Math.abs(e - d) < 1e-10
                : e === d
            )
              ? a.lf.delete(c)
              : a.lf.set(c, b);
          },
          xEc = function (a, b) {
            if (b) return (a = a.lf.get(b)) && r_(a, "image_or_video");
          },
          p_ = function (a, b, c) {
            const { VVa: d, vMa: e, ...f } = yEc(c, b, b.Xa.gy, a.fGb, a.gGb),
              {
                La: g,
                VVa: h,
                vMa: k,
                ...l
              } = { ...f, La: b.La, VVa: d, vMa: e };
            return a.e.classes.fW.create(
              {},
              {
                S: { ...l, La: q_(g ? __c.wub.create(g) : void 0) },
                attributes: vEc(a, b, h, k),
              }
            );
          },
          n_ = function (a, b) {
            return a.e.YJ(b);
          },
          lEc = function (a, b, c) {
            return a.e.list(b.filter((d) => d != null).map((d) => c(d)));
          },
          oEc = function (a, b) {
            return a.e.computed(b);
          },
          tEc = function (a, b, c) {
            return a.e.Fd(
              Object.fromEntries([...b.entries()].map(([d, e]) => [d, c(e)]))
            );
          },
          BEc = function (a, b, c, d) {
            c = new zEc(c);
            switch (b.type) {
              case "rect":
                var e = { fill: p_(a, b.fill, c), stroke: b.stroke };
                const { stroke: l, ...m } = e;
                return a.e.classes.Y2.create(
                  {},
                  {
                    S: {
                      ...m,
                      ...u_(b),
                      stroke: q_(l ? __c.bR.create(l) : void 0),
                    },
                    attributes: {
                      ...m_(b, d),
                      top: n_(a, t_(c, b.top, b.Xa.top)),
                      left: n_(a, t_(c, b.left, b.Xa.left)),
                      W: b.W,
                    },
                  }
                );
              case "shape":
                e = a.e.classes.Z2;
                var f = e.create,
                  g = { ...u_(b) };
                var h = { ...nEc(a, b, c) };
                var k;
                if ((k = b.slice)) {
                  k = b.slice;
                  const {
                    Bb: q,
                    vertical: r,
                    ...t
                  } = {
                    Bb: k.Bb,
                    vertical: k.vertical,
                    source: k.source,
                    Hf: n_(a, o_(c, k.Hf, k.Xa.Hf)),
                    Gf: n_(a, o_(c, k.Gf, k.Xa.Gf)),
                  };
                  k = a.e.classes.uDa.create(
                    { Bb: q, vertical: r },
                    { attributes: t }
                  );
                }
                h = {
                  ...h,
                  slice: k,
                  resizeMode:
                    b.resizeMode &&
                    a.e.classes.yDa.create(
                      {},
                      {
                        attributes: { minBlockSize: b.resizeMode.minBlockSize },
                      }
                    ),
                };
                return f.call(
                  e,
                  {},
                  {
                    S: { ...g, ...h },
                    attributes: {
                      ...m_(b, d),
                      top: n_(a, t_(c, b.top, b.Xa.top)),
                      left: n_(a, t_(c, b.left, b.Xa.left)),
                      width: n_(a, o_(c, b.width, b.Xa.width)),
                      height: n_(a, o_(c, b.height, b.Xa.height)),
                      Pi: b.Pi,
                      viewBox: b.viewBox,
                    },
                  }
                );
              case "text":
                e = { ...sEc(a, b, c), gf: b.gf };
                const { gf: n, ...p } = e;
                return a.e.classes.a3.create(
                  {},
                  {
                    S: {
                      ...p,
                      ...u_(b),
                      gf: q_(n ? __c.dF.create(n) : void 0),
                    },
                    attributes: {
                      ...m_(b, d),
                      ...m_(b, d),
                      top: n_(a, t_(c, b.top, b.Xa.top)),
                      left: n_(a, t_(c, b.left, b.Xa.left)),
                      nh: b.nh,
                      Kf: b.Kf,
                      writingMode: b.writingMode,
                      placeholder: b.placeholder,
                      width: n_(a, o_(c, b.width, b.Xa.width)),
                      height: n_(a, o_(c, b.height, b.Xa.height)),
                      I: n_(a, o_(c, b.I, b.Xa.I, !0)),
                      O: n_(a, o_(c, b.O, b.Xa.O, !0)),
                      $l: n_(a, wEc(c, b.$l, b.Xa.$l)),
                    },
                  }
                );
              case "grid":
                return a.e.classes.fna.create(
                  {},
                  {
                    S: { ...u_(b), ...uEc(a, b, c) },
                    attributes: {
                      ...m_(b, d),
                      top: n_(a, t_(c, b.top, b.Xa.top)),
                      left: n_(a, t_(c, b.left, b.Xa.left)),
                      layout: b.layout,
                    },
                  }
                );
              case "line":
              case "chart":
                if (b.type !== "chart" && __c.sb("2578387f", !1)) {
                  e = {
                    ...rEc(a, b, c),
                    start: b.start,
                    end: b.end,
                    fill: b.fill,
                    geometry: b.geometry,
                  };
                  const { fill: q, geometry: r, ...t } = e;
                  a = a.e.classes.gna.create(
                    {},
                    {
                      S: {
                        ...t,
                        ...u_(b),
                        fill: p_(a, q, c),
                        geometry: q_(r ? __c.nT.create(r) : void 0),
                        start: AEc(a, b.start),
                        end: AEc(a, b.end),
                      },
                      attributes: {
                        ...m_(b, d),
                        ...m_(b, d),
                        weight: b.weight,
                        color: b.color,
                        Oc: b.Oc,
                        Ye: b.Ye,
                      },
                    }
                  );
                } else
                  a = __c.FK.create({ ...b, locked: !0, $f: !0, Qd: void 0 });
                return a;
              default:
                throw Error(`Unexpected element type: ${b.type}`);
            }
          },
          u_ = function (a) {
            return {
              ra: __c.hNb.create(a.ra),
              bc: __c.PQ.create(a.bc),
              Tc: q_(a.Tc ? __c.KH.create(a.Tc) : void 0),
            };
          },
          q_ = function (a) {
            return { ref: a, set: () => {} };
          },
          AEc = function (a, b) {
            return a.e.classes.lDa.create(
              {},
              {
                attributes: {
                  marker: b.marker,
                  anchor: b.anchor,
                  position: a.e.YJ({ get: () => b.position, set: () => {} }),
                },
              }
            );
          },
          CEc = __webpack_require__(536618).iB;
        var DEc = class {};
        var zEc = class {
          constructor(a) {
            this.lf = a;
          }
        };
        __c.EEc = class extends DEc {
          createPath(a, b) {
            b = { fill: p_(this, a.fill, b), stroke: a.stroke };
            const { stroke: c, ...d } = b;
            return this.e.classes.rQ.create(
              { d: a.d },
              {
                S: { ...d, stroke: q_(c ? __c.bR.create(c) : void 0) },
                attributes: { W: a.W },
              }
            );
          }
          constructor(a) {
            super();
            this.e = a;
            this.eGb = CEc((b, c, d) => BEc(this, b, c, d));
            this.create = (b, c, d) =>
              __c.sb("d462f3e8", !1) ? this.eGb(b, c, d) : BEc(this, b, c, d);
            this.fGb = (b, c) =>
              this.e.classes.hDa.create(
                { media: b.media },
                {
                  S: { filter: b.filter },
                  attributes: {
                    zn: this.e.YJ({
                      get: () => b.zn,
                      set: (d) => c({ zn: d }),
                    }),
                    kb: this.e.YJ({
                      get: () => b.kb,
                      set: (d) => c({ kb: d }),
                    }),
                    Da: this.e.YJ({
                      get: () => b.Da,
                      set: (d) => c({ Da: d }),
                    }),
                    qa: b.qa,
                    kc: b.kc,
                  },
                }
              );
            this.gGb = (b, c) =>
              this.e.classes.KDa.create(
                { video: b.video },
                {
                  S: { Kz: b.Kz, filter: b.filter, bc: b.bc, wi: b.wi },
                  attributes: {
                    kb: this.e.YJ({
                      get: () => b.kb,
                      set: (d) => c({ kb: d }),
                    }),
                    qa: this.e.YJ({
                      get: () => b.qa,
                      set: (d) => c({ qa: d }),
                    }),
                    Da: this.e.YJ({
                      get: () => b.Da,
                      set: (d) => c({ Da: d }),
                    }),
                    autoplay: this.e.YJ({
                      get: () => b.autoplay,
                      set: (d) => c({ autoplay: d }),
                    }),
                    playbackRate: this.e.YJ({
                      get: () => b.playbackRate,
                      set: (d) => c({ playbackRate: d }),
                    }),
                    trim: b.trim,
                    VA: b.VA,
                    kc: b.kc,
                  },
                }
              );
          }
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/4356ae62a3077d74.js.map
