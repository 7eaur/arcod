import {
  arc_a as React,
  arc_K as gsap,
  arc_Z as ScrollTrigger,
  arc_Qs as useGSAP,
  arc_Q as jsxRuntime,
} from "../assets/index-BbIZOPof.js";
import { MascotSeat } from "./MascotScene.js";
gsap.registerPlugin(ScrollTrigger, useGSAP);
var steps = [
    {
      k: `01`,
      t: `التجميع`,
      d: `بيانات العملاء والخطط والمستندات في مكان واحد بدلًا من المحادثات والجداول المتفرقة.`,
    },
    {
      k: `02`,
      t: `المتابعة`,
      d: `تتحدّث المدفوعات والمواعيد ونسب الإنجاز فور حدوث أي تغيير.`,
    },
    {
      k: `03`,
      t: `التوثيق`,
      d: `يُسجّل كل تعديل مع اسم صاحبه ووقته وتفاصيله، لتعرف دائمًا ما حدث.`,
    },
  ],
  U2 = [
    [`16 نوفمبر`, `الدفعة الثانية`, `تعديل`, `₹2,00,000 → ₹3,60,000`],
    [`02 نوفمبر`, `الدفعة الثانية`, `إضافة`, `₹3,60,000 في 30 نوفمبر`],
    [`24 أكتوبر`, `الدفعة الأولى`, `مدفوع`, `أُرسل الإيصال للعميل`],
  ],
  W2 = () =>
    jsxRuntime.jsx(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `3`,
      "aria-hidden": `true`,
      children: jsxRuntime.jsx(`path`, {
        d: `m5 12 5 5 9-10`,
      }),
    });
