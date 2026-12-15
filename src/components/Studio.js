import {
  arc_a as React,
  arc_K as gsap,
  arc_Z as ScrollTrigger,
  arc_Qs as useGSAP,
  arc_Q as jsxRuntime,
} from "../assets/index-BbIZOPof.js";
import { Counter } from "./Counter.js";
import { MascotSeat } from "./MascotScene.js";
import {
  founderInstagram,
  founderPortfolio,
  founderLinkedIn,
} from "../content/contact.js";
gsap.registerPlugin(ScrollTrigger, useGSAP);
var g4 = {
    width: 18,
    height: 18,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": true,
  },
  _4 = {
    insta: () =>
      jsxRuntime.jsxs(`svg`, {
        ...g4,
        children: [
          jsxRuntime.jsx(`rect`, {
            x: `3`,
            y: `3`,
            width: `18`,
            height: `18`,
            rx: `5`,
          }),
          jsxRuntime.jsx(`circle`, {
            cx: `12`,
            cy: `12`,
            r: `4`,
          }),
          jsxRuntime.jsx(`circle`, {
            cx: `17.5`,
            cy: `6.5`,
            r: `1`,
            fill: `currentColor`,
            stroke: `none`,
          }),
        ],
      }),
    linkedin: () =>
      jsxRuntime.jsxs(`svg`, {
        ...g4,
        children: [
          jsxRuntime.jsx(`rect`, {
            x: `3`,
            y: `3`,
            width: `18`,
            height: `18`,
            rx: `3`,
          }),
          jsxRuntime.jsx(`path`, {
            d: `M8 10.5V17M8 7.2v.01M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17`,
          }),
        ],
      }),
    web: () =>
      jsxRuntime.jsxs(`svg`, {
        ...g4,
        children: [
          jsxRuntime.jsx(`circle`, {
            cx: `12`,
            cy: `12`,
            r: `9`,
          }),
          jsxRuntime.jsx(`path`, {
            d: `M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18`,
          }),
        ],
      }),
    github: () =>
      jsxRuntime.jsx(`svg`, {
        width: `18`,
        height: `18`,
        viewBox: `0 0 24 24`,
        fill: `currentColor`,
        "aria-hidden": `true`,
        children: jsxRuntime.jsx(`path`, {
          d: `M12 .5C5.73.5.5 5.74.5 12.02c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56v-2.02c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.53 11.53 0 0 0 23.5 12C23.5 5.74 18.27.5 12 .5z`,
        }),
      }),
  },
  v4 = [
    {
      to: 5,
      suffix: `+`,
      label: `سنوات في تصميم البرمجيات`,
    },
    {
      to: 5,
      suffix: ``,
      label: `منتجات تعمل اليوم`,
    },
    {
      to: 24,
      suffix: ` س`,
      label: `مدة الرد على الاستفسارات`,
    },
    {
      to: 1,
      suffix: ``,
      label: `فريق واحد للتصميم والبرمجة`,
    },
  ],
  y4 = [
    {
      t: `الاكتشاف`,
      d: `مكالمة مجانية نفهم فيها نشاطك وعملاءك وكيف تقيس النجاح. تحصل بعدها على خطة واضحة وعرض سعر.`,
    },
    {
      t: `التصميم`,
      d: `نصمّم في المتصفح لتجرّب نسخة تعمل من موقعك أو تطبيقك منذ الأسبوع الأول.`,
    },
    {
      t: `التطوير`,
      d: `نطوّر برمجيات سريعة وآمنة تبدأ بالهاتف، مع النماذج ولوحات التحكم والمدفوعات وبوابات العملاء.`,
    },
    {
      t: `الإطلاق والدعم`,
      d: `ننشر المشروع ونربط النطاق والتحليلات ونواصل دعمه ليبقى سريعًا ومحدّثًا.`,
    },
  ],
  b4 = ({ icon: e, children: t, tone: n }) =>
    jsxRuntime.jsxs(`span`, {
      className: `spill spill--` + n,
      children: [
        jsxRuntime.jsx(`span`, {
          className: `spill__i`,
          "aria-hidden": `true`,
          children: e,
        }),
        t,
      ],
    });
