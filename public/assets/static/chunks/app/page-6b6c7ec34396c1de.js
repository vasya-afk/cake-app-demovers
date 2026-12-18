(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [974],
  {
    1204: (e, t, s) => {
      "use strict";
      s.d(t, { PatisserieApp: () => ey });
      var r = s(5155),
        l = s(2115);
      const shop = window.PatisserieShop;
      let {categories:a, products:i} = shop;
      const {config:n, currency:c, cakePrice:o, totals:d, formatDate:h, clean:m, fulfillment} = shop;
      function b() {
        return typeof window === "undefined" ? undefined : window.Telegram?.WebApp;
      }
      function g(e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1]
            ? arguments[1]
            : "light";
        try {
          var s, r, l, a;
          let i = null != e ? e : b();
          if (
            !(null == i || null == (s = i.isVersionAtLeast)
              ? void 0
              : s.call(i, "6.1"))
          )
            return;
          (null == (r = i.HapticFeedback) ? void 0 : r.impactOccurred)
            ? i.HapticFeedback.impactOccurred(t)
            : null == (a = i.HapticFeedback) ||
              null == (l = a.selectionChanged) ||
              l.call(a);
        } catch (e) {}
      }
      function j(e, t) {
        try {
          var s, r, l;
          let a = null != e ? e : b();
          if (
            !(null == a || null == (s = a.isVersionAtLeast)
              ? void 0
              : s.call(a, "6.1"))
          )
            return;
          null == (l = a.HapticFeedback) ||
            null == (r = l.notificationOccurred) ||
            r.call(l, t);
        } catch (e) {}
      }
      function invoiceApp() {
        const app = b();
        return (app?.initData || app?.initDataUnsafe?.user) && typeof app.openInvoice === 'function' ? app : null;
      }
      async function submitOrder(order, dialog) {
        try {
          const post = async (path, demo) => {
            const response = await fetch(path, {
              method: 'POST', headers: {'Content-Type':'application/json'},
              body: JSON.stringify({...order, demo, currencySymbol: shop.currencySymbol})
            });
            return response.json();
          };
          const app = invoiceApp();
          if (app) {
            const invoice = await post('/api/create-invoice', false);
            if (!invoice.ok) return invoice;
            if (!invoice.demo) {
              if (!invoice.invoiceUrl) return {ok:false, errorMessage:'Не удалось получить счёт.'};
              const status = await new Promise(resolve => app.openInvoice(invoice.invoiceUrl, resolve));
              if (status === 'paid' || status === 'pending') return {...invoice, pending: status === 'pending'};
              return {ok:false, errorMessage:`Заказ № ${invoice.orderId}: оплата ${status === 'cancelled' ? 'отменена' : 'не прошла'}. Корзина сохранена.`};
            }
          }
          const sample = await post('/api/orders', true);
          if (!sample.ok) return sample;
          dialog.returnValue = '';
          await new Promise(resolve => {
            dialog.onclose = resolve;
            dialog.showModal();
          });
          return dialog.returnValue === 'simulate' ? {...sample, demo: true} : null;
        } catch {
          return {ok:false, errorMessage:'Не удалось отправить заказ. Проверьте соединение и попробуйте ещё раз.'};
        }
      }
      var C = s(1362),
        w = s(952),
        F = s(5740),
        v = s(6667),
        k = s(8514),
        N = s(1360),
        A = s(7125),
        E = s(6191),
        D = s(6398),
        B = s(5136),
        L = s(1873),
        M = s(6485),
        I = s(2056),
        H = s(7855),
        S = s(5917),
        W = s(5299),
        T = s(8085);
      function O(e) {
        let {
            cx: t,
            cy: s,
            rx: l,
            ry: a,
            count: i,
            fill: n,
            highlight: c,
            stroke: o,
          } = e,
          d = [];
        for (let e = 0; e < i; e++) {
          let x = 2 * Math.PI * (e / i),
            p = Number((t - l * Math.cos(x)).toFixed(2)),
            h = Number((s + a * Math.sin(x)).toFixed(2));
          d.push(
            (0, r.jsxs)(
              "g",
              {
                children: [
                  (0, r.jsx)("circle", {
                    cx: p,
                    cy: h + 0.6,
                    r: 3.2,
                    fill: "rgba(11, 8, 7, 0.22)",
                  }),
                  (0, r.jsx)("circle", {
                    cx: p,
                    cy: h,
                    r: 3.1,
                    fill: n,
                    stroke: o,
                    strokeWidth: 0.45,
                  }),
                  (0, r.jsx)("circle", {
                    cx: p - 0.85,
                    cy: h - 0.85,
                    r: 1.05,
                    fill: c,
                    opacity: 0.78,
                  }),
                ],
              },
              e,
            ),
          );
        }
        return (0, r.jsx)("g", { opacity: 0.96, children: d });
      }
      function q(e) {
        let { x: t, y: s, scale: l = 1 } = e;
        return (0, r.jsxs)("g", {
          transform: "translate("
            .concat(t, ", ")
            .concat(s, ") scale(")
            .concat(l, ")"),
          children: [
            (0, r.jsx)("ellipse", {
              cx: 0,
              cy: 4.4,
              rx: 8.8,
              ry: 4.4,
              fill: "rgba(11, 8, 7, 0.36)",
            }),
            (0, r.jsx)("circle", {
              cx: -4.1,
              cy: 1.1,
              r: 3.5,
              fill: "#9F1239",
            }),
            (0, r.jsx)("circle", { cx: 4.1, cy: 1.1, r: 3.5, fill: "#881337" }),
            (0, r.jsx)("circle", { cx: 0, cy: 2.5, r: 3.6, fill: "#BE123C" }),
            (0, r.jsx)("circle", {
              cx: -3.5,
              cy: -3.5,
              r: 3.3,
              fill: "#BE123C",
            }),
            (0, r.jsx)("circle", {
              cx: 3.5,
              cy: -3.5,
              r: 3.3,
              fill: "#9F1239",
            }),
            (0, r.jsx)("circle", { cx: 0, cy: -2, r: 3.5, fill: "#E11D48" }),
            (0, r.jsx)("circle", { cx: 0, cy: -6.4, r: 3.1, fill: "#BE123C" }),
            (0, r.jsx)("circle", {
              cx: -1.2,
              cy: -3.1,
              r: 1.05,
              fill: "#FDA4AF",
              opacity: 0.85,
            }),
            (0, r.jsx)("circle", {
              cx: -4.4,
              cy: -4.1,
              r: 0.85,
              fill: "#FDA4AF",
              opacity: 0.75,
            }),
            (0, r.jsx)("circle", {
              cx: 2.4,
              cy: -4.2,
              r: 0.75,
              fill: "#FECDD3",
              opacity: 0.65,
            }),
            (0, r.jsx)("circle", {
              cx: -1,
              cy: 1.8,
              r: 0.95,
              fill: "#FDA4AF",
              opacity: 0.7,
            }),
          ],
        });
      }
      function P(e) {
        let { x: t, y: s, scale: l = 1 } = e;
        return (0, r.jsxs)("g", {
          transform: "translate("
            .concat(t, ", ")
            .concat(s, ") scale(")
            .concat(l, ")"),
          children: [
            (0, r.jsx)("ellipse", {
              cx: 0,
              cy: 3.8,
              rx: 5.8,
              ry: 2.6,
              fill: "rgba(11, 8, 7, 0.38)",
            }),
            (0, r.jsx)("circle", { cx: 0, cy: 0, r: 5.3, fill: "#1E1B4B" }),
            (0, r.jsx)("circle", {
              cx: -1.1,
              cy: -1.1,
              r: 3.9,
              fill: "#3730A3",
              opacity: 0.76,
            }),
            (0, r.jsx)("circle", {
              cx: -1.8,
              cy: -2.1,
              r: 1.35,
              fill: "#E0E7FF",
              opacity: 0.85,
            }),
            (0, r.jsx)("path", {
              d: "M -1.6 -4.5 L 0 -3.2 L 1.6 -4.5",
              fill: "none",
              stroke: "#0F0D2E",
              strokeWidth: 1.05,
              strokeLinecap: "round",
            }),
          ],
        });
      }
      function z(e) {
        let { x: t, y: s, rotate: l = 0, scale: a = 1 } = e;
        return (0, r.jsxs)("g", {
          transform: "translate("
            .concat(t, ", ")
            .concat(s, ") rotate(")
            .concat(l, ") scale(")
            .concat(a, ")"),
          children: [
            (0, r.jsx)("path", {
              d: "M 0 1 C -5.5 -5 -4.5 -14 0 -17 C 4.5 -14 5.5 -5 0 1 Z",
              fill: "rgba(11, 8, 7, 0.25)",
            }),
            (0, r.jsx)("path", {
              d: "M 0 0 C -5 -6 -4 -14 0 -17 C 4 -14 5 -6 0 0 Z",
              fill: "#15803D",
            }),
            (0, r.jsx)("path", {
              d: "M 0 0 C -2.5 -5.5 -2 -12.5 0 -16.5 C 2 -12.5 2.5 -5.5 0 0 Z",
              fill: "#22C55E",
              opacity: 0.42,
            }),
            (0, r.jsx)("path", {
              d: "M 0 -1 L 0 -15.5 M 0 -6 L -2.3 -8.5 M 0 -9.5 L 2.2 -12",
              fill: "none",
              stroke: "#86EFAC",
              strokeWidth: 0.75,
              strokeLinecap: "round",
              opacity: 0.72,
            }),
          ],
        });
      }
      function Z(e) {
        let { isTwoTier: t, gradId: s } = e;
        return (0, r.jsx)("g", {
          className: "animate-decor-drop",
          children: (t
            ? [
                { d: "M 103 148 l 7 -4 l 3 6 l -6 4 z", op: 0.94 },
                { d: "M 121 165 l 5 -2 l 2 5 l -5 2 z", op: 0.88 },
                { d: "M 188 157 l 8 -3 l 2 6 l -7 3 z", op: 0.94 },
                { d: "M 207 141 l 5 -3 l 3 5 l -6 2 z", op: 0.85 },
                { d: "M 133 93 l 6 -3 l 2 5 l -6 2 z", op: 0.94 },
                { d: "M 192 97 l 5 -3 l 3 4 l -5 3 z", op: 0.88 },
                { d: "M 164 84 l 4 -2 l 2 4 l -4 2 z", op: 0.82 },
              ]
            : [
                { d: "M 104 142 l 8 -4 l 3 7 l -7 4 z", op: 0.95 },
                { d: "M 122 161 l 6 -2 l 2 5 l -5 3 z", op: 0.88 },
                { d: "M 148 152 l 5 -3 l 2 4 l -5 2 z", op: 0.82 },
                { d: "M 186 158 l 9 -4 l 2 7 l -8 3 z", op: 0.95 },
                { d: "M 206 138 l 6 -3 l 3 5 l -6 3 z", op: 0.88 },
                { d: "M 191 124 l 4 -2 l 2 4 l -4 2 z", op: 0.84 },
              ]
          ).map((e, t) =>
            (0, r.jsx)(
              "path",
              {
                d: e.d,
                fill: "url(#".concat(s, ")"),
                opacity: e.op,
                stroke: "#FFF3C4",
                strokeWidth: 0.45,
              },
              t,
            ),
          ),
        });
      }
      function _(e) {
        let { yOffset: t, gradId: s } = e;
        return (0, r.jsx)("g", {
          className: "animate-decor-drop",
          children: (0, r.jsxs)("g", {
            transform: "translate(160, ".concat(t, ")"),
            children: [
              (0, r.jsx)("rect", {
                x: -1.4,
                y: -22,
                width: 2.8,
                height: 24,
                rx: 1.4,
                fill: "url(#".concat(s, ")"),
                opacity: 0.96,
              }),
              (0, r.jsx)("rect", {
                x: -50,
                y: -52,
                width: 100,
                height: 32,
                rx: 16,
                fill: "rgba(20, 14, 12, 0.84)",
                stroke: "url(#".concat(s, ")"),
                strokeWidth: 1.5,
              }),
              (0, r.jsx)("rect", {
                x: -47,
                y: -49,
                width: 94,
                height: 26,
                rx: 13,
                fill: "none",
                stroke: "rgba(232, 206, 156, 0.35)",
                strokeWidth: 0.7,
              }),
              (0, r.jsx)("path", {
                d: "M -34 -49 L 34 -49",
                stroke: "rgba(255, 255, 255, 0.25)",
                strokeWidth: 0.9,
                strokeLinecap: "round",
              }),
              (0, r.jsx)("text", {
                x: 0,
                y: -31.5,
                textAnchor: "middle",
                fill: "#E8CE9C",
                fontSize: 12,
                fontWeight: 400,
                fontFamily: "var(--font-script), cursive",
                children: "С Днём Рождения!",
              }),
            ],
          }),
        });
      }
      function G(e) {
        let { selection: t, previewMode: s, compact: a = !1 } = e,
          i = (0, l.useId)().replace(/:/g, ""),
          {
            tier: c,
            coating: o,
            filling: d,
          } = (function (e) {
            var t, s, r;
            let l =
              null != (t = n.tiers.find((t) => t.id === e.tierId))
                ? t
                : n.tiers[1];
            return {
              tier: l,
              coating:
                null != (s = n.coatings.find((t) => t.id === e.coatingId))
                  ? s
                  : n.coatings[1],
              filling:
                null != (r = n.fillings.find((t) => t.id === e.fillingId))
                  ? r
                  : n.fillings[0],
            };
          })(t),
          x = t.decorIds.includes("berries"),
          p = t.decorIds.includes("drips"),
          h = t.decorIds.includes("gold-leaf"),
          u = t.decorIds.includes("topper"),
          m = 2 === c.layers,
          f = t.inscription.trim(),
          b = "bento" === c.id ? 0.78 : "classic" === c.id ? 1 : 0.96,
          g = m ? 68 : 100,
          j = f.length > 0,
          y = "".concat(i, "-gold-grad"),
          C = p || o.isDark ? "#FFF8EE" : "#3E2118",
          w = ""
            .concat(c.id, "-")
            .concat(o.id, "-")
            .concat(t.decorIds.join(","));
        return (0, r.jsxs)("div", {
          className: "relative h-full w-full select-none overflow-hidden",
          children: [
            (0, r.jsx)("div", {
              className:
                "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ".concat(
                  "outside" === s
                    ? "pointer-events-auto scale-100 opacity-100"
                    : "pointer-events-none scale-92 opacity-0",
                ),
              children: (0, r.jsxs)("svg", {
                viewBox: a ? "52 14 216 202" : "0 0 320 220",
                className: a ? "h-full w-full" : "h-full w-full max-w-[340px]",
                role: "img",
                "aria-label": "Превью торта: "
                  .concat(c.name, ", покрытие ")
                  .concat(o.name),
                children: [
                  (0, r.jsxs)("defs", {
                    children: [
                      (0, r.jsxs)("linearGradient", {
                        id: "".concat(i, "-brass-stem"),
                        x1: "0%",
                        y1: "0%",
                        x2: "100%",
                        y2: "0%",
                        children: [
                          (0, r.jsx)("stop", {
                            offset: "0%",
                            stopColor: "#5C4415",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "28%",
                            stopColor: "#B89238",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "48%",
                            stopColor: "#F3DFA8",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "72%",
                            stopColor: "#9C7A2B",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "100%",
                            stopColor: "#46320E",
                          }),
                        ],
                      }),
                      (0, r.jsxs)("linearGradient", {
                        id: "".concat(i, "-plate-top"),
                        x1: "0%",
                        y1: "0%",
                        x2: "100%",
                        y2: "0%",
                        children: [
                          (0, r.jsx)("stop", {
                            offset: "0%",
                            stopColor: "#DDD2C2",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "32%",
                            stopColor: "#FBF6EE",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "68%",
                            stopColor: "#EFE6D7",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "100%",
                            stopColor: "#C8B9A3",
                          }),
                        ],
                      }),
                      (0, r.jsxs)("linearGradient", {
                        id: "".concat(i, "-cake-side"),
                        x1: "0%",
                        y1: "0%",
                        x2: "100%",
                        y2: "0%",
                        children: [
                          (0, r.jsx)("stop", {
                            offset: "0%",
                            stopColor: o.shadowHex,
                            className: "cake-color-transition",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "18%",
                            stopColor: o.highlightHex,
                            className: "cake-color-transition",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "46%",
                            stopColor: o.hex,
                            className: "cake-color-transition",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "82%",
                            stopColor: o.shadowHex,
                            className: "cake-color-transition",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "100%",
                            stopColor: o.deepShadowHex,
                            className: "cake-color-transition",
                          }),
                        ],
                      }),
                      (0, r.jsxs)("radialGradient", {
                        id: "".concat(i, "-cake-top"),
                        cx: "40%",
                        cy: "35%",
                        r: "68%",
                        children: [
                          (0, r.jsx)("stop", {
                            offset: "0%",
                            stopColor: o.highlightHex,
                            className: "cake-color-transition",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "68%",
                            stopColor: o.hex,
                            className: "cake-color-transition",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "100%",
                            stopColor: o.shadowHex,
                            className: "cake-color-transition",
                          }),
                        ],
                      }),
                      (0, r.jsx)("clipPath", {
                        id: "".concat(i, "-cake-sheen-clip"),
                        children: m
                          ? (0, r.jsxs)(r.Fragment, {
                              children: [
                                (0, r.jsx)("path", {
                                  d: "M 84 114 L 84 166 A 76 14 0 0 0 236 166 L 236 114 Z",
                                }),
                                (0, r.jsx)("path", {
                                  d: "M 110 68 L 110 111 A 50 10 0 0 0 210 111 L 210 68 Z",
                                }),
                              ],
                            })
                          : (0, r.jsx)("path", {
                              d: "M 88 100 L 88 164 A 72 14.5 0 0 0 232 164 L 232 100 Z",
                            }),
                      }),
                      (0, r.jsxs)("linearGradient", {
                        id: "".concat(i, "-drip"),
                        x1: "0%",
                        y1: "0%",
                        x2: "100%",
                        y2: "100%",
                        children: [
                          (0, r.jsx)("stop", {
                            offset: "0%",
                            stopColor: "#65381F",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "45%",
                            stopColor: "#3B1D0D",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "100%",
                            stopColor: "#1D0B04",
                          }),
                        ],
                      }),
                      (0, r.jsxs)("linearGradient", {
                        id: y,
                        x1: "0%",
                        y1: "0%",
                        x2: "100%",
                        y2: "100%",
                        children: [
                          (0, r.jsx)("stop", {
                            offset: "0%",
                            stopColor: "#FFF5C3",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "45%",
                            stopColor: "#E8CE9C",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "75%",
                            stopColor: "#D4AF37",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "100%",
                            stopColor: "#9A761D",
                          }),
                        ],
                      }),
                      (0, r.jsxs)("linearGradient", {
                        id: "".concat(i, "-sheen-grad"),
                        x1: "0%",
                        y1: "0%",
                        x2: "100%",
                        y2: "0%",
                        children: [
                          (0, r.jsx)("stop", {
                            offset: "0%",
                            stopColor: "#FFFFFF",
                            stopOpacity: "0",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "50%",
                            stopColor: "#FFF8EB",
                            stopOpacity: "0.48",
                          }),
                          (0, r.jsx)("stop", {
                            offset: "100%",
                            stopColor: "#FFFFFF",
                            stopOpacity: "0",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsx)("ellipse", {
                    cx: 160,
                    cy: 205,
                    rx: 84,
                    ry: 9.5,
                    fill: "rgba(0, 0, 0, 0.65)",
                  }),
                  (0, r.jsx)("ellipse", {
                    cx: 160,
                    cy: 203,
                    rx: 52,
                    ry: 6.5,
                    fill: "rgba(0, 0, 0, 0.8)",
                  }),
                  (0, r.jsxs)("g", {
                    children: [
                      (0, r.jsx)("ellipse", {
                        cx: 160,
                        cy: 201,
                        rx: 45,
                        ry: 7.8,
                        fill: "url(#".concat(i, "-brass-stem)"),
                      }),
                      (0, r.jsx)("ellipse", {
                        cx: 160,
                        cy: 199,
                        rx: 40,
                        ry: 5.4,
                        fill: "none",
                        stroke: "rgba(255, 244, 214, 0.45)",
                        strokeWidth: 0.8,
                      }),
                      (0, r.jsx)("path", {
                        d: "M 148 175 C 148 186 140 194 134 198 L 186 198 C 180 194 172 186 172 175 Z",
                        fill: "url(#".concat(i, "-brass-stem)"),
                      }),
                      (0, r.jsx)("path", {
                        d: "M 156 176 L 153 197",
                        stroke: "rgba(255, 248, 224, 0.45)",
                        strokeWidth: 1.3,
                        strokeLinecap: "round",
                      }),
                      (0, r.jsx)("ellipse", {
                        cx: 160,
                        cy: 173.5,
                        rx: 97,
                        ry: 17.5,
                        fill: "url(#".concat(i, "-brass-stem)"),
                      }),
                      (0, r.jsx)("ellipse", {
                        cx: 160,
                        cy: 169,
                        rx: 96,
                        ry: 17,
                        fill: "url(#".concat(i, "-plate-top)"),
                        stroke: "#D4AF37",
                        strokeWidth: 0.85,
                      }),
                      (0, r.jsx)("ellipse", {
                        cx: 160,
                        cy: 168.5,
                        rx: 87,
                        ry: 13.8,
                        fill: "none",
                        stroke: "rgba(255, 255, 255, 0.75)",
                        strokeWidth: 0.9,
                      }),
                    ],
                  }),
                  (0, r.jsx)("g", {
                    transform: "translate(160, 169) scale(".concat(
                      b,
                      ") translate(-160, -169)",
                    ),
                    children: (0, r.jsxs)(
                      "g",
                      {
                        className: "animate-tier-spring",
                        children: [
                          "bento" === c.id &&
                            (0, r.jsx)("ellipse", {
                              cx: 160,
                              cy: 167,
                              rx: 86,
                              ry: 15,
                              fill: "#FAF4EA",
                              opacity: 0.85,
                              stroke: "#D4AF37",
                              strokeOpacity: 0.45,
                              strokeWidth: 0.8,
                            }),
                          m
                            ? (0, r.jsxs)("g", {
                                children: [
                                  (0, r.jsx)("ellipse", {
                                    cx: 160,
                                    cy: 168,
                                    rx: 78,
                                    ry: 14,
                                    fill: "rgba(11, 8, 7, 0.42)",
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 84 114 L 84 166 A 76 14 0 0 0 236 166 L 236 114 Z",
                                    fill: "url(#".concat(i, "-cake-side)"),
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 98 117 L 98 168",
                                    stroke: "rgba(255, 255, 255, 0.22)",
                                    strokeWidth: 6,
                                    strokeLinecap: "round",
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 233 116 L 233 165",
                                    stroke: "rgba(232, 206, 156, 0.16)",
                                    strokeWidth: 2,
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 94 134 Q 130 142 175 138",
                                    fill: "none",
                                    stroke: o.highlightHex,
                                    strokeWidth: 1,
                                    opacity: 0.34,
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 110 151 Q 160 158 215 150",
                                    fill: "none",
                                    stroke: o.highlightHex,
                                    strokeWidth: 1,
                                    opacity: 0.28,
                                  }),
                                  (0, r.jsx)("ellipse", {
                                    cx: 160,
                                    cy: 114,
                                    rx: 76,
                                    ry: 14,
                                    fill: "url(#".concat(i, "-cake-top)"),
                                    stroke: o.borderHex,
                                    strokeWidth: 0.7,
                                  }),
                                  (0, r.jsx)(O, {
                                    cx: 160,
                                    cy: 114,
                                    rx: 74,
                                    ry: 13.2,
                                    count: 34,
                                    fill: o.hex,
                                    highlight: o.highlightHex,
                                    stroke: o.shadowHex,
                                  }),
                                  p &&
                                    (0, r.jsxs)("g", {
                                      className: "animate-drips-pour",
                                      children: [
                                        (0, r.jsx)("path", {
                                          d: "M 84 115 C 84 128 92 135 96 123 C 100 113 108 142 114 132 C 120 122 126 144 132 130 C 138 118 147 136 154 127 C 160 119 169 144 176 130 C 183 117 192 139 199 128 C 206 118 214 136 221 124 C 226 116 232 126 236 115 A 76 14 0 0 1 84 115 Z",
                                          fill: "url(#".concat(i, "-drip)"),
                                        }),
                                        (0, r.jsx)("path", {
                                          d: "M 112 123 L 112 132 M 175 122 L 175 131",
                                          stroke: "rgba(255,255,255,0.22)",
                                          strokeWidth: 1.3,
                                          strokeLinecap: "round",
                                        }),
                                      ],
                                    }),
                                  (0, r.jsx)("ellipse", {
                                    cx: 160,
                                    cy: 113,
                                    rx: 53,
                                    ry: 10.5,
                                    fill: "rgba(11, 8, 7, 0.35)",
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 110 68 L 110 111 A 50 10 0 0 0 210 111 L 210 68 Z",
                                    fill: "url(#".concat(i, "-cake-side)"),
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 120 71 L 120 112",
                                    stroke: "rgba(255, 255, 255, 0.22)",
                                    strokeWidth: 4.5,
                                    strokeLinecap: "round",
                                  }),
                                  (0, r.jsx)("ellipse", {
                                    cx: 160,
                                    cy: 68,
                                    rx: 50,
                                    ry: 10.5,
                                    fill: "url(#".concat(i, "-cake-top)"),
                                    stroke: o.borderHex,
                                    strokeWidth: 0.7,
                                  }),
                                  !p &&
                                    (0, r.jsx)(O, {
                                      cx: 160,
                                      cy: 68,
                                      rx: 48.5,
                                      ry: 9.8,
                                      count: 24,
                                      fill: o.hex,
                                      highlight: o.highlightHex,
                                      stroke: o.shadowHex,
                                    }),
                                  p &&
                                    (0, r.jsxs)("g", {
                                      className: "animate-drips-pour",
                                      children: [
                                        (0, r.jsx)("ellipse", {
                                          cx: 160,
                                          cy: 68,
                                          rx: 49.5,
                                          ry: 10,
                                          fill: "url(#".concat(i, "-drip)"),
                                        }),
                                        (0, r.jsx)("path", {
                                          d: "M 110 69 C 112 83 118 89 122 77 C 126 67 132 95 138 82 C 144 71 151 90 158 80 C 164 70 171 93 177 81 C 183 70 190 88 196 77 C 201 69 206 82 210 69 A 50 10 0 0 1 110 69 Z",
                                          fill: "url(#".concat(i, "-drip)"),
                                        }),
                                        (0, r.jsx)("ellipse", {
                                          cx: 145,
                                          cy: 66,
                                          rx: 18,
                                          ry: 2.8,
                                          fill: "rgba(255, 255, 255, 0.22)",
                                        }),
                                      ],
                                    }),
                                ],
                              })
                            : (0, r.jsxs)("g", {
                                children: [
                                  (0, r.jsx)("ellipse", {
                                    cx: 160,
                                    cy: 167,
                                    rx: 76,
                                    ry: 14,
                                    fill: "rgba(11, 8, 7, 0.42)",
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 88 100 L 88 164 A 72 14.5 0 0 0 232 164 L 232 100 Z",
                                    fill: "url(#".concat(i, "-cake-side)"),
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 103 104 L 103 166",
                                    stroke: "rgba(255, 255, 255, 0.22)",
                                    strokeWidth: 6.5,
                                    strokeLinecap: "round",
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 229 102 L 229 163",
                                    stroke: "rgba(232, 206, 156, 0.16)",
                                    strokeWidth: 2,
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 96 123 Q 130 130 172 126",
                                    fill: "none",
                                    stroke: o.highlightHex,
                                    strokeWidth: 1.2,
                                    opacity: 0.38,
                                  }),
                                  (0, r.jsx)("path", {
                                    d: "M 106 144 Q 158 151 215 143",
                                    fill: "none",
                                    stroke: o.highlightHex,
                                    strokeWidth: 1,
                                    opacity: 0.3,
                                  }),
                                  (0, r.jsx)("ellipse", {
                                    cx: 160,
                                    cy: 100,
                                    rx: 72,
                                    ry: 14.5,
                                    fill: "url(#".concat(i, "-cake-top)"),
                                    stroke: o.borderHex,
                                    strokeWidth: 0.8,
                                  }),
                                  (0, r.jsx)("ellipse", {
                                    cx: 160,
                                    cy: 100,
                                    rx: 68,
                                    ry: 13,
                                    fill: "none",
                                    stroke: o.highlightHex,
                                    strokeWidth: 0.8,
                                    opacity: 0.62,
                                  }),
                                  !p &&
                                    (0, r.jsx)(O, {
                                      cx: 160,
                                      cy: 100,
                                      rx: 70,
                                      ry: 13.8,
                                      count: 34,
                                      fill: o.hex,
                                      highlight: o.highlightHex,
                                      stroke: o.shadowHex,
                                    }),
                                  p &&
                                    (0, r.jsxs)("g", {
                                      className: "animate-drips-pour",
                                      children: [
                                        (0, r.jsx)("ellipse", {
                                          cx: 160,
                                          cy: 100,
                                          rx: 71.5,
                                          ry: 14.2,
                                          fill: "url(#".concat(i, "-drip)"),
                                        }),
                                        (0, r.jsx)("path", {
                                          d: "M 88 101 C 89 121 96 128 101 113 C 106 100 113 139 120 124 C 127 109 135 143 142 126 C 149 111 157 132 164 119 C 171 107 179 144 187 125 C 194 108 202 135 210 119 C 216 108 224 127 232 101 A 72 14.5 0 0 1 88 101 Z",
                                          fill: "url(#".concat(i, "-drip)"),
                                        }),
                                        (0, r.jsx)("ellipse", {
                                          cx: 138,
                                          cy: 97,
                                          rx: 26,
                                          ry: 3.8,
                                          fill: "rgba(255, 255, 255, 0.2)",
                                        }),
                                        (0, r.jsx)("path", {
                                          d: "M 118 111 L 118 122 M 141 113 L 141 124 M 185 112 L 185 123",
                                          stroke: "rgba(255, 255, 255, 0.28)",
                                          strokeWidth: 1.6,
                                          strokeLinecap: "round",
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                          (0, r.jsx)("g", {
                            clipPath: "url(#".concat(i, "-cake-sheen-clip)"),
                            pointerEvents: "none",
                            children: (0, r.jsx)(
                              "rect",
                              {
                                x: 70,
                                y: 60,
                                width: 48,
                                height: 120,
                                fill: "url(#".concat(i, "-sheen-grad)"),
                                className: "animate-glaze-sheen",
                              },
                              w,
                            ),
                          }),
                          h && (0, r.jsx)(Z, { isTwoTier: m, gradId: y }),
                          x &&
                            (0, r.jsx)("g", {
                              className: "animate-decor-drop",
                              children: (0, r.jsx)("g", {
                                transform: "translate(0, "
                                  .concat(m ? -32 : 0, ") scale(")
                                  .concat(m ? (j ? 0.76 : 0.85) : 1, ")"),
                                style: { transformOrigin: "160px 100px" },
                                children: j
                                  ? (0, r.jsxs)(r.Fragment, {
                                      children: [
                                        (0, r.jsx)(z, {
                                          x: 105,
                                          y: 96,
                                          rotate: -42,
                                          scale: 0.85,
                                        }),
                                        (0, r.jsx)(z, {
                                          x: 215,
                                          y: 96,
                                          rotate: 42,
                                          scale: 0.85,
                                        }),
                                        (0, r.jsx)(z, {
                                          x: 160,
                                          y: 84,
                                          rotate: 8,
                                          scale: 0.76,
                                        }),
                                        (0, r.jsx)(P, {
                                          x: 107,
                                          y: 95,
                                          scale: 0.86,
                                        }),
                                        (0, r.jsx)(q, {
                                          x: 122,
                                          y: 89,
                                          scale: 0.88,
                                        }),
                                        (0, r.jsx)(P, {
                                          x: 141,
                                          y: 86,
                                          scale: 0.82,
                                        }),
                                        (0, r.jsx)(q, {
                                          x: 160,
                                          y: 85,
                                          scale: 0.9,
                                        }),
                                        (0, r.jsx)(P, {
                                          x: 179,
                                          y: 86,
                                          scale: 0.82,
                                        }),
                                        (0, r.jsx)(q, {
                                          x: 198,
                                          y: 89,
                                          scale: 0.88,
                                        }),
                                        (0, r.jsx)(P, {
                                          x: 213,
                                          y: 95,
                                          scale: 0.86,
                                        }),
                                      ],
                                    })
                                  : (0, r.jsxs)(r.Fragment, {
                                      children: [
                                        (0, r.jsx)(z, {
                                          x: 115,
                                          y: 95,
                                          rotate: -32,
                                          scale: 0.92,
                                        }),
                                        (0, r.jsx)(z, {
                                          x: 198,
                                          y: 94,
                                          rotate: 34,
                                          scale: 0.92,
                                        }),
                                        (0, r.jsx)(z, {
                                          x: 167,
                                          y: 91,
                                          rotate: 14,
                                          scale: 0.82,
                                        }),
                                        (0, r.jsx)(q, {
                                          x: 123,
                                          y: 92,
                                          scale: 0.95,
                                        }),
                                        (0, r.jsx)(P, {
                                          x: 138,
                                          y: 95,
                                          scale: 0.92,
                                        }),
                                        (0, r.jsx)(q, {
                                          x: 160,
                                          y: 88,
                                          scale: 1.1,
                                        }),
                                        (0, r.jsx)(P, {
                                          x: 179,
                                          y: 94,
                                          scale: 0.95,
                                        }),
                                        (0, r.jsx)(q, {
                                          x: 194,
                                          y: 92,
                                          scale: 0.92,
                                        }),
                                        (0, r.jsx)(P, {
                                          x: 148,
                                          y: 90,
                                          scale: 0.78,
                                        }),
                                      ],
                                    }),
                              }),
                            }),
                          !a &&
                            j &&
                            (0, r.jsx)("g", {
                              children: (0, r.jsx)("text", {
                                x: 160,
                                y: m ? g + 4.8 : g + 5.8,
                                textAnchor: "middle",
                                fill: C,
                                fontSize:
                                  f.length > 18
                                    ? m
                                      ? 9.5
                                      : 11.5
                                    : f.length > 12
                                      ? m
                                        ? 11
                                        : 13.5
                                      : m
                                        ? 12.5
                                        : 15,
                                fontWeight: 400,
                                fontFamily: "var(--font-script), cursive",
                                style: {
                                  textShadow:
                                    p || o.isDark
                                      ? "0 1px 2px rgba(0, 0, 0, 0.55)"
                                      : "0 1px 0 rgba(255, 255, 255, 0.78)",
                                },
                                children: f,
                              }),
                            }),
                          u && (0, r.jsx)(_, { yOffset: g - 4, gradId: y }),
                        ],
                      },
                      c.id,
                    ),
                  }),
                ],
              }),
            }),
            !a &&
              (0, r.jsx)("div", {
                className:
                  "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ".concat(
                    "cutaway" === s
                      ? "pointer-events-auto scale-100 opacity-100"
                      : "pointer-events-none scale-92 opacity-0",
                  ),
                children: (0, r.jsxs)("svg", {
                  viewBox: "0 0 320 220",
                  className: "h-full w-full max-w-[340px]",
                  role: "img",
                  "aria-label": "В разрезе: начинка "
                    .concat(d.name, ", покрытие ")
                    .concat(o.name),
                  children: [
                    (0, r.jsxs)("defs", {
                      children: [
                        (0, r.jsxs)("linearGradient", {
                          id: "".concat(i, "-slice-top"),
                          x1: "0%",
                          y1: "0%",
                          x2: "100%",
                          y2: "0%",
                          children: [
                            (0, r.jsx)("stop", {
                              offset: "0%",
                              stopColor: o.highlightHex,
                              className: "cake-color-transition",
                            }),
                            (0, r.jsx)("stop", {
                              offset: "100%",
                              stopColor: o.shadowHex,
                              className: "cake-color-transition",
                            }),
                          ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                          id: "".concat(i, "-slice-back"),
                          x1: "0%",
                          y1: "0%",
                          x2: "0%",
                          y2: "100%",
                          children: [
                            (0, r.jsx)("stop", {
                              offset: "0%",
                              stopColor: o.shadowHex,
                              className: "cake-color-transition",
                            }),
                            (0, r.jsx)("stop", {
                              offset: "100%",
                              stopColor: o.deepShadowHex,
                              className: "cake-color-transition",
                            }),
                          ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                          id: "".concat(i, "-plate"),
                          x1: "0%",
                          y1: "0%",
                          x2: "100%",
                          y2: "0%",
                          children: [
                            (0, r.jsx)("stop", {
                              offset: "0%",
                              stopColor: "#DDD2C2",
                            }),
                            (0, r.jsx)("stop", {
                              offset: "35%",
                              stopColor: "#FBF6EE",
                            }),
                            (0, r.jsx)("stop", {
                              offset: "70%",
                              stopColor: "#EFE6D7",
                            }),
                            (0, r.jsx)("stop", {
                              offset: "100%",
                              stopColor: "#C8B9A3",
                            }),
                          ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                          id: "".concat(i, "-plate-brass"),
                          x1: "0%",
                          y1: "0%",
                          x2: "100%",
                          y2: "0%",
                          children: [
                            (0, r.jsx)("stop", {
                              offset: "0%",
                              stopColor: "#6E521C",
                            }),
                            (0, r.jsx)("stop", {
                              offset: "50%",
                              stopColor: "#E8CE9C",
                            }),
                            (0, r.jsx)("stop", {
                              offset: "100%",
                              stopColor: "#5C4415",
                            }),
                          ],
                        }),
                        (0, r.jsx)("clipPath", {
                          id: "".concat(i, "-slice-face"),
                          children: (0, r.jsx)("polygon", {
                            points: "82,92 238,118 238,176 82,150",
                          }),
                        }),
                        (0, r.jsxs)("linearGradient", {
                          id: "".concat(i, "-slice-gold"),
                          x1: "0%",
                          y1: "0%",
                          x2: "100%",
                          y2: "100%",
                          children: [
                            (0, r.jsx)("stop", {
                              offset: "0%",
                              stopColor: "#FFF5C3",
                            }),
                            (0, r.jsx)("stop", {
                              offset: "50%",
                              stopColor: "#D4AF37",
                            }),
                            (0, r.jsx)("stop", {
                              offset: "100%",
                              stopColor: "#9A761D",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsx)("ellipse", {
                      cx: 160,
                      cy: 195,
                      rx: 94,
                      ry: 14,
                      fill: "rgba(0, 0, 0, 0.72)",
                    }),
                    (0, r.jsx)("ellipse", {
                      cx: 160,
                      cy: 182.5,
                      rx: 105,
                      ry: 22,
                      fill: "url(#".concat(i, "-plate-brass)"),
                    }),
                    (0, r.jsx)("ellipse", {
                      cx: 160,
                      cy: 178,
                      rx: 104,
                      ry: 22,
                      fill: "url(#".concat(i, "-plate)"),
                      stroke: "#D4AF37",
                      strokeWidth: 0.85,
                    }),
                    (0, r.jsx)("ellipse", {
                      cx: 160,
                      cy: 178,
                      rx: 92,
                      ry: 17.5,
                      fill: "none",
                      stroke: "rgba(255, 255, 255, 0.78)",
                      strokeWidth: 1,
                    }),
                    (0, r.jsx)("polygon", {
                      points: "82,153 238,179 256,168 100,145",
                      fill: "rgba(11, 8, 7, 0.34)",
                    }),
                    (0, r.jsx)("path", {
                      d: "M 238 118 Q 256 101 242 78 L 242 135 Q 254 157 238 176 Z",
                      fill: "url(#".concat(i, "-slice-back)"),
                    }),
                    (0, r.jsx)("path", {
                      d: "M 82 92 L 242 78 Q 256 101 238 118 Z",
                      fill: "url(#".concat(i, "-slice-top)"),
                      stroke: o.borderHex,
                      strokeWidth: 0.7,
                    }),
                    p &&
                      (0, r.jsx)("path", {
                        d: "M 82 92 L 242 78 Q 256 101 238 118 L 238 125 C 228 131 224 117 216 123 C 209 128 202 114 194 119 L 82 95 Z",
                        fill: "#35190A",
                        opacity: 0.96,
                      }),
                    (0, r.jsxs)(
                      "g",
                      {
                        clipPath: "url(#".concat(i, "-slice-face)"),
                        className: "cake-layer-fade",
                        children: [
                          (0, r.jsx)("polygon", {
                            points: "82,92 238,118 238,176 82,150",
                            fill: o.hex,
                          }),
                          (0, r.jsx)("polygon", {
                            points: "82,96 238,122 238,133 82,107",
                            fill: d.spongeHex,
                          }),
                          (0, r.jsx)("polygon", {
                            points: "82,105 238,131 238,133 82,107",
                            fill: d.spongeShadeHex,
                            opacity: 0.45,
                          }),
                          (0, r.jsx)("polygon", {
                            points: "82,107 238,133 238,142 82,116",
                            fill: d.creamHex,
                          }),
                          (0, r.jsx)("polygon", {
                            points: "82,111.5 238,137.5 238,141.5 82,115.5",
                            fill: d.accentLayerHex,
                            opacity: 0.94,
                          }),
                          (0, r.jsx)("polygon", {
                            points: "82,116 238,142 238,153 82,127",
                            fill: d.spongeShadeHex,
                          }),
                          (0, r.jsx)("polygon", {
                            points: "82,127 238,153 238,163 82,137",
                            fill: d.creamHex,
                          }),
                          (0, r.jsx)("polygon", {
                            points: "82,131 238,157 238,162 82,136",
                            fill: d.accentLayerHex,
                            opacity: 0.94,
                          }),
                          (0, r.jsx)("polygon", {
                            points: "82,137 238,163 238,174 82,148",
                            fill: d.spongeHex,
                          }),
                          (0, r.jsxs)("g", {
                            opacity: 0.28,
                            children: [
                              (0, r.jsx)("circle", {
                                cx: 104,
                                cy: 104,
                                r: 0.8,
                                fill: "#3E2723",
                              }),
                              (0, r.jsx)("circle", {
                                cx: 136,
                                cy: 110,
                                r: 0.9,
                                fill: "#3E2723",
                              }),
                              (0, r.jsx)("circle", {
                                cx: 170,
                                cy: 115,
                                r: 0.8,
                                fill: "#3E2723",
                              }),
                              (0, r.jsx)("circle", {
                                cx: 212,
                                cy: 122,
                                r: 0.9,
                                fill: "#3E2723",
                              }),
                              (0, r.jsx)("circle", {
                                cx: 116,
                                cy: 145,
                                r: 0.8,
                                fill: "#3E2723",
                              }),
                              (0, r.jsx)("circle", {
                                cx: 158,
                                cy: 152,
                                r: 0.9,
                                fill: "#3E2723",
                              }),
                              (0, r.jsx)("circle", {
                                cx: 202,
                                cy: 160,
                                r: 0.8,
                                fill: "#3E2723",
                              }),
                            ],
                          }),
                          "strawberry" === d.textureType &&
                            (0, r.jsxs)("g", {
                              children: [
                                (0, r.jsx)("ellipse", {
                                  cx: 125,
                                  cy: 119,
                                  rx: 3.6,
                                  ry: 2.2,
                                  fill: "#9F1239",
                                }),
                                (0, r.jsx)("ellipse", {
                                  cx: 154,
                                  cy: 124,
                                  rx: 4.2,
                                  ry: 2.4,
                                  fill: "#BE123C",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 185,
                                  cy: 129,
                                  r: 2.3,
                                  fill: "#9F1239",
                                }),
                                (0, r.jsx)("ellipse", {
                                  cx: 215,
                                  cy: 135,
                                  rx: 3.8,
                                  ry: 2.2,
                                  fill: "#BE123C",
                                }),
                                (0, r.jsx)("ellipse", {
                                  cx: 136,
                                  cy: 140,
                                  rx: 4,
                                  ry: 2.3,
                                  fill: "#9F1239",
                                }),
                                (0, r.jsx)("ellipse", {
                                  cx: 170,
                                  cy: 146,
                                  rx: 4.2,
                                  ry: 2.5,
                                  fill: "#BE123C",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 204,
                                  cy: 152,
                                  r: 2.2,
                                  fill: "#9F1239",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 153,
                                  cy: 123.3,
                                  r: 0.8,
                                  fill: "#FDA4AF",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 169,
                                  cy: 145.2,
                                  r: 0.8,
                                  fill: "#FDA4AF",
                                }),
                              ],
                            }),
                          "snickers" === d.textureType &&
                            (0, r.jsxs)("g", {
                              children: [
                                (0, r.jsx)("ellipse", {
                                  cx: 122,
                                  cy: 118,
                                  rx: 4.3,
                                  ry: 2.4,
                                  fill: "#E6C28B",
                                  stroke: "#713F12",
                                  strokeWidth: 0.6,
                                  transform: "rotate(10 122 118)",
                                }),
                                (0, r.jsx)("ellipse", {
                                  cx: 148,
                                  cy: 123,
                                  rx: 3.9,
                                  ry: 2.2,
                                  fill: "#D6A86E",
                                  stroke: "#713F12",
                                  strokeWidth: 0.6,
                                  transform: "rotate(-12 148 123)",
                                }),
                                (0, r.jsx)("ellipse", {
                                  cx: 178,
                                  cy: 128,
                                  rx: 4.4,
                                  ry: 2.5,
                                  fill: "#E6C28B",
                                  stroke: "#713F12",
                                  strokeWidth: 0.6,
                                  transform: "rotate(14 178 128)",
                                }),
                                (0, r.jsx)("ellipse", {
                                  cx: 210,
                                  cy: 134,
                                  rx: 4.1,
                                  ry: 2.3,
                                  fill: "#D6A86E",
                                  stroke: "#713F12",
                                  strokeWidth: 0.6,
                                }),
                                (0, r.jsx)("ellipse", {
                                  cx: 132,
                                  cy: 139,
                                  rx: 4.1,
                                  ry: 2.4,
                                  fill: "#E6C28B",
                                  stroke: "#713F12",
                                  strokeWidth: 0.6,
                                  transform: "rotate(-8 132 139)",
                                }),
                                (0, r.jsx)("ellipse", {
                                  cx: 166,
                                  cy: 145,
                                  rx: 4.2,
                                  ry: 2.4,
                                  fill: "#D6A86E",
                                  stroke: "#713F12",
                                  strokeWidth: 0.6,
                                  transform: "rotate(12 166 145)",
                                }),
                                (0, r.jsx)("ellipse", {
                                  cx: 198,
                                  cy: 150,
                                  rx: 4.2,
                                  ry: 2.3,
                                  fill: "#E6C28B",
                                  stroke: "#713F12",
                                  strokeWidth: 0.6,
                                }),
                              ],
                            }),
                          "mango" === d.textureType &&
                            (0, r.jsxs)("g", {
                              children: [
                                (0, r.jsx)("circle", {
                                  cx: 126,
                                  cy: 120,
                                  r: 1.4,
                                  fill: "#431407",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 149,
                                  cy: 124,
                                  r: 1.5,
                                  fill: "#431407",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 175,
                                  cy: 128,
                                  r: 1.3,
                                  fill: "#431407",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 206,
                                  cy: 133,
                                  r: 1.5,
                                  fill: "#431407",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 138,
                                  cy: 141,
                                  r: 1.4,
                                  fill: "#431407",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 168,
                                  cy: 146,
                                  r: 1.5,
                                  fill: "#431407",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 200,
                                  cy: 151,
                                  r: 1.3,
                                  fill: "#431407",
                                }),
                                (0, r.jsx)("rect", {
                                  x: 160,
                                  y: 124,
                                  width: 4.5,
                                  height: 3,
                                  rx: 1,
                                  fill: "#FDBA74",
                                  opacity: 0.85,
                                }),
                                (0, r.jsx)("rect", {
                                  x: 184,
                                  y: 146,
                                  width: 4.5,
                                  height: 3,
                                  rx: 1,
                                  fill: "#FDBA74",
                                  opacity: 0.85,
                                }),
                              ],
                            }),
                          "red-velvet" === d.textureType &&
                            (0, r.jsxs)("g", {
                              opacity: 0.52,
                              children: [
                                (0, r.jsx)("circle", {
                                  cx: 120,
                                  cy: 104,
                                  r: 1.2,
                                  fill: "#4C0519",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 160,
                                  cy: 112,
                                  r: 1.3,
                                  fill: "#4C0519",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 195,
                                  cy: 118,
                                  r: 1.2,
                                  fill: "#4C0519",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 135,
                                  cy: 128,
                                  r: 1.3,
                                  fill: "#4C0519",
                                }),
                                (0, r.jsx)("circle", {
                                  cx: 180,
                                  cy: 136,
                                  r: 1.2,
                                  fill: "#4C0519",
                                }),
                              ],
                            }),
                        ],
                      },
                      d.id,
                    ),
                    (0, r.jsx)("polygon", {
                      points: "82,92 238,118 238,176 82,150",
                      fill: "none",
                      stroke: "rgba(255, 248, 238, 0.16)",
                      strokeWidth: 0.8,
                    }),
                    x &&
                      (0, r.jsxs)("g", {
                        className: "animate-decor-drop",
                        children: [
                          (0, r.jsx)(z, {
                            x: 208,
                            y: 84,
                            rotate: 20,
                            scale: 0.88,
                          }),
                          (0, r.jsx)(q, { x: 202, y: 85, scale: 0.92 }),
                          (0, r.jsx)(P, { x: 218, y: 89, scale: 0.88 }),
                        ],
                      }),
                    h &&
                      (0, r.jsx)("path", {
                        d: "M 218 82 l 6 -3 l 2 5 l -5 2 z M 242 126 l 4 -2 l 2 5 l -5 2 z",
                        fill: "url(#".concat(i, "-slice-gold)"),
                        className: "animate-decor-drop",
                      }),
                  ],
                }),
              }),
          ],
        });
      }
      function V(e) {
        return (0, r.jsx)(G, { ...e });
      }
      function R(e) {
        let { artwork: t, className: s = "h-full w-full" } = e,
          a = (0, l.useId)().replace(/:/g, "");
        const [failedImage, setFailedImage] = (0, l.useState)(null);
        if (e.imageUrl && failedImage !== e.imageUrl) {
          return (0, r.jsx)('img', {
            src: e.imageUrl, alt: '', className: s, loading: 'lazy', referrerPolicy: 'no-referrer',
            style: { objectFit: 'cover', borderRadius: '12px' }, onError: () => setFailedImage(e.imageUrl),
          });
        }
        switch (t) {
          case "bento-berry":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsxs)("defs", {
                  children: [
                    (0, r.jsxs)("linearGradient", {
                      id: "".concat(a, "-box"),
                      x1: "0",
                      y1: "0",
                      x2: "1",
                      y2: "1",
                      children: [
                        (0, r.jsx)("stop", {
                          offset: "0%",
                          stopColor: "#FFFFFF",
                        }),
                        (0, r.jsx)("stop", {
                          offset: "100%",
                          stopColor: "#EFE5D8",
                        }),
                      ],
                    }),
                    (0, r.jsxs)("linearGradient", {
                      id: "".concat(a, "-cake"),
                      x1: "0",
                      y1: "0",
                      x2: "1",
                      y2: "0",
                      children: [
                        (0, r.jsx)("stop", {
                          offset: "0%",
                          stopColor: "#FCE7EE",
                        }),
                        (0, r.jsx)("stop", {
                          offset: "50%",
                          stopColor: "#FFF7F9",
                        }),
                        (0, r.jsx)("stop", {
                          offset: "100%",
                          stopColor: "#F3C9D7",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "108",
                  rx: "48",
                  ry: "9",
                  fill: "rgba(0,0,0,0.6)",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "96",
                  rx: "52",
                  ry: "13",
                  fill: "url(#".concat(a, "-box)"),
                  stroke: "#C89D6C",
                  strokeWidth: "1",
                }),
                (0, r.jsx)("path", {
                  d: "M40 62 L40 93 A40 10 0 0 0 120 93 L120 62 Z",
                  fill: "url(#".concat(a, "-cake)"),
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "62",
                  rx: "40",
                  ry: "10.5",
                  fill: "#FFFDF9",
                  stroke: "#F4D3DE",
                  strokeWidth: "0.9",
                }),
                (0, r.jsx)("path", {
                  d: "M55 61 Q80 68 105 61",
                  fill: "none",
                  stroke: "#8E2438",
                  strokeWidth: "1.3",
                  opacity: "0.55",
                }),
                (0, r.jsx)("circle", {
                  cx: "67",
                  cy: "57",
                  r: "5",
                  fill: "#BE123C",
                }),
                (0, r.jsx)("circle", {
                  cx: "65.5",
                  cy: "55.5",
                  r: "1.4",
                  fill: "#FDA4AF",
                }),
                (0, r.jsx)("circle", {
                  cx: "80",
                  cy: "54",
                  r: "5.6",
                  fill: "#9F1239",
                }),
                (0, r.jsx)("circle", {
                  cx: "78.5",
                  cy: "52.4",
                  r: "1.5",
                  fill: "#FDA4AF",
                }),
                (0, r.jsx)("circle", {
                  cx: "92",
                  cy: "58",
                  r: "4.6",
                  fill: "#312E81",
                }),
                (0, r.jsx)("circle", {
                  cx: "90.8",
                  cy: "56.8",
                  r: "1.2",
                  fill: "#E0E7FF",
                }),
                (0, r.jsx)("path", {
                  d: "M74 52 C70 46 72 41 75 40 C77 42 76 47 74 52 Z",
                  fill: "#15803D",
                }),
                (0, r.jsx)("rect", {
                  x: "103",
                  y: "42",
                  width: "2",
                  height: "15",
                  rx: "1",
                  fill: "#C89D6C",
                }),
                (0, r.jsx)("path", {
                  d: "M104 36 C106 39 105.5 42 104 42 C102.5 42 102 39 104 36 Z",
                  fill: "#F59E0B",
                }),
              ],
            });
          case "bento-vanilla":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("defs", {
                  children: (0, r.jsxs)("linearGradient", {
                    id: "".concat(a, "-pist"),
                    x1: "0",
                    y1: "0",
                    x2: "1",
                    y2: "0",
                    children: [
                      (0, r.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#CFE4B4",
                      }),
                      (0, r.jsx)("stop", {
                        offset: "40%",
                        stopColor: "#ECF5DE",
                      }),
                      (0, r.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#B8D497",
                      }),
                    ],
                  }),
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "108",
                  rx: "48",
                  ry: "9",
                  fill: "rgba(0,0,0,0.6)",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "96",
                  rx: "52",
                  ry: "13",
                  fill: "#FAF6EF",
                  stroke: "#C89D6C",
                  strokeWidth: "1",
                }),
                (0, r.jsx)("path", {
                  d: "M40 62 L40 93 A40 10 0 0 0 120 93 L120 62 Z",
                  fill: "url(#".concat(a, "-pist)"),
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "62",
                  rx: "40",
                  ry: "10.5",
                  fill: "#F4FAEA",
                  stroke: "#C5DF9E",
                  strokeWidth: "0.9",
                }),
                (0, r.jsx)("path", {
                  d: "M56 59 L62 56 L64 61 Z",
                  fill: "#C89D6C",
                }),
                (0, r.jsx)("path", {
                  d: "M96 63 L103 59 L104 65 Z",
                  fill: "#D4AF37",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "78",
                  cy: "58",
                  rx: "4.5",
                  ry: "3",
                  fill: "#84A94D",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "87",
                  cy: "61",
                  rx: "3.8",
                  ry: "2.6",
                  fill: "#658636",
                }),
                (0, r.jsx)("text", {
                  x: "80",
                  y: "79",
                  textAnchor: "middle",
                  fill: "#231712",
                  fontSize: "9.5",
                  fontFamily: "var(--font-script), cursive",
                  children: "Mon Amour",
                }),
              ],
            });
          case "macaron-box":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "109",
                  rx: "54",
                  ry: "8.5",
                  fill: "rgba(0,0,0,0.6)",
                }),
                (0, r.jsx)("rect", {
                  x: "26",
                  y: "74",
                  width: "108",
                  height: "30",
                  rx: "8",
                  fill: "#FBF7F0",
                  stroke: "#C89D6C",
                  strokeWidth: "1.2",
                }),
                (0, r.jsx)("rect", {
                  x: "30",
                  y: "78",
                  width: "100",
                  height: "22",
                  rx: "5",
                  fill: "#F3EAE0",
                }),
                [
                  { x: 46, shell: "#EAB8C4", cream: "#FFF7F9" },
                  { x: 68, shell: "#C5D8A4", cream: "#F5FAEC" },
                  { x: 91, shell: "#DFBE96", cream: "#FAF2E8" },
                  { x: 113, shell: "#8E4B3E", cream: "#E5C6B5" },
                ].map((e, t) =>
                  (0, r.jsxs)(
                    "g",
                    {
                      transform: "translate("
                        .concat(e.x, ", ")
                        .concat(t % 2 == 0 ? 64 : 60, ") rotate(")
                        .concat(t % 2 == 0 ? -8 : 7, ")"),
                      children: [
                        (0, r.jsx)("ellipse", {
                          cx: "0",
                          cy: "-7",
                          rx: "11",
                          ry: "6.5",
                          fill: e.shell,
                        }),
                        (0, r.jsx)("rect", {
                          x: "-10.5",
                          y: "-2",
                          width: "21",
                          height: "4.5",
                          rx: "2",
                          fill: e.cream,
                        }),
                        (0, r.jsx)("ellipse", {
                          cx: "0",
                          cy: "5",
                          rx: "11",
                          ry: "6",
                          fill: e.shell,
                        }),
                      ],
                    },
                    t,
                  ),
                ),
              ],
            });
          case "eclair-pistachio":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "106",
                  rx: "54",
                  ry: "9",
                  fill: "rgba(0,0,0,0.6)",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "96",
                  rx: "56",
                  ry: "12",
                  fill: "#FFFFFF",
                  stroke: "#E2D5C5",
                  strokeWidth: "1",
                }),
                (0, r.jsxs)("g", {
                  transform: "rotate(-10 80 72)",
                  children: [
                    (0, r.jsx)("rect", {
                      x: "26",
                      y: "56",
                      width: "108",
                      height: "34",
                      rx: "17",
                      fill: "#D5AE78",
                    }),
                    (0, r.jsx)("rect", {
                      x: "28",
                      y: "54",
                      width: "104",
                      height: "20",
                      rx: "14",
                      fill: "#94BA65",
                    }),
                    (0, r.jsx)("path", {
                      d: "M40 60 Q75 56 116 61",
                      fill: "none",
                      stroke: "rgba(255,255,255,0.45)",
                      strokeWidth: "2.5",
                      strokeLinecap: "round",
                    }),
                    (0, r.jsx)("circle", {
                      cx: "54",
                      cy: "64",
                      r: "2.2",
                      fill: "#54732C",
                    }),
                    (0, r.jsx)("circle", {
                      cx: "76",
                      cy: "61",
                      r: "2.5",
                      fill: "#C89D6C",
                    }),
                    (0, r.jsx)("circle", {
                      cx: "98",
                      cy: "64",
                      r: "2",
                      fill: "#54732C",
                    }),
                    (0, r.jsx)("path", {
                      d: "M84 57 l5 -2 l2 4 l-5 2 z",
                      fill: "#F3DFA8",
                    }),
                  ],
                }),
              ],
            });
          case "tart-raspberry":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "107",
                  rx: "46",
                  ry: "8.5",
                  fill: "rgba(0,0,0,0.6)",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "96",
                  rx: "50",
                  ry: "11.5",
                  fill: "#FFFDF9",
                  stroke: "#C89D6C",
                  strokeWidth: "0.9",
                }),
                (0, r.jsx)("path", {
                  d: "M42 70 L48 93 A32 7 0 0 0 112 93 L118 70 Z",
                  fill: "#D2A46D",
                  stroke: "#B6854D",
                  strokeWidth: "0.8",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "70",
                  rx: "38",
                  ry: "9",
                  fill: "#FFFDF7",
                }),
                [
                  [62, 66],
                  [74, 62],
                  [88, 62],
                  [98, 67],
                  [69, 71],
                  [81, 69],
                  [92, 71],
                  [80, 56],
                ].map((e, t) => {
                  let [s, l] = e;
                  return (0, r.jsxs)(
                    "g",
                    {
                      children: [
                        (0, r.jsx)("circle", {
                          cx: s,
                          cy: l,
                          r: "6.2",
                          fill: t % 2 == 0 ? "#9F1239" : "#BE123C",
                        }),
                        (0, r.jsx)("circle", {
                          cx: s - 1.5,
                          cy: l - 1.5,
                          r: "1.5",
                          fill: "#FDA4AF",
                          opacity: "0.8",
                        }),
                      ],
                    },
                    t,
                  );
                }),
                (0, r.jsx)("path", {
                  d: "M78 49 C74 44 76 39 80 38 C82 41 81 45 78 49 Z",
                  fill: "#15803D",
                }),
              ],
            });
          case "croissant-almond":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "105",
                  rx: "52",
                  ry: "9",
                  fill: "rgba(0,0,0,0.6)",
                }),
                (0, r.jsx)("path", {
                  d: "M30 84 C34 56 54 44 80 44 C106 44 126 56 130 84 C120 92 104 94 80 92 C56 94 40 92 30 84 Z",
                  fill: "#C98A48",
                }),
                (0, r.jsx)("path", {
                  d: "M48 49 C58 56 62 72 58 91 M80 44 L80 92 M112 49 C102 56 98 72 102 91",
                  stroke: "#9D6227",
                  strokeWidth: "2.4",
                  fill: "none",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "56",
                  rx: "22",
                  ry: "7",
                  fill: "#F4DFC0",
                  opacity: "0.88",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "66",
                  cy: "54",
                  rx: "4.5",
                  ry: "2.2",
                  transform: "rotate(-18 66 54)",
                  fill: "#FFF8EE",
                  stroke: "#D1B28C",
                  strokeWidth: "0.6",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "83",
                  cy: "51",
                  rx: "4.8",
                  ry: "2.2",
                  transform: "rotate(14 83 51)",
                  fill: "#FFF8EE",
                  stroke: "#D1B28C",
                  strokeWidth: "0.6",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "95",
                  cy: "57",
                  rx: "4.2",
                  ry: "2",
                  transform: "rotate(-10 95 57)",
                  fill: "#FFF8EE",
                  stroke: "#D1B28C",
                  strokeWidth: "0.6",
                }),
              ],
            });
          case "cookie-choc":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "106",
                  rx: "48",
                  ry: "9",
                  fill: "rgba(0,0,0,0.62)",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "75",
                  cy: "82",
                  rx: "38",
                  ry: "18",
                  fill: "#B57A45",
                  stroke: "#8C582A",
                  strokeWidth: "1",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "84",
                  cy: "64",
                  rx: "36",
                  ry: "17",
                  fill: "#CC9057",
                  stroke: "#9C6534",
                  strokeWidth: "1",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "72",
                  cy: "59",
                  rx: "5.5",
                  ry: "3.2",
                  fill: "#3B1D0D",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "95",
                  cy: "60",
                  rx: "6",
                  ry: "3.4",
                  fill: "#2A1206",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "82",
                  cy: "70",
                  rx: "5",
                  ry: "2.8",
                  fill: "#3B1D0D",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "64",
                  cy: "68",
                  rx: "4",
                  ry: "2.4",
                  fill: "#3B1D0D",
                }),
                (0, r.jsx)("rect", {
                  x: "82",
                  y: "54",
                  width: "2.5",
                  height: "2.5",
                  rx: "0.6",
                  fill: "#FFFFFF",
                  opacity: "0.85",
                }),
                (0, r.jsx)("rect", {
                  x: "92",
                  y: "67",
                  width: "2",
                  height: "2",
                  rx: "0.5",
                  fill: "#FFFFFF",
                  opacity: "0.85",
                }),
              ],
            });
          case "canele-duo":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "107",
                  rx: "48",
                  ry: "8.5",
                  fill: "rgba(0,0,0,0.62)",
                }),
                [56, 102].map((e, t) =>
                  (0, r.jsxs)(
                    "g",
                    {
                      transform: "translate("
                        .concat(e, ", ")
                        .concat(0 === t ? 74 : 78, ")"),
                      children: [
                        (0, r.jsx)("path", {
                          d: "M-20 22 L-16 -18 Q0 -23 16 -18 L20 22 Q0 28 -20 22 Z",
                          fill: "#5A2812",
                        }),
                        (0, r.jsx)("path", {
                          d: "M-11 22 L-9 -17 M0 23 L0 -18 M11 22 L9 -17",
                          stroke: "#361407",
                          strokeWidth: "2.5",
                          strokeLinecap: "round",
                        }),
                        (0, r.jsx)("ellipse", {
                          cx: "0",
                          cy: "-18",
                          rx: "15",
                          ry: "5",
                          fill: "#7D3B1D",
                        }),
                        (0, r.jsx)("ellipse", {
                          cx: "-4",
                          cy: "-18",
                          rx: "5",
                          ry: "2",
                          fill: "#A65E38",
                          opacity: "0.6",
                        }),
                      ],
                    },
                    t,
                  ),
                ),
              ],
            });
          case "cheesecake-basque":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "107",
                  rx: "48",
                  ry: "9",
                  fill: "rgba(0,0,0,0.62)",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "96",
                  rx: "52",
                  ry: "12",
                  fill: "#FFFFFF",
                  stroke: "#C89D6C",
                  strokeWidth: "1",
                }),
                (0, r.jsx)("path", {
                  d: "M40 90 L80 42 L120 76 L120 94 L40 94 Z",
                  fill: "#FDF3DC",
                }),
                (0, r.jsx)("polygon", {
                  points: "40,90 120,76 120,94 40,94",
                  fill: "#FAF0D4",
                  stroke: "#E7D3AC",
                  strokeWidth: "0.8",
                }),
                (0, r.jsx)("path", {
                  d: "M40 90 L80 42 L120 76 Q104 82 40 90 Z",
                  fill: "#6F3716",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "79",
                  cy: "68",
                  rx: "18",
                  ry: "6",
                  fill: "#9A5326",
                  opacity: "0.55",
                }),
                (0, r.jsx)("path", {
                  d: "M84 44 L86 80",
                  stroke: "#F4DFB4",
                  strokeWidth: "1.4",
                  opacity: "0.5",
                }),
              ],
            });
          case "cheesecake-berry":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "107",
                  rx: "48",
                  ry: "9",
                  fill: "rgba(0,0,0,0.62)",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "96",
                  rx: "52",
                  ry: "12",
                  fill: "#FFFFFF",
                  stroke: "#C89D6C",
                  strokeWidth: "1",
                }),
                (0, r.jsx)("polygon", {
                  points: "42,88 118,88 118,95 42,95",
                  fill: "#B88350",
                }),
                (0, r.jsx)("polygon", {
                  points: "42,64 118,64 118,88 42,88",
                  fill: "#FFFDF9",
                }),
                (0, r.jsx)("path", {
                  d: "M42 58 L80 42 L118 64 L42 64 Z",
                  fill: "#8E2438",
                }),
                (0, r.jsx)("circle", {
                  cx: "72",
                  cy: "54",
                  r: "5",
                  fill: "#312E81",
                }),
                (0, r.jsx)("circle", {
                  cx: "84",
                  cy: "52",
                  r: "5.5",
                  fill: "#BE123C",
                }),
                (0, r.jsx)("circle", {
                  cx: "94",
                  cy: "58",
                  r: "4.2",
                  fill: "#1E1B4B",
                }),
              ],
            });
          case "coffee-latte":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "108",
                  rx: "38",
                  ry: "8",
                  fill: "rgba(0,0,0,0.6)",
                }),
                (0, r.jsx)("path", {
                  d: "M52 44 L58 100 A22 6 0 0 0 102 100 L108 44 Z",
                  fill: "#F8F3EC",
                  stroke: "#E0D3C3",
                  strokeWidth: "1.2",
                }),
                (0, r.jsx)("path", {
                  d: "M54 58 L58 99 A22 6 0 0 0 102 99 L106 58 Z",
                  fill: "#C49A74",
                  opacity: "0.72",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "44",
                  rx: "28",
                  ry: "8",
                  fill: "#FBF7F2",
                  stroke: "#D8C8B6",
                  strokeWidth: "1",
                }),
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "44",
                  rx: "23",
                  ry: "5.5",
                  fill: "#B88456",
                }),
                (0, r.jsx)("path", {
                  d: "M72 44 C76 41 84 41 88 44 C84 47 76 47 72 44 Z",
                  fill: "#FFF8F0",
                }),
                (0, r.jsx)("path", {
                  d: "M70 30 Q67 24 72 19 M84 28 Q87 22 82 17",
                  stroke: "#C89D6C",
                  strokeWidth: "1.6",
                  strokeLinecap: "round",
                  fill: "none",
                  opacity: "0.6",
                }),
              ],
            });
          case "matcha-iced":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "109",
                  rx: "34",
                  ry: "7.5",
                  fill: "rgba(0,0,0,0.6)",
                }),
                (0, r.jsx)("path", {
                  d: "M55 38 L60 101 A20 5.5 0 0 0 100 101 L105 38 Z",
                  fill: "rgba(255,255,255,0.75)",
                  stroke: "#DCD3C7",
                  strokeWidth: "1.2",
                }),
                (0, r.jsx)("path", {
                  d: "M59 86 L60 100 A20 5 0 0 0 100 100 L101 86 Z",
                  fill: "#E11D48",
                  opacity: "0.72",
                }),
                (0, r.jsx)("path", {
                  d: "M57 62 L59 86 L101 86 L103 62 Z",
                  fill: "#FAF4EA",
                }),
                (0, r.jsx)("path", {
                  d: "M56 42 L57 63 L103 63 L104 42 Z",
                  fill: "#77A359",
                }),
                (0, r.jsx)("rect", {
                  x: "68",
                  y: "46",
                  width: "11",
                  height: "11",
                  rx: "2.5",
                  fill: "rgba(255,255,255,0.45)",
                  transform: "rotate(12 73 51)",
                }),
                (0, r.jsx)("rect", {
                  x: "83",
                  y: "50",
                  width: "10",
                  height: "10",
                  rx: "2",
                  fill: "rgba(255,255,255,0.4)",
                  transform: "rotate(-14 88 55)",
                }),
                (0, r.jsx)("line", {
                  x1: "90",
                  y1: "20",
                  x2: "80",
                  y2: "90",
                  stroke: "#C89D6C",
                  strokeWidth: "3",
                  strokeLinecap: "round",
                }),
              ],
            });
          case "espresso-tonic":
            return (0, r.jsxs)("svg", {
              viewBox: "0 0 160 130",
              className: s,
              "aria-hidden": "true",
              children: [
                (0, r.jsx)("ellipse", {
                  cx: "80",
                  cy: "109",
                  rx: "34",
                  ry: "7.5",
                  fill: "rgba(0,0,0,0.6)",
                }),
                (0, r.jsx)("path", {
                  d: "M55 38 L60 101 A20 5.5 0 0 0 100 101 L105 38 Z",
                  fill: "rgba(255,255,255,0.75)",
                  stroke: "#DCD3C7",
                  strokeWidth: "1.2",
                }),
                (0, r.jsx)("path", {
                  d: "M57 60 L60 100 A20 5 0 0 0 100 100 L103 60 Z",
                  fill: "#F4C977",
                  opacity: "0.68",
                }),
                (0, r.jsx)("path", {
                  d: "M56 42 L57 62 L103 62 L104 42 Z",
                  fill: "#3F2213",
                  opacity: "0.9",
                }),
                (0, r.jsx)("circle", {
                  cx: "72",
                  cy: "84",
                  r: "1.6",
                  fill: "#FFFFFF",
                  opacity: "0.8",
                }),
                (0, r.jsx)("circle", {
                  cx: "88",
                  cy: "76",
                  r: "1.4",
                  fill: "#FFFFFF",
                  opacity: "0.8",
                }),
                (0, r.jsx)("circle", {
                  cx: "78",
                  cy: "92",
                  r: "1.2",
                  fill: "#FFFFFF",
                  opacity: "0.8",
                }),
                (0, r.jsx)("line", {
                  x1: "92",
                  y1: "22",
                  x2: "77",
                  y2: "78",
                  stroke: "#15803D",
                  strokeWidth: "2.5",
                  strokeLinecap: "round",
                }),
                (0, r.jsx)("circle", {
                  cx: "96",
                  cy: "40",
                  r: "9",
                  fill: "#FACC15",
                  opacity: "0.75",
                }),
              ],
            });
        }
      }
      async function Q(e) {
        let t = URL.createObjectURL(e);
        try {
          let s = await new Promise((e, s) => {
              let r = new Image();
              ((r.onload = () => e(r)),
                (r.onerror = () =>
                  s(Error("Не удалось прочитать изображение"))),
                (r.src = t));
            }),
            r = s.naturalWidth || s.width,
            l = s.naturalHeight || s.height;
          if (!r || !l) throw Error("Пустое изображение");
          let a = Math.max(r, l),
            i = a > 1280 ? 1280 / a : 1,
            n = Math.max(1, Math.round(r * i)),
            c = Math.max(1, Math.round(l * i)),
            o = document.createElement("canvas");
          ((o.width = n), (o.height = c));
          let d = o.getContext("2d");
          if (!d) throw Error("Canvas 2D контекст недоступен");
          ((d.fillStyle = "#FFFFFF"),
            d.fillRect(0, 0, n, c),
            d.drawImage(s, 0, 0, n, c));
          let x = await new Promise((e, t) => {
              o.toBlob(
                (s) => {
                  s ? e(s) : t(Error("Не удалось сжать изображение"));
                },
                "image/jpeg",
                0.75,
              );
            }),
            p = e.name.replace(/\.[^.]+$/, "") || "reference";
          return new File([x], "".concat(p, ".jpg"), {
            type: "image/jpeg",
            lastModified: Date.now(),
          });
        } finally {
          URL.revokeObjectURL(t);
        }
      }
      function U(e) {
        let {
            cart: t,
            telegramUsername: s,
            telegramFirstName: a,
            onUpdateCustomCakeQty: o,
            onEditCustomCake: u,
            onSetProductQuantity: f,
            onClearCart: b,
            onGoToShowcase: g,
            onGoToConstructor: j,
            onOpenLegal: O,
            onLightHaptic: q,
            onOrderSuccessHaptic: P,
            onOrderErrorHaptic: z,
          } = e,
          [Z, _] = (0, l.useState)(""),
          [G, U] = (0, l.useState)(""),
          [K, J] = (0, l.useState)("delivery"),
          [X, $] = (0, l.useState)(""),
          [selectedDate, setSelectedDate] = (0, l.useState)(""),
          [demo, setDemo] = (0, l.useState)(false),
          paymentDialog = (0, l.useRef)(null),
          [ea, ei] = (0, l.useState)(""),
          [en, ec] = (0, l.useState)(),
          [eo, ed] = (0, l.useState)(),
          [ex, ep] = (0, l.useState)(!1),
          [eh, eu] = (0, l.useState)(""),
          [em, ef] = (0, l.useState)(!1),
          [eb, eg] = (0, l.useState)(null),
          [ej, ey] = (0, l.useState)(null),
          eC = (0, l.useRef)(null),
          ew = (0, l.useRef)(null);
        const {custom, mixed, minimum} = fulfillment(t);
        (0, l.useEffect)(() => {
          const controller = new AbortController();
          fetch('/api/orders', {signal: controller.signal})
            .then(response => response.json())
            .then(status => setDemo(!invoiceApp() || status.demo === true))
            .catch(() => {});
          return () => controller.abort();
        }, []);
        ((0, l.useEffect)(() => {
          if (!custom) setSelectedDate("");
          eg(null);
        }, [custom]),
          (0, l.useEffect)(() => {
            s && !G && U(s.startsWith("@") ? s : "@".concat(s));
          }, [s]),
          (0, l.useEffect)(() => {
            a && !Z && _(a);
          }, [a, Z]));
        let { totalItems: eF, totalPrice: ev } = d(t, i),

          eE = (e) => {
            "Enter" === e.key && (e.preventDefault(), e.currentTarget.blur());
          },
          eD = async (e) => {
            var t;
            let s = null == (t = e.target.files) ? void 0 : t[0];
            if (s) {
              if (!s.type.startsWith("image/")) {
                (eg(
                  "Этот файл не является изображением — выберите фото в формате JPG, PNG или WebP.",
                ),
                  eC.current && (eC.current.value = ""));
                return;
              }
              eg(null);
              try {
                let e = await Q(s);
                if (e.size > 15e5) {
                  (eg(
                    "Фото слишком большое даже после сжатия — попробуйте другое.",
                  ),
                    eC.current && (eC.current.value = ""));
                  return;
                }
                let t = new FileReader();
                ((t.onload = () => {
                  "string" == typeof t.result && (ec(e.name), ed(t.result));
                }),
                  t.readAsDataURL(e));
              } catch (e) {
                (eg(
                  "Не удалось обработать изображение — попробуйте другое фото (JPG, PNG или WebP).",
                ),
                  eC.current && (eC.current.value = ""));
              }
            }
          },
          eB = () => {
            (ec(void 0), ed(void 0), eC.current && (eC.current.value = ""));
          },
          eL = async (e) => {
            if (em) return e.preventDefault();
            if ((e.preventDefault(), eg(null), 0 === eF)) {
              (eg("Добавьте хотя бы одну позицию в корзину."), z());
              return;
            }
            let s = m(Z, n.limits.nameMaxLength),
              r = m(G, n.limits.contactMaxLength),
              l = m(X, 220);
            if (s.length < n.limits.nameMinLength) {
              (eg("Пожалуйста, укажите ваше имя (минимум 2 символа)."), z());
              return;
            }
            if (r.length < 3) {
              (eg("Укажите телефон или имя пользователя в Telegram или WhatsApp."), z());
              return;
            }
            if ("delivery" === K && l.length < 4) {
              (eg("Укажите улицу, дом и квартиру для доставки."), z());
              return;
            }
            const rules = fulfillment(t);
            const deliveryDate = rules.custom ? selectedDate : rules.today;
            if (!deliveryDate || deliveryDate < rules.minimum) {
              eg("Выберите дату получения не раньше " + h(rules.minimum) + ".");
              z();
              return;
            }
            if (!ex) {
              (eg(
                "Необходимо согласиться на обработку персональных данных и принять оферту.",
              ),
                z());
              return;
            }
            if (eh.trim()) return;
            ef(!0);
            try {
              let e = await submitOrder({
                cart: t,
                totalPrice: ev,
                customerName: s,
                contact: r,
                deliveryMethod: K,
                deliveryAddress: l,
                deliveryDate,
                comment: ea,
                referenceImageName: en,
                referenceImageDataUrl: eo,
              }, paymentDialog.current);
              if (!e) return;
              if (!e.ok || !e.orderId) {
                var a;
                (eg(
                  null != (a = e.errorMessage)
                    ? a
                    : "Не удалось отправить заказ. Попробуйте ещё раз.",
                ),
                  z());
                return;
              }
              (ey({
                orderId: e.orderId,
                demo: e.demo,
                pending: e.pending,
                manager: e.manager,
                photoFailed: e.photoFailed,
                totalPrice: ev,
                deliveryMethod: K,
                deliveryAddress: l,
                deliveryDate,
                contact: r,
                customCakes: t.customCakes,
                catalogItems: t.catalogItems,
              }),
                P(),
                !e.demo && !e.pending && b(),
                ei(""),
                eB());
            } finally {
              ef(!1);
            }
          };
        return ej
          ? (0, r.jsx)("div", {
              className: "animate-tab-enter px-4 pb-8 pt-5",
              children: (0, r.jsxs)("div", {
                className:
                  "rounded-[24px] border border-[rgba(102,252,241,0.22)] bg-[#1F2833] p-5 text-center shadow-cyber-card",
                children: [
                  (0, r.jsx)("div", {
                    className:
                      "mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#66FCF1]/15 text-[#66FCF1] ring-1 ring-[#66FCF1]/45",
                    children: (0, r.jsx)(C.A, { className: "h-8 w-8" }),
                  }),
                  (0, r.jsx)("div", {
                    className:
                      "mt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#45A29E]",
                    children: ej.demo ? "Демо-оплата прошла успешно" : ej.pending ? "Платёж обрабатывается" : "Заказ оплачен онлайн",
                  }),
                  (0, r.jsxs)("div", {
                    className:
                      "noir-heading mt-1 text-[26px] font-extrabold text-white",
                    children: ["№ ", ej.orderId],
                  }),
                  (0, r.jsxs)("p", {
                    className:
                      "mt-2 text-[13px] leading-relaxed text-[#C5C6C7]",
                    children: [
                      ej.demo ? "Заказ не отправлен, деньги не списаны. Товары остались в корзине. " :
                        ej.pending ? "Дождитесь подтверждения в Telegram. Не оплачивайте заказ повторно. " : "Менеджер свяжется с вами для уточнения деталей. ",
                      "Ваш контакт: ",
                      (0, r.jsx)("span", {
                        className: "font-bold text-white",
                        children: ej.contact,
                      }),
                      "delivery" === ej.deliveryMethod ? ". Доставка: " : ". Самовывоз: ",
                      (0, r.jsx)("span", {
                        className: "font-bold text-[#66FCF1]",
                        children: h(ej.deliveryDate),
                      }),
                      ".",
                    ],
                  }),
                  ej.manager && (0,r.jsx)("a", {
                    href: `https://t.me/${ej.manager.slice(1)}`, target: "_blank", rel: "noopener noreferrer",
                    className: "mt-3 block text-[13px] font-bold text-[#66FCF1]", children: `Написать менеджеру ${ej.manager}`,
                  }),
                  ej.photoFailed && (0,r.jsx)("p",{className:"mt-3 text-[13px]", children:"Фото не отправилось. Передайте его менеджеру при подтверждении заказа."}),
                  (0, r.jsxs)("div", {
                    className:
                      "mt-5 space-y-2 rounded-[18px] border border-[rgba(102,252,241,0.14)] bg-[#0B0C10]/75 p-4 text-left text-[12.5px]",
                    children: [
                      ej.customCakes.map((e, t) => {
                        var s, l;
                        let a =
                            null !=
                            (s = n.tiers.find(
                              (t) => t.id === e.selection.tierId,
                            ))
                              ? s
                              : n.tiers[1],
                          i =
                            null !=
                            (l = n.fillings.find(
                              (t) => t.id === e.selection.fillingId,
                            ))
                              ? l
                              : n.fillings[0];
                        return (0, r.jsxs)(
                          "div",
                          {
                            className: "flex items-start justify-between gap-2",
                            children: [
                              (0, r.jsxs)("span", {
                                className: "text-[#C5C6C7]",
                                children: [
                                  "Авторский торт #",
                                  t + 1,
                                  " (",
                                  a.shortName,
                                  ", ",
                                  i.name,
                                  ")",
                                  e.quantity > 1
                                    ? " \xd7 ".concat(e.quantity)
                                    : "",
                                ],
                              }),
                              (0, r.jsx)("span", {
                                className:
                                  "shrink-0 font-bold tabular-nums text-white",
                                children: c(e.unitPrice * e.quantity),
                              }),
                            ],
                          },
                          e.id,
                        );
                      }),
                      ej.catalogItems.map((e) => {
                        let t = i.find((t) => t.id === e.productId);
                        return t
                          ? (0, r.jsxs)(
                              "div",
                              {
                                className:
                                  "flex items-start justify-between gap-2",
                                children: [
                                  (0, r.jsxs)("span", {
                                    className: "text-[#C5C6C7]",
                                    children: [t.name, " \xd7 ", e.quantity],
                                  }),
                                  (0, r.jsx)("span", {
                                    className:
                                      "shrink-0 font-bold tabular-nums text-white",
                                    children: c(t.price * e.quantity),
                                  }),
                                ],
                              },
                              e.productId,
                            )
                          : null;
                      }),
                      "delivery" === ej.deliveryMethod &&
                        ej.deliveryAddress &&
                        (0, r.jsxs)("div", {
                          className:
                            "border-t border-[rgba(102,252,241,0.1)] pt-2 text-[12px] text-[#C5C6C7]",
                          children: [
                            "Адрес доставки:",
                            " ",
                            (0, r.jsx)("span", {
                              className: "font-semibold text-white",
                              children: ej.deliveryAddress,
                            }),
                          ],
                        }),
                      (0, r.jsxs)("div", {
                        className:
                          "mt-2 flex items-center justify-between border-t border-[rgba(102,252,241,0.14)] pt-3",
                        children: [
                          (0, r.jsx)("span", {
                            className: "font-bold text-white",
                            children: "Итого",
                          }),
                          (0, r.jsx)("span", {
                            className:
                              "text-[18px] font-extrabold tabular-nums text-[#66FCF1]",
                            children: c(ej.totalPrice),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      (ey(null), g());
                    },
                    className:
                      "btn-shimmer mt-5 w-full rounded-2xl bg-[#66FCF1] py-3.5 text-[14px] font-extrabold text-[#0B0C10] shadow-cyber-cta transition-all hover:bg-[#7DFFF6] active:scale-[0.98]",
                    children: "Вернуться на витрину",
                  }),
                ],
              }),
            })
          : 0 === eF
            ? (0, r.jsxs)("div", {
                className: "animate-tab-enter px-4 pb-8 pt-6",
                children: [
                  (0, r.jsxs)("header", {
                    className: "mb-6",
                    children: [
                      (0, r.jsx)("h1", {
                        className:
                          "noir-heading text-[22px] font-extrabold uppercase text-white",
                        children: "Корзина",
                      }),
                      (0, r.jsx)("p", {
                        className: "mt-1 text-[12.5px] text-[#C5C6C7]",
                        children: "Единый заказ из витрины и конструктора",
                      }),
                    ],
                  }),
                  (0, r.jsxs)("div", {
                    className:
                      "rounded-[24px] border border-[rgba(102,252,241,0.14)] bg-[#1F2833] px-6 py-10 text-center shadow-cyber-card",
                    children: [
                      (0, r.jsx)("div", {
                        className:
                          "mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(102,252,241,0.2)] bg-[#0B0C10] text-[#66FCF1]",
                        children: (0, r.jsx)(w.A, { className: "h-7 w-7" }),
                      }),
                      (0, r.jsx)("h2", {
                        className:
                          "noir-heading mt-4 text-[17px] font-bold uppercase text-white",
                        children: "Корзина пока пуста",
                      }),
                      (0, r.jsx)("p", {
                        className:
                          "mx-auto mt-1.5 max-w-[260px] text-[12.5px] leading-relaxed text-[#C5C6C7]",
                        children:
                          "Выберите готовые десерты с витрины или соберите авторский торт в конструкторе",
                      }),
                      (0, r.jsxs)("div", {
                        className: "mt-6 flex flex-col gap-2.5",
                        children: [
                          (0, r.jsxs)("button", {
                            type: "button",
                            onClick: () => {
                              (q(), g());
                            },
                            className:
                              "btn-shimmer flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#66FCF1] text-[14px] font-extrabold text-[#0B0C10] shadow-cyber-cta transition-all active:scale-[0.97]",
                            children: [
                              (0, r.jsx)(F.A, { className: "h-4 w-4" }),
                              (0, r.jsx)("span", {
                                children: "Перейти на витрину",
                              }),
                            ],
                          }),
                          (0, r.jsxs)("button", {
                            type: "button",
                            onClick: () => {
                              (q(), j());
                            },
                            className:
                              "flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#45A29E] bg-transparent text-[13px] font-bold text-[#66FCF1] transition-all hover:bg-[#45A29E]/15 active:scale-[0.97]",
                            children: [
                              (0, r.jsx)(v.A, { className: "h-4 w-4" }),
                              (0, r.jsx)("span", { children: "Собрать торт" }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              })
            : (0, r.jsxs)("div", {
                className: "animate-tab-enter px-4 pb-8 pt-4",
                children: [
                  (0, r.jsxs)("header", {
                    className: "mb-4 flex items-end justify-between gap-2",
                    children: [
                      (0, r.jsxs)("div", {
                        children: [
                          (0, r.jsx)("h1", {
                            className:
                              "noir-heading text-[22px] font-extrabold uppercase text-white",
                            children: "Корзина",
                          }),
                          (0, r.jsxs)("p", {
                            className: "mt-0.5 text-[12.5px] text-[#C5C6C7]",
                            children: [
                              (function (e) {
                                let t = e % 10,
                                  s = e % 100;
                                return 1 === t && 11 !== s
                                  ? "".concat(e, " позиция")
                                  : t >= 2 && t <= 4 && (s < 12 || s > 14)
                                    ? "".concat(e, " позиции")
                                    : "".concat(e, " позиций");
                              })(eF),
                              " на сумму",
                              " ",
                              (0, r.jsx)("span", {
                                className:
                                  "font-bold tabular-nums text-[#66FCF1]",
                                children: c(ev),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, r.jsx)("button", {
                        type: "button",
                        onClick: () => {
                          (q(), b());
                        },
                        className:
                          "rounded-full border border-[rgba(102,252,241,0.2)] bg-[#1F2833] px-3 py-1.5 text-[11.5px] font-semibold text-[#C5C6C7] transition-colors hover:border-[#66FCF1] hover:text-[#66FCF1]",
                        children: "Очистить",
                      }),
                    ],
                  }),
                  t.customCakes.length > 0 &&
                    (0, r.jsxs)("section", {
                      className: "mb-5",
                      "aria-label": "Авторские торты в корзине",
                      children: [
                        (0, r.jsxs)("div", {
                          className: "mb-2.5 flex items-center justify-between",
                          children: [
                            (0, r.jsx)("h2", {
                              className:
                                "noir-heading text-[14px] font-bold uppercase text-white",
                              children: "Авторские торты",
                            }),
                            (0, r.jsx)("span", {
                              className:
                                "text-[11px] font-bold uppercase tracking-wider text-[#45A29E]",
                              children: "На заказ",
                            }),
                          ],
                        }),
                        (0, r.jsx)("div", {
                          className: "space-y-3",
                          children: t.customCakes.map((e) => {
                            var t, s, l;
                            let a =
                                null !=
                                (t = n.tiers.find(
                                  (t) => t.id === e.selection.tierId,
                                ))
                                  ? t
                                  : n.tiers[1],
                              i =
                                null !=
                                (s = n.coatings.find(
                                  (t) => t.id === e.selection.coatingId,
                                ))
                                  ? s
                                  : n.coatings[1],
                              d =
                                null !=
                                (l = n.fillings.find(
                                  (t) => t.id === e.selection.fillingId,
                                ))
                                  ? l
                                  : n.fillings[0],
                              x = n.decors.filter((t) =>
                                e.selection.decorIds.includes(t.id),
                              );
                            return (0, r.jsxs)(
                              "div",
                              {
                                className:
                                  "rounded-[20px] border border-[rgba(102,252,241,0.16)] bg-[#1F2833] p-3.5 shadow-cyber-card",
                                children: [
                                  (0, r.jsxs)("div", {
                                    className: "flex items-start gap-3",
                                    children: [
                                      (0, r.jsx)("div", {
                                        className:
                                          "h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[rgba(102,252,241,0.16)] bg-[#0B0C10] p-0.5",
                                        children: (0, r.jsx)(V, {
                                          selection: e.selection,
                                          previewMode: "outside",
                                          compact: !0,
                                        }),
                                      }),
                                      (0, r.jsxs)("div", {
                                        className: "min-w-0 flex-1",
                                        children: [
                                          (0, r.jsxs)("div", {
                                            className:
                                              "flex items-start justify-between gap-2",
                                            children: [
                                              (0, r.jsxs)("div", {
                                                children: [
                                                  (0, r.jsx)("span", {
                                                    className:
                                                      "text-[10px] font-bold uppercase tracking-[0.08em] text-[#66FCF1]",
                                                    children: "Авторский торт",
                                                  }),
                                                  (0, r.jsxs)("h3", {
                                                    className:
                                                      "text-[14px] font-bold leading-snug text-white",
                                                    children: [
                                                      a.name,
                                                      " \xb7 ",
                                                      a.weight,
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              (0, r.jsxs)("button", {
                                                type: "button",
                                                "aria-label":
                                                  "Редактировать торт",
                                                onClick: () => u(e),
                                                className:
                                                  "inline-flex shrink-0 items-center gap-1 rounded-full border border-[#45A29E]/60 bg-[#0B0C10] px-2.5 py-1 text-[11px] font-bold text-[#66FCF1] transition-colors hover:border-[#66FCF1]",
                                                children: [
                                                  (0, r.jsx)(k.A, {
                                                    className: "h-3 w-3",
                                                  }),
                                                  (0, r.jsx)("span", {
                                                    children: "Изменить",
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, r.jsxs)("div", {
                                            className:
                                              "mt-2 space-y-1 text-[12px] text-[#C5C6C7]",
                                            children: [
                                              (0, r.jsxs)("div", {
                                                children: [
                                                  "Покрытие:",
                                                  " ",
                                                  (0, r.jsx)("span", {
                                                    className:
                                                      "font-semibold text-white",
                                                    children: i.name,
                                                  }),
                                                  " ",
                                                  "\xb7 Начинка:",
                                                  " ",
                                                  (0, r.jsx)("span", {
                                                    className:
                                                      "font-semibold text-white",
                                                    children: d.name,
                                                  }),
                                                ],
                                              }),
                                              (0, r.jsxs)("div", {
                                                children: [
                                                  "Декор:",
                                                  " ",
                                                  (0, r.jsx)("span", {
                                                    className:
                                                      "font-semibold text-white",
                                                    children:
                                                      x.length > 0
                                                        ? x
                                                            .map((e) => e.name)
                                                            .join(", ")
                                                        : "Без доп. декора",
                                                  }),
                                                ],
                                              }),
                                              e.selection.inscription.trim()
                                                .length > 0 &&
                                                (0, r.jsxs)("div", {
                                                  children: [
                                                    "Надпись:",
                                                    " ",
                                                    (0, r.jsxs)("span", {
                                                      className:
                                                        "font-semibold italic text-[#66FCF1]",
                                                      children: [
                                                        "\xab",
                                                        e.selection.inscription.trim(),
                                                        "\xbb",
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, r.jsxs)("div", {
                                    className:
                                      "mt-3 flex items-center justify-between border-t border-[rgba(102,252,241,0.12)] pt-2.5",
                                    children: [
                                      (0, r.jsxs)("div", {
                                        className:
                                          "inline-flex h-8 items-center rounded-full border border-[rgba(102,252,241,0.2)] bg-[#0B0C10] px-1",
                                        children: [
                                          (0, r.jsx)("button", {
                                            type: "button",
                                            "aria-label":
                                              "Уменьшить количество тортов",
                                            onClick: () =>
                                              o(e.id, e.quantity - 1),
                                            className:
                                              "flex h-6 w-6 items-center justify-center rounded-full text-white hover:bg-[#1F2833] active:scale-90",
                                            children:
                                              1 === e.quantity
                                                ? (0, r.jsx)(N.A, {
                                                    className:
                                                      "h-3.5 w-3.5 text-[#66FCF1]",
                                                  })
                                                : (0, r.jsx)(A.A, {
                                                    className: "h-3.5 w-3.5",
                                                  }),
                                          }),
                                          (0, r.jsx)("span", {
                                            className:
                                              "min-w-[22px] text-center text-[12.5px] font-extrabold tabular-nums text-white",
                                            children: e.quantity,
                                          }),
                                          (0, r.jsx)("button", {
                                            type: "button",
                                            "aria-label":
                                              "Увеличить количество тортов",
                                            onClick: () =>
                                              o(e.id, e.quantity + 1),
                                            className:
                                              "flex h-6 w-6 items-center justify-center rounded-full text-[#66FCF1] hover:bg-[#1F2833] active:scale-90",
                                            children: (0, r.jsx)(E.A, {
                                              className: "h-3.5 w-3.5",
                                            }),
                                          }),
                                        ],
                                      }),
                                      (0, r.jsx)("span", {
                                        className:
                                          "text-[16px] font-extrabold tabular-nums text-white",
                                        children: c(e.unitPrice * e.quantity),
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              e.id,
                            );
                          }),
                        }),
                      ],
                    }),
                  t.catalogItems.length > 0 &&
                    (0, r.jsxs)("section", {
                      className: "mb-5",
                      "aria-label": "Готовые позиции с витрины",
                      children: [
                        (0, r.jsxs)("div", {
                          className: "mb-2.5 flex items-center justify-between",
                          children: [
                            (0, r.jsx)("h2", {
                              className:
                                "noir-heading text-[14px] font-bold uppercase text-white",
                              children: "С витрины",
                            }),
                            (0, r.jsx)("span", {
                              className:
                                "text-[11px] font-bold uppercase tracking-wider text-[#45A29E]",
                              children: "Готовые позиции",
                            }),
                          ],
                        }),
                        (0, r.jsx)("div", {
                          className: "space-y-2.5",
                          children: t.catalogItems.map((e) => {
                            let t = i.find((t) => t.id === e.productId);
                            return t
                              ? (0, r.jsxs)(
                                  "div",
                                  {
                                    className:
                                      "flex items-center gap-3 rounded-[18px] border border-[rgba(102,252,241,0.14)] bg-[#1F2833] p-3 shadow-cyber-card",
                                    children: [
                                      (0, r.jsx)("div", {
                                        className:
                                          "relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[rgba(102,252,241,0.14)] bg-[#0B0C10] p-1",
                                        children: (0, r.jsx)(R, {
                                          artwork: t.artwork,
                                          imageUrl: t.imageUrl,
                                        }),
                                      }),
                                      (0, r.jsxs)("div", {
                                        className: "min-w-0 flex-1",
                                        children: [
                                          (0, r.jsx)("h3", {
                                            className:
                                              "truncate text-[13px] font-bold text-white",
                                            children: t.name,
                                          }),
                                          (0, r.jsxs)("div", {
                                            className:
                                              "mt-0.5 text-[11.5px] text-[#C5C6C7]",
                                            children: [
                                              t.weightOrVolume,
                                              " \xb7 ",
                                              c(t.price),
                                            ],
                                          }),
                                          (0, r.jsxs)("div", {
                                            className:
                                              "mt-2 flex items-center justify-between",
                                            children: [
                                              (0, r.jsxs)("div", {
                                                className:
                                                  "inline-flex h-7 items-center rounded-full border border-[rgba(102,252,241,0.2)] bg-[#0B0C10] px-1",
                                                children: [
                                                  (0, r.jsx)("button", {
                                                    type: "button",
                                                    "aria-label":
                                                      "Уменьшить ".concat(
                                                        t.name,
                                                      ),
                                                    onClick: () =>
                                                      f(t.id, e.quantity - 1),
                                                    className:
                                                      "flex h-5 w-5 items-center justify-center rounded-full text-white hover:bg-[#1F2833] active:scale-90",
                                                    children:
                                                      1 === e.quantity
                                                        ? (0, r.jsx)(N.A, {
                                                            className:
                                                              "h-3 w-3 text-[#66FCF1]",
                                                          })
                                                        : (0, r.jsx)(A.A, {
                                                            className:
                                                              "h-3 w-3",
                                                          }),
                                                  }),
                                                  (0, r.jsx)("span", {
                                                    className:
                                                      "min-w-[20px] text-center text-[12px] font-extrabold tabular-nums text-white",
                                                    children: e.quantity,
                                                  }),
                                                  (0, r.jsx)("button", {
                                                    type: "button",
                                                    "aria-label":
                                                      "Увеличить ".concat(
                                                        t.name,
                                                      ),
                                                    onClick: () =>
                                                      f(t.id, e.quantity + 1),
                                                    className:
                                                      "flex h-5 w-5 items-center justify-center rounded-full text-[#66FCF1] hover:bg-[#1F2833] active:scale-90",
                                                    children: (0, r.jsx)(E.A, {
                                                      className: "h-3 w-3",
                                                    }),
                                                  }),
                                                ],
                                              }),
                                              (0, r.jsx)("span", {
                                                className:
                                                  "text-[14.5px] font-extrabold tabular-nums text-white",
                                                children: c(
                                                  t.price * e.quantity,
                                                ),
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  },
                                  e.productId,
                                )
                              : null;
                          }),
                        }),
                      ],
                    }),
                  (0, r.jsxs)("form", {
                    onSubmit: eL,
                    noValidate: !0,
                    className:
                      "space-y-4 rounded-[24px] border border-[rgba(102,252,241,0.16)] bg-[#1F2833] p-4 shadow-cyber-card",
                    children: [
                      (0, r.jsxs)("div", {
                        className:
                          "border-b border-[rgba(102,252,241,0.12)] pb-3",
                        children: [
                          (0, r.jsx)("h2", {
                            className:
                              "noir-heading text-[15px] font-extrabold uppercase text-white",
                            children: "Оформление заказа",
                          }),
                          (0, r.jsx)("p", {
                            className: "mt-0.5 text-[12px] text-[#C5C6C7]",
                            children:
                              custom ? "Выберите способ и дату получения, укажите контакты" : "Выберите способ получения и укажите контакты",
                          }),
                        ],
                      }),
                      (0, r.jsxs)("div", {
                        "aria-hidden": "true",
                        className:
                          "pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0",
                        children: [
                          (0, r.jsx)("label", {
                            htmlFor: "website_url",
                            children: "Website",
                          }),
                          (0, r.jsx)("input", {
                            id: "website_url",
                            name: "website_url",
                            type: "text",
                            tabIndex: -1,
                            autoComplete: "off",
                            value: eh,
                            onChange: (e) => eu(e.target.value),
                          }),
                        ],
                      }),
                      (0, r.jsxs)("div", {
                        children: [
                          (0, r.jsx)("span", {
                            className:
                              "mb-1.5 block text-[12px] font-bold text-white",
                            children: "Способ получения",
                          }),
                          (0, r.jsxs)("div", {
                            className:
                              "grid grid-cols-2 gap-1.5 rounded-2xl border border-[rgba(102,252,241,0.16)] bg-[#0B0C10] p-1",
                            role: "tablist",
                            "aria-label": "Способ получения заказа",
                            children: [
                              (0, r.jsxs)("button", {
                                type: "button",
                                role: "tab",
                                "aria-selected": "delivery" === K,
                                onClick: () => {
                                  (q(), J("delivery"));
                                },
                                className:
                                  "flex h-9 items-center justify-center gap-1.5 rounded-xl text-[12.5px] font-bold transition-all duration-200 ".concat(
                                    "delivery" === K
                                      ? "bg-[#66FCF1] text-[#0B0C10] shadow-sm"
                                      : "text-[#C5C6C7] hover:text-white",
                                  ),
                                children: [
                                  (0, r.jsx)(D.A, {
                                    className: "h-3.5 w-3.5 shrink-0",
                                  }),
                                  (0, r.jsx)("span", { children: custom ? "Доставка" : "Доставка сегодня" }),
                                ],
                              }),
                              (0, r.jsxs)("button", {
                                type: "button",
                                role: "tab",
                                "aria-selected": "pickup" === K,
                                onClick: () => {
                                  (q(), J("pickup"));
                                },
                                className:
                                  "flex h-9 items-center justify-center gap-1.5 rounded-xl text-[12.5px] font-bold transition-all duration-200 ".concat(
                                    "pickup" === K
                                      ? "bg-[#66FCF1] text-[#0B0C10] shadow-sm"
                                      : "text-[#C5C6C7] hover:text-white",
                                  ),
                                children: [
                                  (0, r.jsx)(B.A, {
                                    className: "h-3.5 w-3.5 shrink-0",
                                  }),
                                  (0, r.jsx)("span", { children: custom ? "Самовывоз" : "Самовывоз сегодня" }),
                                ],
                              }),
                            ],
                          }),
                          "delivery" === K
                            ? (0, r.jsxs)("div", {
                                className: "mt-2.5",
                                children: [
                                  (0, r.jsx)("label", {
                                    htmlFor: "order-delivery-address",
                                    className:
                                      "mb-1.5 block text-[12px] font-semibold text-[#C5C6C7]",
                                    children: "Адрес доставки",
                                  }),
                                  (0, r.jsxs)("div", {
                                    className: "relative flex items-center",
                                    children: [
                                      (0, r.jsx)(L.A, {
                                        className:
                                          "pointer-events-none absolute left-3.5 h-4 w-4 text-[#45A29E]",
                                      }),
                                      (0, r.jsx)("input", {
                                        id: "order-delivery-address",
                                        type: "text",
                                        required: !0,
                                        maxLength: 220,
                                        enterKeyHint: "done",
                                        onKeyDown: eE,
                                        value: X,
                                        onChange: (e) => $(e.target.value),
                                        placeholder:
                                          "Улица, дом, подъезд, квартира",
                                        className:
                                          "w-full rounded-xl border border-[rgba(102,252,241,0.18)] bg-[#0B0C10] py-2.5 pl-10 pr-3.5 text-[13.5px] text-white placeholder:text-[#C5C6C7]/50 focus:border-[#66FCF1] focus:outline-none",
                                      }),
                                    ],
                                  }),
                                ],
                              })
                            : (0, r.jsxs)("div", {
                                className:
                                  "mt-2.5 flex items-start gap-2 rounded-xl border border-[#45A29E]/40 bg-[#0B0C10]/65 px-3 py-2.5 text-[12px] text-[#C5C6C7]",
                                children: [
                                  (0, r.jsx)(B.A, {
                                    className:
                                      "mt-0.5 h-4 w-4 shrink-0 text-[#66FCF1]",
                                  }),
                                  (0, r.jsxs)("span", {
                                    children: [
                                      "Самовывоз: г. ",
                                      n.legal.city,
                                      " \xb7 точный адрес ателье и время готовности подтвердит менеджер",
                                    ],
                                  }),
                                ],
                              }),
                        ],
                      }),
                      (0, r.jsxs)("div", {
                        children: [
                          (0, r.jsx)("label", {
                            htmlFor: "order-customer-name",
                            className:
                              "mb-1.5 block text-[12px] font-bold text-white",
                            children: "Ваше имя",
                          }),
                          (0, r.jsx)("input", {
                            id: "order-customer-name",
                            type: "text",
                            required: !0,
                            minLength: n.limits.nameMinLength,
                            maxLength: n.limits.nameMaxLength,
                            enterKeyHint: "done",
                            onKeyDown: eE,
                            value: Z,
                            onChange: (e) => _(e.target.value),
                            placeholder: "Как к вам обращаться?",
                            className:
                              "w-full rounded-xl border border-[rgba(102,252,241,0.18)] bg-[#0B0C10] px-3.5 py-2.5 text-[13.5px] text-white placeholder:text-[#C5C6C7]/50 focus:border-[#66FCF1] focus:outline-none",
                          }),
                        ],
                      }),
                      (0, r.jsxs)("div", {
                        children: [
                          (0, r.jsx)("label", {
                            htmlFor: "order-contact",
                            className:
                              "mb-1.5 block text-[12px] font-bold text-white",
                            children: "Телефон или имя пользователя в Telegram или WhatsApp",
                          }),
                          (0, r.jsx)("input", {
                            id: "order-contact",
                            type: "text",
                            required: !0,
                            maxLength: n.limits.contactMaxLength,
                            enterKeyHint: "done",
                            onKeyDown: eE,
                            value: G,
                            onChange: (e) => U(e.target.value),
                            placeholder: "+7… или @имя",
                            className:
                              "w-full rounded-xl border border-[rgba(102,252,241,0.18)] bg-[#0B0C10] px-3.5 py-2.5 text-[13.5px] text-white placeholder:text-[#C5C6C7]/50 focus:border-[#66FCF1] focus:outline-none",
                          }),
                        ],
                      }),
                      custom && (0, r.jsxs)("div", {
                        children: [
                          (0, r.jsxs)("label", {
                            htmlFor: "order-delivery-date",
                            className:
                              "mb-1.5 block text-[12px] font-bold text-white",
                            children: [
                              "Дата ",
                              "delivery" === K ? "доставки" : "самовывоза",
                            ],
                          }),
                          (0,r.jsx)("p", {className:"mb-2 text-[12px] text-[#66FCF1]", children: mixed
                            ? "Весь заказ, включая десерты с витрины, будет готов в день выдачи торта. Чтобы получить десерты сегодня, оформите их отдельно."
                            : "На изготовление торта нужно не менее двух дней."}),
                          (0, r.jsx)("div", {
                            className: "mb-2 grid grid-cols-2 gap-2",
                            children: [
                              { id: "day-after", label: "Послезавтра" },
                              { id: "custom", label: "Выбрать дату" },
                            ].map((e) => {
                              let t = selectedDate && (selectedDate === minimum ? "day-after" : "custom") === e.id;
                              return (0, r.jsx)(
                                "button",
                                {
                                  type: "button",
                                  onClick: () =>
                                    ((e) => {
                                      q(); eg(null);
                                      if ("day-after" === e) setSelectedDate(minimum);
                                      else {
                                        var t, s, r;
                                        try {
                                          null == (r = ew.current) ||
                                            null == (s = r.showPicker) ||
                                            s.call(r);
                                        } catch (e) {}
                                        null == (t = ew.current) || t.focus();
                                      }
                                    })(e.id),
                                  className:
                                    "rounded-xl px-2 py-2 text-[11.5px] font-bold transition-all active:scale-[0.97] ".concat(
                                      t
                                        ? "bg-[#66FCF1] text-[#0B0C10]"
                                        : "border border-[rgba(102,252,241,0.16)] bg-[#0B0C10] text-[#C5C6C7] hover:border-[#45A29E] hover:text-white",
                                    ),
                                  children: e.label,
                                },
                                e.id,
                              );
                            }),
                          }),
                          (0, r.jsxs)("div", {
                            className: "relative",
                            children: [
                              (0, r.jsx)("input", {
                                ref: ew,
                                id: "order-delivery-date",
                                type: "date",
                                required: !0,
                                min: minimum,
                                value: selectedDate,
                                onChange: (event) => {
                                  setSelectedDate(event.target.value);
                                  eg(event.target.value && event.target.value < minimum ? "Выберите дату не раньше " + h(minimum) + "." : null);
                                },
                                className:
                                  "w-full rounded-xl border border-[rgba(102,252,241,0.18)] bg-[#0B0C10] px-3.5 py-2.5 pr-10 text-[13.5px] text-white focus:border-[#66FCF1] focus:outline-none",
                              }),
                              (0, r.jsx)(M.A, {
                                className:
                                  "pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#45A29E]",
                              }),
                            ],
                          }),

                        ],
                      }),
                      (0, r.jsxs)("div", {
                        children: [
                          (0, r.jsx)("label", {
                            htmlFor: "order-comment",
                            className:
                              "mb-1.5 block text-[12px] font-bold text-white",
                            children:
                              "Комментарий, аллергии или ссылка на референс",
                          }),
                          (0, r.jsx)("textarea", {
                            id: "order-comment",
                            rows: 2,
                            maxLength: n.limits.commentMaxLength,
                            enterKeyHint: "done",
                            onKeyDown: (e) => {
                              "Enter" !== e.key ||
                                e.shiftKey ||
                                (e.preventDefault(), e.currentTarget.blur());
                            },
                            value: ea,
                            onChange: (e) => ei(e.target.value),
                            placeholder:
                              "Пожелания к заказу, аллергии (орехи, лактоза) или время",
                            className:
                              "w-full resize-none rounded-xl border border-[rgba(102,252,241,0.18)] bg-[#0B0C10] px-3.5 py-2.5 text-[13.5px] text-white placeholder:text-[#C5C6C7]/50 focus:border-[#66FCF1] focus:outline-none",
                          }),
                          (0, r.jsxs)("div", {
                            className: "mt-2",
                            children: [
                              (0, r.jsx)("input", {
                                ref: eC,
                                type: "file",
                                accept: "image/*",
                                onChange: eD,
                                className: "hidden",
                              }),
                              eo
                                ? (0, r.jsxs)("div", {
                                    className:
                                      "flex items-center justify-between gap-3 rounded-xl border border-[rgba(102,252,241,0.18)] bg-[#0B0C10] p-2",
                                    children: [
                                      (0, r.jsxs)("div", {
                                        className:
                                          "flex min-w-0 items-center gap-2.5",
                                        children: [
                                          (0, r.jsx)("img", {
                                            src: eo,
                                            alt: "Превью референса",
                                            className:
                                              "h-11 w-11 shrink-0 rounded-lg object-cover",
                                          }),
                                          (0, r.jsxs)("div", {
                                            className: "min-w-0",
                                            children: [
                                              (0, r.jsx)("div", {
                                                className:
                                                  "truncate text-[12px] font-semibold text-white",
                                                children: en,
                                              }),
                                              (0, r.jsx)("div", {
                                                className:
                                                  "text-[11px] text-[#45A29E]",
                                                children:
                                                  "Фото-референс прикреплено",
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, r.jsx)("button", {
                                        type: "button",
                                        onClick: eB,
                                        "aria-label": "Удалить фото",
                                        className:
                                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#C5C6C7] hover:bg-[#1F2833] hover:text-[#66FCF1]",
                                        children: (0, r.jsx)(N.A, {
                                          className: "h-4 w-4",
                                        }),
                                      }),
                                    ],
                                  })
                                : (0, r.jsxs)("button", {
                                    type: "button",
                                    onClick: () => {
                                      var e;
                                      return null == (e = eC.current)
                                        ? void 0
                                        : e.click();
                                    },
                                    className:
                                      "inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#45A29E]/60 bg-[#0B0C10] px-3 py-2 text-[12px] font-semibold text-[#C5C6C7] transition-colors hover:border-[#66FCF1] hover:text-[#66FCF1]",
                                    children: [
                                      (0, r.jsx)(H.A, {
                                        className: "h-4 w-4 text-[#45A29E]",
                                      }),
                                      (0, r.jsx)("span", {
                                        children:
                                          t.customCakes.length > 0
                                            ? "Прикрепить фото-референс к торту"
                                            : "Прикрепить фото-референс",
                                      }),
                                    ],
                                  }),
                            ],
                          }),
                        ],
                      }),
                      (0, r.jsxs)("div", {
                        className: "flex items-start gap-2.5 pt-1",
                        children: [
                          (0, r.jsx)("button", {
                            type: "button",
                            role: "checkbox",
                            "aria-checked": ex,
                            onClick: () => {
                              (q(), ep((e) => !e));
                            },
                            className:
                              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ".concat(
                                ex
                                  ? "border-[#66FCF1] bg-[#66FCF1] text-[#0B0C10]"
                                  : "border-[#45A29E]/60 bg-[#0B0C10]",
                              ),
                            children:
                              ex &&
                              (0, r.jsx)(S.A, {
                                className: "h-3.5 w-3.5 stroke-[2.75]",
                              }),
                          }),
                          (0, r.jsxs)("span", {
                            className:
                              "text-[12px] leading-snug text-[#C5C6C7]",
                            children: [
                              "Согласен на обработку",
                              " ",
                              (0, r.jsx)("button", {
                                type: "button",
                                onClick: () => O("privacy"),
                                className:
                                  "font-semibold text-[#66FCF1] underline decoration-[#45A29E] underline-offset-2",
                                children: "персональных данных",
                              }),
                              " ",
                              "и принимаю",
                              " ",
                              (0, r.jsx)("button", {
                                type: "button",
                                onClick: () => O("offer"),
                                className:
                                  "font-semibold text-[#66FCF1] underline decoration-[#45A29E] underline-offset-2",
                                children: "условия оферты",
                              }),
                            ],
                          }),
                        ],
                      }),
                      eb &&
                        (0, r.jsx)("div", {
                          role: "alert",
                          className:
                            "rounded-xl border border-rose-500/45 bg-rose-950/50 px-3.5 py-2.5 text-[12.5px] font-semibold text-rose-200",
                          children: eb,
                        }),
                      (0, r.jsxs)("div", {
                        className:
                          "border-t border-[rgba(102,252,241,0.12)] pt-3",
                        children: [
                          (0, r.jsxs)("div", {
                            className: "mb-3 flex items-center justify-between",
                            children: [
                              (0, r.jsx)("span", {
                                className:
                                  "text-[13px] font-semibold text-[#C5C6C7]",
                                children: "Итого к оплате",
                              }),
                              (0, r.jsx)("span", {
                                className:
                                  "text-[21px] font-extrabold tabular-nums text-white",
                                children: c(ev),
                              }),
                            ],
                          }),
                          (0,r.jsxs)("dialog", {
                            ref: paymentDialog, "aria-labelledby": "demo-title",
                            className: "animate-modal-pop rounded-[24px] border border-[rgba(102,252,241,0.22)] bg-[#1F2833] p-5 text-center text-white shadow-cyber-card",
                            style: {margin:"auto", width:"min(400px, 92vw)", backgroundColor:"rgba(24,34,45,.96)", backdropFilter:"blur(18px)", boxShadow:"0 0 0 100vmax #030609b8, 0 12px 48px #0009"},
                            children: [
                              (0,r.jsx)("h2", {id:"demo-title", className:"noir-heading text-[21px] font-extrabold", children:"Демо-оплата картой / СБП"}),
                              (0,r.jsx)("div", {className:"mt-3 text-[26px] font-extrabold text-[#66FCF1]", children:c(ev)}),
                              (0,r.jsx)("p", {className:"mt-3 text-[13px] leading-relaxed text-[#C5C6C7]", children:"Деньги не спишутся, заказ не отправится. Для реальной оплаты владелец кондитерской подключает эквайринг ЮKassa, Т-Банка или bePaid к своему счёту."}),
                              (0,r.jsx)("button", {type:"button", className:"btn-shimmer mt-5 w-full rounded-2xl bg-[#66FCF1] px-4 py-3 text-[14px] font-extrabold text-[#0B0C10] shadow-cyber-cta", onClick:()=>paymentDialog.current.close('simulate'), children:"Симулировать успешную оплату"}),
                              (0,r.jsx)("button", {type:"button", className:"mt-3 w-full py-2 text-[13px] text-[#C5C6C7]", onClick:()=>paymentDialog.current.close(), children:"Вернуться к заказу"}),
                            ],
                          }),
                          demo && (0, r.jsx)("p", {
                            role: "status",
                            className: "mb-3 text-[12px] text-[#66FCF1]",
                            children: "Демонстрационный режим: заказ не будет отправлен в кондитерскую. Используйте вымышленные контактные данные.",
                          }),
                          (0, r.jsx)("button", {
                            type: "submit",
                            disabled: em,
                            className:
                              "btn-shimmer flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#66FCF1] px-4 text-[14px] font-extrabold text-[#0B0C10] shadow-cyber-cta transition-all hover:bg-[#7DFFF6] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-70",
                            children: em
                              ? (0, r.jsxs)(r.Fragment, {
                                  children: [
                                    (0, r.jsx)(W.A, {
                                      className: "h-4 w-4 animate-spin",
                                    }),
                                    (0, r.jsx)("span", {
                                      children: demo ? "Проверяем заказ…" : "Отправляем заказ…",
                                    }),
                                  ],
                                })
                              : (0, r.jsxs)(r.Fragment, {
                                  children: [
                                    (0, r.jsxs)("span", {
                                      className: "tabular-nums",
                                      children: [
                                        demo ? "Демо-оплата · " : "Оплатить · ",
                                        c(ev),
                                      ],
                                    }),
                                    (0, r.jsx)(T.A, {
                                      className: "h-4 w-4 shrink-0",
                                    }),
                                  ],
                                }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              });
      }
      var K = s(9624),
        J = s(7828),
        X = s(9397),
        $ = s(2987),
        Y = s(6154),
        ee = s(9774),
        et = s(968),
        es = s(8854),
        er = s(583),
        el = s(5229);
      function ea(e) {
        let { title: t, stepNumber: s } = e;
        return (0, r.jsxs)("div", {
          className: "mb-3 flex items-baseline justify-between",
          children: [
            (0, r.jsx)("h2", {
              className:
                "noir-heading text-[14.5px] font-bold uppercase text-white",
              children: t,
            }),
            (0, r.jsx)("span", {
              className:
                "text-[12px] font-bold tracking-[0.08em] tabular-nums text-[#45A29E]",
              children: s,
            }),
          ],
        });
      }
      function ei(e) {
        let { icon: t } = e;
        switch (t) {
          case "cherry":
            return (0, r.jsx)(ee.A, { className: "h-4 w-4" });
          case "droplets":
            return (0, r.jsx)(et.A, { className: "h-4 w-4" });
          case "sparkles":
            return (0, r.jsx)(F.A, { className: "h-4 w-4" });
          case "crown":
            return (0, r.jsx)(es.A, { className: "h-4 w-4" });
        }
      }
      function en(e) {
        let {
            selection: t,
            onSelectTier: s,
            onSelectCoating: a,
            onSelectFilling: i,
            onToggleDecor: o,
            onChangeInscription: d,
            onInscriptionFocusChange: x,
          } = e,
          p = n.limits.inscriptionMaxLength,
          h = (0, l.useRef)(null);
        return (0, r.jsxs)("div", {
          className: "space-y-6",
          children: [
            (0, r.jsxs)("section", {
              "aria-label": "Размер и ярусы",
              children: [
                (0, r.jsx)(ea, { title: "Размер и ярусы", stepNumber: "01" }),
                (0, r.jsx)("div", {
                  className: "grid grid-cols-3 gap-2.5",
                  children: n.tiers.map((e) => {
                    let l = t.tierId === e.id;
                    return (0, r.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: () => s(e.id),
                        "aria-pressed": l,
                        className:
                          "flex flex-col items-center justify-center rounded-[18px] px-2 py-3 text-center transition-all duration-200 active:scale-[0.97] ".concat(
                            l
                              ? "border-[1.5px] border-[#66FCF1] bg-[#1F2833] shadow-cyber-selected"
                              : "border border-[rgba(102,252,241,0.14)] bg-[#1F2833] shadow-cyber-card hover:border-[#45A29E]",
                          ),
                        children: [
                          (0, r.jsxs)("span", {
                            className:
                              "text-[12px] font-semibold leading-tight text-white",
                            children: [
                              e.shortName,
                              " ",
                              (0, r.jsx)("span", {
                                className: "font-medium text-[#C5C6C7]",
                                children: e.weight,
                              }),
                            ],
                          }),
                          (0, r.jsx)("span", {
                            className:
                              "mt-1 text-[13px] font-bold tabular-nums ".concat(
                                l ? "text-[#66FCF1]" : "text-[#C5C6C7]",
                              ),
                            children: c(e.price),
                          }),
                        ],
                      },
                      e.id,
                    );
                  }),
                }),
              ],
            }),
            (0, r.jsxs)("section", {
              "aria-label": "Цвет покрытия",
              children: [
                (0, r.jsx)(ea, { title: "Цвет покрытия", stepNumber: "02" }),
                (0, r.jsx)("div", {
                  className:
                    "grid grid-cols-5 gap-1.5 rounded-[20px] border border-[rgba(102,252,241,0.14)] bg-[#1F2833] px-2.5 py-3.5 shadow-cyber-card",
                  children: n.coatings.map((e) => {
                    let s = t.coatingId === e.id;
                    return (0, r.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: () => a(e.id),
                        "aria-pressed": s,
                        className:
                          "group flex flex-col items-center gap-2 py-0.5 focus:outline-none",
                        children: [
                          (0, r.jsx)("span", {
                            className:
                              "relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-200 group-active:scale-95 ".concat(
                                s
                                  ? "ring-2 ring-[#66FCF1] ring-offset-2 ring-offset-[#1F2833]"
                                  : "ring-1 ring-white/20",
                              ),
                            style: { backgroundColor: e.hex },
                            children:
                              s &&
                              (0, r.jsx)(S.A, {
                                className:
                                  "animate-check-pop h-4 w-4 stroke-[2.75] ".concat(
                                    e.isDark ? "text-white" : "text-[#0B0C10]",
                                  ),
                              }),
                          }),
                          (0, r.jsx)("span", {
                            className:
                              "text-center text-[11px] leading-tight transition-colors ".concat(
                                s
                                  ? "font-bold text-[#66FCF1]"
                                  : "font-medium text-[#C5C6C7]",
                              ),
                            children: e.shortName,
                          }),
                        ],
                      },
                      e.id,
                    );
                  }),
                }),
              ],
            }),
            (0, r.jsxs)("section", {
              "aria-label": "Начинка",
              children: [
                (0, r.jsx)(ea, { title: "Начинка", stepNumber: "03" }),
                (0, r.jsx)("div", {
                  className: "grid grid-cols-2 gap-2.5",
                  children: n.fillings.map((e) => {
                    let s = t.fillingId === e.id;
                    return (0, r.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: () => i(e.id),
                        "aria-pressed": s,
                        className:
                          "flex min-h-[66px] items-center justify-between gap-2 rounded-[18px] px-3.5 py-3 text-left transition-all duration-200 active:scale-[0.97] ".concat(
                            s
                              ? "border-[1.5px] border-[#66FCF1] bg-[#1F2833] shadow-cyber-selected"
                              : "border border-[rgba(102,252,241,0.14)] bg-[#1F2833] shadow-cyber-card hover:border-[#45A29E]",
                          ),
                        children: [
                          (0, r.jsxs)("div", {
                            className: "flex min-w-0 items-center gap-2.5",
                            children: [
                              (0, r.jsx)("span", {
                                className:
                                  "h-3 w-3 shrink-0 rounded-full ring-1 ring-white/25",
                                style: { backgroundColor: e.dotHex },
                              }),
                              (0, r.jsxs)("div", {
                                className: "min-w-0",
                                children: [
                                  (0, r.jsx)("div", {
                                    className:
                                      "truncate text-[12.5px] font-semibold leading-snug ".concat(
                                        s ? "text-[#66FCF1]" : "text-white",
                                      ),
                                    children: e.name,
                                  }),
                                  e.price > 0
                                    ? (0, r.jsxs)("div", {
                                        className:
                                          "mt-0.5 text-[11.5px] font-semibold tabular-nums ".concat(
                                            s ? "text-white" : "text-[#C5C6C7]",
                                          ),
                                        children: ["+", c(e.price)],
                                      })
                                    : (0, r.jsx)("div", {
                                        className:
                                          "mt-0.5 text-[11.5px] font-medium text-[#45A29E]",
                                        children: "В базе",
                                      }),
                                ],
                              }),
                            ],
                          }),
                          s &&
                            (0, r.jsx)(S.A, {
                              className:
                                "animate-check-pop h-4 w-4 shrink-0 text-[#66FCF1]",
                            }),
                        ],
                      },
                      e.id,
                    );
                  }),
                }),
              ],
            }),
            (0, r.jsxs)("section", {
              "aria-label": "Декор",
              children: [
                (0, r.jsx)(ea, { title: "Декор", stepNumber: "04" }),
                (0, r.jsx)("div", {
                  className: "grid grid-cols-2 gap-2.5",
                  children: n.decors.map((e) => {
                    let s = t.decorIds.includes(e.id);
                    return (0, r.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: () => o(e.id),
                        "aria-pressed": s,
                        className:
                          "flex min-h-[64px] items-center justify-between gap-2 rounded-[18px] px-3 py-3 text-left transition-all duration-200 active:scale-[0.97] ".concat(
                            s
                              ? "border-[1.5px] border-[#66FCF1] bg-[#1F2833] shadow-cyber-selected"
                              : "border border-[rgba(102,252,241,0.14)] bg-[#1F2833] shadow-cyber-card hover:border-[#45A29E]",
                          ),
                        children: [
                          (0, r.jsxs)("div", {
                            className: "flex min-w-0 items-center gap-2",
                            children: [
                              (0, r.jsx)("span", {
                                className:
                                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ".concat(
                                    s
                                      ? "bg-[#66FCF1] text-[#0B0C10]"
                                      : "bg-[#0B0C10]/65 text-[#45A29E]",
                                  ),
                                children: (0, r.jsx)(ei, { icon: e.icon }),
                              }),
                              (0, r.jsxs)("div", {
                                className: "min-w-0",
                                children: [
                                  (0, r.jsx)("div", {
                                    className:
                                      "text-[12px] font-semibold leading-tight ".concat(
                                        s ? "text-[#66FCF1]" : "text-white",
                                      ),
                                    children: e.name,
                                  }),
                                  (0, r.jsxs)("div", {
                                    className:
                                      "mt-0.5 text-[11.5px] font-semibold tabular-nums ".concat(
                                        s ? "text-white" : "text-[#C5C6C7]",
                                      ),
                                    children: ["+", c(e.price)],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, r.jsx)("span", {
                            className:
                              "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ".concat(
                                s
                                  ? "border-[#66FCF1] bg-[#66FCF1] text-[#0B0C10]"
                                  : "border-[#45A29E]/50 bg-[#0B0C10]/50",
                              ),
                            children:
                              s &&
                              (0, r.jsx)(S.A, {
                                className:
                                  "animate-check-pop h-3.5 w-3.5 stroke-[2.75]",
                              }),
                          }),
                        ],
                      },
                      e.id,
                    );
                  }),
                }),
              ],
            }),
            (0, r.jsxs)("section", {
              "aria-label": "Надпись на торте",
              children: [
                (0, r.jsx)(ea, { title: "Надпись на торте", stepNumber: "05" }),
                (0, r.jsxs)("div", {
                  className:
                    "rounded-[20px] border border-[rgba(102,252,241,0.14)] bg-[#1F2833] p-3.5 shadow-cyber-card",
                  children: [
                    (0, r.jsxs)("div", {
                      className: "relative flex items-center",
                      children: [
                        (0, r.jsx)(er.A, {
                          className:
                            "pointer-events-none absolute left-3.5 h-4 w-4 text-[#45A29E]",
                        }),
                        (0, r.jsx)("input", {
                          ref: h,
                          type: "text",
                          value: t.inscription,
                          maxLength: p,
                          enterKeyHint: "done",
                          onFocus: () => {
                            null == x || x(!0);
                            let e = () => {
                              var e;
                              null == (e = h.current) ||
                                e.scrollIntoView({
                                  behavior: "smooth",
                                  block: "center",
                                });
                            };
                            (e(), window.setTimeout(e, 200));
                          },
                          onBlur: () => {
                            null == x || x(!1);
                          },
                          onKeyDown: (e) => {
                            "Enter" === e.key &&
                              (e.preventDefault(), e.currentTarget.blur());
                          },
                          onChange: (e) => d(e.target.value.slice(0, p)),
                          placeholder: "Например: С Днём Рождения!",
                          className:
                            "w-full rounded-xl border border-[rgba(102,252,241,0.18)] bg-[#0B0C10] py-2.5 pl-10 pr-9 text-[14px] text-white placeholder:text-[#C5C6C7]/55 focus:border-[#66FCF1] focus:outline-none",
                        }),
                        t.inscription.length > 0 &&
                          (0, r.jsx)("button", {
                            type: "button",
                            onClick: () => d(""),
                            "aria-label": "Очистить надпись",
                            className:
                              "absolute right-2.5 flex h-6 w-6 items-center justify-center rounded-full text-[#C5C6C7] hover:bg-[#1F2833] hover:text-white",
                            children: (0, r.jsx)(el.A, {
                              className: "h-3.5 w-3.5",
                            }),
                          }),
                      ],
                    }),
                    (0, r.jsxs)("div", {
                      className:
                        "mt-2 flex items-center justify-between text-[11.5px] text-[#C5C6C7]",
                      children: [
                        (0, r.jsx)("span", {
                          children: "Видна в реальном времени на торте сверху",
                        }),
                        (0, r.jsxs)("span", {
                          className:
                            "font-semibold tabular-nums text-[#66FCF1]",
                          children: [t.inscription.length, "/", p],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
      function ec(e) {
        let { value: t, bumpKey: s } = e,
          [a, i] = (0, l.useState)(t),
          n = (0, l.useRef)(t);
        return (
          (0, l.useEffect)(() => {
            let e = n.current;
            if (e === t) return;
            let s = 0,
              r = performance.now(),
              l = (a) => {
                let c = Math.min(1, (a - r) / 260),
                  o = Math.round(e + (t - e) * (1 - Math.pow(1 - c, 3)));
                ((n.current = o),
                  i(o),
                  c < 1 && (s = requestAnimationFrame(l)));
              };
            return (
              (s = requestAnimationFrame(l)),
              () => cancelAnimationFrame(s)
            );
          }, [t]),
          (0, r.jsx)(
            "span",
            {
              className:
                "animate-price-bump text-[20px] font-extrabold leading-none tracking-tight tabular-nums text-white",
              children: c(a),
            },
            s,
          )
        );
      }
      function eo(e) {
        var t, s;
        let {
            selection: a,
            previewMode: i,
            isEditing: d,
            onChangeSelection: x,
            onChangePreviewMode: p,
            onAddToCart: h,
            onQuickOrder: u,
            onCancelEdit: m,
            onGoToCart: f,
            onOpenLegal: b,
            onLightHaptic: g,
          } = e,
          [j, y] = (0, l.useState)(0),
          [C, F] = (0, l.useState)(!1),
          [v, k] = (0, l.useState)(!1),
          [N, A] = (0, l.useState)(!1),
          E = (0, l.useRef)(null);
        ((0, l.useEffect)(() => {
          let e = () => {
            let e = window.scrollY;
            k((t) => (!t && e > 48) || ((!t || !(e < 14)) && t));
          };
          return (
            window.addEventListener("scroll", e, { passive: !0 }),
            () => window.removeEventListener("scroll", e)
          );
        }, []),
          (0, l.useEffect)(
            () => () => {
              E.current && window.clearTimeout(E.current);
            },
            [],
          ));
        let D =
            null != (t = n.tiers.find((e) => e.id === a.tierId))
              ? t
              : n.tiers[1],
          B =
            null != (s = n.fillings.find((e) => e.id === a.fillingId))
              ? s
              : n.fillings[0],
          L = o(a),
          M = () => y((e) => e + 1);
        return (0, r.jsxs)("div", {
          className: "animate-tab-enter pb-4",
          children: [
            (0, r.jsx)("div", {
              className:
                "sticky top-0 z-30 bg-[#0B0C10]/90 px-3.5 pb-2 pt-2 backdrop-blur-xl",
              children: (0, r.jsxs)("div", {
                className:
                  "cake-stage-backdrop relative flex w-full flex-col overflow-hidden rounded-[22px] border border-[rgba(102,252,241,0.16)] bg-gradient-to-b from-[#161D26] via-[#10151C] to-[#0B0C10] shadow-cyber-stage transition-[height] duration-300 ease-out ".concat(
                    v ? "h-[128px]" : "h-[244px]",
                  ),
                children: [
                  (0, r.jsx)("div", {
                    "aria-hidden": "true",
                    className:
                      "cake-spotlight pointer-events-none absolute inset-0",
                    style: {
                      background:
                        "radial-gradient(circle at 50% 50%, rgba(102, 252, 241, 0.14) 0%, rgba(11, 12, 16, 0) 70%)",
                    },
                  }),
                  (0, r.jsxs)("div", {
                    className:
                      "relative z-10 flex items-center justify-between gap-2 px-3 ".concat(
                        v ? "pt-2" : "pt-2.5",
                      ),
                    children: [
                      v
                        ? (0, r.jsxs)("div", {
                            className:
                              "cyber-pill flex min-w-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold text-white",
                            children: [
                              (0, r.jsx)(K.A, {
                                className: "h-3 w-3 shrink-0 text-[#66FCF1]",
                              }),
                              (0, r.jsxs)("span", {
                                className: "truncate",
                                children: [D.shortName, " \xb7 ", D.weight],
                              }),
                            ],
                          })
                        : (0, r.jsxs)("div", {
                            className:
                              "cyber-pill flex min-w-0 max-w-[58%] items-center gap-2 rounded-full px-2.5 py-1 shadow-sm",
                            children: [
                              (0, r.jsx)("span", {
                                className:
                                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#66FCF1]/15 text-[#66FCF1]",
                                children: (0, r.jsx)(K.A, {
                                  className: "h-3 w-3",
                                }),
                              }),
                              (0, r.jsx)("div", {
                                className: "min-w-0",
                                children: (0, r.jsx)("div", {
                                  className:
                                    "noir-heading truncate text-[10.5px] font-bold uppercase leading-tight text-white",
                                  children: d ? "Редактор" : n.brand.name,
                                }),
                              }),
                            ],
                          }),
                      (0, r.jsxs)("div", {
                        className:
                          "cyber-pill inline-flex shrink-0 items-center rounded-full p-0.5 shadow-sm",
                        role: "tablist",
                        "aria-label": "Режим просмотра торта",
                        children: [
                          (0, r.jsxs)("button", {
                            type: "button",
                            role: "tab",
                            "aria-selected": "outside" === i,
                            onClick: () => {
                              (g(), p("outside"));
                            },
                            className:
                              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-bold transition-all duration-200 ".concat(
                                "outside" === i
                                  ? "bg-[#66FCF1] text-[#0B0C10]"
                                  : "text-[#C5C6C7] hover:text-white",
                              ),
                            children: [
                              (0, r.jsx)(J.A, {
                                className: "h-3 w-3 shrink-0",
                              }),
                              (0, r.jsx)("span", { children: "Снаружи" }),
                            ],
                          }),
                          (0, r.jsxs)("button", {
                            type: "button",
                            role: "tab",
                            "aria-selected": "cutaway" === i,
                            onClick: () => {
                              (g(), p("cutaway"));
                            },
                            className:
                              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-bold transition-all duration-200 ".concat(
                                "cutaway" === i
                                  ? "bg-[#66FCF1] text-[#0B0C10]"
                                  : "text-[#C5C6C7] hover:text-white",
                              ),
                            children: [
                              (0, r.jsx)(X.A, {
                                className: "h-3 w-3 shrink-0",
                              }),
                              (0, r.jsx)("span", { children: "В разрезе" }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsx)("div", {
                    className:
                      "relative z-[5] min-h-0 flex-1 transition-all duration-300 ".concat(
                        v ? "pb-1" : "pb-6",
                      ),
                    children: (0, r.jsx)(V, { selection: a, previewMode: i }),
                  }),
                  !v &&
                    (0, r.jsxs)("div", {
                      className:
                        "pointer-events-none absolute bottom-2 left-3 right-3 z-10 flex items-center justify-between gap-2",
                      children: [
                        (0, r.jsx)("span", {
                          className:
                            "cyber-pill min-w-0 truncate rounded-full px-2.5 py-0.5 text-[10.5px] font-medium text-white",
                          children:
                            "outside" === i
                              ? "".concat(D.weight, " \xb7 ").concat(D.servings)
                              : "Начинка: ".concat(B.name),
                        }),
                        (0, r.jsx)("span", {
                          className:
                            "cyber-pill shrink-0 rounded-full px-2.5 py-0.5 text-[10.5px] font-medium text-[#C5C6C7]",
                          children:
                            "outside" === i
                              ? a.decorIds.length > 0
                                ? "Декор: ".concat(a.decorIds.length)
                                : "Базовый декор"
                              : "Схема слоёв",
                        }),
                      ],
                    }),
                ],
              }),
            }),
            (0, r.jsxs)("main", {
              className: "px-4 pt-2.5",
              children: [
                d &&
                  m &&
                  (0, r.jsxs)("div", {
                    className:
                      "mb-4 flex items-center justify-between rounded-2xl border border-[#45A29E]/50 bg-[#1F2833] px-3.5 py-2.5 text-[12.5px]",
                    children: [
                      (0, r.jsx)("span", {
                        className: "font-medium text-white",
                        children: "Редактирование торта из корзины",
                      }),
                      (0, r.jsx)("button", {
                        type: "button",
                        onClick: m,
                        className:
                          "font-bold text-[#66FCF1] underline underline-offset-2",
                        children: "Отменить",
                      }),
                    ],
                  }),
                (0, r.jsx)(en, {
                  selection: a,
                  onSelectTier: (e) => {
                    (g(), x((t) => ({ ...t, tierId: e })), M());
                  },
                  onSelectCoating: (e) => {
                    (g(), x((t) => ({ ...t, coatingId: e })));
                  },
                  onSelectFilling: (e) => {
                    (g(), x((t) => ({ ...t, fillingId: e })), M());
                  },
                  onToggleDecor: (e) => {
                    (g(),
                      x((t) => {
                        let s = t.decorIds.includes(e)
                          ? t.decorIds.filter((t) => t !== e)
                          : [...t.decorIds, e];
                        return { ...t, decorIds: s };
                      }),
                      M());
                  },
                  onChangeInscription: (e) => {
                    (x((t) => ({ ...t, inscription: e })),
                      "cutaway" === i && e.trim().length > 0 && p("outside"));
                  },
                  onInscriptionFocusChange: A,
                }),
                (0, r.jsxs)("footer", {
                  className:
                    "mt-8 border-t border-[rgba(102,252,241,0.12)] pb-4 pt-4 text-center text-[11px] leading-relaxed text-[#C5C6C7]",
                  children: [
                    (0, r.jsxs)("p", {
                      className: "font-semibold text-white/85",
                      children: [
                        n.legal.ownerName,
                        " \xb7 ИНН ",
                        n.legal.inn,
                        " \xb7 г.",
                        " ",
                        n.legal.city,
                      ],
                    }),
                    (0, r.jsxs)("div", {
                      className:
                        "mt-1.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1",
                      children: [
                        (0, r.jsx)("button", {
                          type: "button",
                          onClick: () => b("returns"),
                          className:
                            "underline decoration-[#45A29E] underline-offset-2 transition-colors hover:text-[#66FCF1]",
                          children: "Условия возврата",
                        }),
                        (0, r.jsx)("button", {
                          type: "button",
                          onClick: () => b("privacy"),
                          className:
                            "underline decoration-[#45A29E] underline-offset-2 transition-colors hover:text-[#66FCF1]",
                          children: "Политика конфиденциальности",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            !N &&
              (0, r.jsxs)("div", {
                className:
                  "fixed bottom-[calc(76px+env(safe-area-inset-bottom))] left-1/2 z-30 w-full max-w-[440px] -translate-x-1/2 px-3",
                children: [
                  C &&
                    (0, r.jsxs)("div", {
                      className:
                        "animate-modal-pop mb-2 flex items-center justify-between rounded-2xl border border-[#66FCF1]/45 bg-[#1F2833] px-3.5 py-2 text-[12px] text-white shadow-lg",
                      children: [
                        (0, r.jsxs)("div", {
                          className: "flex items-center gap-2",
                          children: [
                            (0, r.jsx)("span", {
                              className:
                                "flex h-5 w-5 items-center justify-center rounded-full bg-[#66FCF1] text-[#0B0C10]",
                              children: (0, r.jsx)(S.A, {
                                className: "h-3.5 w-3.5 stroke-[2.75]",
                              }),
                            }),
                            (0, r.jsx)("span", {
                              className: "font-semibold",
                              children: "Торт добавлен в корзину",
                            }),
                          ],
                        }),
                        (0, r.jsxs)("button", {
                          type: "button",
                          onClick: f,
                          className:
                            "inline-flex items-center gap-1 font-bold text-[#66FCF1]",
                          children: [
                            (0, r.jsx)("span", { children: "В корзину" }),
                            (0, r.jsx)($.A, { className: "h-3.5 w-3.5" }),
                          ],
                        }),
                      ],
                    }),
                  (0, r.jsxs)("div", {
                    className:
                      "cyber-glass-nav rounded-[22px] p-3 shadow-floating-nav",
                    children: [
                      (0, r.jsxs)("div", {
                        className:
                          "mb-2.5 flex items-center justify-between px-0.5",
                        children: [
                          (0, r.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              (0, r.jsx)("span", {
                                className:
                                  "text-[12px] font-semibold uppercase tracking-[0.04em] text-[#C5C6C7]",
                                children: "Стоимость",
                              }),
                              (0, r.jsx)("span", {
                                className:
                                  "rounded-lg border border-[rgba(102,252,241,0.18)] bg-[#0B0C10] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#66FCF1]",
                                children: D.weight,
                              }),
                            ],
                          }),
                          (0, r.jsx)(ec, { value: L, bumpKey: j }),
                        ],
                      }),
                      (0, r.jsxs)("div", {
                        className: "flex flex-col gap-2",
                        children: [
                          (0, r.jsxs)("button", {
                            type: "button",
                            onClick: () => {
                              (h(),
                                F(!0),
                                E.current && window.clearTimeout(E.current),
                                (E.current = window.setTimeout(() => {
                                  F(!1);
                                }, 2800)));
                            },
                            className:
                              "btn-shimmer flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-[#66FCF1] px-4 text-[13.5px] font-extrabold text-[#0B0C10] shadow-cyber-cta transition-all hover:bg-[#7DFFF6] active:scale-[0.98]",
                            children: [
                              (0, r.jsx)(w.A, {
                                className: "h-4 w-4 shrink-0",
                              }),
                              (0, r.jsx)("span", {
                                className: "tabular-nums",
                                children: d
                                  ? "Сохранить торт — ".concat(c(L))
                                  : "Добавить в корзину — ".concat(c(L)),
                              }),
                            ],
                          }),
                          !d &&
                            (0, r.jsxs)("button", {
                              type: "button",
                              onClick: u,
                              className:
                                "flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-[#45A29E] bg-transparent px-3 text-[12.5px] font-bold text-[#66FCF1] transition-all hover:bg-[#45A29E]/15 active:scale-[0.98]",
                              children: [
                                (0, r.jsx)(Y.A, {
                                  className: "h-3.5 w-3.5 text-[#66FCF1]",
                                }),
                                (0, r.jsx)("span", {
                                  children: "Быстрый заказ",
                                }),
                              ],
                            }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
          ],
        });
      }
      function ed(e) {
        let { activeTab: t, totalItems: s, totalPrice: l, onSelectTab: a } = e;
        return (0, r.jsx)("div", {
          className:
            "pointer-events-none fixed bottom-0 left-1/2 z-40 w-full max-w-[440px] -translate-x-1/2 px-3 pb-[max(12px,env(safe-area-inset-bottom))]",
          children: (0, r.jsxs)("nav", {
            "aria-label": "Основная навигация",
            className:
              "cyber-glass-nav pointer-events-auto flex items-center justify-between gap-1 rounded-[22px] p-1.5 shadow-floating-nav",
            children: [
              (0, r.jsxs)("button", {
                type: "button",
                onClick: () => a("showcase"),
                "aria-current": "showcase" === t ? "page" : void 0,
                className:
                  "flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-[16px] px-3 text-[11.5px] font-bold transition-all duration-200 active:scale-[0.96] ".concat(
                    "showcase" === t
                      ? "bg-[#66FCF1] text-[#0B0C10] shadow-cyber-cta"
                      : "text-[#C5C6C7] hover:text-white",
                  ),
                children: [
                  (0, r.jsx)(B.A, { className: "h-3.5 w-3.5 shrink-0" }),
                  (0, r.jsx)("span", {
                    className: "whitespace-nowrap",
                    children: "Витрина",
                  }),
                ],
              }),
              (0, r.jsxs)("button", {
                type: "button",
                onClick: () => a("constructor"),
                "aria-current": "constructor" === t ? "page" : void 0,
                className:
                  "flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-[16px] px-3 text-[11.5px] font-bold transition-all duration-200 active:scale-[0.96] ".concat(
                    "constructor" === t
                      ? "bg-[#66FCF1] text-[#0B0C10] shadow-cyber-cta"
                      : "text-[#C5C6C7] hover:text-white",
                  ),
                children: [
                  (0, r.jsx)(v.A, { className: "h-3.5 w-3.5 shrink-0" }),
                  (0, r.jsx)("span", {
                    className: "whitespace-nowrap",
                    children: "Собрать",
                  }),
                ],
              }),
              (0, r.jsxs)("button", {
                type: "button",
                onClick: () => a("cart"),
                "aria-current": "cart" === t ? "page" : void 0,
                className:
                  "flex h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[16px] px-2.5 text-[11.5px] font-bold transition-all duration-200 active:scale-[0.96] ".concat(
                    "cart" === t
                      ? "bg-[#66FCF1] text-[#0B0C10] shadow-cyber-cta"
                      : "text-[#C5C6C7] hover:text-white",
                  ),
                children: [
                  (0, r.jsx)(w.A, { className: "h-3.5 w-3.5 shrink-0" }),
                  (0, r.jsx)("span", {
                    className: "whitespace-nowrap",
                    children: "Корзина",
                  }),
                  s > 0 &&
                    (0, r.jsxs)(
                      "span",
                      {
                        className:
                          "animate-badge-spring inline-flex shrink-0 items-center rounded-full px-1.5 py-0.5 text-[10px] font-extrabold leading-none tabular-nums whitespace-nowrap ".concat(
                            "cart" === t
                              ? "bg-[#0B0C10] text-[#66FCF1]"
                              : "bg-[#66FCF1] text-[#0B0C10]",
                          ),
                        children: [s, " \xb7 ", c(l)],
                      },
                      "".concat(s, "-").concat(l),
                    ),
                ],
              }),
            ],
          }),
        });
      }
      function ex(e) {
        let { docType: t, onClose: s } = e;
        if (
          ((0, l.useEffect)(() => {
            if (!t) return;
            let e = (e) => {
              "Escape" === e.key && s();
            };
            return (
              window.addEventListener("keydown", e),
              () => window.removeEventListener("keydown", e)
            );
          }, [t, s]),
          !t)
        )
          return null;
        let { brand: a, legal: i } = n,
          c = {
            privacy: {
              title: "Политика конфиденциальности (152-ФЗ)",
              paragraphs: [
                "Настоящая политика определяет порядок обработки персональных данных пользователей сервиса \xab"
                  .concat(a.name, "\xbb (далее — Оператор: ")
                  .concat(i.ownerName, ", ИНН ")
                  .concat(i.inn, ", г. ")
                  .concat(i.city, ")."),
                "Оператор обрабатывает исключительно те данные, которые вы добровольно предоставляете при оформлении заказа: имя, контактный номер телефона или имя пользователя в Telegram или WhatsApp, способ получения, дату и пожелания к заказу.",
                "Персональные данные используются только для согласования деталей изготовления десертов, расчёта стоимости, доставки и обратной связи по вашему заказу. Данные не передаются третьим лицам, за исключением служб доставки при необходимости.",
                `Чтобы отозвать согласие на обработку данных или запросить их удаление, напишите на ${i.email}.`,
              ],
            },
            offer: {
              title: "Публичная оферта на изготовление и продажу",
              paragraphs: [
                ""
                  .concat(i.ownerName, " (ИНН ")
                  .concat(i.inn, ", г. ")
                  .concat(
                    i.city,
                    ") предлагает заключить договор на изготовление и передачу кондитерских изделий и напитков через сайт или мини-приложение Telegram \xab",
                  )
                  .concat(a.name, "\xbb."),
                "Оформление заявки в приложении является предварительным заказом. После отправки формы менеджер связывается с вами для подтверждения рецептуры, наличия позиций витрины, точного времени и адреса доставки.",
                "Окончательная стоимость фиксируется после подтверждения заказа менеджером. Торты на заказ можно получить не раньше чем через два дня.",
                "Внешний вид готового изделия ручной работы может незначительно отличаться оттенком крема или расположением ягод от схематичного превью.",
              ],
            },
            returns: {
              title: "Условия отмены и возврата",
              paragraphs: [
                "Кондитерские изделия и напитки относятся к продовольственным товарам с ограниченным сроком годности и индивидуально-определёнными свойствами.",
                "Бесплатная отмена или перенос даты индивидуального заказа возможны не позднее чем за 48 часов до согласованной даты выдачи или доставки.",
                "При отмене заказа менее чем за 48 часов до выдачи, если закупка ингредиентов и выпечка бисквита уже начаты, удерживаются фактически понесённые расходы кондитерской.",
                "Качественный товар не подлежит возврату согласно законодательству РФ. При возникновении замечаний к качеству или комплектности заказа обратитесь к менеджеру ".concat(
                  "по почте " + i.email,
                  " в течение 3 часов с момента получения и приложите фото.",
                ),
              ],
            },
          }[t];
        return (0, r.jsx)("div", {
          className:
            "fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm",
          onClick: s,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "legal-modal-title",
          children: (0, r.jsxs)("div", {
            className:
              "animate-modal-pop max-h-[82vh] w-full max-w-md overflow-hidden rounded-[24px] border border-[rgba(102,252,241,0.2)] bg-[#1F2833] shadow-2xl",
            onClick: (e) => e.stopPropagation(),
            children: [
              (0, r.jsxs)("div", {
                className:
                  "flex items-start justify-between border-b border-[rgba(102,252,241,0.14)] bg-[#0B0C10]/60 px-5 py-4",
                children: [
                  (0, r.jsx)("h3", {
                    id: "legal-modal-title",
                    className:
                      "noir-heading pr-4 text-[15px] font-bold uppercase leading-snug text-white",
                    children: c.title,
                  }),
                  (0, r.jsx)("button", {
                    type: "button",
                    onClick: s,
                    "aria-label": "Закрыть",
                    className:
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F2833] text-[#C5C6C7] transition-colors hover:text-[#66FCF1]",
                    children: (0, r.jsx)(el.A, { className: "h-4 w-4" }),
                  }),
                ],
              }),
              (0, r.jsx)("div", {
                className:
                  "max-h-[58vh] space-y-3 overflow-y-auto px-5 py-4 text-[13px] leading-relaxed text-[#C5C6C7]",
                children: c.paragraphs.map((e, t) =>
                  (0, r.jsx)("p", { children: e }, t),
                ),
              }),
              (0, r.jsx)("div", {
                className:
                  "border-t border-[rgba(102,252,241,0.14)] bg-[#0B0C10]/70 px-5 py-3",
                children: (0, r.jsx)("button", {
                  type: "button",
                  onClick: s,
                  className:
                    "w-full rounded-2xl bg-[#66FCF1] py-2.5 text-[14px] font-extrabold text-[#0B0C10] transition-opacity hover:opacity-95 active:scale-[0.98]",
                  children: "Понятно",
                }),
              }),
            ],
          }),
        });
      }
      var ep = s(6132),
        eh = s(6983);
      function eu(e) {
        var t, s;
        let {
            product: i,
            cartQuantity: n,
            onClose: o,
            onAddToCart: d,
            onLightHaptic: x,
          } = e,
          [p, h] = (0, l.useState)(1);
        if (
          ((0, l.useEffect)(() => {
            i && h(1);
          }, [i]),
          (0, l.useEffect)(() => {
            if (!i) return;
            let e = (e) => {
              "Escape" === e.key && o();
            };
            return (
              window.addEventListener("keydown", e),
              () => window.removeEventListener("keydown", e)
            );
          }, [i, o]),
          !i)
        )
          return null;
        let u =
          null !=
          (s =
            null == (t = a.find((e) => e.id === i.category)) ? void 0 : t.label)
            ? s
            : "Витрина";
        return (0, r.jsx)("div", {
          className:
            "fixed inset-0 z-50 flex w-full max-w-[100vw] items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4",
          onClick: o,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "product-sheet-title",
          children: (0, r.jsxs)("div", {
            className:
              "animate-sheet-up relative flex max-h-[90dvh] w-full max-w-[440px] flex-col overflow-hidden rounded-t-[28px] border border-[rgba(102,252,241,0.2)] bg-[#1F2833] shadow-2xl sm:rounded-[28px]",
            onClick: (e) => e.stopPropagation(),
            children: [
              (0, r.jsx)("div", {
                className: "flex justify-center pt-2.5 sm:hidden",
                children: (0, r.jsx)("div", {
                  className: "h-1 w-10 rounded-full bg-[#45A29E]/50",
                }),
              }),
              (0, r.jsxs)("div", {
                className:
                  "relative mx-4 mt-2.5 flex h-[180px] items-center justify-center overflow-hidden rounded-[22px] border border-[rgba(102,252,241,0.14)] bg-gradient-to-b from-[#161D26] to-[#0B0C10]",
                children: [
                  (0, r.jsx)("div", {
                    className: "pointer-events-none absolute inset-0",
                    style: {
                      background:
                        "radial-gradient(circle, rgba(102, 252, 241, 0.14) 0%, rgba(11, 12, 16, 0) 70%)",
                    },
                  }),
                  (0, r.jsx)(R, {
                    artwork: i.artwork,
                    imageUrl: i.imageUrl,
                    className: "relative z-[1] h-[150px] w-[186px]",
                  }),
                  (0, r.jsx)("button", {
                    type: "button",
                    onClick: o,
                    "aria-label": "Закрыть карточку товара",
                    className:
                      "cyber-pill absolute right-3 top-3 z-[2] flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm transition-transform active:scale-90",
                    children: (0, r.jsx)(el.A, { className: "h-4 w-4" }),
                  }),
                  (0, r.jsxs)("div", {
                    className:
                      "absolute bottom-2.5 left-3 z-[2] flex items-center gap-1.5",
                    children: [
                      (0, r.jsx)("span", {
                        className:
                          "cyber-pill rounded-full px-2.5 py-0.5 text-[11px] font-bold text-[#66FCF1]",
                        children: u,
                      }),
                      (0, r.jsx)("span", {
                        className:
                          "cyber-pill rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#C5C6C7]",
                        children: i.weightOrVolume,
                      }),
                    ],
                  }),
                ],
              }),
              (0, r.jsxs)("div", {
                className: "flex-1 space-y-4 overflow-y-auto px-5 pb-5 pt-4",
                children: [
                  (0, r.jsxs)("div", {
                    className: "flex items-start justify-between gap-3",
                    children: [
                      (0, r.jsx)("h2", {
                        id: "product-sheet-title",
                        className:
                          "noir-heading text-[18px] font-extrabold uppercase leading-snug text-white",
                        children: i.name,
                      }),
                      (0, r.jsx)("span", {
                        className:
                          "shrink-0 text-[19px] font-extrabold tabular-nums text-[#66FCF1]",
                        children: c(i.price),
                      }),
                    ],
                  }),
                  (0, r.jsx)("p", {
                    className: "text-[13.5px] leading-relaxed text-[#C5C6C7]",
                    children: i.fullDescription,
                  }),
                  i.ingredients && (0, r.jsxs)("div", {
                    className:
                      "rounded-[18px] border border-[rgba(102,252,241,0.14)] bg-[#0B0C10]/65 p-3.5",
                    children: [
                      (0, r.jsx)("div", {
                        className:
                          "text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#66FCF1]",
                        children: "Состав",
                      }),
                      (0, r.jsx)("p", {
                        className:
                          "mt-1.5 text-[12.5px] leading-relaxed text-[#C5C6C7]",
                        children: i.ingredients,
                      }),
                    ],
                  }),
                  i.allergens.length > 0 &&
                    (0, r.jsxs)("div", {
                      children: [
                        (0, r.jsxs)("div", {
                          className:
                            "mb-1.5 flex items-center gap-1.5 text-[11.5px] font-semibold text-[#C5C6C7]",
                          children: [
                            (0, r.jsx)(ep.A, {
                              className: "h-3.5 w-3.5 text-[#45A29E]",
                            }),
                            (0, r.jsx)("span", { children: "Аллергены" }),
                          ],
                        }),
                        (0, r.jsx)("div", {
                          className: "flex flex-wrap gap-1.5",
                          children: i.allergens.map((e) =>
                            (0, r.jsx)(
                              "span",
                              {
                                className:
                                  "rounded-full border border-[#45A29E]/40 bg-[#0B0C10]/55 px-2.5 py-1 text-[11px] font-semibold text-white",
                                children: e,
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    }),
                  i.storageNote && (0, r.jsxs)("div", {
                    className:
                      "flex items-center gap-2 rounded-[16px] border border-[rgba(102,252,241,0.12)] bg-[#0B0C10]/45 px-3.5 py-2.5 text-[12px] text-[#C5C6C7]",
                    children: [
                      (0, r.jsx)(eh.A, {
                        className: "h-4 w-4 shrink-0 text-[#45A29E]",
                      }),
                      (0, r.jsx)("span", { children: i.storageNote }),
                    ],
                  }),
                ],
              }),
              (0, r.jsxs)("div", {
                className:
                  "border-t border-[rgba(102,252,241,0.14)] bg-[#0B0C10]/90 px-5 pb-[max(16px,env(safe-area-inset-bottom))] pt-3",
                children: [
                  n > 0 &&
                    (0, r.jsxs)("div", {
                      className:
                        "mb-2 text-center text-[11.5px] font-semibold text-[#66FCF1]",
                      children: ["Уже в корзине: ", n, " шт."],
                    }),
                  (0, r.jsxs)("div", {
                    className: "flex items-center gap-2.5",
                    children: [
                      (0, r.jsxs)("div", {
                        className:
                          "inline-flex h-12 shrink-0 items-center rounded-2xl border border-[rgba(102,252,241,0.18)] bg-[#1F2833] px-1",
                        children: [
                          (0, r.jsx)("button", {
                            type: "button",
                            "aria-label": "Уменьшить количество",
                            onClick: () => {
                              (x(), h((e) => Math.max(1, e - 1)));
                            },
                            className:
                              "flex h-9 w-8 items-center justify-center rounded-xl text-white transition-colors hover:bg-[#0B0C10] active:scale-90",
                            children: (0, r.jsx)(A.A, { className: "h-4 w-4" }),
                          }),
                          (0, r.jsx)("span", {
                            className:
                              "min-w-[24px] text-center text-[14px] font-extrabold tabular-nums text-white",
                            children: p,
                          }),
                          (0, r.jsx)("button", {
                            type: "button",
                            "aria-label": "Увеличить количество",
                            onClick: () => {
                              (x(), h((e) => Math.min(20, e + 1)));
                            },
                            className:
                              "flex h-9 w-8 items-center justify-center rounded-xl text-white transition-colors hover:bg-[#0B0C10] active:scale-90",
                            children: (0, r.jsx)(E.A, { className: "h-4 w-4" }),
                          }),
                        ],
                      }),
                      (0, r.jsxs)("button", {
                        type: "button",
                        onClick: () => {
                          (d(i.id, p), o());
                        },
                        className:
                          "btn-shimmer flex h-12 flex-1 items-center justify-center gap-1.5 rounded-2xl bg-[#66FCF1] px-3 text-[13.5px] font-extrabold text-[#0B0C10] shadow-cyber-cta transition-all hover:bg-[#7DFFF6] active:scale-[0.97]",
                        children: [
                          (0, r.jsx)(w.A, { className: "h-4 w-4 shrink-0" }),
                          (0, r.jsxs)("span", {
                            className: "whitespace-nowrap tabular-nums",
                            children: ["В корзину — ", c(i.price * p)],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }
      function em(e) {
        var t, s;
        let {
            catalogCartItems: o,
            onAddProduct: d,
            onSetProductQuantity: x,
            onSelectProduct: p,
            onOpenConstructor: h,
            onLightHaptic: u,
          } = e,
          [m, f] = (0, l.useState)("all"),
          b = (0, l.useMemo)(
            () => ("all" === m ? i : i.filter((e) => e.category === m)),
            [m, i],
          ),
          g = (0, l.useMemo)(() => {
            let e = new Map();
            for (let t of o) e.set(t.productId, t.quantity);
            return e;
          }, [o]);
        return (0, r.jsxs)("div", {
          className: "animate-tab-enter pb-6",
          children: [
            (0, r.jsxs)("header", {
              className: "px-4 pb-3 pt-4",
              children: [
                (0, r.jsxs)("div", {
                  className:
                    "inline-flex items-center gap-1.5 rounded-full border border-[rgba(102,252,241,0.2)] bg-[#1F2833] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#66FCF1]",
                  children: [
                    (0, r.jsx)(F.A, { className: "h-3 w-3 text-[#66FCF1]" }),
                    (0, r.jsx)("span", { children: "Ателье десертов и кофе" }),
                  ],
                }),
                (0, r.jsx)("h1", {
                  className:
                    "noir-heading mt-2.5 text-[22px] font-extrabold uppercase leading-tight text-white",
                  children: n.brand.name,
                }),
                (0, r.jsx)("p", {
                  className: "mt-1 text-[12.5px] leading-snug text-[#C5C6C7]",
                  children:
                    "Свежая витрина сегодняшнего утра и авторские торты на заказ",
                }),
                (0, r.jsxs)("button", {
                  type: "button",
                  onClick: () => {
                    (u(), h());
                  },
                  className:
                    "mt-3.5 flex w-full items-center justify-between gap-3 rounded-[20px] border border-[rgba(102,252,241,0.2)] bg-[#1F2833] px-3.5 py-3 text-left shadow-cyber-card transition-all duration-200 hover:border-[#45A29E] active:scale-[0.985]",
                  children: [
                    (0, r.jsxs)("div", {
                      className: "flex min-w-0 items-center gap-3",
                      children: [
                        (0, r.jsx)("span", {
                          className:
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#66FCF1] text-[#0B0C10] shadow-cyber-cta",
                          children: (0, r.jsx)(v.A, {
                            className: "h-4 w-4 stroke-[2.25]",
                          }),
                        }),
                        (0, r.jsxs)("div", {
                          className: "min-w-0",
                          children: [
                            (0, r.jsx)("div", {
                              className:
                                "text-[13px] font-bold leading-snug text-white",
                              children: "Собрать торт на заказ",
                            }),
                            (0, r.jsx)("div", {
                              className:
                                "truncate text-[11.5px] text-[#C5C6C7]",
                              children:
                                "Ярусы, начинка, декор и подпись онлайн",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsx)("span", {
                      className:
                        "shrink-0 rounded-full border border-[#45A29E] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#66FCF1]",
                      children: "Открыть",
                    }),
                  ],
                }),
              ],
            }),
            (0, r.jsx)("div", {
              className:
                "sticky top-0 z-20 border-b border-[rgba(102,252,241,0.12)] bg-[#0B0C10]/92 py-2.5 backdrop-blur-xl",
              children: (0, r.jsx)("div", {
                className: "no-scrollbar flex gap-2 overflow-x-auto px-4",
                role: "tablist",
                "aria-label": "Категории витрины",
                children: a.map((e) => {
                  let t = m === e.id;
                  return (0, r.jsx)(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": t,
                      onClick: () => {
                        (u(), f(e.id));
                      },
                      className:
                        "shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-all duration-200 active:scale-[0.96] ".concat(
                          t
                            ? "bg-[#66FCF1] text-[#0B0C10] shadow-cyber-cta"
                            : "border border-[rgba(102,252,241,0.14)] bg-[#1F2833] text-[#C5C6C7] hover:border-[#45A29E] hover:text-white",
                        ),
                      children: e.label,
                    },
                    e.id,
                  );
                }),
              }),
            }),
            (0, r.jsxs)("section", {
              className: "px-4 pt-4",
              "aria-label": "Каталог готовых позиций",
              children: [
                (0, r.jsxs)("div", {
                  className: "mb-3 flex items-baseline justify-between",
                  children: [
                    (0, r.jsx)("h2", {
                      className:
                        "noir-heading text-[14.5px] font-bold uppercase text-white",
                      children:
                        null !=
                        (s =
                          null == (t = a.find((e) => e.id === m))
                            ? void 0
                            : t.label)
                          ? s
                          : "Витрина",
                    }),
                    (0, r.jsxs)("span", {
                      className:
                        "text-[11.5px] font-semibold tabular-nums text-[#45A29E]",
                      children: [b.length, " поз."],
                    }),
                  ],
                }),
                !b.length && (0, r.jsx)('p', { children: 'Сейчас нет товаров в наличии.' }),
                (0, r.jsx)("div", {
                  className: "grid grid-cols-2 gap-3",
                  children: b.map((e) => {
                    var t;
                    let s = null != (t = g.get(e.id)) ? t : 0;
                    return (0, r.jsxs)(
                      "article",
                      {
                        onClick: () => {
                          (u(), p(e));
                        },
                        role: "button",
                        tabIndex: 0,
                        onKeyDown: (t) => {
                          ("Enter" === t.key || " " === t.key) &&
                            (t.preventDefault(), p(e));
                        },
                        className:
                          "group flex cursor-pointer flex-col overflow-hidden rounded-[20px] border bg-[#1F2833] transition-all duration-200 active:scale-[0.98] ".concat(
                            s > 0
                              ? "border-[#66FCF1] shadow-cyber-selected"
                              : "border-[rgba(102,252,241,0.14)] shadow-cyber-card hover:border-[#45A29E]",
                          ),
                        children: [
                          (0, r.jsxs)("div", {
                            className:
                              "relative h-[130px] w-full overflow-hidden bg-gradient-to-b from-[#161D26] to-[#0B0C10] p-2",
                            children: [
                              (0, r.jsx)("div", {
                                className:
                                  "pointer-events-none absolute inset-0",
                                style: {
                                  background:
                                    "radial-gradient(circle, rgba(102, 252, 241, 0.14) 0%, rgba(11, 12, 16, 0) 70%)",
                                },
                              }),
                              (0, r.jsx)(R, {
                                artwork: e.artwork,
                                imageUrl: e.imageUrl,
                                className:
                                  "relative z-[1] h-full w-full transition-transform duration-300 group-hover:scale-[1.04]",
                              }),
                              e.badge &&
                                (0, r.jsx)("span", {
                                  className:
                                    "absolute left-2 top-2 z-[2] rounded-full bg-[#66FCF1] px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-[#0B0C10]",
                                  children: e.badge,
                                }),
                              (0, r.jsx)("span", {
                                className:
                                  "cyber-pill absolute bottom-2 left-2 z-[2] rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums text-[#C5C6C7]",
                                children: e.weightOrVolume,
                              }),
                            ],
                          }),
                          (0, r.jsxs)("div", {
                            className:
                              "flex flex-1 flex-col justify-between p-3",
                            children: [
                              (0, r.jsxs)("div", {
                                children: [
                                  (0, r.jsx)("h3", {
                                    className:
                                      "line-clamp-2 text-[13px] font-bold leading-[1.28] text-white",
                                    children: e.name,
                                  }),
                                  (0, r.jsx)("p", {
                                    className:
                                      "mt-1 line-clamp-2 text-[11px] leading-[1.35] text-[#C5C6C7]",
                                    children: e.shortDescription,
                                  }),
                                ],
                              }),
                              (0, r.jsxs)("div", {
                                className:
                                  "mt-3 flex items-center justify-between gap-1.5 pt-1",
                                children: [
                                  (0, r.jsx)("span", {
                                    className:
                                      "text-[14.5px] font-extrabold tabular-nums tracking-tight text-white",
                                    children: c(e.price),
                                  }),
                                  0 === s
                                    ? (0, r.jsx)("button", {
                                        type: "button",
                                        "aria-label": "Добавить ".concat(
                                          e.name,
                                        ),
                                        onClick: (t) => {
                                          (t.stopPropagation(), d(e.id, 1));
                                        },
                                        className:
                                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#66FCF1] text-[#0B0C10] shadow-sm transition-all duration-200 hover:bg-[#7DFFF6] active:scale-90",
                                        children: (0, r.jsx)(E.A, {
                                          className: "h-4 w-4 stroke-[2.75]",
                                        }),
                                      })
                                    : (0, r.jsxs)("div", {
                                        onClick: (e) => e.stopPropagation(),
                                        className:
                                          "animate-badge-spring inline-flex h-8 shrink-0 items-center rounded-full border border-[#66FCF1]/50 bg-[#0B0C10] px-1 text-[#66FCF1]",
                                        children: [
                                          (0, r.jsx)("button", {
                                            type: "button",
                                            "aria-label":
                                              "Уменьшить количество ".concat(
                                                e.name,
                                              ),
                                            onClick: () => x(e.id, s - 1),
                                            className:
                                              "flex h-6 w-6 items-center justify-center rounded-full transition-colors hover:bg-[#1F2833] active:scale-90",
                                            children: (0, r.jsx)(A.A, {
                                              className:
                                                "h-3.5 w-3.5 stroke-[2.5]",
                                            }),
                                          }),
                                          (0, r.jsx)("span", {
                                            className:
                                              "min-w-[18px] text-center text-[12px] font-extrabold tabular-nums text-white",
                                            children: s,
                                          }),
                                          (0, r.jsx)("button", {
                                            type: "button",
                                            "aria-label":
                                              "Увеличить количество ".concat(
                                                e.name,
                                              ),
                                            onClick: () => x(e.id, s + 1),
                                            className:
                                              "flex h-6 w-6 items-center justify-center rounded-full transition-colors hover:bg-[#1F2833] active:scale-90",
                                            children: (0, r.jsx)(E.A, {
                                              className:
                                                "h-3.5 w-3.5 stroke-[2.5]",
                                            }),
                                          }),
                                        ],
                                      }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      },
                      e.id,
                    );
                  }),
                }),
              ],
            }),
          ],
        });
      }
      let ef = "patisserie_unified_cart_v1",
        eb = {
          tierId: "classic",
          coatingId: "pink",
          fillingId: "snickers",
          decorIds: [],
          inscription: "",
        },
        eg = { customCakes: [], catalogItems: [] };
      function ej(e) {
        return { ...e, decorIds: [...e.decorIds] };
      }
      function ey() {
        var e, t;
        let [a, n] = (0, l.useState)("showcase"),
          [c, x] = (0, l.useState)(eb),
          [p, h] = (0, l.useState)("outside"),
          [u, m] = (0, l.useState)(eg),
          [f, y] = (0, l.useState)(!1),
          [C, w] = (0, l.useState)(null),
          [F, v] = (0, l.useState)(null),
          [k, N] = (0, l.useState)(null),
          [A, E] = (0, l.useState)(),
          [D, B] = (0, l.useState)(),
          L = (0, l.useRef)(null);
        ((0, l.useEffect)(() => {
          let e = !0;
          shop.catalog.then(catalog => {
            if (!e) return;
            i = catalog.products;
            a = catalog.categories;
            shop.currencySymbol = catalog.currencySymbol;
            try {
              const saved = JSON.parse(window.localStorage.getItem(ef));
              if (Array.isArray(saved?.customCakes) && Array.isArray(saved.catalogItems)) {
                const ids = new Set(i.map(product => product.id));
                m({ customCakes: saved.customCakes, catalogItems: saved.catalogItems.filter(item => ids.has(item.productId)) });
              }
            } catch {}
            y(!0);
          });
          return (
            (async () => {
              try {
                let a = b();
                if (!a && /(?:^|[?#&])tgWebAppData=/.test(window.location.hash)) {
                  await s.e(45).then(s.bind(s, 5045));
                  a = b();
                }
                if (!e || !a) return;
                const user = a.initDataUnsafe?.user;
                if (user?.username) E(user.username);
                if (user?.first_name) B(user.first_name);
                L.current = a;
                a.ready?.();
                a.expand?.();
                  (function (e) {
                    try {
                      var t, s, r;
                      let l = null != e ? e : b();
                      if (!l) return;
                      (null == (t = l.setHeaderColor) || t.call(l, "#0B0C10"),
                        null == (s = l.setBackgroundColor) ||
                          s.call(l, "#0B0C10"),
                        null == (r = l.setBottomBarColor) ||
                          r.call(l, "#0B0C10"));
                    } catch (e) {}
                  })(a);
              } catch (e) {}
            })(),
            () => {
              e = !1;
            }
          );
        }, []),
          (0, l.useEffect)(() => {
            if (f) {
              shop.showCatalog();
              try {
                window.localStorage.setItem(ef, JSON.stringify(u));
              } catch (e) {}
            }
          }, [u, f]));
        let M = (0, l.useCallback)(() => {
            g(L.current, "light");
          }, []),
          I = (0, l.useCallback)(() => {
            g(L.current, "medium");
          }, []),
          H = (0, l.useCallback)(() => {
            j(L.current, "success");
          }, []),
          S = (0, l.useCallback)(() => {
            j(L.current, "error");
          }, []),
          { totalItems: W, totalPrice: T } = (0, l.useMemo)(() => d(u, i), [u, i]),
          O = (e) => {
            (M(), n(e), window.scrollTo({ top: 0, behavior: "smooth" }));
          },
          q = function (e) {
            let t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : 1;
            (I(),
              m((s) =>
                s.catalogItems.find((t) => t.productId === e)
                  ? {
                      ...s,
                      catalogItems: s.catalogItems.map((s) =>
                        s.productId === e
                          ? { ...s, quantity: Math.min(30, s.quantity + t) }
                          : s,
                      ),
                    }
                  : {
                      ...s,
                      catalogItems: [
                        ...s.catalogItems,
                        { productId: e, quantity: Math.min(30, t) },
                      ],
                    },
              ));
          },
          P = (e, t) => {
            (M(),
              m((s) => {
                if (t <= 0)
                  return {
                    ...s,
                    catalogItems: s.catalogItems.filter(
                      (t) => t.productId !== e,
                    ),
                  };
                let r = Math.min(30, t);
                return s.catalogItems.some((t) => t.productId === e)
                  ? {
                      ...s,
                      catalogItems: s.catalogItems.map((t) =>
                        t.productId === e ? { ...t, quantity: r } : t,
                      ),
                    }
                  : {
                      ...s,
                      catalogItems: [
                        ...s.catalogItems,
                        { productId: e, quantity: r },
                      ],
                    };
              }));
          },
          z = (0, l.useCallback)((e, t) => {
            let s = ej(e),
              r = o(s);
            m((e) => {
              if (t)
                return {
                  ...e,
                  customCakes: e.customCakes.map((e) =>
                    e.id === t ? { ...e, selection: s, unitPrice: r } : e,
                  ),
                };
              let l = e.customCakes.find((e) =>
                (function (e, t) {
                  if (
                    e.tierId !== t.tierId ||
                    e.coatingId !== t.coatingId ||
                    e.fillingId !== t.fillingId ||
                    e.inscription.trim() !== t.inscription.trim() ||
                    e.decorIds.length !== t.decorIds.length
                  )
                    return !1;
                  let s = [...e.decorIds].sort(),
                    r = [...t.decorIds].sort();
                  return s.every((e, t) => e === r[t]);
                })(e.selection, s),
              );
              if (l)
                return {
                  ...e,
                  customCakes: e.customCakes.map((e) =>
                    e.id === l.id ? { ...e, quantity: e.quantity + 1 } : e,
                  ),
                };
              let a = {
                id: "cake-"
                  .concat(Date.now(), "-")
                  .concat(Math.floor(1e3 * Math.random())),
                selection: s,
                unitPrice: r,
                quantity: 1,
                createdAt: Date.now(),
              };
              return { ...e, customCakes: [...e.customCakes, a] };
            });
          }, []),
          Z =
            F &&
            null !=
              (t =
                null == (e = u.catalogItems.find((e) => e.productId === F.id))
                  ? void 0
                  : e.quantity)
              ? t
              : 0,
          _ = "constructor" === a ? "pb-[228px]" : "pb-[94px]";
        return (0, r.jsxs)("div", {
          className: "mx-auto min-h-screen max-w-[440px] bg-[#0B0C10] ".concat(
            _,
          ),
          children: [
            "showcase" === a &&
              (0, r.jsx)(em, {
                catalogCartItems: u.catalogItems,
                onAddProduct: q,
                onSetProductQuantity: P,
                onSelectProduct: v,
                onOpenConstructor: () => O("constructor"),
                onLightHaptic: M,
              }),
            "constructor" === a &&
              (0, r.jsx)(eo, {
                selection: c,
                previewMode: p,
                isEditing: !!C,
                onChangeSelection: x,
                onChangePreviewMode: h,
                onAddToCart: () => {
                  (I(),
                    z(c, C),
                    C &&
                      (w(null),
                      n("cart"),
                      window.scrollTo({ top: 0, behavior: "smooth" })));
                },
                onQuickOrder: () => {
                  (I(),
                    z(c, C),
                    w(null),
                    n("cart"),
                    window.scrollTo({ top: 0, behavior: "smooth" }));
                },
                onCancelEdit: C
                  ? () => {
                      (M(), w(null), n("cart"));
                    }
                  : void 0,
                onGoToCart: () => O("cart"),
                onOpenLegal: N,
                onLightHaptic: M,
              }),
            "cart" === a &&
              (0, r.jsx)(U, {
                cart: u,
                telegramUsername: A,
                telegramFirstName: D,
                onUpdateCustomCakeQty: (e, t) => {
                  (M(),
                    m((s) =>
                      t <= 0
                        ? {
                            ...s,
                            customCakes: s.customCakes.filter(
                              (t) => t.id !== e,
                            ),
                          }
                        : {
                            ...s,
                            customCakes: s.customCakes.map((s) =>
                              s.id === e
                                ? { ...s, quantity: Math.min(20, t) }
                                : s,
                            ),
                          },
                    ));
                },
                onEditCustomCake: (e) => {
                  (M(),
                    x(ej(e.selection)),
                    w(e.id),
                    h("outside"),
                    n("constructor"),
                    window.scrollTo({ top: 0, behavior: "smooth" }));
                },
                onSetProductQuantity: P,
                onClearCart: () => {
                  (m(eg), w(null));
                },
                onGoToShowcase: () => O("showcase"),
                onGoToConstructor: () => O("constructor"),
                onOpenLegal: N,
                onLightHaptic: M,
                onOrderSuccessHaptic: H,
                onOrderErrorHaptic: S,
              }),
            (0, r.jsx)(ed, {
              activeTab: a,
              totalItems: W,
              totalPrice: T,
              onSelectTab: O,
            }),
            (0, r.jsx)(eu, {
              product: F,
              cartQuantity: Z,
              onClose: () => v(null),
              onAddToCart: q,
              onLightHaptic: M,
            }),
            (0, r.jsx)(ex, { docType: k, onClose: () => N(null) }),
          ],
        });
      }
    },
    3261: (e, t, s) => {
      Promise.resolve().then(s.bind(s, 1204));
    },
  },
  (e) => {
    (e.O(0, [542, 441, 255, 358], () => e((e.s = 3261))), (_N_E = e.O()));
  },
]);
