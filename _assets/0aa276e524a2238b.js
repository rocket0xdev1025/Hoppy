(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [94260],
  {
    /***/ 286663: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(214065);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var j5 = function (a, b) {
            var c = a.ptb.get(b);
            if (c != null) return c;
            c = { value: a.schema.Vw(b) };
            a.ptb.set(b, c);
            a.jtb.set(c, b);
            return c;
          },
          k5 = function (a, b) {
            a = a.jtb.get(b);
            if (a == null) throw new K6c("ref does not exists");
            return a;
          },
          L6c = function () {
            const a = (b) => {
              if (b?.type !== "text2") throw new l5("text2", b);
              return b.value;
            };
            return {
              Xn: (b) => ({ type: "text2", value: b }),
              Ww: (b) => {
                if (b?.type !== "text2") throw new m5("text2", b);
                return b.value;
              },
              Vw: a,
              FB: a,
            };
          },
          M6c = __webpack_require__(186901).EW;
        var N6c = class {
            static G(a) {
              __c.M(a, { i8a: M6c });
            }
            get i8a() {
              const a = [];
              for (const b of this.list.value) {
                const c = j5(this, b);
                if (c === void 0)
                  throw new K6c(
                    "undefined value found when deserializing list."
                  );
                a.push(c);
              }
              return a;
            }
            count() {
              return this.list.value.count();
            }
            toArray() {
              return this.i8a.map(({ value: a }) => a);
            }
            first(a) {
              const b = this.list.value.first(
                a ? (c) => a(j5(this, c)) : void 0
              );
              if (b != null) return j5(this, b);
            }
            last(a) {
              const b = this.list.value.last(
                a ? (c) => a(j5(this, c)) : void 0
              );
              if (b != null) return j5(this, b);
            }
            next(a, b) {
              var c = b ? (d) => b(j5(this, d)) : void 0;
              a = k5(this, a);
              c = this.list.value.next(a, c);
              if (c != null) return j5(this, c);
            }
            previous(a, b) {
              var c = b ? (d) => b(j5(this, d)) : void 0;
              a = k5(this, a);
              c = this.list.value.previous(a, c);
              if (c != null) return j5(this, c);
            }
            map(a) {
              return this.list.value.map((b, c) => a(j5(this, b), c));
            }
            filter(a) {
              return this.list.value
                .filter((b, c) => a(j5(this, b), c))
                .map((b) => j5(this, b));
            }
            forEach(a) {
              return this.list.value.forEach((b, c) => a(j5(this, b), c));
            }
            some(a) {
              return this.list.value.some((b) => a(j5(this, b)));
            }
            constructor(a, b) {
              this.schema = b;
              this.ptb = (N6c.G(this), new WeakMap());
              this.jtb = new WeakMap();
              __c.x(a.type === "list");
              this.list = a;
            }
          },
          O6c = class extends N6c {
            replace(a, b) {
              a = k5(this, a);
              b = this.list.value.replace(a, this.schema.Xn(b));
              return j5(this, b);
            }
            NS(a, b) {
              a = a != null ? k5(this, a) : void 0;
              b = this.list.value.NS(a, this.schema.Xn(b));
              return j5(this, b);
            }
            PN(a, b) {
              a = a != null ? k5(this, a) : void 0;
              return this.list.value
                .PN(
                  a,
                  b.map((c) => this.schema.Xn(c))
                )
                .map((c) => j5(this, c));
            }
            insertBefore(a, b) {
              a = a != null ? k5(this, a) : void 0;
              b = this.list.value.insertBefore(a, this.schema.Xn(b));
              return j5(this, b);
            }
            append(a) {
              a = this.list.value.append(this.schema.Xn(a));
              return j5(this, a);
            }
            prepend(a) {
              a = this.list.value.prepend(this.schema.Xn(a));
              return j5(this, a);
            }
            delete(a) {
              a = k5(this, a);
              this.list.value.delete(a);
            }
            MM(a) {
              this.list.value.MM(a ? (b) => a(j5(this, b)) : void 0);
            }
            moveBefore(a, b) {
              a = a == null ? void 0 : k5(this, a);
              b = k5(this, b);
              this.list.value.moveBefore(a, b);
            }
          };
        var o5 = class {
            static string(a) {
              const b = (c, d) => {
                if (c == null && a != null) return a;
                if (c?.type !== "string")
                  throw d === "toWidgetData"
                    ? new l5("string", c)
                    : new m5("string", c);
                return c.value;
              };
              return {
                Xn: (c) => ({ type: "string", value: c }),
                Ww: (c) => b(c, "toWidgetState"),
                Vw: (c) => b(c, "toWidgetData"),
                FB: (c) => b(c, "toWidgetData"),
              };
            }
            static literal(a, b) {
              if (a.length === 0)
                throw new n5(
                  "At least one value must be provided for literal types."
                );
              const c = new Set(a),
                d = (e, f) => {
                  if (e == null && b != null) return b;
                  if (e?.type !== "string" || !c.has(e.value))
                    throw f === "toWidgetData"
                      ? new l5("literal", e)
                      : new m5("literal", e);
                  return e.value;
                };
              return {
                Xn: (e) => ({ type: "string", value: e }),
                Ww: (e) => d(e, "toWidgetState"),
                Vw: (e) => d(e, "toWidgetData"),
                FB: (e) => d(e, "toWidgetData"),
              };
            }
            static integer(a) {
              const b = (c, d) => {
                if (c == null && a != null) return a;
                if (
                  c?.type !== "int32" ||
                  !Number.isFinite(c.value) ||
                  !Number.isInteger(c.value)
                )
                  throw d === "toWidgetData"
                    ? new l5("integer", c)
                    : new m5("integer", c);
                return c.value;
              };
              return {
                Xn: (c) => {
                  if (!Number.isFinite(c) || !Number.isInteger(c))
                    throw new P6c("integer", c);
                  return { type: "int32", value: c };
                },
                Ww: (c) => b(c, "toWidgetState"),
                Vw: (c) => b(c, "toWidgetData"),
                FB: (c) => b(c, "toWidgetData"),
              };
            }
            static double(a) {
              const b = (c, d) => {
                if (c == null && a != null) return a;
                if (c?.type !== "double" || !Number.isFinite(c.value))
                  throw d === "toWidgetData"
                    ? new l5("double", c)
                    : new m5("double", c);
                return c.value;
              };
              return {
                Xn: (c) => {
                  if (!Number.isFinite(c)) throw new P6c("double", c);
                  return { type: "double", value: c };
                },
                Ww: (c) => b(c, "toWidgetState"),
                Vw: (c) => b(c, "toWidgetData"),
                FB: (c) => b(c, "toWidgetData"),
              };
            }
            static boolean(a) {
              const b = (c, d) => {
                if (c == null && a != null) return a;
                if (c?.type !== "boolean")
                  throw d === "toWidgetData"
                    ? new l5("boolean", c)
                    : new m5("boolean", c);
                return c.value;
              };
              return {
                Xn: (c) => ({ type: "boolean", value: c }),
                Ww: (c) => b(c, "toWidgetState"),
                Vw: (c) => b(c, "toWidgetData"),
                FB: (c) => b(c, "toWidgetData"),
              };
            }
            static fill() {
              const a = (b) => {
                if (b?.type !== "fill") throw new l5("fill", b);
                return b.value;
              };
              return {
                Xn: (b) => ({ type: "fill", value: b }),
                Ww: (b) => {
                  if (b?.type !== "fill") throw new m5("fill", b);
                  return b.value;
                },
                Vw: a,
                FB: a,
              };
            }
            static stroke() {
              const a = (b) => {
                if (b?.type !== "stroke") throw new l5("stroke", b);
                return b.value;
              };
              return {
                Xn: (b) => ({ type: "stroke", value: b }),
                Ww: (b) => {
                  if (b?.type !== "stroke") throw new m5("stroke", b);
                  return b.value;
                },
                Vw: a,
                FB: a,
              };
            }
            static N(a) {
              const b = new Set();
              for (const d of Object.keys(a)) {
                const [e] = a[d];
                if (b.has(e))
                  throw new n5(
                    `Duplicate serialized keys "${e}" found in record schema.`
                  );
                b.add(e);
              }
              const c = (d, e) => {
                if (e?.type !== "dict") throw new l5("record", e);
                const f = {};
                for (const g of Object.keys(a)) {
                  const [h, k] = a[g],
                    l = M6c(
                      () => {
                        const m = e.value.get(h);
                        return k.Vw(m);
                      },
                      { keepAlive: !0 }
                    );
                  Object.defineProperty(f, g, {
                    get() {
                      return l.get();
                    },
                    set(m) {
                      d !== "readonly" &&
                        ((m = k.Xn(m)),
                        m == null ? e.value.delete(h) : e.value.set(h, m));
                    },
                    enumerable: !0,
                  });
                }
                return f;
              };
              return {
                Xn: (d) => {
                  const e = {};
                  for (const f of Object.keys(a)) {
                    const [g, h] = a[f],
                      k = h.Xn(d[f]);
                    k != null && (e[g] = k);
                  }
                  return { type: "dict", value: new Map(Object.entries(e)) };
                },
                Ww: (d) => {
                  if (d?.type !== "dict") throw new m5("record", d);
                  const e = {};
                  for (const f of Object.keys(a)) {
                    const [g, h] = a[f],
                      k = h.Ww(d.value.get(g));
                    k != null && (e[f] = k);
                  }
                  return e;
                },
                Vw: (d) => c("editable", d),
                FB: (d) => c("readonly", d),
                Ub: (d) => o5.N({ ...a, ...d }),
              };
            }
            static list(a) {
              return {
                Xn: (b) => ({ type: "list", value: b.map((c) => a.Xn(c)) }),
                Ww: (b) => {
                  if (b?.type !== "list") throw new m5("list", b);
                  return b.value.filter(__c.Cb).map((c) => a.Ww(c));
                },
                Vw: (b) => {
                  if (b?.type !== "list") throw new l5("list", b);
                  return new O6c(b, a);
                },
                FB: (b) => {
                  if (b?.type !== "list") throw new l5("list", b);
                  return new N6c(b, a);
                },
              };
            }
            static optional(a) {
              return {
                Xn: (b) => {
                  if (b != null) return a.Xn(b);
                },
                Ww: (b) => {
                  if (b != null) return a.Ww(b);
                },
                Vw: (b) => {
                  if (b != null) return a.Vw(b);
                },
                FB: (b) => {
                  if (b != null) return a.FB(b);
                },
              };
            }
            static union(a, b) {
              const c = new Set(Object.keys(a)),
                d = (e) => {
                  if (e?.type !== "dict") throw new l5("union", e);
                  const f = e.value.get("k")?.value,
                    g = e.value.get("v");
                  if (
                    f == null ||
                    g == null ||
                    typeof f !== "string" ||
                    !c.has(f)
                  )
                    throw new l5("union", e);
                  return { cpa: a[f], dpa: g };
                };
              return {
                Xn: (e) => {
                  const f = b(e);
                  return {
                    type: "dict",
                    value: new Map([
                      ["k", { type: "string", value: f }],
                      ["v", a[f].Xn(e)],
                    ]),
                  };
                },
                Ww: (e) => {
                  if (e?.type !== "dict") throw new m5("union", e);
                  const f = e.value.get("k")?.value,
                    g = e.value.get("v");
                  if (
                    f == null ||
                    g == null ||
                    typeof f !== "string" ||
                    !c.has(f)
                  )
                    throw new m5("union", e);
                  const { cpa: h, dpa: k } = { cpa: a[f], dpa: g };
                  return h.Ww(k);
                },
                Vw: (e) => {
                  const { cpa: f, dpa: g } = d(e);
                  return f.Vw(g);
                },
                FB: (e) => {
                  const { cpa: f, dpa: g } = d(e);
                  return f.FB(g);
                },
              };
            }
          },
          n5 = class extends Error {
            constructor(a) {
              super(a);
              this.name = "SchemaError";
            }
          },
          K6c = class extends n5 {
            constructor(a) {
              super(`ListError: ${a}`);
            }
          },
          l5 = class extends n5 {
            constructor(a, b) {
              super(`Error transforming ${b} into type ${a} of widget data`);
            }
          },
          m5 = class extends n5 {
            constructor(a, b) {
              super(`Error transforming ${b} into type ${a} of widget state`);
            }
          },
          P6c = class extends n5 {
            constructor(a, b) {
              super(`Error transforming ${b} into type ${a} of document state`);
            }
          };
        var Q6c = {
          settings: { status: 2 },
          VBc: new Map(),
          WBc: 0,
          Fnc: void 0,
          Tdc: void 0,
          kNa: !1,
          doc: "unchecked",
          OZ: !1,
          up: !1,
        };
        var R6c = o5.N({
            type: ["t", o5.literal(["text2"], "text2"), "readonly"],
            text: ["te", L6c()],
          }),
          S6c = o5.union({ text2: R6c }, (a) => a.type),
          T6c = o5.N({ id: ["i", o5.string("")], label: ["l", S6c] }),
          U6c = o5.list(T6c),
          V6c = o5.list(o5.string("")),
          W6c = o5.N({
            id: ["i", o5.string("")],
            label: ["l", S6c],
            cO: ["tl", o5.literal(["c", "u"], "c")],
            qPa: ["k", o5.optional(o5.double(1))],
            required: ["rq", o5.boolean(!1)],
            W: ["c", o5.double(0)],
          }),
          X6c = o5.N({ type: ["t", o5.literal(["r"], "r"), "readonly"] }),
          Y6c = o5.N({ type: ["t", o5.literal(["p"], "p"), "readonly"] }),
          Z6c = o5.N({ type: ["t", o5.literal(["q"], "q"), "readonly"] }),
          $6c = o5.union({ r: X6c, p: Y6c, q: Z6c }, (a) => a.type),
          a7c = W6c.Ub({
            type: ["t", o5.literal(["select"], "select"), "readonly"],
            variant: ["v", o5.optional($6c)],
            options: ["o", U6c],
            m8: ["m", o5.optional(o5.integer(1))],
            cIa: ["co", V6c],
          }),
          b7c = o5.N({ type: ["t", o5.literal(["e"], "e"), "readonly"] }),
          c7c = o5.N({
            type: ["t", o5.literal(["f"], "f"), "readonly"],
            ET: ["n", o5.integer(1)],
          }),
          d7c = o5.union({ e: b7c, f: c7c }, (a) => a.type),
          e7c = W6c.Ub({
            type: ["t", o5.literal(["text"], "text"), "readonly"],
            placeholder: ["p", o5.string("")],
            variant: ["v", d7c],
          }),
          f7c = o5.N({ type: ["t", o5.literal(["a"], "a"), "readonly"] }),
          g7c = o5.N({ type: ["t", o5.literal(["b"], "b"), "readonly"] }),
          h7c = o5.N({ type: ["t", o5.literal(["c"], "c"), "readonly"] }),
          i7c = o5.N({ type: ["t", o5.literal(["d"], "d"), "readonly"] }),
          j7c = o5.union({ a: f7c, b: g7c, c: h7c, d: i7c }, (a) => a.type),
          k7c = W6c.Ub({
            type: ["t", o5.literal(["number"], "number"), "readonly"],
            variant: ["v", j7c],
            min: ["a", o5.optional(o5.double())],
            max: ["b", o5.optional(o5.double())],
          }),
          l7c = o5.union(
            { select: a7c, text: e7c, number: k7c },
            (a) => a.type
          ),
          m7c = o5.list(l7c),
          n7c = o5.N({
            vt: ["A", o5.optional(o5.double(1))],
            wt: ["B", o5.optional(o5.double(1))],
            ww: ["C", o5.optional(o5.double(1))],
          }),
          o7c = o5.N({
            label: ["l", S6c],
            cO: ["B", o5.optional(o5.literal(["c", "u"]))],
            ww: ["C", o5.optional(o5.double(1))],
            wt: ["E", o5.optional(o5.double(1))],
            vt: ["D", o5.optional(o5.double(1))],
            Zia: ["F", o5.optional(o5.double(1))],
          }),
          p7c = o5.N({}),
          q7c = o5.N({
            Yia: ["A", o5.double(1.25)],
            ww: ["B", o5.double(1)],
            wt: ["C", o5.double(1.25)],
            vt: ["D", o5.double(1.25)],
            background: ["E", o5.optional(o5.fill())],
          }),
          r7c = o5.N({
            label: ["A", L6c()],
            cO: ["tl", o5.literal(["c", "u"])],
          }),
          s7c = o5.literal(["l", "r"], "l"),
          t7c = o5.N({
            minHeight: ["mh", o5.double(1)],
            minWidth: ["mw", o5.double(1)],
            type: ["t", o5.literal(["poll", "quiz"], "poll"), "readonly"],
            id: ["i", o5.string()],
            Zu: ["s", o5.string()],
            Jw: ["a", o5.optional(o5.string())],
            direction: ["r", s7c],
            Jqa: ["d", o5.string("")],
            xja: ["pf", o5.fill()],
            jka: ["sf", o5.fill()],
            border: ["b", o5.stroke()],
            W: ["c", o5.double(0)],
            kk: ["D", o5.optional(o5.double(16))],
            El: ["E", o5.optional(o5.double(16))],
            AY: ["F", o5.optional(n7c)],
            d7: ["hh", o5.boolean(!1)],
            xNa: ["I", o5.optional(o5.boolean(!1))],
            mAa: ["z", o5.boolean(!0)],
            j7a: ["h", o5.optional(p7c)],
            title: ["j", o5.optional(r7c)],
            header: ["A", o5.optional(q7c)],
            fields: ["f", m7c],
            footer: ["fo", o5.optional(o7c)],
          }),
          u7c = o5.union({ poll: t7c, quiz: t7c }, (a) => a.type);
        __c.QOa = {
          WFb: function () {
            return { coc: Q6c, schema: u7c };
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/0aa276e524a2238b.js.map