function Studio() {
  let e = React.useRef(null),
    [t, n] = React.useState(0);
  useGSAP(
    () => {
      let t = gsap.utils.selector(e);
      gsap.matchMedia().add(`(prefers-reduced-motion: no-preference)`, () => {
        (gsap.fromTo(
          t(`.studio__say .w`),
          {
            opacity: 0.14,
          },
          {
            opacity: 1,
            stagger: 0.04,
            ease: `none`,
            scrollTrigger: {
              trigger: t(`.studio__say`)[0],
              start: `top 85%`,
              end: `bottom 50%`,
              scrub: true,
            },
          },
        ),
          gsap.from(t(`.spill`), {
            scale: 0.4,
            opacity: 0,
            rotation: () => gsap.utils.random(-14, 14),
            duration: 0.9,
            ease: `back.out(2.2)`,
            stagger: 0.12,
            scrollTrigger: {
              trigger: t(`.studio__say`)[0],
              start: `top 75%`,
            },
          }),
          gsap.from(t(`.studio__meta > *, .scard, .sstat, .sproc__row`), {
            y: 34,
            opacity: 0,
            duration: 1,
            ease: `expo.out`,
            stagger: 0.06,
            scrollTrigger: {
              trigger: t(`.studio__grid`)[0],
              start: `top 82%`,
            },
          }));
      });
    },
    {
      scope: e,
    },
  );
  let r = (e) =>
    e.split(` `).map((e, t) =>
      jsxRuntime.jsxs(
        `span`,
        {
          className: `w`,
          children: [e, ` `],
        },
        e + t,
      ),
    );
  return jsxRuntime.jsx(`section`, {
    className: `studio`,
    id: `about`,
    ref: e,
    "aria-labelledby": `about-h`,
    children: jsxRuntime.jsxs(`div`, {
      className: `wrap`,
      children: [
        jsxRuntime.jsxs(`div`, {
          className: `studio__meta mono`,
          children: [
            jsxRuntime.jsx(`span`, {
              children: `الاستوديو`,
            }),
            jsxRuntime.jsx(`span`, {
              children: `أفورا`,
            }),
            jsxRuntime.jsx(`span`, {
              children: `مواقع · تطبيقات · ذكاء اصطناعي`,
            }),
          ],
        }),
        jsxRuntime.jsx(`h2`, {
          className: `sr-only`,
          id: `about-h`,
          children: `عن أفورا`,
        }),
        jsxRuntime.jsxs(`div`, {
          className: `avospot`,
          children: [
            jsxRuntime.jsx(MascotSeat, {
              at: `studio`,
            }),
            jsxRuntime.jsxs(`p`, {
              className: `studio__say`,
              children: [
                r(`نجمع بين`),
                jsxRuntime.jsx(b4, {
                  tone: `lime`,
                  icon: jsxRuntime.jsx(`svg`, {
                    width: `16`,
                    height: `16`,
                    viewBox: `0 0 24 24`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2.2`,
                    children: jsxRuntime.jsx(`path`, {
                      d: `M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6`,
                    }),
                  }),
                  children: `التصميم`,
                }),
                ` `,
                r(`و`),
                jsxRuntime.jsx(b4, {
                  tone: `violet`,
                  icon: jsxRuntime.jsx(`svg`, {
                    width: `16`,
                    height: `16`,
                    viewBox: `0 0 24 24`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2.2`,
                    children: jsxRuntime.jsx(`path`, {
                      d: `m8 6-6 6 6 6M16 6l6 6-6 6`,
                    }),
                  }),
                  children: `الهندسة`,
                }),
                ` `,
                r(`ونستند إلى`),
                jsxRuntime.jsx(b4, {
                  tone: `pink`,
                  icon: jsxRuntime.jsxs(`svg`, {
                    width: `16`,
                    height: `16`,
                    viewBox: `0 0 24 24`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2.2`,
                    children: [
                      jsxRuntime.jsx(`circle`, {
                        cx: `12`,
                        cy: `12`,
                        r: `9`,
                      }),
                      jsxRuntime.jsx(`circle`, {
                        cx: `12`,
                        cy: `12`,
                        r: `5`,
                      }),
                      jsxRuntime.jsx(`circle`, {
                        cx: `12`,
                        cy: `12`,
                        r: `1.5`,
                        fill: `currentColor`,
                      }),
                    ],
                  }),
                  children: `استراتيجية عمل`,
                }),
                ` `,
                r(`لنطلق مواقع وتطبيقات تجذب العملاء`),
                jsxRuntime.jsx(`span`, {
                  className: `serif w`,
                  children: `وتدفعهم للعودة.`,
                }),
              ],
            }),
          ],
        }),
        jsxRuntime.jsx(`div`, {
          className: `sstats studio__stats`,
          children: v4.map((e) =>
            jsxRuntime.jsxs(
              `div`,
              {
                className: `sstat`,
                children: [
                  jsxRuntime.jsxs(`b`, {
                    children: [
                      jsxRuntime.jsx(Counter, {
                        to: e.to,
                        duration: 1.6,
                      }),
                      e.suffix,
                    ],
                  }),
                  jsxRuntime.jsx(`span`, {
                    children: e.label,
                  }),
                ],
              },
              e.label,
            ),
          ),
        }),
        jsxRuntime.jsxs(`div`, {
          className: `studio__grid`,
          children: [
            jsxRuntime.jsxs(`div`, {
              className: `studio__left`,
              children: [
                jsxRuntime.jsxs(`article`, {
                  className: `scard`,
                  children: [
                    jsxRuntime.jsxs(`div`, {
                      className: `scard__head`,
                      children: [
                        jsxRuntime.jsx(`img`, {
                          className: `scard__avatar`,
                          src: `/img/prerit.webp`,
                          alt: `صورة بريريت راجبوت`,
                          width: 675,
                          height: 900,
                          loading: `lazy`,
                        }),
                        jsxRuntime.jsxs(`div`, {
                          className: `scard__name`,
                          children: [
                            jsxRuntime.jsx(`h3`, {
                              children: `بريريت راجبوت`,
                            }),
                            jsxRuntime.jsx(`span`, {
                              className: `mono`,
                              children: `مؤسس أفورا`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    jsxRuntime.jsx(`p`, {
                      children: `خمس سنوات في تصميم البرمجيات. مدير العمليات في ليف ويل للتصميم، ويقود تطوير المواقع وتطبيقات الويب وبوابات العملاء.`,
                    }),
                    jsxRuntime.jsxs(`div`, {
                      className: `scard__links`,
                      children: [
                        jsxRuntime.jsxs(`span`, {
                          className: `scard__soc`,
                          children: [
                            jsxRuntime.jsxs(`a`, {
                              className: `scard__pill`,
                              href: founderPortfolio,
                              target: `_blank`,
                              rel: `noopener`,
                              "aria-label": `أعمال بريريت`,
                              children: [
                                jsxRuntime.jsxs(`svg`, {
                                  width: `24`,
                                  height: `24`,
                                  viewBox: `0 0 64 64`,
                                  "aria-hidden": `true`,
                                  children: [
                                    jsxRuntime.jsx(`rect`, {
                                      width: `64`,
                                      height: `64`,
                                      rx: `32`,
                                      fill: `#ffb700`,
                                    }),
                                    jsxRuntime.jsx(`path`, {
                                      transform: `translate(8 8) scale(.75)`,
                                      d: `M17 12h19a15 15 0 0 1 0 30h-8v10H17zM28 22v10h7a5 5 0 0 0 0-10z`,
                                      fill: `#17120a`,
                                    }),
                                  ],
                                }),
                                `معرض الأعمال`,
                              ],
                            }),
                            jsxRuntime.jsx(`a`, {
                              href: founderInstagram,
                              target: `_blank`,
                              rel: `noopener`,
                              "aria-label": `بريريت على إنستغرام`,
                              title: `إنستغرام`,
                              children: jsxRuntime.jsx(_4.insta, {}),
                            }),
                            jsxRuntime.jsx(`a`, {
                              href: founderLinkedIn,
                              target: `_blank`,
                              rel: `noopener`,
                              "aria-label": `بريريت على لينكدإن`,
                              title: `لينكدإن`,
                              children: jsxRuntime.jsx(_4.linkedin, {}),
                            }),
                          ],
                        }),
                        jsxRuntime.jsx(`a`, {
                          className: `scard__cta`,
                          href: `#enquire`,
                          children: `ابدأ مشروعك ←`,
                        }),
                      ],
                    }),
                  ],
                }),
                jsxRuntime.jsxs(`article`, {
                  className: `scard`,
                  children: [
                    jsxRuntime.jsxs(`div`, {
                      className: `scard__head`,
                      children: [
                        jsxRuntime.jsx(`img`, {
                          className: `scard__avatar`,
                          src: `/img/sawar.webp`,
                          alt: `صورة ساوار براتاب سينغ`,
                          width: 220,
                          height: 220,
                          loading: `lazy`,
                        }),
                        jsxRuntime.jsxs(`div`, {
                          className: `scard__name`,
                          children: [
                            jsxRuntime.jsx(`h3`, {
                              children: `ساوار براتاب سينغ`,
                            }),
                            jsxRuntime.jsx(`span`, {
                              className: `mono`,
                              children: `شريك مؤسس في أفورا`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    jsxRuntime.jsx(`p`, {
                      children: `مطوّر واجهات وخوادم يقود التطبيقات والذكاء الاصطناعي والتكاملات. طوّر سايميوز للإملاء المحلي على ماك وويندوز ولينكس، ووايلاين للتنقّل على الويب وآيفون.`,
                    }),
                    jsxRuntime.jsxs(`div`, {
                      className: `scard__links`,
                      children: [
                        jsxRuntime.jsxs(`span`, {
                          className: `scard__soc`,
                          children: [
                            jsxRuntime.jsx(`a`, {
                              href: `https://sawarpratapsingh.vercel.app`,
                              target: `_blank`,
                              rel: `noopener`,
                              "aria-label": `أعمال ساوار`,
                              title: `معرض الأعمال`,
                              children: jsxRuntime.jsx(_4.web, {}),
                            }),
                            jsxRuntime.jsx(`a`, {
                              href: `https://github.com/SawarSingh`,
                              target: `_blank`,
                              rel: `noopener`,
                              "aria-label": `ساوار على غيت هب`,
                              title: `غيت هب`,
                              children: jsxRuntime.jsx(_4.github, {}),
                            }),
                            jsxRuntime.jsx(`a`, {
                              href: `https://www.linkedin.com/in/sawar-singh-04a08514b/`,
                              target: `_blank`,
                              rel: `noopener`,
                              "aria-label": `ساوار على لينكدإن`,
                              title: `لينكدإن`,
                              children: jsxRuntime.jsx(_4.linkedin, {}),
                            }),
                          ],
                        }),
                        jsxRuntime.jsx(`a`, {
                          className: `scard__cta`,
                          href: `#enquire`,
                          children: `ابدأ مشروعك ←`,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            jsxRuntime.jsxs(`div`, {
              className: `studio__right`,
              children: [
                jsxRuntime.jsx(MascotSeat, {
                  at: `process`,
                }),
                jsxRuntime.jsx(`div`, {
                  className: `sproc`,
                  role: `list`,
                  "aria-label": `مراحل تنفيذ المشروع`,
                  children: y4.map((e, r) =>
                    jsxRuntime.jsxs(
                      `div`,
                      {
                        role: `listitem`,
                        tabIndex: 0,
                        className: `sproc__row` + (t === r ? ` on` : ``),
                        onPointerEnter: () => n(r),
                        onFocus: () => n(r),
                        children: [
                          jsxRuntime.jsxs(`span`, {
                            className: `sproc__n mono`,
                            children: [`0`, r + 1],
                          }),
                          jsxRuntime.jsxs(`div`, {
                            className: `sproc__c`,
                            children: [
                              jsxRuntime.jsx(`h4`, {
                                children: e.t,
                              }),
                              jsxRuntime.jsx(`div`, {
                                className: `sproc__d`,
                                children: jsxRuntime.jsx(`p`, {
                                  children: e.d,
                                }),
                              }),
                            ],
                          }),
                          jsxRuntime.jsx(`span`, {
                            className: `sproc__arrow`,
                            "aria-hidden": `true`,
                            children: jsxRuntime.jsx(`svg`, {
                              width: `18`,
                              height: `18`,
                              viewBox: `0 0 24 24`,
                              fill: `none`,
                              stroke: `currentColor`,
                              strokeWidth: `2.4`,
                              children: jsxRuntime.jsx(`path`, {
                                d: `M7 17 17 7M8 7h9v9`,
                              }),
                            }),
                          }),
                        ],
                      },
                      e.t,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
export { Studio };
