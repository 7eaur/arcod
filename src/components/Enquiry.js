import {
  arc_a as React,
  arc_K as gsap,
  arc_Qs as useGSAP,
  arc_Q as jsxRuntime,
  arc_Ec as Aurora,
} from "../assets/index-BbIZOPof.js";
import { MascotSeat } from "./MascotScene.js";
import {
  contactEmail,
  phoneLabel,
  phoneLink,
  instagramUrl,
} from "../content/contact.js";
import { RotatingText, ClickSpark } from "./MotionEffects.js";
var serviceOptions = [
  `موقع إلكتروني`,
  `تطبيق ويب`,
  `بوابة عملاء`,
  `تطبيق حاسوب أو هاتف`,
  `أتمتة بالذكاء الاصطناعي`,
  `إعادة تصميم`,
  `أخرى`,
];
function Enquiry() {
  let sectionRef = React.useRef(null),
    [selectedServices, setServices] = React.useState([]),
    [status, setStatus] = React.useState(`idle`),
    [validationMessage, setMessage] = React.useState(``),
    [visible, setVisible] = React.useState(false),
    reduceMotion =
      typeof window !== "undefined" &&
      matchMedia(`(prefers-reduced-motion: reduce)`).matches;
  (React.useEffect(() => {
    let t = sectionRef.current;
    if (!t) return;
    let n = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      rootMargin: `100px`,
    });
    return (n.observe(t), () => n.disconnect());
  }, []),
    useGSAP(
      () => {
        gsap.matchMedia().add(`(prefers-reduced-motion: no-preference)`, () => {
          gsap.from(`.enq__field, .enq__group`, {
            y: 28,
            opacity: 0,
            duration: 0.9,
            ease: `expo.out`,
            stagger: 0.06,
            scrollTrigger: {
              trigger: `.enq__form`,
              start: `top 80%`,
            },
          });
        });
      },
      {
        scope: sectionRef,
      },
    ));
  let cardRef = React.useRef(null),
    f = React.useRef(false),
    p = (e, t) => {
      let n = cardRef.current;
      if (!n) return;
      let r = n.getBoundingClientRect();
      (n.style.setProperty(`--ex`, `${e - r.left}px`),
        n.style.setProperty(`--ey`, `${t - r.top}px`));
    },
    m = () => {
      (cardRef.current?.style.setProperty(`--ex`, `50%`),
        cardRef.current?.style.setProperty(`--ey`, `0%`));
    },
    h = () => {
      let e = cardRef.current;
      e &&
        (e.classList.remove(`on`),
        requestAnimationFrame(() =>
          requestAnimationFrame(() => e.classList.add(`on`)),
        ));
    },
    g = () => cardRef.current?.classList.remove(`on`),
    _ = (e) =>
      setServices((t) =>
        t.includes(e) ? t.filter((t) => t !== e) : [...t, e],
      );
  async function handleSubmit(e) {
    e.preventDefault();
    // Preview only. Never collect or transmit visitor details.
    const form = e.currentTarget;
    // Keep validation in Arabic even when the browser UI uses another language.
    for (const [field, message] of [
      ["name", "أدخل اسمك الكامل."],
      ["email", "أدخل عنوان بريد إلكتروني صحيحًا."],
      ["message", "اكتب نبذة عن مشروعك."],
    ]) {
      const input = form.elements.namedItem(field);
      if (!input.value.trim() || !input.validity.valid) {
        setMessage(message);
        input.focus();
        return;
      }
    }
    if (!selectedServices.length) {
      setMessage("اختر خدمة واحدة على الأقل.");
      return;
    }
    setMessage("");
    setStatus("sending");
    await new Promise((resolve) => setTimeout(resolve, 450));
    form.reset();
    setServices([]);
    setStatus("sent");
  }
  return jsxRuntime.jsxs(`section`, {
    className: `enq`,
    id: `enquire`,
    ref: sectionRef,
    "aria-labelledby": `enq-h`,
    children: [
      jsxRuntime.jsx(`div`, {
        className: `enq__aurora`,
        "aria-hidden": `true`,
        children: jsxRuntime.jsx(Aurora, {
          colorStops: [`#9cc2a6`, `#e7cf9b`, `#7fae93`],
          amplitude: 0.9,
          blend: 0.7,
          speed: 0.35,
          opacity: 0.5,
          paused: !visible || reduceMotion,
        }),
      }),
      jsxRuntime.jsx(`div`, {
        className: `gridbg enq__lines`,
        "aria-hidden": `true`,
      }),
      jsxRuntime.jsxs(`div`, {
        className: `wrap enq__grid`,
        children: [
          jsxRuntime.jsx(MascotSeat, {
            at: `enquire`,
          }),
          jsxRuntime.jsxs(`div`, {
            className: `enq__intro`,
            children: [
              jsxRuntime.jsx(`h2`, {
                className: `enq__h`,
                id: `enq-h`,
                "aria-label": `لنبنِ موقعك معًا.`,
                children: jsxRuntime.jsxs(`span`, {
                  className: `enq__rot`,
                  "aria-hidden": `true`,
                  children: [
                    jsxRuntime.jsx(`span`, {
                      className: `serif`,
                      children: `لنبنِ معًا`,
                    }),
                    jsxRuntime.jsx(RotatingText, {
                      texts: [`موقعك`, `تطبيقك`, `بوابة عملائك`, `لوحة تحكمك`],
                      splitBy: "words",
                      effect: `slide`,
                      rotationInterval: 2400,
                      staggerDuration: 0.02,
                      staggerFrom: `last`,
                      highlight: true,
                      highlightColor: `#1f4d3a`,
                      mainClassName: `enq__pill`,
                      auto: !reduceMotion,
                    }),
                  ],
                }),
              }),
              jsxRuntime.jsx(`p`, {
                className: `enq__lead`,
                children: `المكالمة الأولى مجانية. نرد خلال يوم.`,
              }),
              jsxRuntime.jsxs(`div`, {
                className: `ecards`,
                children: [
                  jsxRuntime.jsx(MascotSeat, {
                    at: `cards`,
                  }),
                  jsxRuntime.jsxs(`a`, {
                    className: `ecard`,
                    href: `mailto:${contactEmail}`,
                    children: [
                      jsxRuntime.jsx(`span`, {
                        className: `ecard__ic`,
                        children: jsxRuntime.jsxs(`svg`, {
                          width: `18`,
                          height: `18`,
                          viewBox: `0 0 24 24`,
                          fill: `none`,
                          stroke: `currentColor`,
                          strokeWidth: `2`,
                          "aria-hidden": `true`,
                          children: [
                            jsxRuntime.jsx(`rect`, {
                              x: `3`,
                              y: `5`,
                              width: `18`,
                              height: `14`,
                              rx: `3`,
                            }),
                            jsxRuntime.jsx(`path`, {
                              d: `m4 7 8 6 8-6`,
                            }),
                          ],
                        }),
                      }),
                      jsxRuntime.jsxs(`span`, {
                        className: `ecard__t`,
                        children: [
                          jsxRuntime.jsx(`small`, {
                            children: `البريد الإلكتروني`,
                          }),
                          jsxRuntime.jsx(`b`, {
                            children: contactEmail,
                          }),
                        ],
                      }),
                    ],
                  }),
                  jsxRuntime.jsxs(`a`, {
                    className: `ecard`,
                    href: phoneLink,
                    children: [
                      jsxRuntime.jsx(`span`, {
                        className: `ecard__ic`,
                        children: jsxRuntime.jsx(`svg`, {
                          width: `18`,
                          height: `18`,
                          viewBox: `0 0 24 24`,
                          fill: `none`,
                          stroke: `currentColor`,
                          strokeWidth: `2`,
                          "aria-hidden": `true`,
                          children: jsxRuntime.jsx(`path`, {
                            d: `M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2`,
                          }),
                        }),
                      }),
                      jsxRuntime.jsxs(`span`, {
                        className: `ecard__t`,
                        children: [
                          jsxRuntime.jsx(`small`, {
                            children: `اتصل بنا`,
                          }),
                          jsxRuntime.jsx(`b`, {
                            children: phoneLabel,
                          }),
                        ],
                      }),
                    ],
                  }),
                  jsxRuntime.jsxs(`a`, {
                    className: `ecard`,
                    href: instagramUrl,
                    target: `_blank`,
                    rel: `noopener`,
                    children: [
                      jsxRuntime.jsx(`span`, {
                        className: `ecard__ic`,
                        children: jsxRuntime.jsxs(`svg`, {
                          width: `18`,
                          height: `18`,
                          viewBox: `0 0 24 24`,
                          fill: `none`,
                          stroke: `currentColor`,
                          strokeWidth: `2`,
                          "aria-hidden": `true`,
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
                      }),
                      jsxRuntime.jsxs(`span`, {
                        className: `ecard__t`,
                        children: [
                          jsxRuntime.jsx(`small`, {
                            children: `إنستغرام`,
                          }),
                          jsxRuntime.jsx(`b`, {
                            children: `@avorastudio.app`,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          jsxRuntime.jsxs(`div`, {
            className: `enq__card`,
            ref: cardRef,
            onPointerEnter: (e) => {
              ((f.current = true), p(e.clientX, e.clientY), h());
            },
            onPointerLeave: (e) => {
              ((f.current = false),
                p(e.clientX, e.clientY),
                cardRef.current?.contains(document.activeElement) || g());
            },
            onFocus: () => {
              cardRef.current?.classList.contains(`on`) || (m(), h());
            },
            onBlur: (e) => {
              !f.current && !cardRef.current?.contains(e.relatedTarget) && g();
            },
            children: [
              jsxRuntime.jsx(`span`, {
                className: `enq__bloom`,
                "aria-hidden": `true`,
              }),
              status === `sent`
                ? jsxRuntime.jsxs(`div`, {
                    className: `enq__done`,
                    role: `status`,
                    children: [
                      jsxRuntime.jsx(`span`, {
                        className: `enq__tick`,
                        children: jsxRuntime.jsx(`svg`, {
                          width: `28`,
                          height: `28`,
                          viewBox: `0 0 24 24`,
                          fill: `none`,
                          stroke: `currentColor`,
                          strokeWidth: `2.6`,
                          "aria-hidden": `true`,
                          children: jsxRuntime.jsx(`path`, {
                            d: `m5 12 5 5 9-10`,
                          }),
                        }),
                      }),
                      jsxRuntime.jsx(`h3`, {
                        children: `اكتملت التجربة.`,
                      }),
                      jsxRuntime.jsx(`p`, {
                        children: `لم يُرسل أي طلب.`,
                      }),
                      jsxRuntime.jsx(`button`, {
                        type: `button`,
                        className: `btn btn--ghost`,
                        onClick: () => setStatus(`idle`),
                        children: `جرّب مرة أخرى`,
                      }),
                    ],
                  })
                : jsxRuntime.jsxs(`form`, {
                    className: `enq__form`,
                    onSubmit: handleSubmit,
                    noValidate: true,
                    children: [
                      jsxRuntime.jsxs(`div`, {
                        className: `enq__row`,
                        children: [
                          jsxRuntime.jsxs(`label`, {
                            className: `enq__field`,
                            children: [
                              jsxRuntime.jsx(`span`, {
                                children: `الاسم`,
                              }),
                              jsxRuntime.jsx(`input`, {
                                name: `name`,
                                required: true,
                                autoComplete: `name`,
                                placeholder: `الاسم الكامل`,
                              }),
                            ],
                          }),
                          jsxRuntime.jsxs(`label`, {
                            className: `enq__field`,
                            children: [
                              jsxRuntime.jsx(`span`, {
                                children: `البريد الإلكتروني`,
                              }),
                              jsxRuntime.jsx(`input`, {
                                name: `email`,
                                type: `email`,
                                required: true,
                                autoComplete: `email`,
                                placeholder: `name@example.com`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      jsxRuntime.jsxs(`fieldset`, {
                        className: `enq__group`,
                        children: [
                          jsxRuntime.jsx(`legend`, {
                            children: `ماذا تحتاج؟`,
                          }),
                          jsxRuntime.jsx(`div`, {
                            className: `enq__chips`,
                            children: serviceOptions.map((e) =>
                              jsxRuntime.jsx(
                                `button`,
                                {
                                  type: `button`,
                                  className:
                                    `enq__chip` +
                                    (selectedServices.includes(e) ? ` on` : ``),
                                  "aria-pressed": selectedServices.includes(e),
                                  onClick: () => _(e),
                                  children: e,
                                },
                                e,
                              ),
                            ),
                          }),
                        ],
                      }),
                      jsxRuntime.jsxs(`label`, {
                        className: `enq__field`,
                        children: [
                          jsxRuntime.jsx(`span`, {
                            children: `عن المشروع`,
                          }),
                          jsxRuntime.jsx(`textarea`, {
                            name: `message`,
                            required: true,
                            rows: 3,
                            placeholder: `صف نشاطك وأهدافك في بضعة أسطر`,
                          }),
                        ],
                      }),
                      jsxRuntime.jsx(`input`, {
                        className: `enq__hp`,
                        name: `website`,
                        tabIndex: -1,
                        autoComplete: `off`,
                        "aria-hidden": `true`,
                      }),
                      validationMessage &&
                        jsxRuntime.jsx(`p`, {
                          className: `enq__err`,
                          role: `alert`,
                          children: validationMessage,
                        }),
                      status === `error` &&
                        jsxRuntime.jsxs(`p`, {
                          className: `enq__err`,
                          role: `alert`,
                          children: [`حدث خطأ. راسلنا على `, contactEmail, `.`],
                        }),
                      jsxRuntime.jsx(`div`, {
                        className: `enq__foot`,
                        children: jsxRuntime.jsx(ClickSpark, {
                          sparkColor: [`#1f4d3a`, `#c3953f`],
                          sparkCount: 12,
                          sparkRadius: 34,
                          sparkSize: 9,
                          duration: 500,
                          style: {
                            width: `auto`,
                            height: `auto`,
                            display: `inline-block`,
                          },
                          children: jsxRuntime.jsxs(`button`, {
                            className: `btn btn--lg`,
                            type: `submit`,
                            disabled: status === `sending`,
                            children: [
                              status === `sending`
                                ? `جارٍ الإرسال…`
                                : `أرسل طلبك`,
                              jsxRuntime.jsx(`svg`, {
                                width: `16`,
                                height: `16`,
                                viewBox: `0 0 24 24`,
                                fill: `none`,
                                stroke: `currentColor`,
                                strokeWidth: `2.4`,
                                "aria-hidden": `true`,
                                children: jsxRuntime.jsx(`path`, {
                                  d: `M5 12h14M13 6l6 6-6 6`,
                                }),
                              }),
                            ],
                          }),
                        }),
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
export { Enquiry };