function Systems() {
  let e = React.useRef(null);
  return (
    useGSAP(
      () => {
        let t = gsap.utils.selector(e),
          n = gsap.matchMedia();
        (n.add(`(prefers-reduced-motion: no-preference)`, () => {
          t(`.fc__in`).forEach((e, t) => {
            gsap.to(e, {
              y: t % 2 ? 9 : -9,
              rotation: t % 2 ? 0.6 : -0.6,
              duration: 2.6 + t * 0.35,
              ease: `sine.inOut`,
              yoyo: true,
              repeat: -1,
              delay: t * 0.2,
            });
          });
        }),
          n.add(
            `(min-width: 901px) and (prefers-reduced-motion: no-preference)`,
            () => {
              let e = (e) =>
                  t(`.flow__step`).forEach((t, n) =>
                    t.classList.toggle(`on`, n === e),
                  ),
                n = {
                  v: 12,
                },
                r = t(`.fc-pct`)[0],
                i = t(`.fc-bar i`)[0],
                a = t(`.fc-chip`)[0],
                o = t(`.fc-recv`)[0],
                s = (e) => `₹` + Math.round(e).toLocaleString(`en-IN`),
                c = (e) => {
                  ((r.textContent = Math.round(e) + `٪ محصّل`),
                    (o.textContent = s(Math.round((12e3 * e) / 100) * 100)),
                    gsap.set(i, {
                      scaleX: e / 100,
                    }));
                  let t = e > 60 ? `paid` : e > 30 ? `part` : `due`;
                  ((a.textContent =
                    t === `paid`
                      ? `مدفوع`
                      : t === `part`
                        ? `دفع جزئي`
                        : `مستحق`),
                    (a.dataset.s = t));
                };
              return (
                c(12),
                ScrollTrigger.create({
                  trigger: `.flow__pin`,
                  start: `top top`,
                  end: `+=2200`,
                  pin: true,
                }),
                gsap
                  .timeline({
                    defaults: {
                      ease: `power3.out`,
                    },
                    scrollTrigger: {
                      trigger: `.flow__pin`,
                      start: `top 65%`,
                      end: () => `+=` + (2200 + innerHeight * 0.65),
                      scrub: 1,
                      invalidateOnRefresh: true,
                      onUpdate: (t) =>
                        e(t.progress < 0.36 ? 0 : t.progress < 0.7 ? 1 : 2),
                    },
                  })
                  .from(
                    t(`.fc--clients`),
                    {
                      xPercent: 70,
                      yPercent: 40,
                      rotation: -14,
                      opacity: 0,
                      scale: 0.8,
                      duration: 1,
                    },
                    0,
                  )
                  .from(
                    t(`.fc--add`),
                    {
                      xPercent: 40,
                      yPercent: -120,
                      rotation: 10,
                      opacity: 0,
                      scale: 0.8,
                      duration: 1,
                    },
                    0.15,
                  )
                  .from(
                    t(`.fc--client-row`),
                    {
                      x: 30,
                      opacity: 0,
                      stagger: 0.12,
                      duration: 0.6,
                    },
                    0.5,
                  )
                  .from(
                    t(`.fc--project`),
                    {
                      xPercent: -60,
                      yPercent: -50,
                      rotation: 12,
                      opacity: 0,
                      scale: 0.85,
                      duration: 1,
                    },
                    1.1,
                  )
                  .from(
                    t(`.fc--payment`),
                    {
                      xPercent: -80,
                      yPercent: 30,
                      rotation: -9,
                      opacity: 0,
                      scale: 0.85,
                      duration: 1,
                    },
                    1.3,
                  )
                  .to(
                    n,
                    {
                      v: 72,
                      duration: 1.4,
                      ease: `none`,
                      onUpdate: () => c(n.v),
                    },
                    1.7,
                  )
                  .from(
                    t(`.fc--history`),
                    {
                      yPercent: 70,
                      rotation: 6,
                      opacity: 0,
                      scale: 0.88,
                      duration: 1,
                    },
                    2.5,
                  )
                  .from(
                    t(`.fc-log-row`),
                    {
                      y: 16,
                      opacity: 0,
                      stagger: 0.18,
                      duration: 0.5,
                    },
                    2.9,
                  )
                  .from(
                    t(`.fc--toast`),
                    {
                      y: -30,
                      scale: 0.6,
                      opacity: 0,
                      duration: 0.6,
                      ease: `back.out(2)`,
                    },
                    3.4,
                  )
                  .from(
                    t(`.fc--auto`),
                    {
                      scale: 0,
                      opacity: 0,
                      duration: 0.5,
                      ease: `back.out(2.4)`,
                    },
                    3.6,
                  )
                  .to(
                    {},
                    {
                      duration: 0.6,
                    },
                  ),
                t(`.fc`).forEach((e, t) => {
                  gsap.to(e, {
                    y: ((t % 3) - 1) * -40,
                    ease: `none`,
                    scrollTrigger: {
                      trigger: `.flow__pin`,
                      start: `top top`,
                      end: `+=2200`,
                      scrub: true,
                    },
                  });
                }),
                () => {
                  (e(0), c(72));
                }
              );
            },
          ),
          n.add(
            `(max-width: 900px) and (prefers-reduced-motion: no-preference)`,
            () => {
              t(`.fc`).forEach((e, t) => {
                gsap.from(e, {
                  y: 60,
                  rotation: t % 2 ? 4 : -4,
                  opacity: 0,
                  duration: 1,
                  ease: `expo.out`,
                  scrollTrigger: {
                    trigger: e,
                    start: `top 90%`,
                  },
                });
              });
            },
          ));
      },
      {
        scope: e,
      },
    ),
    jsxRuntime.jsx(`section`, {
      className: `flow`,
      id: `flow`,
      ref: e,
      "aria-labelledby": `flow-h`,
      children: jsxRuntime.jsx(`div`, {
        className: `flow__pin`,
        children: jsxRuntime.jsxs(`div`, {
          className: `wrap flow__grid`,
          children: [
            jsxRuntime.jsx(MascotSeat, {
              at: `flow`,
            }),
            jsxRuntime.jsxs(`div`, {
              className: `flow__copy`,
              children: [
                jsxRuntime.jsxs(`h2`, {
                  className: `h2 flow__h`,
                  id: `flow-h`,
                  children: [
                    `مهامك اليومية، `,
                    jsxRuntime.jsx(`span`, {
                      className: `serif`,
                      children: `تعمل تلقائيًا.`,
                    }),
                  ],
                }),
                jsxRuntime.jsx(`p`, {
                  className: `flow__lead`,
                  children: `نبني أيضًا أنظمة تدير أعمالك، من بوابات العملاء إلى لوحات التحكم، لتجري عملياتك تلقائيًا وبانتظام. مثالها نظام المدفوعات الذي طوّرناه لاستوديو ليف ويل للتصميم.`,
                }),
                jsxRuntime.jsx(`ol`, {
                  className: `flow__steps`,
                  children: steps.map((e, t) =>
                    jsxRuntime.jsxs(
                      `li`,
                      {
                        className: `flow__step` + (t === 0 ? ` on` : ``),
                        children: [
                          jsxRuntime.jsx(`span`, {
                            className: `mono`,
                            children: e.k,
                          }),
                          jsxRuntime.jsxs(`div`, {
                            children: [
                              jsxRuntime.jsx(`b`, {
                                children: e.t,
                              }),
                              jsxRuntime.jsx(`p`, {
                                children: e.d,
                              }),
                            ],
                          }),
                        ],
                      },
                      e.k,
                    ),
                  ),
                }),
              ],
            }),
            jsxRuntime.jsxs(`div`, {
              className: `flow__stage`,
              role: `img`,
              "aria-label": `لوحة مدفوعات تعرض العملاء وتقدّم سداد المشروع والدفعات وسجل النشاط التلقائي`,
              children: [
                jsxRuntime.jsx(`div`, {
                  className: `flow__glow`,
                  "aria-hidden": `true`,
                }),
                jsxRuntime.jsx(`div`, {
                  className: `fc fc--clients`,
                  children: jsxRuntime.jsxs(`div`, {
                    className: `fc__in`,
                    children: [
                      jsxRuntime.jsxs(`div`, {
                        className: `fc-head`,
                        children: [
                          jsxRuntime.jsx(`span`, {
                            className: `fc-title`,
                            children: `العملاء`,
                          }),
                          jsxRuntime.jsx(`span`, {
                            className: `fc-btn`,
                            children: `+ إضافة`,
                          }),
                        ],
                      }),
                      jsxRuntime.jsxs(`div`, {
                        className: `fc-tabs`,
                        children: [
                          jsxRuntime.jsxs(`span`, {
                            className: `on`,
                            children: [
                              `جارٍ `,
                              jsxRuntime.jsx(`i`, {
                                children: `2`,
                              }),
                            ],
                          }),
                          jsxRuntime.jsxs(`span`, {
                            children: [
                              `مكتمل `,
                              jsxRuntime.jsx(`i`, {
                                children: `5`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      jsxRuntime.jsxs(`div`, {
                        className: `fc--client-row fc-client sel`,
                        children: [
                          jsxRuntime.jsx(`em`, {
                            children: `01`,
                          }),
                          jsxRuntime.jsxs(`div`, {
                            children: [
                              jsxRuntime.jsx(`b`, {
                                children: `آراف هومز`,
                              }),
                              jsxRuntime.jsx(`small`, {
                                children: `منزل القطاع 54`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      jsxRuntime.jsxs(`div`, {
                        className: `fc--client-row fc-client`,
                        children: [
                          jsxRuntime.jsx(`em`, {
                            children: `02`,
                          }),
                          jsxRuntime.jsxs(`div`, {
                            children: [
                              jsxRuntime.jsx(`b`, {
                                children: `استوديو ميهرا`,
                              }),
                              jsxRuntime.jsx(`small`, {
                                children: `تجهيز مقهى`,
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                jsxRuntime.jsx(`div`, {
                  className: `fc fc--add`,
                  children: jsxRuntime.jsxs(`div`, {
                    className: `fc__in`,
                    children: [
                      jsxRuntime.jsx(`small`, {
                        className: `fc-k`,
                        children: `عميل جديد`,
                      }),
                      jsxRuntime.jsxs(`div`, {
                        className: `fc-field`,
                        children: [
                          `منزل كابور`,
                          jsxRuntime.jsx(`span`, {
                            className: `fc-caret`,
                          }),
                        ],
                      }),
                      jsxRuntime.jsx(`div`, {
                        className: `fc-field fc-field--dim`,
                        children: `خطة 30 – 40 – 30`,
                      }),
                    ],
                  }),
                }),
                jsxRuntime.jsx(`div`, {
                  className: `fc fc--project`,
                  children: jsxRuntime.jsxs(`div`, {
                    className: `fc__in`,
                    children: [
                      jsxRuntime.jsxs(`div`, {
                        className: `fc-head`,
                        children: [
                          jsxRuntime.jsxs(`div`, {
                            children: [
                              jsxRuntime.jsx(`span`, {
                                className: `fc-title`,
                                children: `منزل القطاع 54`,
                              }),
                              jsxRuntime.jsx(`small`, {
                                className: `fc-sub`,
                                children: `آراف هومز · خطة 30 – 40 – 30`,
                              }),
                            ],
                          }),
                          jsxRuntime.jsx(`b`, {
                            className: `fc-amt`,
                            children: `₹12,00,000`,
                          }),
                        ],
                      }),
                      jsxRuntime.jsxs(`div`, {
                        className: `fc-prog`,
                        children: [
                          jsxRuntime.jsxs(`div`, {
                            className: `fc-row`,
                            children: [
                              jsxRuntime.jsx(`small`, {
                                children: `تقدّم سداد المشروع`,
                              }),
                              jsxRuntime.jsx(`small`, {
                                className: `fc-pct`,
                                children: `72٪ محصّل`,
                              }),
                            ],
                          }),
                          jsxRuntime.jsx(`div`, {
                            className: `fc-bar`,
                            children: jsxRuntime.jsx(`i`, {}),
                          }),
                          jsxRuntime.jsxs(`div`, {
                            className: `fc-row`,
                            children: [
                              jsxRuntime.jsxs(`span`, {
                                children: [
                                  jsxRuntime.jsx(`small`, {
                                    children: `المحصّل`,
                                  }),
                                  jsxRuntime.jsx(`b`, {
                                    className: `fc-recv`,
                                    children: `₹8,64,000`,
                                  }),
                                ],
                              }),
                              jsxRuntime.jsxs(`span`, {
                                className: `r`,
                                children: [
                                  jsxRuntime.jsx(`small`, {
                                    children: `المتبقي`,
                                  }),
                                  jsxRuntime.jsx(`b`, {
                                    children: `تلقائي`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                jsxRuntime.jsx(`div`, {
                  className: `fc fc--payment`,
                  children: jsxRuntime.jsxs(`div`, {
                    className: `fc__in`,
                    children: [
                      jsxRuntime.jsx(`em`, {
                        className: `fc-num`,
                        children: `02`,
                      }),
                      jsxRuntime.jsxs(`div`, {
                        className: `fc-pay`,
                        children: [
                          jsxRuntime.jsx(`b`, {
                            children: `الدفعة الثانية`,
                          }),
                          jsxRuntime.jsx(`small`, {
                            children: `30 نوفمبر · تذكير تلقائي`,
                          }),
                        ],
                      }),
                      jsxRuntime.jsx(`b`, {
                        className: `fc-amt fc-amt--s`,
                        children: `₹3,60,000`,
                      }),
                      jsxRuntime.jsx(`span`, {
                        className: `fc-chip`,
                        "data-s": `paid`,
                        children: `مدفوع`,
                      }),
                    ],
                  }),
                }),
                jsxRuntime.jsx(`div`, {
                  className: `fc fc--history`,
                  children: jsxRuntime.jsxs(`div`, {
                    className: `fc__in`,
                    children: [
                      jsxRuntime.jsxs(`div`, {
                        className: `fc-head`,
                        children: [
                          jsxRuntime.jsxs(`div`, {
                            children: [
                              jsxRuntime.jsx(`small`, {
                                className: `fc-k`,
                                children: `التوثيق`,
                              }),
                              jsxRuntime.jsx(`span`, {
                                className: `fc-title`,
                                children: `سجل المدفوعات`,
                              }),
                            ],
                          }),
                          jsxRuntime.jsx(`span`, {
                            className: `fc-btn fc-btn--ghost`,
                            children: `تسجيل تلقائي`,
                          }),
                        ],
                      }),
                      jsxRuntime.jsx(`div`, {
                        className: `fc-log`,
                        children: U2.map((e) =>
                          jsxRuntime.jsxs(
                            `div`,
                            {
                              className: `fc-log-row`,
                              children: [
                                jsxRuntime.jsx(`span`, {
                                  children: e[0],
                                }),
                                jsxRuntime.jsx(`span`, {
                                  children: e[1],
                                }),
                                jsxRuntime.jsx(`span`, {
                                  className:
                                    `fc-act fc-act--` +
                                    {
                                      تعديل: "updated",
                                      إضافة: "added",
                                      مدفوع: "paid",
                                    }[e[2]],
                                  children: e[2],
                                }),
                                jsxRuntime.jsx(`span`, {
                                  children: e[3],
                                }),
                              ],
                            },
                            e[0] + e[2],
                          ),
                        ),
                      }),
                    ],
                  }),
                }),
                jsxRuntime.jsx(`div`, {
                  className: `fc fc--toast`,
                  children: jsxRuntime.jsxs(`div`, {
                    className: `fc__in`,
                    children: [
                      jsxRuntime.jsx(`span`, {
                        className: `fc-ok`,
                        children: jsxRuntime.jsx(W2, {}),
                      }),
                      `أُرسل الإيصال بالبريد`,
                    ],
                  }),
                }),
                jsxRuntime.jsx(`div`, {
                  className: `fc fc--auto`,
                  children: jsxRuntime.jsxs(`div`, {
                    className: `fc__in`,
                    children: [
                      jsxRuntime.jsx(`span`, {
                        className: `fc-live`,
                      }),
                      `تمت المزامنة · بلا تدخل يدوي`,
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
      }),
    })
  );
}
export { Systems };
