(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [70386],
  {
    /***/ 882779: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(734120);
      __web_req__(214065);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var Ca = __c.Ca;
        var M = __c.M;
        var Fb = __c.Fb;
        var x = __c.x;
        var sb = __c.sb;
        var K = __c.K;
        var gg = __c.gg;
        var fg = __c.fg;
        var Qj = __c.Qj;
        var l_ = __c.l_;
        var z = __c.z;
        var Bi = __c.Bi;
        var Ai = __c.Ai;
        var Fed = function () {
            var a = __c.Ah;
            return a.domain.tb(a.la);
          },
          Ged = function (a, b) {
            return (c) => {
              c = a(c);
              if (typeof c === "boolean") return c ? Ai() : Bi(b);
              switch (c.state) {
                case "valid":
                  return c;
                case "invalid":
                  return Bi(b);
                default:
                  throw new z(c);
              }
            };
          },
          Hed = function (a) {
            return (b) => {
              for (const e of a) {
                var c = e,
                  d = b;
                c = (Array.isArray(c) ? Ged(...c) : c)(d);
                c =
                  typeof c === "boolean"
                    ? c
                      ? Ai()
                      : Bi()
                    : c.state === "invalid" && c.error == null
                    ? Bi()
                    : c;
                if (c.state === "invalid") return c;
              }
              return Ai();
            };
          },
          Ied = function (a, b) {
            switch (a.status) {
              case 1:
                return b.VG ? { status: 1, data: b.VG(a.data) } : a;
              case 2:
                return a;
              case 3:
                return b.error ? l_(b.error(a.error)) : a;
              default:
                throw new z(a);
            }
          },
          N6 = function (a, b) {
            const c = b.VG,
              d = b.loading,
              e = b.error;
            switch (a.status) {
              case 1:
                return c ? c(a.data) : b.default?.();
              case 2:
                return d ? d() : b.default?.();
              case 3:
                return e ? e(a.error) : b.default?.();
              default:
                throw new z(a);
            }
          },
          Jed = function (a) {
            if (a.status === 1) return a.data;
          },
          O6 = function (a) {
            const b = a.color;
            a = a.La;
            return b ? b : a.ref ? a.ref.Cd[0].color : "#ffffff";
          },
          P6 = function (a, b, c) {
            if (b)
              switch (b.tF) {
                case "required":
                  return a.dLa();
                case "unknown_option_id":
                  return a.kLa();
                case "invalid_format":
                  return c.type === 5 ? a.ZKa() : a.YKa();
                case "invalid_email":
                  return a.XKa();
                case "out_of_bounds":
                  switch (c?.type) {
                    case 4:
                      return b.params.exact != null
                        ? a.hLa(b.params.exact)
                        : b.params.R3 != null
                        ? a.jLa(b.params.R3)
                        : a.iLa(b.params.sFa);
                    case 1:
                    case 2:
                    case 3:
                      return b.params.exact != null
                        ? a.eLa(b.params.exact)
                        : b.params.R3 != null
                        ? a.gLa(b.params.R3)
                        : a.fLa(b.params.sFa);
                    case 5:
                      return b.params.exact != null
                        ? a.aLa(b.params.exact)
                        : b.params.R3 != null
                        ? a.cLa(b.params.R3)
                        : a.bLa(b.params.sFa);
                    default:
                      throw new z(c);
                  }
                default:
                  throw new z(b);
              }
          },
          Ked = function (a) {
            a = {
              ...__c.eF,
              stream: __c.Ah.tb()
                .attrs(a.stream.$j(0))
                .nb(a.stream.da.trim() + "*\n")
                .build(),
            };
            return Qj.create(a);
          },
          Qed = function (a) {
            const b = a.lPa,
              c = a.gridGap,
              [d, e] = Led(0),
              f = Med.count(a.children),
              g = b * f + c * (f - 1),
              h = Ned(null);
            Oed(() => {
              h.current && e(h.current.offsetWidth);
            }, []);
            return Q6(Ped, {
              onResize: (k) => e(k.entry?.width ?? 0),
              children: ({ measureRef: k }) =>
                Q6("div", {
                  ref: __c.mw(k, h),
                  className: "lLyTrw",
                  style: {
                    "--7BjzEw": `${b}px`,
                    "--W5t64A": g > d ? 1 : f,
                    "--CEwLjw": `${c}px`,
                  },
                  children: a.children,
                }),
            });
          },
          Red = function ({ size: a }) {
            return Q6("svg", {
              "aria-hidden": "true",
              width: a,
              height: a,
              viewBox: "0 0 24 24",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              children: Q6("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M20.6592 18.1181L13.7952 4.14664C13.6002 3.74964 13.279 3.42849 12.882 3.23346C11.8907 2.7464 10.6921 3.15525 10.2051 4.14664L3.34116 18.1181C3.20634 18.3925 3.13623 18.6942 3.13623 19C3.13623 20.1045 4.03166 21 5.13623 21H18.8641C19.1698 21 19.4715 20.9298 19.746 20.795C20.7374 20.308 21.1462 19.1095 20.6592 18.1181ZM12.2206 4.57976C12.3199 4.62852 12.4002 4.7088 12.4489 4.80805L19.3129 18.7795C19.4346 19.0273 19.3324 19.327 19.0846 19.4487C19.0159 19.4824 18.9405 19.5 18.8641 19.5H5.13623C4.86009 19.5 4.63623 19.2761 4.63623 19C4.63623 18.9235 4.65376 18.8481 4.68746 18.7795L11.5514 4.80805C11.6732 4.56021 11.9728 4.45799 12.2206 4.57976ZM12.0001 18.25C12.6905 18.25 13.2501 17.6903 13.2501 17C13.2501 16.3096 12.6905 15.75 12.0001 15.75C11.3098 15.75 10.7501 16.3096 10.7501 17C10.7501 17.6903 11.3098 18.25 12.0001 18.25ZM13.0001 9.99995C13.0001 9.44767 12.5524 8.99995 12.0001 8.99995C11.4479 8.99995 11.0001 9.44767 11.0001 9.99995V13.5C11.0001 14.0522 11.4479 14.5 12.0001 14.5C12.5524 14.5 13.0001 14.0522 13.0001 13.5V9.99995Z",
                fill: "#db142c",
              }),
            });
          },
          Ted = function ({
            checked: a,
            color: b,
            W4a: c,
            size: d,
            hHa: e = 10,
            gHa: f = 8,
            className: g,
          }) {
            return Q6("div", {
              className: R6("GJ0_8Q", a && "GvR5sw", g),
              style: {
                "--5Yj7mg": b,
                "--3ukD3Q": a ? Sed(c, e, f) : "none",
                "--_3Dojw": `${d}px`,
              },
            });
          },
          Sed = function (a, b = 10, c = 8) {
            a = encodeURIComponent(a);
            return `url("data:image/svg+xml,%3Csvg width='${b}' height='${c}' viewBox='0 0 10 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0.75 4.5L3.25 7L9.25 1' stroke='${a}' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`;
          },
          Xed = function (a) {
            const b = a.MKb,
              c = a.uD,
              d = a.zG,
              e = a.ck,
              f = a.xq,
              [g, h, k] = S6(() => {
                switch (b) {
                  case 4:
                  case 2:
                    return ["#e3fff0", "#00873d", Ued];
                  case 3:
                    return ["#ffd9df", "#c8001e", Ved];
                  case 1:
                    return [c.Oo, d.Oo];
                  case 0:
                    return e
                      ? [c.selected, d.selected]
                      : f === 3 || f === 2
                      ? [c.Oo, d.Oo]
                      : [c.default];
                  default:
                    throw new z(b);
                }
              }, [b, c.Oo, c.selected, c.default, d.Oo, d.selected, e, f]),
              l = b === 0 || b === 1;
            return Q6(Wed, {
              ...a,
              wb: k,
              h7: a.xza === "s" ? void 0 : e ? d.selected : d.default,
              pPa: h,
              backgroundColor: {
                default: g,
                ji: l ? c.ji : g,
                active: l ? c.active : g,
                selected: l ? c.selected : g,
              },
              fPb: !!k,
            });
          },
          Wed = function (a) {
            const b = a.vLb,
              c = a.backgroundColor,
              d = a.pPa,
              e = a.W,
              f = a.ck,
              g = a.label,
              h = a.kzb,
              k = a.onChange;
            var l = a.xza;
            const m = a.xq,
              n = a.WSa,
              p = a.z4b,
              q = a.wb,
              r = a.h7,
              t = a.fPb,
              u = a.OI,
              v = a.RYb,
              A = a.gHa,
              B = a.hHa,
              C = a.fHa;
            a = a.Yc;
            const D = T6(),
              I = T6(),
              J = T6(),
              L = Ned(null),
              N = Ned(null),
              Q = l === "s" ? "radio" : "checkbox";
            l = S6(() => {
              var R = g.stream.tu(0);
              const T = fg(gg, R, "font-size") * Yed,
                Y = U6("100%", { ...R, "font-weight": "bold", "font-size": T });
              R =
                n !== void 0
                  ? U6(`${n.value}%`, {
                      ...R,
                      "font-weight": "bold",
                      color: n.rd,
                      "font-size": T,
                    })
                  : void 0;
              return { V4b: Y, c2a: R };
            }, [n, g]);
            const S = m === 0;
            return V6("div", {
              className: R6(
                "VTAQRg",
                !(f || n) && "zt5zlQ",
                S && "A_ugOA",
                (m === 2 || m === 3) && "zMViSA",
                f && "Buj71Q"
              ),
              style: {
                "--_v6jRQ": c.default,
                "--CGAV4g": c.selected,
                "--6wmixw": c.ji,
                "--LX33kQ": c.active,
                "--T5edVA": `${e}px`,
                "--XYYx_A": `${a / 2}px`,
                padding: `${v}px`,
                gap: p ? `${v / 2}px` : "0",
              },
              onClick: S
                ? (R) => {
                    N.current?.contains(R.target) ||
                      L.current?.contains(R.target) ||
                      L.current?.click();
                  }
                : void 0,
              children: [
                Q6("input", {
                  "aria-invalid": !!u,
                  "aria-checked": f,
                  "aria-labelledby": q ? I : void 0,
                  "aria-describedby":
                    n || u ? `${n ? J : ""} ${u || ""}`.trim() : void 0,
                  id: D,
                  name: b,
                  readOnly: m === 2,
                  disabled: m === 3,
                  type: Q,
                  value: g.stream.da,
                  className: "EP8SeA",
                  onChange: S ? k : void 0,
                  onClick: S
                    ? (R) => {
                        Q === "radio" && f && (R.preventDefault(), k());
                      }
                    : void 0,
                  checked: f,
                  ref: L,
                }),
                !!p &&
                  n !== void 0 &&
                  Q6("div", {
                    className: "GpAzFg",
                    role: "meter",
                    "aria-valuenow": n.value,
                    "aria-valuemin": 0,
                    "aria-valuemax": 100,
                    "data-percent": n.value,
                    style: { width: `${n.value}%`, "--60vMXA": n.bCb },
                  }),
                V6("label", {
                  className: R6(
                    "rSeRzQ",
                    q && "zSZK5w",
                    Q === "checkbox" && "bHM4Bw"
                  ),
                  htmlFor: D,
                  ref: N,
                  children: [
                    !t &&
                      Q === "checkbox" &&
                      Q6("div", {
                        className: "n4ooaw",
                        style: { "--KBfK1Q": `${C}px` },
                        children: Q6(Ted, {
                          checked: f,
                          color: r ?? "inherit",
                          W4a: c.selected,
                          size: C,
                          hHa: B,
                          gHa: A,
                        }),
                      }),
                    Q6(h, { text: d ? Zed(g, d) : g }),
                  ],
                }),
                !!p &&
                  V6("div", {
                    className: "kdZGyA",
                    children: [
                      Q6("div", {
                        className: "jptFCw",
                        "aria-hidden": "true",
                        children: Q6(h, { text: l.V4b }),
                      }),
                      l.c2a &&
                        Q6("div", {
                          id: J,
                          className: "wTQg_g",
                          children: Q6(h, { text: l.c2a }),
                        }),
                    ],
                  }),
                q && Q6(q, { id: I, size: a }),
              ],
            });
          },
          $ed = function (a) {
            return Q6("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              width: a.size,
              height: a.size,
              "data-testid": W6.JLb,
              children: Q6("path", {
                d: "M10.5086 3.2223C11.0966 1.95168 12.9027 1.95168 13.4906 3.2223L15.3964 7.34106C15.5158 7.5992 15.7603 7.77718 16.0427 7.81153L20.546 8.35932C21.9319 8.52791 22.4892 10.2389 21.4683 11.1914L18.1397 14.297C17.9325 14.4903 17.8396 14.7768 17.8939 15.055L18.7667 19.5241C19.0347 20.8967 17.5744 21.9552 16.3533 21.2734L12.4001 19.0659C12.1512 18.9269 11.8481 18.9269 11.5992 19.0659L7.64594 21.2734C6.42485 21.9552 4.96453 20.8967 5.23259 19.5241L6.10534 15.055C6.15967 14.7768 6.06675 14.4903 5.85952 14.297L2.53093 11.1914C1.5101 10.2389 2.06735 8.52791 3.45329 8.35932L7.95656 7.81153C8.23892 7.77718 8.48342 7.5992 8.60286 7.34106L10.5086 3.2223Z",
                fill: a.color,
              }),
            });
          },
          afd = function (a) {
            return Q6("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              width: a.size,
              height: a.size,
              "data-testid": W6.bZb,
              children: Q6("path", {
                "fill-rule": "evenodd",
                "clip-rule": "evenodd",
                d: "M14.0351 7.97096L12.1293 3.8522C12.1091 3.80853 12.0904 3.79555 12.08 3.78921C12.0636 3.77925 12.0359 3.76933 11.9996 3.76933C11.9634 3.76933 11.9357 3.77925 11.9193 3.78921C11.9089 3.79555 11.8902 3.80853 11.87 3.8522L9.9642 7.97095C9.62663 8.7005 8.93567 9.20348 8.13769 9.30055L3.63442 9.84834C3.58694 9.85412 3.5688 9.86784 3.55948 9.87586C3.54493 9.88838 3.527 9.91162 3.51583 9.94591C3.50467 9.98021 3.50547 10.0095 3.50986 10.0282C3.51267 10.0402 3.51924 10.062 3.55421 10.0946L6.8828 13.2002C7.46846 13.7466 7.73106 14.5564 7.57754 15.3425L6.70478 19.8116C6.69558 19.8587 6.70308 19.8802 6.70782 19.8915C6.71525 19.9092 6.73186 19.9334 6.76115 19.9546C6.79044 19.9759 6.81867 19.9841 6.83778 19.9857C6.84998 19.9867 6.87273 19.9871 6.91464 19.9637L10.8678 17.7563C11.5713 17.3635 12.428 17.3635 13.1314 17.7563L17.0846 19.9637C17.1265 19.9871 17.1493 19.9867 17.1615 19.9857C17.1806 19.9841 17.2088 19.9759 17.2381 19.9546C17.2674 19.9334 17.284 19.9092 17.2914 19.8915C17.2962 19.8802 17.3037 19.8587 17.2945 19.8116L16.4217 15.3425C16.2682 14.5564 16.5308 13.7466 17.1165 13.2002L20.445 10.0946C20.48 10.062 20.4866 10.0402 20.4894 10.0282C20.4938 10.0095 20.4946 9.98021 20.4834 9.94591C20.4723 9.91162 20.4543 9.88838 20.4398 9.87586C20.4305 9.86784 20.4123 9.85412 20.3648 9.84834L15.8616 9.30055C15.0636 9.20348 14.3726 8.7005 14.0351 7.97096ZM13.4906 3.2223C12.9027 1.95168 11.0966 1.95168 10.5086 3.2223L8.60286 7.34105C8.48342 7.5992 8.23892 7.77718 7.95656 7.81153L3.45329 8.35932C2.06735 8.52791 1.5101 10.2389 2.53093 11.1914L5.85952 14.297C6.06675 14.4903 6.15967 14.7768 6.10534 15.055L5.23259 19.5241C4.96453 20.8967 6.42486 21.9552 7.64595 21.2734L11.5992 19.0659C11.8481 18.9269 12.1512 18.9269 12.4001 19.0659L16.3533 21.2734C17.5744 21.9552 19.0347 20.8967 18.7667 19.5241L17.8939 15.055C17.8396 14.7768 17.9325 14.4903 18.1397 14.297L21.4683 11.1914C22.4892 10.2389 21.9319 8.52791 20.546 8.35932L16.0427 7.81153C15.7603 7.77718 15.5158 7.5992 15.3964 7.34106L13.4906 3.2223Z",
                fill: a.color,
              }),
            });
          },
          bfd = function (a, b, c) {
            b ?? (b = 0);
            if (
              c != null &&
              ((c > b && a > b && a <= c) || (c < b && a > c && a <= b))
            )
              return "hover";
            if (a <= b) return "selected";
          },
          cfd = function (a) {
            switch (a) {
              case 1:
                return "email";
              case 2:
                return "text";
              default:
                throw new z(a);
            }
          },
          X6 = function (a) {
            var b = a.sg;
            a = a.footer.rd;
            var c = b.fontFamily;
            a: switch (((b = b.direction), b)) {
              case "l":
                b = "ltr";
                break a;
              case "r":
                b = "rtl";
                break a;
              default:
                throw new z(b);
            }
            return {
              color: a,
              "font-family": c,
              "text-align": "center",
              direction: b,
            };
          },
          dfd = function (a) {
            return a === 0 || a === 1 || a === 5;
          },
          Y6 = function (a, b, c = !1) {
            switch (a) {
              case 0:
                return c ? b.IGa() : b.L_a();
              case 5:
              case 1:
                return c ? b.HGa() : b.M_a();
              case 2:
                return b.offline();
              case 3:
                return b.loading();
              case 4:
                return b.$Ka();
              case 6:
                return b.PXa();
              case 7:
                return b.aza();
              default:
                throw new z(a);
            }
          },
          ffd = function (a) {
            const b = efd(a, a.document.language ?? "en"),
              c = Z6((d) => {
                a.L1 = d;
              });
            Array.isArray(b)
              ? c(b)
              : b.then(
                  $6.wrap(c),
                  $6.wrap(() => c([]))
                );
          },
          a7 = function (a, b, c, d) {
            b = a.L1?.[b];
            d?.length
              ? b
                ? ((a = a.document.language),
                  (d = new __c.Gb(b, a ? __c.Waa(a) : void 0, __c.Xaa, {
                    ignoreTag: !0,
                  }).format(Object.fromEntries(Object.entries(d)))))
                : (d = c(...d))
              : (d = b || c());
            return d;
          },
          efd = async function (a, b) {
            const c = b7()();
            try {
              try {
                const { L1: d } = c.r(
                    await c.s(
                      a.x9b ??
                        (a.x9b = __webpack_require__
                          .me(557652)
                          .then(() => __c.gfd))
                    )
                  ),
                  e = JSON.parse(d);
                return Object.values(e[b] ?? {});
              } catch {
                return c.r(), [];
              }
            } finally {
              c.s();
            }
          },
          hfd = function (a, b) {
            return a.length === b.length && a.every((c) => b.includes(c));
          },
          kfd = function (a, b) {
            switch (a.type) {
              case 0:
                var c = ifd(a.options, a.kVa);
                if (!c.length) return { J5: "", DZ: [] };
                a = ifd(b, a.kVa);
                return {
                  J5: c.map(({ label: d }) => d).join(", "),
                  DZ: a.map(({ id: d }) => d),
                };
              case 2:
              case 1:
                return (
                  (c = jfd(b, a.value)), { J5: a.value, DZ: c ? [c.id] : [] }
                );
              default:
                throw new z(a);
            }
          },
          lfd = function (a) {
            switch (a.type) {
              case 0:
                return (
                  (a = ifd(a.options, a.kVa)
                    .map(({ label: b }) => b)
                    .join(", ")),
                  { J5: a, DZ: a }
                );
              case 2:
              case 1:
                return { J5: a.value, DZ: a.value };
              default:
                throw new z(a);
            }
          },
          ifd = function (a, b) {
            const c = [];
            for (const d of a) b.includes(d.id) && c.push(d);
            return c;
          },
          jfd = function (a, b) {
            for (const c of a) if (c.label.trimEnd() === b) return c;
          },
          nfd = function (a) {
            const { min: b = 0, max: c = Infinity } = a;
            if (b !== 0 || c !== Infinity) {
              var d = mfd({ min: b, max: c });
              if (d) return ({ length: e }) => d(e);
            }
          },
          mfd = function (a) {
            const { min: b = -Infinity, max: c = Infinity } = a;
            if (b !== -Infinity || c !== Infinity)
              return (d) => {
                if (b === c) {
                  if (d !== b)
                    return Bi({ tF: "out_of_bounds", params: { exact: b } });
                } else {
                  if (d < b)
                    return Bi({ tF: "out_of_bounds", params: { R3: b } });
                  if (d > c)
                    return Bi({ tF: "out_of_bounds", params: { sFa: c } });
                }
                return Ai();
              };
          },
          ofd = function (a) {
            return a === void 0 ? 1 : a === 0 ? Infinity : a;
          },
          sfd = function (a, b, c) {
            switch (a.type) {
              case "select":
                return new pfd(a, b, c);
              case "text":
                return new qfd(a, b, c);
              case "number":
                return new rfd(a, b, c);
              default:
                throw new z(a);
            }
          },
          d7 = function (a, b, c) {
            let d = a.yLa.get(b);
            const e = a.form.fields.first(({ id: f }) => f === b);
            if (!e) throw Error(`Field ${b} is not found`);
            if (c != null && e.type !== c)
              throw Error(`Field ${b} is not the expected type (${c})`);
            (d && d.Ad === e) ||
              ((c = c7(
                () =>
                  a.$La.get()?.getContext(a.form.id)?.Jlc?.get(b) ??
                  a.xLa.get(b)
              )),
              (d = sfd(e, a.context, c)),
              a.yLa.set(b, d));
            return d;
          },
          tfd = function (a) {
            if (a.TK)
              return (
                a.Z7.get()?.fields.get(a.form.fields.first().id ?? "")?.total ??
                0
              );
          },
          vfd = function (a) {
            if (!ufd(a, "q")) return 0;
            const b = a.form.fields.first().id ?? "",
              c = d7(a, b, "select");
            a = a.xLa.get(b);
            return a?.CM == null ? 0 : hfd(c.lL, a.CM) ? 2 : 1;
          },
          yfd = function (a) {
            let b;
            wfd(a.Z7, () => {
              b = a.pN?.tpc({ Smc: () => a.form.Zu }).subscribe((c) => {
                e7(() => {
                  a.Z7.set(c.results);
                });
              });
            });
            xfd(a.Z7, () => {
              b?.unsubscribe();
            });
          },
          ufd = function (a, b) {
            if (a.form.fields.count() !== 1) return !1;
            const c = a.form.fields.first();
            return (
              c.type === "select" &&
              (c.variant?.type === b ||
                (c.variant?.type === void 0 &&
                  a.form.type === (b === "q" ? "quiz" : "poll")))
            );
          },
          Afd = function (a, { tF: b, Cnb: c }) {
            const d = a.jh;
            if (d) {
              switch (b) {
                case 5:
                  b = K("STZx7Q");
                  break;
                default:
                  b = K("izckBA");
              }
              c = c
                ? { jR: K("mQhziQ"), onClick: Z6(() => void a.submit()) }
                : void 0;
              d.SB({ nD: b, group: zfd, Dz: c });
            }
          },
          Bfd = function (a) {
            e7(() => {
              for (const b of a.yLa.values()) b.reset();
            });
          },
          Cfd = function (a) {
            return a.map((b) => b.result);
          },
          Dfd = function (a, b) {
            const c = f7(b);
            b = a.xZ.get(c);
            if ((a = a.hla.get(c))) return { status: 1, data: a };
            switch (b) {
              case void 0:
              case "uninitialized":
                return l_();
              case "initializing":
                return { status: 2 };
              case "initialized":
                return { status: 1, data: a };
              default:
                throw new z(b);
            }
          },
          Ffd = function (a) {
            return g7(
              () => {
                const b = a.formData.Jw,
                  c = a.Ao.getSettings(b);
                return [a.formData.Zu, b, c];
              },
              async ([b, c, d]) => {
                const e = b7()();
                try {
                  if (d.status === 1) {
                    var f = f7({ Zu: b, submitter: d.data.OXa }),
                      g = a.xZ.get(f);
                    if (g !== "initialized" && g !== "initializing") {
                      a.xZ.set(f, "initializing");
                      var h = e.r(await e.s(a.pN.Tlc({ Zu: b, Jw: c })));
                      e7(() => {
                        a.xZ.get(f) !== "initialized" &&
                          (a.xZ.set(f, "initialized"),
                          h.ok && h.value && a.hla.set(f, h.value));
                      });
                    }
                  }
                } finally {
                  e.s();
                }
              },
              { equals: Efd.structural }
            );
          },
          f7 = function (a) {
            return [a.Zu, JSON.stringify(a.submitter)].join(":");
          },
          Gfd = function (a) {
            switch (a) {
              case "l":
                return "ltr";
              case "r":
                return "rtl";
              default:
                throw new z(a);
            }
          },
          Hfd = function (a) {
            return a.some((b) => {
              switch (b.type) {
                case 4:
                  return !0;
                case 5:
                  return b.variant === 1;
                case 1:
                case 2:
                case 3:
                  return !1;
                default:
                  throw new z(b);
              }
            });
          },
          Jfd = function (a) {
            return new Ifd(a.data.C.value, a.Ao);
          };
        __c.Jp.prototype.WSa = __c.ba(27, function () {
          return __c.Dp(this, () => __c.Cp(this.operators, "%", this.value));
        });
        __c.zO.prototype.Oha = __c.ba(5, function (a, b) {
          return new __c.zO(this.cells, this.attrs.kf(a, b), this.fc);
        });
        __c.cT.prototype.Oha = __c.ba(4, function (a, b) {
          return new __c.cT({ stream: this.stream.Oha(a, b), Ib: this.Ib });
        });
        var U6 = (a, b) => Qj.create(__c.J0(a, b)),
          Kfd = __webpack_require__(296713),
          Lfd = Kfd.Fragment,
          Q6 = Kfd.jsx,
          V6 = Kfd.jsxs;
        var h7 = __webpack_require__(270531).PA;
        var i7 = __webpack_require__(978109),
          Med = i7.Children,
          Mfd = i7.createElement,
          Nfd = i7.memo,
          Ofd = i7.useEffect,
          T6 = i7.useId,
          Oed = i7.useLayoutEffect,
          S6 = i7.useMemo,
          Ned = i7.useRef,
          Led = i7.useState;
        var Ped = __webpack_require__(594314).A;
        var Pfd = __webpack_require__,
          Qfd = Pfd(208463),
          R6 = Pfd.n_x(Qfd)();
        var j7 = __webpack_require__(186901),
          c7 = j7.EW,
          e7 = j7.h5,
          Rfd = j7.L3,
          Efd = j7.m3,
          g7 = j7.mJ,
          xfd = j7.q$,
          k7 = j7.sH,
          wfd = j7.tC,
          Z6 = j7.XI;
        var Sfd = __webpack_require__(536618),
          Tfd = Sfd.iB,
          l7 = Sfd.uP;
        var $6 = __webpack_require__(815703).F;
        var b7 = __webpack_require__(929846)._;
        var Ufd = __c.G(() => ({ gS: __c.W(1), Bgc: __c.vN(2) }));
        var Vfd = __c.G(() => ({
          rmc: __c.sN(1),
          xma: __c.sN(2),
          bBb: __c.wN(4),
          CM: __c.Pa(3, Ufd),
        }));
        var m7 = sb("3ef8e263", !1),
          Wfd = sb("f241b36", !1);
        var Xfd = {
          thin: "thin",
          extralight: "thin",
          light: "thin",
          normal: "extralight",
          medium: "normal",
          semibold: "normal",
          bold: "normal",
          ultrabold: "normal",
          heavy: "normal",
        };
        var W6 = __c.Ic.bN
          ? {
              psb: "3ndmh4u",
              statusText: "1t7jg8u",
              JLb: "36iimsp",
              bZb: "1a1nvnm",
              label: "32aek6n",
              Bic: "2tk7d5",
              TAc: "2n1bnv6",
              lmc: "2na0kmu",
              qnc: "3qf811p",
              pnc: "246bpa8",
              Uzc: "3p3qlie",
              Cic: "3tchg28",
            }
          : {};
        var n7 = h7((a) => {
          const {
              Ad: b,
              ce: c,
              gw: d,
              errorMessage: e,
              OI: f,
              Mfa: g = !0,
            } = a,
            h = c.cj,
            k = b.label.stream.Xx("font-family")["font-family"];
          var l = b.label.stream.Xx("direction").direction;
          const m = g ? "fieldset" : "div",
            n = g ? "legend" : "label";
          l = l.values().next().value ?? "ltr";
          return V6(m, {
            className: "_4ILOcQ",
            onTouchEnd: (p) => {
              m7 || p.stopPropagation();
            },
            dir: l,
            children: [
              b.mrb &&
                Q6(n, {
                  htmlFor: g ? void 0 : a.gS,
                  "data-testid": W6.label,
                  style: { paddingBlockEnd: `${b.padding.GSb}px` },
                  children: Q6(h, {
                    text: d.required ? Ked(b.label) : b.label,
                  }),
                }),
              a.children,
              e &&
                Q6("div", {
                  id: f,
                  className: "o_7gvw",
                  style: { "--wfznTw": b.El, "--qMNgbA": b.kk * 1.5 },
                  role: "alert",
                  children: Q6(h, {
                    text: U6(e ?? "", {
                      "font-family": k.values().next().value,
                      direction: l,
                      "font-size": b.IKb,
                      color: b.errorColor,
                      "text-align": "end",
                    }),
                  }),
                }),
            ],
          });
        });
        var Yfd = Nfd(
            ({
              UUa: a,
              ck: b,
              vQb: c,
              gS: d,
              Ad: e,
              ce: f,
              xq: g,
              errorMessage: h,
              OI: k,
              onUpdate: l,
            }) => {
              const m = fg(gg, e.label.stream.$j(0), "font-family"),
                n = b ? e.rd.selected : e.rd.default,
                p = e.sizes.Vca,
                q = S6(
                  () =>
                    U6(String(a), {
                      "font-family": m,
                      color: n,
                      "text-align": "center",
                      "font-size": p,
                    }),
                  [a, m, n, p]
                );
              return V6("label", {
                htmlFor: c,
                className: R6(
                  "dAwWRA",
                  g === 0 && !b && "oKt_Cg",
                  (g === 2 || g === 3) && "HLJxlw",
                  b && "kpt6Eg"
                ),
                style: {
                  borderRadius: e.W,
                  padding: `${e.padding.Oa}px`,
                  "--dayejg": e.backgroundColor.default,
                  "--1PG0Mg": e.backgroundColor.ji,
                  "--9P_0YQ": e.backgroundColor.active,
                  "--1y49lg": e.backgroundColor.selected,
                  "---3Rdqg": e.backgroundColor.Oo,
                  "--Cjk51Q": e.accentColor,
                },
                onClick: l,
                children: [
                  Q6("input", {
                    "aria-invalid": !!h,
                    "aria-describedby": h ? k : void 0,
                    checked: b,
                    type: "radio",
                    id: c,
                    name: d,
                    value: a,
                    className: "Mh7mQg",
                    onChange: l,
                    disabled: g === 3,
                    readOnly: g === 2,
                  }),
                  Q6("div", {
                    className: "_1TTelg",
                    children: Q6(f.cj, { text: q }),
                  }),
                ],
              });
            }
          ),
          Zfd = h7((a) => {
            const b = a.Ad,
              c = a.ce,
              d = a.gw,
              e = a.u8,
              f = a.xq,
              g = d.lL,
              h = T6(),
              k = __c.y(d.min);
            a = __c.y(d.max);
            x(k >= 1);
            x(a <= 10);
            a = Array.from({ length: a - k + 1 }, (n, p) => ({ UUa: p + k }));
            const l = P6(e, d.YP, b),
              m = T6();
            return Q6(n7, {
              Ad: b,
              ce: c,
              gw: d,
              errorMessage: l,
              OI: m,
              Mfa: !0,
              children: Q6(Qed, {
                lPa: b.sizes.sGa,
                gridGap: b.gridGap,
                children: a.map(({ UUa: n }) => {
                  const p = Number(g),
                    q = `${h}-${n}`,
                    r =
                      f !== 0
                        ? void 0
                        : Z6(() => {
                            d.Ov = String(n);
                            d.sA = !0;
                          });
                  return Q6(
                    Yfd,
                    {
                      UUa: n,
                      ck: p === n,
                      vQb: q,
                      gS: h,
                      Ad: b,
                      ce: c,
                      xq: f,
                      errorMessage: l,
                      OI: m,
                      onUpdate: r,
                    },
                    n
                  );
                }),
              }),
            });
          });
        var $fd = [
            {
              gia: 1,
              wb: ({ size: a, color: b }) =>
                V6("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  width: a,
                  height: a,
                  children: [
                    Q6("path", {
                      fill: b,
                      d: "M12 13.25c2.492 0 3.806 1.625 4.545 3.144l.14.301.028.072a.75.75 0 0 1-1.363.606l-.035-.068-.12-.26C14.571 15.762 13.65 14.75 12 14.75c-1.76 0-2.69 1.151-3.314 2.555a.75.75 0 0 1-1.372-.61C8.024 15.1 9.342 13.25 12 13.25ZM9.402 9.548a.749.749 0 1 1 1.196.904c-.449.593-1.655 1.473-3.389 1.269l-.354-.056-.074-.018a.75.75 0 0 1 .287-1.465l.31.047c1.14.135 1.848-.448 2.024-.681Zm4.146-.146a.75.75 0 0 1 1.05.146c.176.233.885.816 2.024.681l.31-.047a.75.75 0 0 1 .287 1.464l-.075.019-.353.056c-1.734.204-2.94-.676-3.389-1.269a.75.75 0 0 1 .146-1.05Z",
                    }),
                    Q6("path", {
                      fill: b,
                      "fill-rule": "evenodd",
                      d: "M12.001 2.2c5.405 0 9.8 4.396 9.8 9.801s-4.396 9.8-9.8 9.8c-5.405 0-9.8-4.396-9.8-9.8 0-5.404 4.395-9.8 9.8-9.8Zm0 1.5c-4.577 0-8.3 3.724-8.3 8.301s3.723 8.3 8.3 8.3c4.577 0 8.3-3.723 8.3-8.3 0-4.577-3.723-8.3-8.3-8.3Z",
                      "clip-rule": "evenodd",
                    }),
                  ],
                }),
              label: K("3Spodw"),
            },
            {
              gia: 2,
              wb: ({ size: a, color: b }) =>
                V6("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg",
                  width: a,
                  height: a,
                  children: [
                    Q6("path", {
                      "fill-rule": "evenodd",
                      "clip-rule": "evenodd",
                      d: "M12.001 21.802c-5.405 0-9.801-4.397-9.801-9.801S6.596 2.2 12 2.2s9.801 4.396 9.801 9.801-4.397 9.801-9.801 9.801ZM16.188 9.97a1.011 1.011 0 1 1-2.022 0 1.011 1.011 0 0 1 2.022 0Zm-7.363 1.011a1.011 1.011 0 1 0 0-2.022 1.011 1.011 0 0 0 0 2.022ZM3.7 12.001C3.7 7.424 7.424 3.7 12 3.7s8.301 3.724 8.301 8.301-3.724 8.301-8.301 8.301S3.7 16.578 3.7 12.001Z",
                      fill: b,
                    }),
                    Q6("path", {
                      "fill-rule": "evenodd",
                      "clip-rule": "evenodd",
                      d: "M12.009 14.458c-1.554 0-2.97.817-3.9 2.15a.875.875 0 0 1-1.436-1c1.213-1.74 3.137-2.9 5.336-2.9 2.2 0 4.123 1.16 5.336 2.9a.875.875 0 0 1-1.435 1c-.93-1.333-2.347-2.15-3.901-2.15Z",
                      fill: b,
                    }),
                  ],
                }),
              label: K("bqTQmw"),
            },
            {
              gia: 3,
              wb: ({ size: a, color: b }) =>
                V6("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  width: a,
                  height: a,
                  children: [
                    Q6("path", {
                      fill: b,
                      d: "M16 14.25a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1 0-1.5h8ZM8.825 8.959a1.012 1.012 0 1 1 0 2.024 1.012 1.012 0 0 1 0-2.024Zm6.352 0a1.012 1.012 0 1 1 0 2.023 1.012 1.012 0 0 1 0-2.023Z",
                    }),
                    Q6("path", {
                      fill: b,
                      "fill-rule": "evenodd",
                      d: "M12.001 2.2c5.405 0 9.8 4.396 9.8 9.801s-4.396 9.8-9.8 9.8c-5.405 0-9.8-4.396-9.8-9.8 0-5.404 4.395-9.8 9.8-9.8Zm0 1.5c-4.577 0-8.3 3.724-8.3 8.301s3.723 8.3 8.3 8.3c4.577 0 8.3-3.723 8.3-8.3 0-4.577-3.723-8.3-8.3-8.3Z",
                      "clip-rule": "evenodd",
                    }),
                  ],
                }),
              label: K("k/uS7g"),
            },
            {
              gia: 4,
              wb: ({ size: a, color: b }) =>
                Q6("svg", {
                  viewBox: "0 0 24 24",
                  xmlns: "http://www.w3.org/2000/svg",
                  width: a,
                  height: a,
                  children: Q6("path", {
                    "fill-rule": "evenodd",
                    fill: b,
                    d: "M12.001 21.802C6.59595 21.802 2.19995 17.405 2.19995 12.001C2.19995 6.59695 6.59595 2.19995 12.001 2.19995C17.406 2.19995 21.802 6.59595 21.802 12.001C21.802 17.406 17.405 21.802 12.001 21.802ZM16.188 9.96995C16.188 10.5283 15.7353 10.981 15.177 10.981C14.6186 10.981 14.166 10.5283 14.166 9.96995C14.166 9.41159 14.6186 8.95895 15.177 8.95895C15.7353 8.95895 16.188 9.41159 16.188 9.96995ZM8.82495 10.981C9.38331 10.981 9.83595 10.5283 9.83595 9.96998C9.83595 9.41162 9.38331 8.95898 8.82495 8.95898C8.26659 8.95898 7.81395 9.41162 7.81395 9.96998C7.81395 10.5283 8.26659 10.981 8.82495 10.981ZM16.235 13.164C14.498 16.944 9.57695 17.018 7.76595 13.259C7.27595 12.242 5.76695 13.13 6.25495 14.142C8.60795 19.026 15.478 18.984 17.747 14.047C18.215 13.029 16.706 12.139 16.235 13.164ZM3.69995 12.001C3.69995 7.42395 7.42395 3.69995 12.001 3.69995C16.578 3.69995 20.302 7.42395 20.302 12.001C20.302 16.578 16.578 20.302 12.001 20.302C7.42395 20.302 3.69995 16.578 3.69995 12.001Z",
                  }),
                }),
              label: K("ssYkyg"),
            },
            {
              gia: 5,
              wb: ({ size: a, color: b }) =>
                V6("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  width: a,
                  height: a,
                  children: [
                    Q6("path", {
                      fill: b,
                      "fill-rule": "evenodd",
                      d: "M17.799 12.277a.752.752 0 0 1 .951.723c0 3.298-3.156 5.75-6.75 5.75S5.25 16.298 5.25 13a.75.75 0 0 1 .951-.723l.005.002.023.006.094.025c.084.021.208.053.366.09.318.076.775.178 1.323.28 1.1.204 2.551.403 3.988.403 1.437 0 2.887-.2 3.988-.403a26.84 26.84 0 0 0 1.689-.37l.093-.025.024-.006.005-.002Zm-1.537 1.877c-1.15.213-2.699.429-4.262.429-1.563 0-3.113-.216-4.262-.429-.31-.057-.594-.116-.842-.17.54 1.804 2.527 3.266 5.104 3.266s4.563-1.462 5.102-3.266c-.247.054-.53.113-.84.17Z",
                      "clip-rule": "evenodd",
                    }),
                    Q6("path", {
                      fill: b,
                      d: "M8.55 8.25c.625 0 1.125.166 1.531.444.291.2.51.443.679.664l.154.212.041.065a.75.75 0 0 1-1.223.855l-.046-.06-.119-.161a1.51 1.51 0 0 0-.336-.338c-.14-.097-.34-.181-.681-.181s-.542.084-.682.18c-.157.109-.29.266-.454.5a.75.75 0 0 1-1.228-.86c.186-.266.444-.609.833-.876.405-.278.906-.444 1.53-.444Zm6.9 0c.625 0 1.126.166 1.531.444.291.2.51.443.68.664l.153.212.041.065a.75.75 0 0 1-1.222.855l-.047-.06-.118-.161a1.512 1.512 0 0 0-.336-.338c-.14-.097-.34-.18-.682-.181-.34 0-.541.084-.681.18-.158.109-.29.266-.454.5a.75.75 0 0 1-1.23-.86c.187-.266.446-.609.834-.876.406-.278.906-.444 1.531-.444Z",
                    }),
                    Q6("path", {
                      fill: b,
                      "fill-rule": "evenodd",
                      d: "M12.001 2.2c5.405 0 9.8 4.396 9.8 9.801s-4.396 9.8-9.8 9.8c-5.405 0-9.8-4.396-9.8-9.8 0-5.404 4.395-9.8 9.8-9.8Zm0 1.5c-4.577 0-8.3 3.724-8.3 8.301s3.723 8.3 8.3 8.3c4.577 0 8.3-3.723 8.3-8.3 0-4.577-3.723-8.3-8.3-8.3Z",
                      "clip-rule": "evenodd",
                    }),
                  ],
                }),
              label: K("WKDtIg"),
            },
          ],
          agd = h7((a) => {
            const b = a.Ad,
              c = a.ce,
              d = a.gw,
              e = a.u8,
              f = a.xq,
              g = d.lL;
            x(d.min != null && d.min >= 1);
            x(d.max != null && d.max <= 5);
            a = $fd.slice(d.min - 1, d.max);
            const h = P6(e, d.YP, b),
              k = T6(),
              l = T6();
            return Q6(n7, {
              Ad: b,
              ce: c,
              gw: d,
              errorMessage: h,
              OI: k,
              Mfa: !0,
              children: Q6(Qed, {
                lPa: b.sizes.sGa,
                gridGap: b.gridGap,
                children: a.map(({ gia: m, wb: n, label: p }) => {
                  const q = Number(g),
                    r = g === String(m),
                    t = `${l}-${m}`,
                    u =
                      f === 2 || f === 3
                        ? void 0
                        : Z6(() => {
                            d.Ov = String(m);
                          });
                  return V6(
                    "label",
                    {
                      htmlFor: t,
                      className: R6(
                        "r4VAMw",
                        r && "jc6y_A",
                        (f === 2 || f === 3) && "UpIThA",
                        f === 0 && !r && "SMPq5g"
                      ),
                      style: {
                        "--hMlWEg": b.backgroundColor.default,
                        "---127VA": b.backgroundColor.ji,
                        "--9x4z1A": b.backgroundColor.active,
                        "--W5Lfog": b.backgroundColor.selected,
                        "--GtGNYg": b.backgroundColor.Oo,
                        "--r8_7Tw": b.accentColor,
                        borderRadius: b.W,
                        padding: `${b.padding.Oa}px`,
                      },
                      onClick: u,
                      children: [
                        Q6("span", { className: "Mh7mQg", children: p }),
                        Q6("input", {
                          "aria-invalid": !!h,
                          "aria-describedby": h ? k : void 0,
                          checked: q === m,
                          type: "radio",
                          id: t,
                          name: l,
                          value: m,
                          className: "Mh7mQg",
                          onChange: u,
                          disabled: f === 3,
                          readOnly: f === 2,
                        }),
                        Q6("div", {
                          className: "aOiRWQ",
                          style: { width: b.sizes.Yc, height: b.sizes.Yc },
                          children: Q6(n, {
                            size: b.sizes.Yc,
                            color: r ? b.h7.selected : b.h7.default,
                          }),
                        }),
                      ],
                    },
                    m
                  );
                }),
              }),
            });
          });
        var bgd = h7((a) => {
          const b = a.Ad,
            c = a.ce,
            d = a.gw,
            e = a.xq;
          var f = a.u8;
          a = d.lL;
          const g = c.T2,
            h = !!d.YP,
            k = T6(),
            l = S6(
              () =>
                h
                  ? {
                      default: b.borderColor.error,
                      ji: b.borderColor.error,
                      focus: b.borderColor.error,
                    }
                  : e === 0 || e === 1
                  ? {
                      default: b.borderColor.default,
                      ji: b.borderColor.ji,
                      focus: b.borderColor.focus,
                    }
                  : {
                      default: b.borderColor.default,
                      ji: b.borderColor.default,
                      focus: b.borderColor.default,
                    },
              [
                b.borderColor.default,
                b.borderColor.error,
                b.borderColor.focus,
                b.borderColor.ji,
                e,
                h,
              ]
            ),
            m = b.label.stream.$j(0),
            n = Xfd[fg(gg, m, "font-weight")];
          f = P6(f, d.YP, b);
          const p = T6();
          return Q6(n7, {
            Ad: b,
            ce: c,
            gw: d,
            errorMessage: f,
            OI: k,
            Mfa: !1,
            gS: p,
            children: V6("div", {
              className: "ybpBnQ",
              children: [
                Q6(g, {
                  boxSizing: "border-box",
                  id: p,
                  type: "text",
                  inputMode: "numeric",
                  SLa: fg(gg, m, "font-family"),
                  fontSize: `${b.sizes.Vca}px`,
                  Yk: b.rd,
                  fontWeight: n,
                  value: a ?? "",
                  name: b.id,
                  backgroundColor: "transparent",
                  borderStyle: "solid",
                  outline: "none",
                  borderWidth: b.sizes.$Fa,
                  ZFa: l,
                  borderRadius: b.W,
                  ariaInvalid: h,
                  paddingInlineEnd: h ? b.sizes.Yc * 1.5 : void 0,
                  Rc: h ? k : void 0,
                  onChange: Z6((q) => {
                    d.Ov = q.target.value;
                  }),
                  onBlur: Z6(() => {
                    d.sA = !0;
                  }),
                  padding: b.padding.Oa,
                  readOnly: e === 2,
                  disabled: e === 3,
                  width: "100%",
                }),
                h &&
                  Q6("div", {
                    className: "_3v99oA",
                    style: { "--3tgqzg": `${b.sizes.Yc * 0.4}px` },
                    children: Q6(Red, { size: b.sizes.Yc }),
                  }),
              ],
            }),
          });
        });
        var cgd = (a) => Fb("JWYKDQ", [a]),
          dgd = () => K("jh7u2w"),
          egd = (a) => Fb("Jj1O+A", [a]),
          fgd = (a) => Fb("sUWUOA", [a]),
          ggd = (a) => Fb("Q5Pg4w", [a]),
          hgd = (a) => Fb("4EBAAA", [a]),
          igd = () => K("orPgUw"),
          jgd = () => K("BtJs5g"),
          kgd = () => K("pgYrWw"),
          lgd = () => K("As1GTA"),
          mgd = () => K("xSH8Og"),
          ngd = () => K("wutQEA"),
          ogd = (a) => Fb("Qso6Xw", [a]),
          pgd = () => K("z/bN8g"),
          qgd = (a) => Fb("Aa3fvQ", [a]),
          rgd = () => K("2Q9Q+A"),
          sgd = (a) => Fb("6QpLYA", [a]),
          tgd = (a) => Fb("SWeX4Q", [a]),
          ugd = () => K("nFbxIQ"),
          vgd = () => K("ktnWSg"),
          wgd = (a) => Fb("U28wGg", [a]),
          xgd = () => K("VGvKlQ"),
          ygd = (a) => Fb("kbfbNQ", [a]),
          zgd = () => K("fNQh9A"),
          Agd = () => K("i3mNPA"),
          Bgd = () => K("zt/K0Q"),
          Cgd = () => K("z/APcw"),
          Dgd = () => K("/Y/V2Q"),
          Egd = () => K("Ahvd0w"),
          Fgd = () => K("dVBIgQ"),
          Ggd = () => K("c5VJ7g"),
          Hgd = () => K("T6pZfw");
        var Yed = 10 / 14,
          Igd = h7((a) => {
            const b = a.Ad,
              c = a.ce,
              d = a.gw,
              e = a.xq,
              f = a.fNa;
            a = a.u8;
            const g = b.options,
              { lL: h = [], feedback: k } = d,
              l = T6(),
              m = T6(),
              n = c7(() => k.get()?.CM),
              p = c7(() => k.get()?.o_b),
              q = P6(a, d.YP, b),
              r = e === 0 || e === 1;
            return Q6(n7, {
              Ad: b,
              ce: c,
              gw: d,
              errorMessage: q,
              OI: l,
              children: Q6("div", {
                className: "iaCeXQ",
                style: { gridGap: `${b.rowGap}px` },
                children: g.map((t) => {
                  var u = h.includes(t.id);
                  const v = {
                    xza: b.xza,
                    vLb: `select-${m}`,
                    W: b.W,
                    label: t.label,
                    background: b.uD,
                    ck: u,
                    kzb: c.cj,
                    OI: q ? l : void 0,
                    RYb: b.padding.Oa,
                    gHa: b.sizes.GDb,
                    hHa: b.sizes.IDb,
                    fHa: b.sizes.fHa,
                    Yc: b.sizes.Yc,
                    xq: e,
                  };
                  switch (b.type) {
                    case 1:
                      var A = p.get();
                      A = A
                        ? Math.round(
                            (100 * (A.Jxc.get(t.id) ?? 0)) / (A.total || 1)
                          )
                        : void 0;
                      return Mfd(Wed, {
                        ...v,
                        key: t.id,
                        backgroundColor: {
                          default: A != null ? b.uZa.track : b.uD.default,
                          ji: b.uD.ji,
                          active: b.uD.active,
                          selected: A != null ? b.q_a.track : b.uD.selected,
                        },
                        pPa: u ? b.zG.selected : r ? void 0 : b.zG.Oo,
                        h7: u ? b.zG.selected : b.zG.default,
                        WSa:
                          A != null
                            ? {
                                value: A,
                                bCb: u ? b.q_a.QQ : b.uZa.QQ,
                                rd: u ? b.q_a.text : b.uZa.text,
                              }
                            : void 0,
                        z4b: !0,
                        onChange: Z6(() => {
                          d.rYa(t.id);
                          d.sA = !0;
                          f?.();
                        }),
                      });
                    case 2:
                      return (
                        (u = n.get()),
                        (u =
                          u == null
                            ? 0
                            : u.includes(t.id)
                            ? v.ck
                              ? 4
                              : 2
                            : v.ck
                            ? 3
                            : 1),
                        Mfd(Xed, {
                          ...v,
                          key: t.id,
                          uD: b.uD,
                          zG: b.zG,
                          MKb: u,
                          onChange: Z6(() => {
                            d.rYa(t.id);
                            d.sA = !0;
                          }),
                        })
                      );
                    case 3:
                      return Mfd(Wed, {
                        ...v,
                        key: t.id,
                        onChange: Z6(() => {
                          d.rYa(t.id);
                          d.sA = !0;
                        }),
                        h7: u ? b.zG.selected : b.zG.default,
                        pPa: u ? b.zG.selected : r ? void 0 : b.zG.Oo,
                        backgroundColor: {
                          default: b.uD.default,
                          selected: b.uD.selected,
                          ji: b.uD.ji,
                          active: b.uD.active,
                        },
                      });
                    default:
                      throw new z(b);
                  }
                }),
              }),
            });
          }),
          Ued = (a) =>
            Q6("div", {
              id: a.id,
              className: "_5MHe6g",
              "aria-label": K("i3mNPA"),
              children: V6("svg", {
                width: a.size,
                height: a.size,
                viewBox: "0 0 16 16",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                className: "gBYSAw",
                children: [
                  Q6("rect", {
                    width: "16",
                    height: "16",
                    rx: "8",
                    fill: "white",
                  }),
                  Q6("rect", {
                    width: "16",
                    height: "16",
                    rx: "8",
                    fill: "#00873D",
                  }),
                  Q6("path", {
                    d: "M11.9541 5.09249C11.5708 4.70916 10.9493 4.70916 10.5659 5.09249L6.84653 8.8119L5.44784 7.39414C5.23981 7.18328 4.97538 7.08048 4.70513 7.09454C4.44717 7.10796 4.22126 7.22537 4.05972 7.38474C3.89817 7.54411 3.77772 7.76841 3.76081 8.02616C3.74309 8.2962 3.8423 8.562 4.05032 8.77286L6.14306 10.8941C6.35108 11.105 6.61551 11.2078 6.88577 11.1937C7.14372 11.1803 7.36963 11.0629 7.53118 10.9035L7.53918 10.8955L11.9541 6.48064C12.3374 6.09731 12.3374 5.47582 11.9541 5.09249Z",
                    fill: "white",
                  }),
                ],
              }),
            }),
          Ved = (a) =>
            Q6("div", {
              id: a.id,
              className: "_5MHe6g",
              "aria-label": K("As1GTA"),
              children: V6("svg", {
                width: a.size,
                height: a.size,
                viewBox: "0 0 16 16",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                className: "gBYSAw",
                children: [
                  Q6("rect", {
                    width: "16",
                    height: "16",
                    rx: "8",
                    fill: "white",
                  }),
                  Q6("rect", {
                    width: "16",
                    height: "16",
                    rx: "8",
                    fill: "#C8001E",
                  }),
                  Q6("path", {
                    d: "M11.6813 5.85778C12.1063 5.43279 12.1063 4.74374 11.6813 4.31875C11.2564 3.89376 10.5673 3.89376 10.1423 4.31875L8.00005 6.46102L5.85777 4.31874C5.43279 3.89375 4.74374 3.89375 4.31874 4.31874C3.89375 4.74374 3.89375 5.43278 4.31874 5.85778L6.46101 8.00005L4.31883 10.1422C3.89384 10.5672 3.89384 11.2563 4.31883 11.6813C4.74383 12.1063 5.43288 12.1063 5.85786 11.6813L8.00005 9.53908L10.1422 11.6813C10.5672 12.1062 11.2563 12.1062 11.6813 11.6813C12.1062 11.2563 12.1062 10.5672 11.6813 10.1422L9.53908 8.00005L11.6813 5.85778Z",
                    fill: "white",
                  }),
                ],
              }),
            });
        var Kgd = h7((a) => {
            const b = a.Ad,
              c = a.ce,
              d = a.gw,
              e = a.u8,
              f = a.xq,
              g = d.laa.ok ? d.laa.value : void 0,
              h = T6(),
              k = T6(),
              l = T6(),
              [m, n] = Led(null);
            x(d.min != null && d.min >= 1);
            x(d.max != null && d.max <= 10);
            const p = P6(e, d.YP, b),
              q = f === 0,
              r = f === 0 || f === 1;
            return Q6(n7, {
              Ad: b,
              ce: c,
              gw: d,
              errorMessage: p,
              OI: k,
              Mfa: !0,
              children: Q6(Qed, {
                lPa: b.Yc,
                gridGap: 0,
                children: Array.from({ length: d.max }, (t, u) => {
                  const v = u + 1;
                  t = `${l}-${v}`;
                  u = bfd(v, g, m);
                  const A = q
                    ? Z6(() => {
                        d.Ov = v === g ? "" : String(v);
                        d.sA = !0;
                      })
                    : void 0;
                  return V6(
                    "label",
                    {
                      htmlFor: t,
                      className: R6("Rw_cTw", !r && "g0Fw6w"),
                      style: { "--4yIcLg": b.accentColor },
                      onMouseEnter: q ? () => n(v) : void 0,
                      onMouseLeave: q ? () => n(null) : void 0,
                      children: [
                        Q6("input", {
                          "aria-invalid": !!p,
                          "aria-describedby": p ? k : void 0,
                          checked: g === v,
                          type: "radio",
                          id: t,
                          name: h,
                          value: v,
                          "aria-label": Fb("1aqRWg", [v]),
                          className: "Mh7mQg",
                          onClick: A,
                          onChange: Jgd,
                          disabled: f === 3,
                          readOnly: f === 2,
                        }),
                        u != null
                          ? Q6($ed, {
                              size: b.Yc,
                              color: r
                                ? u === "hover"
                                  ? b.fillColor.ji
                                  : b.fillColor.selected
                                : b.fillColor.Oo,
                            })
                          : Q6(afd, {
                              size: b.Yc,
                              color: r
                                ? b.borderColor.default
                                : b.borderColor.Oo,
                            }),
                      ],
                    },
                    v
                  );
                }),
              }),
            });
          }),
          Jgd = () => {};
        var Lgd = h7((a) => {
          const b = a.Ad,
            c = a.ce,
            d = a.gw,
            e = a.xq;
          var f = a.u8;
          a = d.lL;
          const g = c.T2,
            h = c.Zaa,
            k = !!d.YP,
            l = T6(),
            m = e === 0 || e === 1;
          var n = S6(
            () =>
              k
                ? {
                    default: b.borderColor.error,
                    ji: b.borderColor.error,
                    focus: b.borderColor.error,
                  }
                : m
                ? {
                    default: b.borderColor.default,
                    ji: b.borderColor.ji,
                    focus: b.borderColor.focus,
                  }
                : {
                    default: b.borderColor.default,
                    ji: b.borderColor.default,
                    focus: b.borderColor.default,
                  },
            [
              b.borderColor.default,
              b.borderColor.error,
              b.borderColor.focus,
              b.borderColor.ji,
              m,
              k,
            ]
          );
          const p = b.label.stream.$j(0),
            q = Xfd[fg(gg, p, "font-weight")],
            r = T6();
          n = {
            boxSizing: "border-box",
            SLa: fg(gg, p, "font-family"),
            fontSize: `${b.sizes.Vca}px`,
            Yk: m ? b.rd.default : b.rd.Oo,
            fontWeight: q,
            padding: b.padding.Oa,
            paddingInlineEnd: k ? b.sizes.Yc * 1.5 : void 0,
            Blb: b.placeholder.color,
            width: "100%",
            ZFa: n,
            backgroundColor: "transparent",
            borderStyle: "solid",
            outline: "none",
            borderRadius: b.W,
            borderWidth: b.sizes.$Fa,
            ariaInvalid: k,
            Rc: k ? l : void 0,
          };
          f = P6(f, d.YP, b);
          return Q6(n7, {
            Ad: b,
            ce: c,
            gw: d,
            errorMessage: f,
            OI: l,
            Mfa: !1,
            gS: r,
            children: V6("div", {
              className: "DsSAig",
              children: [
                b.ET > 1
                  ? Q6(h, {
                      ...n,
                      rows: b.ET,
                      id: r,
                      name: b.id,
                      placeholder: b.placeholder.text,
                      disabled: e === 3,
                      readOnly: e === 2,
                      onBlur: Z6(() => {
                        d.sA = !0;
                      }),
                      onChange: Z6((t) => {
                        d.Ov = t.target.value;
                      }),
                      resize: "none",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                      value: a ?? "",
                    })
                  : Q6(g, {
                      ...n,
                      type: cfd(b.variant),
                      id: r,
                      name: b.id,
                      disabled: e === 3,
                      readOnly: e === 2,
                      onChange: Z6((t) => {
                        d.Ov = t.target.value;
                      }),
                      onBlur: Z6(() => {
                        d.sA = !0;
                      }),
                      value: a ?? "",
                      placeholder: b.placeholder.text,
                    }),
                k &&
                  Q6("div", {
                    className: R6("Xz8a5Q", b.ET > 1 && "XsCoFw"),
                    style: { "--ozZJmw": `${b.sizes.Yc * 0.4}px` },
                    children: Q6(Red, { size: b.sizes.Yc }),
                  }),
              ],
            }),
          });
        });
        var Ngd = (a) => {
            var b = a.Ad;
            return Q6("div", {
              className: R6(
                "vhG7mw",
                "wYAs1w",
                !!(
                  b.type === 4 ||
                  (b.type === 5 && b.variant === 3) ||
                  (b.type === 5 && b.variant === 1)
                ) && "_1MkJMA"
              ),
              children: Q6(Mgd, { ...a }),
            });
          },
          Mgd = h7(({ Ad: a, Zs: b, ...c }) => {
            switch (a.type) {
              case 4:
                var d = l7(() => d7(b, a.id, "text"));
                return Q6(Lgd, { ...c, Ad: a, gw: d, xq: b.xq });
              case 5:
                return (
                  (d = l7(() => d7(b, a.id, "number"))),
                  Q6(Ogd, { ...c, Ad: a, gw: d, xq: b.xq })
                );
              case 1:
              case 2:
              case 3:
                d = l7(() => d7(b, a.id, "select"));
                const e = l7(() => (b.TK ? () => b.fNa(a.id) : void 0));
                return Q6(Igd, { ...c, Ad: a, gw: d, xq: b.xq, fNa: e });
              default:
                throw new z(a);
            }
          }),
          Ogd = ({ Ad: a, ...b }) => {
            switch (a.variant) {
              case 1:
                return Q6(bgd, { Ad: a, ...b });
              case 2:
                return Q6(agd, { Ad: a, ...b });
              case 4:
                return Q6(Zfd, { Ad: a, ...b });
              case 3:
                return Q6(Kgd, { Ad: a, ...b });
              default:
                throw new z(a);
            }
          };
        var Pgd = h7((a) => {
          var b = a.Dz;
          const c = a.Zs;
          a = a.fo.cj;
          const d = c.xq,
            e = b.backgroundColor,
            f = b.label;
          b = b.padding;
          return Q6("button", {
            className: R6(
              "oA1OOg",
              d === 0 && "MkpYkA",
              (d === 2 || d === 3) && "RUKPJg"
            ),
            style: {
              "--fS0DFQ": e.default,
              "--MD0Pqg": e.ji,
              "--DFILqA": e.active,
              "--Fr9rFw": e.Oo,
              paddingInlineStart: b.Ba,
              paddingInlineEnd: b.Va,
              paddingBlockStart: b.ta,
              paddingBlockEnd: b.Ea,
            },
            disabled: d !== 0,
            onClick: Z6(() => c.submit()),
            onTouchEnd: (g) => {
              m7 || g.stopPropagation();
            },
            children: Q6(a, { text: f }),
          });
        });
        var Qgd = h7(function (a) {
          var b = a.mr;
          const c = a.href,
            d = a.RFa,
            e = a.checked,
            f = a.vRa,
            g = a.eHa;
          a = a.fo.cj;
          const h = T6();
          b = Qj.create({
            ...__c.eF,
            stream: Fed()
              .attrs({
                ...d,
                "text-align": "start",
                link: void 0,
                decoration: void 0,
              })
              .nb(b.OHa())
              .nb(" ")
              .attrs({ link: c, decoration: "underline" })
              .nb(`${b.NHa()}\n`)
              .build(),
          });
          return V6("label", {
            htmlFor: h,
            className: "qZnQvg",
            style: {
              direction: d.direction,
              lineHeight: "14px",
              "--F6r2Xg": "14px",
            },
            children: [
              Q6("input", {
                id: h,
                type: "checkbox",
                checked: e,
                onChange: () => f(!e),
                className: "vH_uMg",
              }),
              Q6(Ted, {
                checked: e,
                color: d.color ?? "#666666",
                W4a: __c.I0(g, d.color ?? "#666666"),
                size: 14,
              }),
              Q6(a, { text: b }),
            ],
          });
        });
        var Vgd = h7(({ form: a, fo: b, mr: c, PM: d, dB: e = !1, Zs: f }) => {
            if (f.TK)
              return Q6(Rgd, { Zs: f, form: a, fo: b, mr: c, PM: d, dB: e });
            if (ufd(f, "q"))
              return Q6(Sgd, { Zs: f, form: a, fo: b, mr: c, PM: d, dB: e });
            const g = a.footer,
              h = a.mS,
              k = a.Dz,
              l = b.cj,
              m = f.XEa,
              n = f.IR,
              p = X6(a);
            return V6("footer", {
              className: "GuCAHg",
              style: {
                paddingInlineStart: `${h.Ba}px`,
                paddingInlineEnd: `${h.Va}px`,
                paddingBlockEnd: `${h.Ea}px`,
              },
              children: [
                k != null &&
                  (n === 7
                    ? Q6("div", {
                        style: {
                          paddingBlockStart: `${h.MXa}px`,
                          paddingBlockEnd: `${h.LXa}px`,
                        },
                        "data-testid": W6.psb,
                        children: Q6(l, {
                          text: U6(c.aza(), {
                            ...p,
                            "font-size": g.sNa,
                            "font-weight": "bold",
                          }),
                        }),
                      })
                    : Q6(Pgd, { Dz: k, fo: b, Zs: f })),
                V6("div", {
                  style: { paddingBlockStart: `${a.mS.twa}px` },
                  children: [
                    n !== 7 &&
                      !(e && dfd(n)) &&
                      Q6("div", {
                        "data-testid": W6.statusText,
                        children: Q6(l, {
                          text: U6(Y6(n, c, g.y4b), {
                            ...p,
                            "font-size": g.zM,
                          }),
                        }),
                      }),
                    m &&
                      n === 7 &&
                      Q6("div", {
                        className: "J8N9SA",
                        children: Q6(Tgd, { mr: c, fo: b, form: a, Zs: f }),
                      }),
                    g.oNa &&
                      n !== 2 &&
                      !e &&
                      Q6("div", {
                        className: "Wql4tQ",
                        children: Q6(Ugd, { mr: c, fo: b, form: a, PM: d }),
                      }),
                    e &&
                      n !== 2 &&
                      n !== 7 &&
                      Q6("div", {
                        className: "Wql4tQ",
                        children: Q6(Qgd, {
                          mr: c,
                          href: "/form-data-processing",
                          fo: b,
                          RFa: { ...p, "font-size": g.zM },
                          checked: f.xM,
                          vRa: (q) => f.Kza(q),
                          eHa: O6(a.sg.background),
                        }),
                      }),
                  ],
                }),
              ],
            });
          }),
          Tgd = h7(({ mr: a, fo: b, form: c, Zs: d }) => {
            b = b.cj;
            const e = c.footer;
            c = X6(c);
            return Q6("a", {
              role: "button",
              href: "#",
              className: "_0UCMkA",
              onClick: Z6((f) => {
                f.preventDefault();
                d.pCb();
              }),
              onTouchEnd: (f) => {
                m7 || f.stopPropagation();
              },
              children: Q6(b, {
                text: U6(a.NXa(), {
                  ...c,
                  "font-size": e.zM,
                  decoration: "underline",
                }),
              }),
            });
          }),
          Ugd = h7(({ mr: a, fo: b, form: c, PM: d }) => {
            b = b.cj;
            const e = c.footer;
            c = X6(c);
            return Q6("a", {
              href: d.href,
              target: "_blank",
              onClick: (f) => {
                d.onClick && (d.onClick(), f.preventDefault());
              },
              onTouchEnd: (f) => {
                m7 || f.stopPropagation();
              },
              children: Q6(b, {
                text: U6(a.YSa(), {
                  ...c,
                  "font-size": e.zM,
                  decoration: "underline",
                }),
              }),
            });
          }),
          Rgd = h7(({ Zs: a, form: b, fo: c, mr: d, PM: e, dB: f = !1 }) => {
            const g = b.mS,
              h = b.footer,
              k = c.cj,
              l = a.IR,
              m = X6(b);
            var n = Y6(l, d);
            const p = tfd(a);
            n = p != null ? `${n} | ${d.iRa(p)}` : n;
            return V6("footer", {
              className: "GuCAHg",
              style: {
                paddingInlineStart: `${g.Ba}px`,
                paddingInlineEnd: `${g.Va}px`,
                paddingBlockEnd: `${g.Ea}px`,
              },
              children: [
                !(f && dfd(l)) &&
                  Q6("div", {
                    "data-testid": W6.statusText,
                    style: { paddingBlockStart: `${g.twa}px` },
                    children: Q6(k, {
                      text: U6(n, { ...m, "font-size": h.zM }),
                    }),
                  }),
                h.oNa &&
                  l !== 2 &&
                  !f &&
                  Q6("div", {
                    className: "Wql4tQ",
                    children: Q6(Ugd, { mr: d, fo: c, form: b, PM: e }),
                  }),
                f &&
                  l !== 2 &&
                  Q6("div", {
                    className: "Wql4tQ",
                    children: Q6(Qgd, {
                      mr: d,
                      href: "/form-data-processing",
                      fo: c,
                      RFa: { ...m, "font-size": h.zM },
                      checked: a.xM,
                      vRa: (q) => a.Kza(q),
                      eHa: O6(b.sg.background),
                    }),
                  }),
              ],
            });
          }),
          Sgd = h7(({ Zs: a, form: b, fo: c, mr: d, PM: e, dB: f = !1 }) => {
            const g = b.mS;
            var h = b.Dz;
            const k = b.footer,
              l = vfd(a),
              m = c.cj,
              n = X6(b),
              p = a.IR,
              q = a.XEa;
            h =
              p !== 7
                ? V6(Lfd, {
                    children: [
                      h && Q6(Pgd, { Dz: h, fo: c, Zs: a }),
                      !(f && dfd(p)) &&
                        Q6("div", {
                          "data-testid": W6.statusText,
                          style: { paddingBlockStart: `${g.twa}px` },
                          children: Q6(m, {
                            text: U6(Y6(p, d), { ...n, "font-size": k.zM }),
                          }),
                        }),
                    ],
                  })
                : l === 0
                ? Q6("div", {
                    style: {
                      paddingBlockStart: `${b.mS.MXa}px`,
                      paddingBlockEnd: `${b.mS.LXa}px`,
                    },
                    children: Q6(m, {
                      text: U6(Y6(p, d), {
                        ...n,
                        "font-size": k.sNa,
                        "font-weight": "bold",
                      }),
                    }),
                  })
                : V6(Lfd, {
                    children: [
                      Q6("div", {
                        "data-testid": W6.psb,
                        style: {
                          paddingBlockStart: `${b.mS.MXa}px`,
                          paddingBlockEnd: `${b.mS.LXa}px`,
                        },
                        children: Q6(m, {
                          text: U6(l === 2 ? d.bIa() : d.MNa(), {
                            ...n,
                            "font-size": k.sNa,
                            "font-weight": "bold",
                          }),
                        }),
                      }),
                      Q6("div", {
                        "data-testid": W6.statusText,
                        style: { paddingBlockStart: `${g.twa}px` },
                        children: Q6(m, {
                          text: U6(Y6(p, d), { ...n, "font-size": k.zM }),
                        }),
                      }),
                    ],
                  });
            return V6("footer", {
              className: "GuCAHg",
              style: {
                paddingInlineStart: `${g.Ba}px`,
                paddingInlineEnd: `${g.Va}px`,
                paddingBlockEnd: `${g.Ea}px`,
              },
              children: [
                h,
                q &&
                  p === 7 &&
                  Q6("div", {
                    className: "J8N9SA",
                    children: Q6(Tgd, { mr: d, fo: c, form: b, Zs: a }),
                  }),
                k.oNa &&
                  p !== 2 &&
                  !f &&
                  Q6("div", {
                    className: "Wql4tQ",
                    children: Q6(Ugd, { mr: d, fo: c, form: b, PM: e }),
                  }),
                f &&
                  p !== 2 &&
                  p !== 7 &&
                  Q6("div", {
                    className: "Wql4tQ",
                    children: Q6(Qgd, {
                      mr: d,
                      href: "/form-data-processing",
                      fo: c,
                      RFa: { ...n, "font-size": k.zM },
                      checked: a.xM,
                      vRa: (r) => a.Kza(r),
                      eHa: O6(b.sg.background),
                    }),
                  }),
              ],
            });
          });
        var Wgd = h7((a) => {
          const b = a.header,
            c = a.ce;
          return V6("div", {
            className: "FnpX4Q",
            style: {
              paddingInlineStart: `${b.padding.Ba}px`,
              paddingInlineEnd: `${b.padding.Va}px`,
              paddingBlockStart: `${b.padding.ta}px`,
              paddingBlockEnd: `${b.padding.Ea}px`,
            },
            id: a.$Ob,
            children: [
              b.background &&
                Q6("div", {
                  className: "n9ICbQ",
                  children: Q6(c.Lg, { fill: b.background }),
                }),
              Q6("div", {
                role: "heading",
                "aria-level": 1,
                children: Q6(c.cj, { text: b.label }),
              }),
            ],
          });
        });
        var Xgd = h7(function (a) {
            const {
              state: b,
              mr: c,
              Zs: d,
              fo: e,
              qMb: f,
              dB: g = !1,
              Bu: h = !1,
            } = a;
            var k = b.sg;
            a = b.header;
            const l = b.fields,
              m = k.background,
              n = k.W;
            k = k.border;
            const p = e.Lg,
              q = T6();
            return V6("div", {
              "aria-labelledby": q,
              role: "form",
              className: R6("_9sCIzQ", h && "nr22_Q"),
              style: {
                borderRadius: n,
                border: `${k.weight}px solid ${k.color}`,
              },
              children: [
                Q6("div", {
                  className: "wNGpBA",
                  children: Q6(p, { fill: m }),
                }),
                V6("div", {
                  className: "_6i3kwQ",
                  children: [
                    a && Q6(Wgd, { header: a, $Ob: q, ce: e }),
                    Q6("div", {
                      className: "xIuERA",
                      role: "group",
                      style: {
                        rowGap: b.Nea.rowGap,
                        paddingBlockStart: `${b.Nea.ta}px`,
                        paddingInlineStart: `${b.Nea.Ba}px`,
                        paddingBlockEnd: `${b.Nea.Ea}px`,
                        paddingInlineEnd: `${b.Nea.Va}px`,
                      },
                      children: l.map((r) =>
                        Q6(Ngd, { Ad: r, Zs: d, ce: e, u8: c }, r.id)
                      ),
                    }),
                    Q6(Vgd, { form: b, mr: c, fo: e, PM: f, Zs: d, dB: g }),
                  ],
                }),
              ],
            });
          }),
          Zed = (a, b) => {
            const c = a.stream.tu(0);
            a = {
              ...__c.eF,
              stream: __c.Ah.tb()
                .attrs({ ...c, color: b })
                .nb(a.stream.da)
                .build(),
            };
            return Qj.create(a);
          };
        var o7 = 0,
          p7 = {
            cLa: o7++,
            YKa: o7++,
            eLa: o7++,
            NXa: o7++,
            znb: o7++,
            jLa: o7++,
            bLa: o7++,
            IGa: o7++,
            $Ka: o7++,
            MNa: o7++,
            HGa: o7++,
            aza: o7++,
            PXa: o7++,
            L_a: o7++,
            hLa: o7++,
            XKa: o7++,
            OHa: o7++,
            aLa: o7++,
            loading: o7++,
            iRa: o7++,
            NHa: o7++,
            iLa: o7++,
            offline: o7++,
            dLa: o7++,
            gLa: o7++,
            M_a: o7++,
            fLa: o7++,
            ZKa: o7++,
            bIa: o7++,
            kLa: o7++,
            YSa: o7++,
            H5a: o7++,
          },
          Ygd = class {
            static G(a) {
              M(a, { L1: k7.shallow });
            }
            fLa(...a) {
              return a7(this, p7.fLa, ygd, a);
            }
            $Ka() {
              return a7(this, p7.$Ka, igd);
            }
            bIa() {
              return a7(this, p7.bIa, Agd);
            }
            MNa() {
              return a7(this, p7.MNa, lgd);
            }
            aza() {
              return a7(this, p7.aza, mgd);
            }
            iRa(...a) {
              return a7(this, p7.iRa, sgd, a);
            }
            znb(...a) {
              return a7(this, p7.znb, fgd, a);
            }
            offline() {
              return a7(this, p7.offline, ugd);
            }
            loading() {
              return a7(this, p7.loading, rgd);
            }
            PXa() {
              return a7(this, p7.PXa, ngd);
            }
            M_a() {
              return a7(this, p7.M_a, Cgd);
            }
            L_a() {
              return a7(this, p7.L_a, jgd);
            }
            HGa() {
              return a7(this, p7.HGa, Dgd);
            }
            IGa() {
              return a7(this, p7.IGa, kgd);
            }
            YSa() {
              return a7(this, p7.YSa, xgd);
            }
            dLa() {
              return a7(this, p7.dLa, vgd);
            }
            kLa() {
              return a7(this, p7.kLa, Bgd);
            }
            ZKa() {
              return a7(this, p7.ZKa, zgd);
            }
            YKa() {
              return a7(this, p7.YKa, dgd);
            }
            hLa(...a) {
              return a7(this, p7.hLa, ogd, a);
            }
            jLa(...a) {
              return a7(this, p7.jLa, ggd, a);
            }
            iLa(...a) {
              return a7(this, p7.iLa, tgd, a);
            }
            aLa(...a) {
              return a7(this, p7.aLa, qgd, a);
            }
            cLa(...a) {
              return a7(this, p7.cLa, cgd, a);
            }
            bLa(...a) {
              return a7(this, p7.bLa, hgd, a);
            }
            eLa(...a) {
              return a7(this, p7.eLa, egd, a);
            }
            gLa(...a) {
              return a7(this, p7.gLa, wgd, a);
            }
            XKa() {
              return a7(this, p7.XKa, pgd);
            }
            NXa() {
              return a7(this, p7.NXa, Egd);
            }
            OHa() {
              return a7(this, p7.OHa, Fgd);
            }
            NHa() {
              return a7(this, p7.NHa, Ggd);
            }
            H5a() {
              return a7(this, p7.H5a, Hgd);
            }
            constructor(a) {
              this.document = a;
              this.L1 = (Ygd.G(this), void 0);
              g7(
                () => a.language,
                () => ffd(this),
                { fireImmediately: !0 }
              );
            }
          };
        var Zgd = class extends Ygd {};
        var q7 = {
          Xe: "form_widget_interacted",
          ag(a) {
            return __c.gt({
              form_id: a.oN,
              form_type: a.Jsa,
              action_group: a.rba,
              action: a.action,
              location: a.location,
              linked_design_id: a.spc,
              toggle_value: a.EP,
              editing_context: a.xe == null ? void 0 : __c.ht(a.xe),
              performance_context: a.Je == null ? void 0 : __c.it(a.Je),
              question_type: a.mzc,
            });
          },
        };
        var r7 = class {
          static G(a) {
            M(a, {
              maa: c7,
              sA: k7.ref,
              laa: c7,
              v2a: c7,
              serializedValue: c7,
              YP: c7,
            });
          }
          reset() {
            this.sA = !1;
            this.Ov = this.empty;
          }
          get maa() {}
          get lL() {
            return this.context.mode === "edit" ? this.empty : this.Ov;
          }
          get laa() {
            if (this.isEmpty())
              return this.required ? Ca({ tF: "required" }) : (0, __c.xa)();
            const a = this.TUa(this.lL);
            if (a.ok) {
              const b = this.v2a(a.value);
              if (b.state === "invalid") return Ca(b.error);
            }
            return a;
          }
          get v2a() {
            const a = this.maa?.filter((b) => !!b);
            return a?.length ? Hed(a) : Ai;
          }
          get serializedValue() {
            return this.laa.map(() =>
              this.isEmpty() ? void 0 : this.serialize(this.lL)
            );
          }
          get YP() {
            return this.sA && !this.laa.ok && this.context.mode === "interact"
              ? this.laa.error
              : void 0;
          }
          get required() {
            return !!this.Ad.required;
          }
          isEmpty() {
            const a = this.lL;
            return a.length === 0
              ? !0
              : typeof a === "string"
              ? (a != null && a.trim().length > 0 ? Ai() : Bi()).state ===
                "invalid"
              : !1;
          }
          constructor(a, b, c) {
            this.Ad = a;
            this.context = b;
            this.feedback = c;
            this.sA = (r7.G(this), !1);
            g7(
              () => Jed(this.context.yva),
              (d) => {
                d &&
                  ((this.Ov = (d = d.cBb.get(this.Ad.id ?? ""))
                    ? this.V(d)
                    : this.empty),
                  (this.sA = !1));
              }
            );
          }
        };
        var $gd = /^\s*-?(?:\d+[, ])*(?:\d*\.)?\d*\s*$/,
          ahd = /[\s,]+/g,
          rfd = class extends r7 {
            static G(a) {
              M(a, { Ov: k7.ref });
            }
            get min() {
              return this.Ad.min;
            }
            get max() {
              return this.Ad.max;
            }
            get maa() {
              return [mfd({ min: this.Ad.min, max: this.Ad.max })];
            }
            TUa(a) {
              return a.length <= 50 &&
                $gd.test(a) &&
                ((a = a.replace(ahd, "")),
                (a = Number(a)),
                !isNaN(a) && isFinite(a))
                ? (0, __c.xa)(a)
                : Ca({ tF: "invalid_format" });
            }
            serialize(a) {
              return {
                type: 2,
                gS: this.Ad.id ?? "",
                SI: this.Ad.label.text.stream.da,
                value: a,
              };
            }
            V(a) {
              return lfd(a).DZ;
            }
            constructor(...a) {
              super(...a);
              this.type = (rfd.G(this), "number");
              this.Ov = this.empty = "";
            }
          };
        var pfd = class extends r7 {
          static G(a) {
            M(a, {
              Ov: k7.ref,
              ckb: c7({ equals: Efd.shallow }),
              maa: c7,
              kSa: c7,
            });
          }
          get ckb() {
            return new Set(this.Ad.options.map(({ id: a }) => a ?? ""));
          }
          get maa() {
            return [nfd({ max: ofd(this.Ad.m8) })];
          }
          TUa(a) {
            return a.every((b) => this.ckb.has(b))
              ? (0, __c.xa)(a.slice())
              : Ca({ tF: "unknown_option_id" });
          }
          serialize(a) {
            return {
              type: 0,
              gS: this.Ad.id ?? "",
              SI: this.Ad.label.text.stream.da,
              kVa: a,
              options: this.kSa,
            };
          }
          V(a) {
            return kfd(a, this.kSa).DZ;
          }
          get kSa() {
            return this.Ad.options.map((a) => ({
              id: a.id ?? "",
              label: a.label.text.stream.da,
            }));
          }
          constructor(...a) {
            super(...a);
            this.type = (pfd.G(this), "select");
            this.empty = [];
            this.Ov = [];
            this.rYa = (b) => {
              const c = this.lL;
              this.Ov = c?.includes(b)
                ? c.filter((d) => d !== b)
                : ofd(this.Ad.m8) > 1 && c?.length
                ? [...c, b]
                : [b];
            };
          }
        };
        var qfd = class extends r7 {
          static G(a) {
            M(a, { Ov: k7.ref });
          }
          get maa() {
            const a = sb("b9892c2d", 500);
            return [
              a != null ? nfd({ min: 0, max: a }) : void 0,
              this.Ad.variant.type === "e"
                ? Ged(__c.IRb, { tF: "invalid_email" })
                : void 0,
            ];
          }
          TUa(a) {
            return (0, __c.xa)(a.trim());
          }
          serialize(a) {
            return {
              type: 1,
              gS: this.Ad.id ?? "",
              SI: this.Ad.label.text.stream.da,
              value: a,
            };
          }
          V(a) {
            return lfd(a).DZ;
          }
          constructor(...a) {
            super(...a);
            this.type = (qfd.G(this), "text");
            this.Ov = this.empty = "";
          }
        };
        var bhd = class {
          static G(a) {
            M(a, { yva: c7, ER: c7 });
          }
          get yva() {
            if (!this.aJ || !this.Ao) return { status: 1, data: void 0 };
            const a = this.Ao.getSettings(this.formData.Jw);
            switch (a.status) {
              case 2:
              case 3:
                return a;
              case 1:
                return Dfd(this.aJ, {
                  Zu: this.formData.Zu,
                  submitter: a.data.OXa,
                });
              default:
                throw new z(a);
            }
          }
          get ER() {
            if (!this.Ao) return l_();
            const a = this.Ao.getSettings(this.formData.Jw);
            return Ied(a, {
              VG: (b) => ({ Zu: this.formData.Zu, submitter: b.OXa }),
            });
          }
          get mode() {
            return this.$La.get()?.getContext(this.formData.id)
              ? "edit"
              : "interact";
          }
          constructor(a, b, c, d) {
            this.formData = a;
            this.Ao = b;
            this.aJ = c;
            this.$La = d;
            bhd.G(this);
          }
        };
        var zfd = Symbol(),
          chd = class {
            static G(a) {
              M(a, {
                OZ: k7.ref,
                xM: k7.ref,
                qsb: c7,
                dO: k7.ref,
                CM: c7,
                xLa: c7({ equals: Efd.structural }),
                fV: c7,
                IR: c7,
                xq: c7,
                w2a: c7,
                XEa: c7,
                TK: c7,
                Kza: Z6,
              });
            }
            get qsb() {
              if (!this.Ao) return "upsert";
              const a = this.Ao.getSettings(this.form.Jw);
              return N6(a, {
                VG: ({ xma: b }) => {
                  switch (b) {
                    case "single":
                      return "upsert";
                    case "multiple":
                      return "create";
                    default:
                      throw new z(b);
                  }
                },
                loading: () => "upsert",
                error: () => "upsert",
              });
            }
            get CM() {
              const a = this.Ao?.getSettings(this.form.Jw);
              return a?.status === 1 ? a.data.CM : void 0;
            }
            get xLa() {
              var a = Jed(this.context.yva);
              if (a) {
                {
                  var b = this.dO;
                  a = a != null ? this.Z7.get() : void 0;
                  var c = this.CM;
                  b = b?.ok ? b.value.wLb : b?.error.wLb;
                  const g = new Map();
                  if (b?.size || a?.fields?.size || c?.size) {
                    var d = new Set([
                      ...(b?.keys() || []),
                      ...(a?.fields.keys() || []),
                      ...(c?.keys() || []),
                    ]);
                    for (f of d) {
                      d = b?.get(f)?.feedback;
                      var e = a?.fields.get(f);
                      e = e ? { o_b: e } : void 0;
                      const h = c?.get(f);
                      d = { ...d, ...e, ...(h ? { CM: h } : void 0) };
                      Object.keys(d).length > 0 && g.set(f, d);
                    }
                  }
                  var f = g;
                }
              } else f = new Map();
              return f;
            }
            get fV() {
              return this.OZ
                ? 2
                : N6(this.context.yva, {
                    VG: (a) => (a == null ? 1 : 3),
                    loading: () => 4,
                    error: () => 1,
                  });
            }
            get IR() {
              return this.cb?.status === 2
                ? 2
                : this.pN && this.Ao && this.aJ && this.context.mode !== "edit"
                ? this.fV === 2
                  ? 6
                  : this.fV === 3
                  ? 7
                  : this.fV === 4
                  ? 3
                  : N6(this.context.ER, {
                      VG: ({ submitter: a }) => (a?.type === "USER" ? 0 : 1),
                      loading: () => 3,
                      error: () => 4,
                    })
                : 5;
            }
            get xq() {
              return this.IR === 6 || (this.IR === 7 && !this.TK)
                ? 2
                : this.IR === 5
                ? 1
                : this.w2a
                ? 0
                : 3;
            }
            get w2a() {
              if (!this.pN || this.context.mode !== "interact") return !1;
              switch (this.IR) {
                case 1:
                case 0:
                  return !0;
                case 7:
                  return this.TK;
                default:
                  return !1;
              }
            }
            get XEa() {
              if (!sb("dfc8e58c", !0) || this.TK) return !1;
              const a = this.Ao?.getSettings(this.form.Jw);
              return a?.status === 1 ? a.data.xma === "multiple" : !1;
            }
            get TK() {
              return ufd(this, "p") && this.Ao != null
                ? N6(this.Ao.getSettings(this.form.Jw), {
                    VG: ({ xma: a }) => a === "single",
                    loading: () => !1,
                    error: () => !1,
                  })
                : !1;
            }
            Kza(a) {
              this.xM = a;
            }
            constructor(a, b, c, d, e, f, g, h, k) {
              this.form = a;
              this.pN = b;
              this.Ao = c;
              this.aJ = d;
              this.$La = e;
              this.cb = f;
              this.na = g;
              this.jh = h;
              this.dB = k;
              this.yLa = (chd.G(this), new Map());
              this.xM = this.OZ = !1;
              this.Z7 = k7.box();
              this.submit = Rfd(function () {
                const l = this,
                  m = b7(!0)();
                return (function* () {
                  m.r();
                  try {
                    if (l.dB && !l.xM) l.jh?.SB({ nD: K("Ci3xnA") });
                    else {
                      var n = l.pN,
                        p = l.aJ,
                        q = l.context,
                        r = l.na,
                        t = l.form.fields,
                        u = l.form.Jw,
                        v = l.form.Zu,
                        A = l.form.id,
                        B = l.form.type,
                        C =
                          (l.fV === 1 || (l.TK && l.fV === 3)) &&
                          l.context.mode === "interact";
                      if (n && C && p && q.ER.status === 1) {
                        C = !0;
                        var D = q.ER.data;
                        q = [];
                        for (const J of t) {
                          const L = d7(l, J.id ?? "");
                          L.sA = !0;
                          const N = L.serializedValue;
                          N.ok
                            ? C && N.value != null && q.push(N.value)
                            : (C = !1);
                        }
                        if (C)
                          if (q.length === 0) l.dO = Ca({ tF: 5, Cnb: !1 });
                          else {
                            l.OZ = !0;
                            try {
                              const J = m.r(
                                yield m.s(
                                  n.Ppc({ Jw: u, Zu: v, cBb: q, mode: l.qsb })
                                )
                              );
                              l.dO = Cfd(J);
                              if (J.ok) {
                                var I = J.value.UBc;
                                const L = f7(D);
                                p.hla.set(L, I);
                                p.xZ.set(L, "initialized");
                                r?.track(q7, {
                                  oN: A,
                                  Jsa: B,
                                  rba: "interacted",
                                  action: "form_submitted",
                                  location: "in_form",
                                });
                              }
                            } finally {
                              m.r(), (l.OZ = !1);
                            }
                          }
                        else l.dO = Ca({ tF: 6, Cnb: !1 });
                        l.dO.ok || Afd(l, l.dO.error);
                      }
                    }
                  } finally {
                    m.s();
                  }
                })();
              });
              this.pCb = () => {
                this.aJ &&
                  this.context.ER.status === 1 &&
                  ((this.dO = void 0),
                  (this.xM = !1),
                  this.aJ.I9(this.context.ER.data),
                  Bfd(this),
                  this.na?.track(q7, {
                    oN: this.form.id,
                    Jsa: this.form.type,
                    rba: "interacted",
                    action: "resubmission_started",
                    location: "in_form",
                  }));
              };
              this.I9 = Rfd(function () {
                const l = this,
                  m = b7(!0)();
                return (function* () {
                  m.r();
                  try {
                    const n = l.pN,
                      p = l.aJ,
                      q = l.context,
                      r = l.form.Zu,
                      t =
                        (l.fV === 1 || (l.TK && l.fV === 3)) &&
                        l.context.mode === "interact";
                    if (n && t && p && q.ER.status === 1) {
                      l.OZ = !0;
                      try {
                        m.r(yield m.s(n.I9({ Zu: r }))).ok
                          ? (l.na?.track(q7, {
                              oN: l.form.id,
                              Jsa: "poll",
                              rba: "interacted",
                              action: "response_unsubmitted",
                              location: "in_form",
                            }),
                            p.I9(q.ER.data),
                            (l.dO = void 0))
                          : l.jh?.SB({
                              nD: K("kgHTHw"),
                              group: zfd,
                              Dz: {
                                jR: K("mQhziQ"),
                                onClick: Z6(() => l.I9()),
                              },
                            });
                      } finally {
                        m.r(), (l.OZ = !1);
                      }
                    }
                  } finally {
                    m.s();
                  }
                })();
              });
              this.fNa = Rfd(function (l) {
                const m = this,
                  n = b7(!0)();
                return (function* () {
                  n.r();
                  try {
                    const p = d7(m, l, "select");
                    p.isEmpty()
                      ? (m.na?.track(q7, {
                          oN: m.form.id,
                          Jsa: "poll",
                          rba: "interacted",
                          action: "response_unsubmitted",
                          location: "in_form",
                        }),
                        n.r(yield n.s(m.I9())))
                      : m.dB && !m.xM
                      ? (m.jh?.SB({ nD: K("Ci3xnA") }), p.reset())
                      : n.r(yield n.s(m.submit()));
                  } finally {
                    n.s();
                  }
                })();
              });
              g7(
                () => a.Zu,
                () => {
                  this.dO = void 0;
                  this.xM = !1;
                  this.Z7.set(void 0);
                  this.TK && Bfd(this);
                }
              );
              this.context = new bhd(a, c, d, e);
              yfd(this);
            }
          };
        var dhd = class {
          static G(a) {
            M(a, { hla: k7.shallow, xZ: k7.shallow });
          }
          I9(a) {
            a = f7(a);
            this.hla.delete(a);
          }
          constructor(a, b, c) {
            this.pN = a;
            this.Ao = b;
            this.formData = c;
            this.hla = (dhd.G(this), new Map());
            this.xZ = new Map();
          }
        };
        var s7 = Object.freeze({
          kk: 16,
          El: 16,
          Klc: 1.5625,
          AY: { wt: 1.25, vt: 1.25, ww: 1 },
          footer: {
            rZb: 0.625,
            sZb: 1.25,
            wt: 1.25,
            vt: 1.25,
            Zia: 0.5,
            Uxc: 0.5,
            Txc: 1.25,
          },
          header: { Yia: 1.25, ww: 1, wt: 1.25, vt: 1.25 },
        });
        var ehd = sb("4073adf", !1),
          Ifd = class {
            get header() {
              if (!this.jb.d7) return new fhd(this.formData, this.jb);
            }
            get fields() {
              const a = this.formData.type;
              return this.formData.fields.map((b) => {
                switch (b.type) {
                  case "select":
                    switch (b.variant?.type) {
                      case "p":
                        return new ghd(b, this.jb);
                      case "q":
                        return new hhd(b, this.jb);
                      case void 0:
                        switch (a) {
                          case "quiz":
                            return new hhd(b, this.jb);
                          case "poll":
                            return new ghd(b, this.jb);
                          default:
                            throw new z(a);
                        }
                      case "r":
                        return new ihd(b, this.jb);
                      default:
                        throw new z(b.variant);
                    }
                  case "text":
                    switch (b.variant.type) {
                      case "f":
                        return new jhd(b, this.jb);
                      case "e":
                        return new khd(b, this.jb);
                      default:
                        throw new z(b.variant);
                    }
                  case "number":
                    switch (b.variant.type) {
                      case "a":
                        return new lhd(b, this.jb);
                      case "b":
                        return new mhd(b, this.jb);
                      case "c":
                        return new nhd(b, this.jb);
                      case "d":
                        return new ohd(b, this.jb);
                      default:
                        throw new z(b.variant);
                    }
                  default:
                    throw new z(b);
                }
              });
            }
            get Dz() {
              if (
                this.formData.footer.ref &&
                (this.fields.length !== 1 ||
                  this.fields[0].type !== 1 ||
                  !N6(this.jb.settings, {
                    VG: (a) => a.xma === "single",
                    default: () => !0,
                  }))
              )
                return {
                  backgroundColor: {
                    default: this.jb.Ia.accentColor,
                    ji: this.jb.Ia.rAb,
                    active: this.jb.Ia.qAb,
                    Oo: this.jb.Ia.tAb,
                  },
                  label: this.formData.footer.ref?.label.text,
                  padding: {
                    ta: this.jb.El * 0.64,
                    Ea: this.jb.El * 0.64,
                    Ba: this.jb.El * 0.64,
                    Va: this.jb.El * 0.64,
                  },
                };
            }
            get settings() {
              return Ied(this.jb.settings, {
                VG: (a) => ({ submitter: a.OXa }),
              });
            }
            get footer() {
              const a =
                  ehd &&
                  N6(this.jb.settings, {
                    VG: (c) => !!c.Mzc,
                    default: () => !1,
                  }),
                b = this.jb.kk;
              return {
                sNa: b * __c.gHc,
                zM: b * 0.625,
                oNa: a,
                y4b: Hfd(this.fields),
                rd: this.jb.Ia.R3a,
              };
            }
            get Nea() {
              const a = this.jb.El,
                b = this.formData.AY?.ref;
              return {
                ta: a * 1,
                Ba: a * (b?.wt ?? s7.AY.wt),
                Va: a * (b?.vt ?? s7.AY.vt),
                Ea: a * (b?.ww ?? s7.AY.ww),
                rowGap: a * 2,
              };
            }
            get mS() {
              const a = !!this.Dz,
                b = this.jb.El;
              return {
                Ea:
                  b *
                  (this.formData.footer.ref?.ww ??
                    (a ? s7.footer.rZb : s7.footer.sZb)),
                Ba: b * (this.formData.footer.ref?.wt ?? s7.footer.wt),
                Va: b * (this.formData.footer.ref?.vt ?? s7.footer.vt),
                twa:
                  b *
                  (this.formData.footer.ref?.Zia ?? (a ? s7.footer.Zia : 0)),
                MXa: b * 0.64,
                LXa: b * 0.64,
              };
            }
            constructor(a, b) {
              this.formData = a;
              this.jb = new phd(a, b);
              this.sg = new qhd(a, this.jb);
            }
          },
          phd = class {
            static G(a) {
              M(a, { Ia: c7 });
            }
            get Ia() {
              return __c.eHc(
                this.Iy,
                this.OK,
                this.s$b,
                this.formData.header.ref?.background?.ref
              );
            }
            get Iy() {
              return O6(this.formData.xja);
            }
            get OK() {
              return O6(this.formData.jka);
            }
            get direction() {
              return this.formData.direction === "r" ? "r" : "l";
            }
            get settings() {
              return this.Ao
                ? this.Ao.getSettings(this.formData.Jw)
                : { status: 2 };
            }
            get zWb() {
              return this.formData.fields.count();
            }
            get d7() {
              return this.formData.d7
                ? !0
                : (this.formData.xNa ||
                    this.formData.title.ref?.label == null) &&
                    this.formData.mAa === !1;
            }
            get JLa() {
              return this.zWb === 1 && (this.formData.mAa ?? !0);
            }
            get kk() {
              if (this.formData.kk) return this.formData.kk;
              const a = fg(gg, this.usa.label.text.stream.$j(0), "font-size");
              return this.JLa ? a / (this.usa.qPa ?? 1.5625) : a;
            }
            get El() {
              return this.formData.El ?? 16;
            }
            get s$b() {
              return this.usa.cO === "u"
                ? fg(gg, this.usa.label.text.stream.$j(0), "color")
                : void 0;
            }
            get usa() {
              return __c.y(this.formData.fields.first(), "Malformed form data");
            }
            constructor(a, b) {
              this.formData = a;
              this.Ao = b;
              phd.G(this);
            }
          },
          qhd = class {
            get background() {
              return this.formData.jka;
            }
            get border() {
              return this.formData.border;
            }
            get W() {
              return this.formData.W ?? 0;
            }
            get fontFamily() {
              return this.formData.Jqa;
            }
            get direction() {
              return this.formData.direction === "r" ? "r" : "l";
            }
            constructor(a, b) {
              this.formData = a;
              this.jb = b;
            }
          },
          fhd = class {
            get background() {
              return (
                this.formData.header?.ref?.background.ref ?? this.formData.xja
              );
            }
            get label() {
              var a = this.formData.fields.first();
              return (a = this.jb.JLa
                ? a.label.text
                : this.formData.title?.ref?.label)
                ? rhd(a, this.jb.direction)
                : U6("", {
                    "font-size": this.jb.kk * 1.953,
                    direction: Gfd(this.jb.direction),
                  });
            }
            get padding() {
              const a = this.formData.header.ref;
              return {
                ta: this.jb.El * (a?.Yia ?? s7.header.Yia),
                Ea: this.jb.El * (a?.ww ?? s7.header.ww),
                Ba: this.jb.El * (a?.wt ?? s7.header.wt),
                Va: this.jb.El * (a?.vt ?? s7.header.vt),
              };
            }
            constructor(a, b) {
              this.formData = a;
              this.jb = b;
            }
          },
          shd = class {
            get id() {
              return this.Ad.id || "";
            }
            get label() {
              return rhd(this.Ad.label.text, this.jb.direction);
            }
            get mrb() {
              return !this.jb.JLa;
            }
            get accentColor() {
              return this.jb.Ia.accentColor;
            }
            get errorColor() {
              return this.jb.Ia.errorColor;
            }
            get IKb() {
              return this.jb.kk * 0.8;
            }
            get kk() {
              return this.jb.kk;
            }
            get El() {
              return this.jb.El;
            }
            get padding() {
              return { GSb: this.jb.El * 0.512, Oa: this.jb.El * 0.64 };
            }
            constructor(a, b) {
              this.Ad = a;
              this.jb = b;
            }
          },
          thd = class extends shd {
            get placeholder() {
              return {
                color: __c.F0(this.jb.Ia.EE, 0.5),
                text: this.Ad.placeholder || "",
              };
            }
            get W() {
              return this.Ad.W ?? 8;
            }
            get borderColor() {
              return {
                default: this.jb.Ia.WHa,
                ji: this.jb.Ia.YHa,
                focus: this.jb.Ia.XHa,
                error: this.jb.Ia.errorColor,
              };
            }
            get rd() {
              return { default: this.jb.Ia.EE, Oo: this.jb.Ia.Eoa };
            }
            get sizes() {
              return {
                Vca: this.jb.kk * 1,
                Yc: this.jb.kk * 1.5,
                $Fa: this.jb.kk * 0.0625,
              };
            }
            constructor(...a) {
              super(...a);
              this.type = 4;
            }
          },
          jhd = class extends thd {
            get ET() {
              return this.Ad.variant.ET;
            }
            constructor(...a) {
              super(...a);
              this.variant = 2;
            }
          },
          khd = class extends thd {
            constructor(...a) {
              super(...a);
              this.ET = this.variant = 1;
            }
          },
          t7 = class extends shd {
            get W() {
              return this.Ad.W ?? 8;
            }
            constructor(...a) {
              super(...a);
              this.type = 5;
            }
          },
          lhd = class extends t7 {
            get borderColor() {
              return {
                default: this.jb.Ia.WHa,
                ji: this.jb.Ia.YHa,
                focus: this.jb.Ia.XHa,
                error: this.jb.Ia.errorColor,
              };
            }
            get rd() {
              return this.jb.Ia.EE;
            }
            get sizes() {
              return {
                Vca: this.jb.kk * 1,
                Yc: this.jb.kk * 1.5,
                $Fa: this.jb.kk * 0.0625,
              };
            }
            get gridGap() {
              return this.jb.El * 0.41;
            }
            constructor(...a) {
              super(...a);
              this.variant = 1;
            }
          },
          mhd = class extends t7 {
            get backgroundColor() {
              return {
                default: this.jb.Ia.bda,
                ji: this.jb.Ia.cda,
                active: this.jb.Ia.Ypa,
                selected: this.jb.Ia.Zpa,
                error: this.jb.Ia.errorColor,
                Oo: this.jb.Ia.S4,
              };
            }
            get h7() {
              return { default: this.jb.Ia.EE, selected: this.jb.Ia.qba };
            }
            get sizes() {
              return { sGa: this.jb.kk * 2.5, Yc: this.jb.kk * 1.953 };
            }
            get gridGap() {
              return this.jb.El * 0.41;
            }
            constructor(...a) {
              super(...a);
              this.variant = 2;
            }
          },
          nhd = class extends t7 {
            get borderColor() {
              return { default: this.jb.Ia.EE, Oo: this.jb.Ia.Eoa };
            }
            get fillColor() {
              return {
                ji: this.jb.Ia.cda,
                selected: this.jb.Ia.Zpa,
                Oo: this.jb.Ia.S4,
              };
            }
            get Yc() {
              return this.jb.kk * 2.2;
            }
            get gridGap() {
              return this.jb.El * 0.41;
            }
            constructor(...a) {
              super(...a);
              this.variant = 3;
            }
          },
          ohd = class extends t7 {
            get backgroundColor() {
              return {
                default: this.jb.Ia.bda,
                ji: this.jb.Ia.cda,
                active: this.jb.Ia.Ypa,
                selected: this.jb.Ia.Zpa,
                error: this.jb.Ia.errorColor,
                Oo: this.jb.Ia.S4,
              };
            }
            get rd() {
              return { default: this.jb.Ia.EE, selected: this.jb.Ia.qba };
            }
            get sizes() {
              return { sGa: this.jb.kk * 2.5, Vca: this.jb.kk * 1 };
            }
            get gridGap() {
              return this.jb.El * 0.41;
            }
            constructor(...a) {
              super(...a);
              this.variant = 4;
            }
          },
          vhd = class extends shd {
            get options() {
              return this.Ad.options.map((a) => new uhd(a, this.jb));
            }
            get uD() {
              return {
                default: this.jb.Ia.bda,
                ji: this.jb.Ia.cda,
                active: this.jb.Ia.Ypa,
                selected: this.jb.Ia.Zpa,
                error: this.jb.Ia.errorColor,
                Oo: this.jb.Ia.S4,
              };
            }
            get zG() {
              return {
                default: this.jb.Ia.EE,
                selected: this.jb.Ia.qba,
                Oo: this.jb.Ia.Eoa,
              };
            }
            get xza() {
              return this.Ad.m8 !== void 0 && this.Ad.m8 !== 1 ? "m" : "s";
            }
            get W() {
              return this.Ad.W ?? 8;
            }
            get rowGap() {
              return 0.512 * this.jb.El;
            }
            get sizes() {
              return {
                Yc: this.jb.kk * 1,
                fHa: this.jb.kk * 1,
                GDb: this.jb.kk * 0.5,
                IDb: this.jb.kk * 0.625,
              };
            }
          },
          hhd = class extends vhd {
            static G(a) {
              M(a, { settings: c7 });
            }
            get settings() {
              return N6(this.jb.settings, {
                VG: (a) =>
                  (a = a.CM.get(this.id) ?? [])
                    ? { status: 1, data: { cIa: a } }
                    : l_(),
                loading: () => ({ status: 2 }),
                error: () => l_(),
              });
            }
            constructor(...a) {
              super(...a);
              this.type = (hhd.G(this), 2);
            }
          },
          ghd = class extends vhd {
            get q_a() {
              return {
                text: this.jb.Ia.qba,
                track: this.jb.Ia.sAb,
                QQ: this.jb.Ia.accentColor,
              };
            }
            get uZa() {
              return {
                text: this.jb.Ia.EE,
                track: this.jb.Ia.S4,
                QQ: this.jb.Ia.bda,
              };
            }
            constructor(...a) {
              super(...a);
              this.type = 1;
            }
          },
          ihd = class extends vhd {
            constructor(...a) {
              super(...a);
              this.type = 3;
            }
          },
          uhd = class {
            get id() {
              return this.option.id || "";
            }
            get label() {
              return rhd(this.option.label.text, this.jb.direction);
            }
            constructor(a, b) {
              this.option = a;
              this.jb = b;
            }
          },
          rhd = Tfd((a, b) => {
            const c = { version: 0, styles: new Map() },
              d = Gfd(b);
            a = a.pn(c);
            b = a.stream.Oha(
              (e) => e === "direction",
              () => [d, gg.encode("direction", d)]
            );
            return Qj.create({ ...a, stream: b });
          });
        var whd = class {
          static G(a) {
            M(a, { m4: k7.shallow });
          }
          getSettings(a) {
            const b = a || "",
              c = this.m4.get(b);
            if (c) return c;
            e7(() => this.m4.set(b, { status: 2 }));
            this.pN.Qmc(a).then(
              $6.wrap((d) => {
                e7(() => {
                  this.m4.set(b, d.ok ? { status: 1, data: d.value } : l_());
                });
              }),
              $6.wrap(() => {
                e7(() => {
                  this.m4.set(b, l_());
                });
              })
            );
            return __c.y(this.m4.get(b));
          }
          constructor(a) {
            this.pN = a;
            this.m4 = (whd.G(this), new Map());
          }
        };
        var xhd;
        xhd = new Vfd({ bBb: !1, xma: 1 });
        __c.zLc = {
          pk: __c.vA()(
            ({ Wz: { na: a, jh: b, cb: c }, bg: { p7: d, En: e, dB: f } }) => {
              function g({ oN: n, yg: p }) {
                __c.w(!0);
                n = __c.CE(
                  __c.CE(
                    new __c.lTa("/form-data-processing"),
                    "formUrl",
                    window.location.href
                  ),
                  "formId",
                  n
                );
                p && __c.CE(n, "designId", p);
                const q = window.location.origin + __c.DE(n);
                return {
                  href: encodeURIComponent(q),
                  onClick: e
                    ? () => {
                        e.kia
                          ? e.kia(new __c.n9a({ uri: q }))
                          : e.Cwa(new __c.cC({ uri: q, target: 2 }));
                      }
                    : void 0,
                };
              }
              const h = Wfd && f,
                k = k7.box(),
                l = d?.(),
                m = new WeakMap();
              return {
                ...__c.qV,
                metadata: {
                  type: "form",
                  vP: (n) => n.value.id,
                  name: K("w/Qzlg"),
                },
                C: __c.uA(
                  h7(({ data: n, ce: p, Fa: q }) => {
                    const r = q.page.container,
                      t = n.C.value,
                      u = t.id,
                      v = r.id,
                      A = S6(() => new Zgd(r), [r]),
                      [B, C] = Led();
                    Ofd(() => {
                      l && l.then($6.wrap((N) => C(N)));
                    }, []);
                    var D = S6(() => {
                      var N = m.get(t);
                      if (N && N.oN === u && N.yg === v) return N;
                      let Q, S, R;
                      B &&
                        v &&
                        ((Q = B.qmc.dc({
                          oN: u,
                          yg: v,
                          rlc: r.extension,
                          Jw: t.Jw ?? void 0,
                          SAc: xhd,
                        })),
                        (S = new whd(Q)),
                        (R = new dhd(Q, S, t)));
                      N = new chd(t, Q, S, R, k, c, a, b, h);
                      N = { oN: u, yg: v, Ao: S, aJ: R, Zs: N };
                      Q && S && R && m.set(t, N);
                      return N;
                    }, [B, u, v, t, r.extension]);
                    const I = D.Ao,
                      J = D.Zs,
                      L = D.aJ;
                    Ofd(() => {
                      if (L) return Ffd(L);
                    }, [L]);
                    n = Jfd({ data: n, Ao: I });
                    D = g({ oN: u, yg: v });
                    return Q6(Xgd, {
                      Zs: J,
                      fo: { cj: p.cj, Lg: p.Lg, T2: p.T2, Zaa: p.Zaa },
                      state: n,
                      mr: A,
                      qMb: D,
                      Bu: q.Zm,
                      dB: h,
                    });
                  })
                ),
                HR: sb("a942a402", !1)
                  ? ["controlled"]
                  : ["responsive", "controlled"],
                exports: { QIb: k },
              };
            }
          ),
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/f2a543e8b6ba7821.js.map
