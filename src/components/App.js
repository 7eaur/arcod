import {
  arc_a as React,
  arc_o as ReactDOM,
  arc_K as gsap,
  arc_Z as ScrollTrigger,
  arc_Qs as useGSAP,
  arc_hc as Lenis,
  arc_Q as jsxRuntime,
  arc_Ec as Aurora,
  arc_ol as SplitText,
  arc__l as _l,
  arc_Cl as Cl,
  arc_Ml as Magnet,
} from "../assets/index-BbIZOPof.js";
import { Counter } from "./Counter.js";
import { MascotSeat, MascotScene } from "./MascotScene.js";
import { BuildScene } from "./BuildScene.js";
import { phoneLabel, phoneLink, instagramUrl } from "../content/contact.js";
import { Backdrop } from "./Backdrop.js";
import { ProjectVideo } from "./ProjectVideo.js";
import { Systems } from "./Systems.js";
import { Enquiry } from "./Enquiry.js";
import { Studio } from "./Studio.js";
import { Automations } from "./Automations.js";
import { videoDescriptions } from "../content/videoDescriptions.js";
import { BrandIcon, CopyEmail } from "./Brand.js";
import { ArrowIcon } from "./ArrowIcon.js";
import { projects } from "../content/projects.js";
function App() {
  let pageRef = React.useRef(null),
    reduceMotion =
      typeof window !== "undefined" &&
      matchMedia(`(prefers-reduced-motion: reduce)`).matches;
  return (
    React.useEffect(() => {
      if (reduceMotion) return;
      let e = new Lenis({
        anchors: true,
        lerp: 0.09,
      });
      e.on(`scroll`, ScrollTrigger.update);
      let n = (t) => e.raf(t * 1e3);
      return (
        gsap.ticker.add(n),
        gsap.ticker.lagSmoothing(0),
        () => {
          (gsap.ticker.remove(n), e.destroy());
        }
      );
    }, [reduceMotion]),
    React.useEffect(() => {
      let e = document.querySelector(`.dot`);
      if (!e) return;
      let t = gsap.quickTo(e, `x`, {
          duration: 0.25,
          ease: `power3`,
        }),
        n = gsap.quickTo(e, `y`, {
          duration: 0.25,
          ease: `power3`,
        }),
        r = (e) => {
          (t(e.clientX), n(e.clientY));
        },
        i = (t) =>
          e.classList.toggle(`big`, !!t.target.closest?.(`a, button, .pcard`));
      return (
        addEventListener(`pointermove`, r, {
          passive: true,
        }),
        addEventListener(`pointerover`, i),
        () => {
          (removeEventListener(`pointermove`, r),
            removeEventListener(`pointerover`, i));
        }
      );
    }, []),
    useGSAP(
      () => {
        (gsap.to(`.progress`, {
          scaleX: 1,
          ease: `none`,
          scrollTrigger: {
            start: 0,
            end: `max`,
            scrub: true,
          },
        }),
          gsap.matchMedia().add(
            {
              desktop: `(min-width: 901px)`,
              motion: `(prefers-reduced-motion: no-preference)`,
            },
            (e) => {
              let { desktop: t, motion: n } = e.conditions;
              if (!n) {
                gsap.set(`.reveal`, {
                  opacity: 1,
                  y: 0,
                });
                return;
              }
              gsap
                .timeline({
                  defaults: {
                    ease: `expo.out`,
                  },
                })
                .from(
                  `.nav`,
                  {
                    y: -40,
                    opacity: 0,
                    duration: 1.2,
                  },
                  0.6,
                )
                .from(
                  `.hero .lead, .hero .ctas`,
                  {
                    y: 30,
                    opacity: 0,
                    duration: 1.2,
                    stagger: 0.12,
                  },
                  0.7,
                )
                .from(
                  `.hero__scroll`,
                  {
                    opacity: 0,
                    y: -10,
                    duration: 1,
                  },
                  1.8,
                )
                .from(
                  `.hero__bg`,
                  {
                    scale: 1.18,
                    opacity: 0,
                    duration: 2.4,
                    ease: `power3.out`,
                  },
                  0,
                );
              let r = document.querySelector(`.hero`),
                i = gsap.quickTo(`.hero__spot`, `x`, {
                  duration: 0.8,
                  ease: `power3`,
                }),
                a = gsap.quickTo(`.hero__spot`, `y`, {
                  duration: 0.8,
                  ease: `power3`,
                }),
                o = gsap.utils.toArray(`.hchip`).map((e, t) => ({
                  x: gsap.quickTo(e, `x`, {
                    duration: 1,
                    ease: `power3`,
                  }),
                  y: gsap.quickTo(e, `y`, {
                    duration: 1,
                    ease: `power3`,
                  }),
                  k: (t + 1) * 10,
                })),
                s = (e) => {
                  let t = r.getBoundingClientRect();
                  (i(e.clientX - t.left), a(e.clientY - t.top));
                  let n = e.clientX / innerWidth - 0.5,
                    s = e.clientY / innerHeight - 0.5;
                  o.forEach((e) => {
                    (e.x(-n * e.k * 2), e.y(-s * e.k * 2));
                  });
                };
              if (
                (t &&
                  gsap.to(`.hero__swap`, {
                    y: 100,
                    scale: 0.94,
                    opacity: 0.6,
                    ease: `none`,
                    scrollTrigger: {
                      trigger: `.hero`,
                      start: `top top`,
                      end: `bottom top`,
                      scrub: 1,
                    },
                  }),
                r.addEventListener(`pointermove`, s),
                gsap.to(`.hero__copy`, {
                  yPercent: -12,
                  opacity: 0.2,
                  ease: `none`,
                  scrollTrigger: {
                    trigger: `.hero`,
                    start: `top top`,
                    end: `bottom top`,
                    scrub: true,
                  },
                }),
                ScrollTrigger.batch(`.reveal`, {
                  start: `top 88%`,
                  onEnter: (e) =>
                    gsap.to(e, {
                      opacity: 1,
                      y: 0,
                      duration: 1.1,
                      ease: `expo.out`,
                      stagger: 0.08,
                      overwrite: true,
                    }),
                  onLeave: (e) =>
                    gsap.to(e, {
                      opacity: 1,
                      y: 0,
                      duration: 0.6,
                      overwrite: true,
                    }),
                }),
                t)
              ) {
                let e = document.querySelector(`.hwork__track`),
                  t = () => e.scrollWidth - innerWidth,
                  n = document.querySelector(`.hwork__count b`);
                (gsap.to(e, {
                  x: () => -t(),
                  ease: `none`,
                  scrollTrigger: {
                    trigger: `.hwork__pin`,
                    pin: true,
                    scrub: 1,
                    end: () => `+=` + t(),
                    invalidateOnRefresh: true,
                    onUpdate: (e) => {
                      gsap.set(`.hwork__bar i`, {
                        scaleX: e.progress,
                      });
                      let t =
                        document.querySelectorAll(
                          `.hwork__track .pcard`,
                        ).length;
                      n.textContent =
                        `0` +
                        Math.min(t, Math.floor(e.progress * (t - 0.001)) + 1);
                    },
                  },
                }),
                  gsap.utils
                    .toArray(`.pcard__media .pv__art`)
                    .forEach((e, n) => {
                      gsap.fromTo(
                        e,
                        {
                          xPercent: 6 + n * 2,
                          yPercent: 0,
                        },
                        {
                          xPercent: -6,
                          yPercent: -8,
                          ease: `none`,
                          scrollTrigger: {
                            trigger: `.hwork`,
                            start: `top top`,
                            end: () => `+=` + t(),
                            scrub: true,
                          },
                        },
                      );
                    }));
              }
              return () => r.removeEventListener(`pointermove`, s);
            },
          ));
        let e = () => {
          (ScrollTrigger.sort(), ScrollTrigger.refresh());
        };
        (e(),
          document.readyState === `complete`
            ? e()
            : addEventListener(`load`, e, {
                once: true,
              }),
          document.fonts?.ready.then(e));
      },
      {
        scope: pageRef,
      },
    ),
    jsxRuntime.jsxs(`div`, {
      ref: pageRef,
      children: [
        jsxRuntime.jsx(`div`, {
          className: `grain`,
          "aria-hidden": `true`,
        }),
        jsxRuntime.jsx(`div`, {
          className: `progress`,
          "aria-hidden": `true`,
        }),
        jsxRuntime.jsx(`div`, {
          className: `dot`,
          "aria-hidden": `true`,
        }),
        jsxRuntime.jsxs(`nav`, {
          className: `nav`,
          "aria-label": `Main`,
          children: [
            jsxRuntime.jsxs(`a`, {
              className: `nav__logo`,
              href: `#top`,
              "aria-label": `Avora, back to top`,
              children: [
                jsxRuntime.jsx(BrandIcon, {
                  size: 32,
                }),
                `Avora`,
              ],
            }),
            jsxRuntime.jsx(`a`, {
              className: `nl`,
              href: `#work`,
              children: `Work`,
            }),
            jsxRuntime.jsx(`a`, {
              className: `nl`,
              href: `#craft`,
              children: `Services`,
            }),
            jsxRuntime.jsx(`a`, {
              className: `nl`,
              href: `#flow`,
              children: `Systems`,
            }),
            jsxRuntime.jsx(`a`, {
              className: `nl`,
              href: `#automations`,
              children: `Automations`,
            }),
            jsxRuntime.jsx(`a`, {
              className: `nl`,
              href: `#about`,
              children: `Studio`,
            }),
            jsxRuntime.jsx(`a`, {
              className: `nl`,
              href: `#enquire`,
              children: `Contact`,
            }),
            jsxRuntime.jsxs(`a`, {
              className: `btn`,
              href: `#enquire`,
              children: [
                `Start a project `,
                jsxRuntime.jsx(ArrowIcon, {
                  size: 14,
                }),
              ],
            }),
          ],
        }),
        jsxRuntime.jsxs(`main`, {
          id: `top`,
          children: [
            jsxRuntime.jsxs(`section`, {
              className: `hero`,
              children: [
                jsxRuntime.jsx(`div`, {
                  className: `hero__bg`,
                  "aria-hidden": `true`,
                  children: jsxRuntime.jsx(Aurora, {
                    colorStops: [`#9cc2a6`, `#e7cf9b`, `#7fae93`],
                    amplitude: 0.9,
                    blend: 0.7,
                    speed: 0.35,
                    opacity: 0.55,
                    mouseInteraction: true,
                    paused: reduceMotion,
                  }),
                }),
                jsxRuntime.jsx(Backdrop, {}),
                jsxRuntime.jsx(`div`, {
                  className: `hero__spot`,
                  "aria-hidden": `true`,
                }),
                jsxRuntime.jsxs(`a`, {
                  className: `hero__scroll mono`,
                  href: `#work`,
                  "aria-label": `Scroll to our work`,
                  children: [
                    jsxRuntime.jsx(`span`, {
                      className: `hero__mouse`,
                      children: jsxRuntime.jsx(`i`, {}),
                    }),
                    `Scroll`,
                  ],
                }),
                jsxRuntime.jsxs(`div`, {
                  className: `wrap hero__grid`,
                  children: [
                    jsxRuntime.jsxs(`div`, {
                      className: `hero__copy`,
                      children: [
                        jsxRuntime.jsxs(`h1`, {
                          className: `h1`,
                          "aria-label": `We build websites that feel alive.`,
                          children: [
                            jsxRuntime.jsx(SplitText, {
                              tag: `span`,
                              text: `We build`,
                              splitType: `chars`,
                              effect: `rise`,
                              trigger: `load`,
                              delay: 22,
                              duration: 1.1,
                              mask: true,
                              textAlign: `left`,
                            }),
                            ` `,
                            jsxRuntime.jsx(SplitText, {
                              tag: `span`,
                              className: `h1__green`,
                              text: `websites`,
                              splitType: `chars`,
                              effect: `rise`,
                              trigger: `load`,
                              delay: 34,
                              duration: 1.2,
                              mask: true,
                              textAlign: `left`,
                            }),
                            ` `,
                            jsxRuntime.jsx(SplitText, {
                              tag: `span`,
                              text: `that feel`,
                              splitType: `chars`,
                              effect: `rise`,
                              trigger: `load`,
                              delay: 46,
                              duration: 1.3,
                              mask: true,
                              textAlign: `left`,
                            }),
                            ` `,
                            jsxRuntime.jsx(`span`, {
                              className: `h1__alive`,
                              children: jsxRuntime.jsx(SplitText, {
                                tag: `span`,
                                className: `serif`,
                                text: `alive.`,
                                splitType: `chars`,
                                effect: `blur`,
                                trigger: `load`,
                                delay: 60,
                                duration: 1.2,
                                textAlign: `left`,
                              }),
                            }),
                          ],
                        }),
                        jsxRuntime.jsxs(`p`, {
                          className: `lead`,
                          children: [
                            `Avora is a design and development studio. We plan, build and launch websites, web apps and client portals for growing businesses, and `,
                            jsxRuntime.jsx(`strong`, {
                              children: `everything we ship is live`,
                            }),
                            `.`,
                          ],
                        }),
                        jsxRuntime.jsxs(`div`, {
                          className: `ctas`,
                          children: [
                            jsxRuntime.jsx(Magnet, {
                              padding: 80,
                              magnetStrength: 4,
                              children: jsxRuntime.jsxs(`a`, {
                                className: `btn btn--lg`,
                                href: `#work`,
                                children: [
                                  `See our work `,
                                  jsxRuntime.jsx(ArrowIcon, {}),
                                ],
                              }),
                            }),
                            jsxRuntime.jsx(Magnet, {
                              padding: 80,
                              magnetStrength: 4,
                              children: jsxRuntime.jsx(CopyEmail, {}),
                            }),
                          ],
                        }),
                      ],
                    }),
                    jsxRuntime.jsx(`div`, {
                      className: `hero__swap`,
                      children: jsxRuntime.jsx(`div`, {
                        className: `hero__tilt`,
                        children: jsxRuntime.jsx(BuildScene, {}),
                      }),
                    }),
                  ],
                }),
              ],
            }),
            jsxRuntime.jsx(`section`, {
              className: `hwork`,
              id: `work`,
              "aria-labelledby": `work-h`,
              children: jsxRuntime.jsxs(`div`, {
                className: `hwork__pin`,
                children: [
                  jsxRuntime.jsxs(`div`, {
                    className: `wrap hwork__head`,
                    children: [
                      jsxRuntime.jsx(`div`, {
                        children: jsxRuntime.jsxs(`h2`, {
                          className: `h2`,
                          id: `work-h`,
                          children: [
                            `Recent launches, `,
                            jsxRuntime.jsx(`span`, {
                              className: `serif`,
                              children: `all live`,
                            }),
                          ],
                        }),
                      }),
                      jsxRuntime.jsxs(`div`, {
                        className: `hwork__count`,
                        children: [
                          jsxRuntime.jsx(`b`, {
                            children: `01`,
                          }),
                          ` / `,
                          String(projects.length).padStart(2, `0`),
                        ],
                      }),
                      jsxRuntime.jsx(MascotSeat, {
                        at: `work`,
                      }),
                    ],
                  }),
                  jsxRuntime.jsxs(`div`, {
                    className: `hwork__track`,
                    children: [
                      projects.map((e) =>
                        jsxRuntime.jsxs(
                          `article`,
                          {
                            className: `pcard`,
                            style: {
                              "--c": e.color,
                            },
                            children: [
                              jsxRuntime.jsxs(`div`, {
                                className: `pcard__info`,
                                children: [
                                  jsxRuntime.jsxs(`div`, {
                                    children: [
                                      jsxRuntime.jsx(`h3`, {
                                        children: e.title,
                                      }),
                                      jsxRuntime.jsx(`p`, {
                                        children: e.text,
                                      }),
                                      jsxRuntime.jsx(`div`, {
                                        className: `tags`,
                                        children: e.tags.map((e) =>
                                          jsxRuntime.jsx(
                                            `span`,
                                            {
                                              children: e,
                                            },
                                            e,
                                          ),
                                        ),
                                      }),
                                    ],
                                  }),
                                  jsxRuntime.jsxs(`a`, {
                                    className: `go`,
                                    href: e.href,
                                    target: `_blank`,
                                    rel: `noopener`,
                                    children: [
                                      jsxRuntime.jsx(`i`, {
                                        children: jsxRuntime.jsx(ArrowIcon, {}),
                                      }),
                                      e.cta,
                                    ],
                                  }),
                                ],
                              }),
                              jsxRuntime.jsx(`div`, {
                                className: `pcard__media`,
                                children: jsxRuntime.jsx(ProjectVideo, {
                                  name: e.kind,
                                  label: videoDescriptions[e.kind],
                                }),
                              }),
                            ],
                          },
                          e.title,
                        ),
                      ),
                      jsxRuntime.jsx(`div`, {
                        style: {
                          flex: `0 0 var(--pad)`,
                        },
                      }),
                    ],
                  }),
                  jsxRuntime.jsx(`div`, {
                    className: `hwork__bar`,
                    children: jsxRuntime.jsx(`i`, {}),
                  }),
                ],
              }),
            }),
            jsxRuntime.jsx(`section`, {
              className: `sec statement`,
              children: jsxRuntime.jsxs(`div`, {
                className: `wrap`,
                children: [
                  jsxRuntime.jsx(MascotSeat, {
                    at: `statement`,
                  }),
                  jsxRuntime.jsx(`div`, {
                    className: `eyebrow mono`,
                    children: `How we work`,
                  }),
                  jsxRuntime.jsx(_l, {
                    baseOpacity: 0.12,
                    enableBlur: true,
                    blurStrength: 6,
                    baseRotation: 2,
                    mode: `scrub`,
                    wordAnimationEnd: `bottom 55%`,
                    accentWords: [
                      `browser`,
                      `working`,
                      `product`,
                      `first`,
                      `week`,
                    ],
                    children: `No endless decks or mockups. We design in the browser, so your team is clicking through a working product from the first week.`,
                  }),
                ],
              }),
            }),
            jsxRuntime.jsx(`section`, {
              className: `sec`,
              id: `craft`,
              "aria-labelledby": `craft-h`,
              style: {
                paddingTop: 0,
              },
              children: jsxRuntime.jsxs(`div`, {
                className: `wrap`,
                children: [
                  jsxRuntime.jsxs(`div`, {
                    className: `avospot`,
                    children: [
                      jsxRuntime.jsxs(`h2`, {
                        className: `h2 reveal`,
                        id: `craft-h`,
                        children: [
                          `What we build `,
                          jsxRuntime.jsx(`span`, {
                            className: `serif`,
                            children: `for your business`,
                          }),
                        ],
                      }),
                      jsxRuntime.jsx(MascotSeat, {
                        at: `craft`,
                      }),
                    ],
                  }),
                  jsxRuntime.jsxs(`div`, {
                    className: `bento`,
                    children: [
                      jsxRuntime.jsxs(Cl, {
                        className: `tile t-a reveal`,
                        spotlightColor: `rgba(31, 77, 58, 0.14)`,
                        theme: `light`,
                        children: [
                          jsxRuntime.jsxs(`div`, {
                            className: `inner`,
                            children: [
                              jsxRuntime.jsxs(`div`, {
                                className: `copy`,
                                children: [
                                  jsxRuntime.jsx(`h4`, {
                                    children: `Websites, mobile first`,
                                  }),
                                  jsxRuntime.jsx(`p`, {
                                    children: `Fast, responsive sites designed for your customers' phones first, then scaled up to desktop. Built to bring in enquiries.`,
                                  }),
                                ],
                              }),
                              jsxRuntime.jsxs(`div`, {
                                style: {
                                  position: `relative`,
                                  zIndex: 2,
                                },
                                children: [
                                  jsxRuntime.jsxs(`div`, {
                                    className: `big`,
                                    children: [
                                      jsxRuntime.jsx(Counter, {
                                        to: projects.length,
                                        duration: 1.6,
                                      }),
                                      jsxRuntime.jsx(`sup`, {
                                        children: `live`,
                                      }),
                                    ],
                                  }),
                                  jsxRuntime.jsx(`p`, {
                                    className: `mono`,
                                    style: {
                                      marginTop: 10,
                                    },
                                    children: `products launched and running`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          jsxRuntime.jsx(`img`, {
                            className: `lw`,
                            src: `/img/livewell-services.jpg`,
                            alt: ``,
                            loading: `lazy`,
                          }),
                          jsxRuntime.jsx(`div`, {
                            className: `phone`,
                            children: jsxRuntime.jsx(`img`, {
                              src: `/img/bloom-phone.jpg`,
                              alt: `Bloom's Today screen on a phone`,
                              loading: `lazy`,
                            }),
                          }),
                        ],
                      }),
                      jsxRuntime.jsxs(Cl, {
                        className: `tile t-b reveal`,
                        spotlightColor: `rgba(195, 149, 63, 0.2)`,
                        theme: `light`,
                        children: [
                          jsxRuntime.jsx(`h4`, {
                            children: `Web apps and tools`,
                          }),
                          jsxRuntime.jsx(`p`, {
                            children: `Calculators, booking and logic that just work.`,
                          }),
                          jsxRuntime.jsxs(`div`, {
                            className: `ev`,
                            children: [
                              jsxRuntime.jsx(`small`, {
                                children: `Total balance`,
                              }),
                              jsxRuntime.jsxs(`strong`, {
                                children: [
                                  `₹`,
                                  jsxRuntime.jsx(Counter, {
                                    to: 380,
                                    duration: 1.8,
                                  }),
                                  `.00`,
                                ],
                              }),
                              jsxRuntime.jsx(`div`, {
                                className: `bar`,
                                children: jsxRuntime.jsx(`i`, {}),
                              }),
                            ],
                          }),
                        ],
                      }),
                      jsxRuntime.jsxs(Cl, {
                        className: `tile t-c reveal`,
                        spotlightColor: `rgba(31, 77, 58, 0.12)`,
                        theme: `light`,
                        children: [
                          jsxRuntime.jsx(`h4`, {
                            children: `Our stack`,
                          }),
                          jsxRuntime.jsx(`p`, {
                            children: `Modern tools that get you live in weeks, not months.`,
                          }),
                          jsxRuntime.jsxs(`div`, {
                            className: `icons`,
                            children: [
                              jsxRuntime.jsx(`span`, {
                                children: jsxRuntime.jsx(`img`, {
                                  src: `/assets/icons/replit-icon.svg`,
                                  width: 24,
                                  height: 24,
                                  alt: `Replit`,
                                }),
                              }),
                              jsxRuntime.jsx(`span`, {
                                children: jsxRuntime.jsx(`img`, {
                                  src: `/assets/icons/claude.svg`,
                                  width: 24,
                                  height: 24,
                                  alt: `Claude`,
                                }),
                              }),
                              jsxRuntime.jsx(`span`, {
                                children: jsxRuntime.jsx(`svg`, {
                                  width: `24`,
                                  height: `24`,
                                  viewBox: `0 0 24 24`,
                                  fill: `none`,
                                  stroke: `currentColor`,
                                  strokeWidth: `1.8`,
                                  "aria-label": `Code`,
                                  children: jsxRuntime.jsx(`path`, {
                                    d: `m8 6-6 6 6 6M16 6l6 6-6 6`,
                                  }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      jsxRuntime.jsxs(Cl, {
                        className: `tile t-d reveal`,
                        spotlightColor: `rgba(195, 149, 63, 0.18)`,
                        theme: `light`,
                        children: [
                          jsxRuntime.jsx(`h4`, {
                            children: `App design, end to end`,
                          }),
                          jsxRuntime.jsxs(`div`, {
                            className: `rows`,
                            children: [
                              jsxRuntime.jsxs(`div`, {
                                children: [
                                  jsxRuntime.jsx(`span`, {
                                    children: `Today · Calendar`,
                                  }),
                                  jsxRuntime.jsx(`span`, {
                                    children: `Bloom`,
                                  }),
                                ],
                              }),
                              jsxRuntime.jsxs(`div`, {
                                children: [
                                  jsxRuntime.jsx(`span`, {
                                    children: `Check-in · Insights`,
                                  }),
                                  jsxRuntime.jsx(`span`, {
                                    children: `Bloom`,
                                  }),
                                ],
                              }),
                              jsxRuntime.jsxs(`div`, {
                                children: [
                                  jsxRuntime.jsx(`span`, {
                                    children: `Learn · Settings`,
                                  }),
                                  jsxRuntime.jsx(`span`, {
                                    children: `Bloom`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      jsxRuntime.jsx(Cl, {
                        className: `tile t-e reveal`,
                        spotlightColor: `rgba(31, 77, 58, 0.12)`,
                        theme: `light`,
                        children: jsxRuntime.jsxs(`div`, {
                          className: `inner`,
                          children: [
                            jsxRuntime.jsxs(`div`, {
                              children: [
                                jsxRuntime.jsx(`h4`, {
                                  children: `Content your customers understand`,
                                }),
                                jsxRuntime.jsx(`p`, {
                                  children: `We write and illustrate in plain words, like Bloom's Learn cards, so customers get it without a manual.`,
                                }),
                              ],
                            }),
                            jsxRuntime.jsx(`img`, {
                              src: `/img/bloom-learn.jpg`,
                              alt: `Bloom's Learn section`,
                              loading: `lazy`,
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            }),
            jsxRuntime.jsx(Systems, {}),
            jsxRuntime.jsx(Automations, {}),
            jsxRuntime.jsx(Studio, {}),
            jsxRuntime.jsx(Enquiry, {}),
          ],
        }),
        jsxRuntime.jsx(`footer`, {
          children: jsxRuntime.jsxs(`div`, {
            className: `wrap`,
            children: [
              jsxRuntime.jsxs(`span`, {
                className: `foot__brand`,
                children: [
                  jsxRuntime.jsx(BrandIcon, {
                    size: 32,
                  }),
                  `© 2026 Avora`,
                ],
              }),
              jsxRuntime.jsxs(`nav`, {
                "aria-label": `Footer`,
                children: [
                  jsxRuntime.jsx(`a`, {
                    href: phoneLink,
                    children: phoneLabel,
                  }),
                  jsxRuntime.jsx(`a`, {
                    href: instagramUrl,
                    target: `_blank`,
                    rel: `noopener`,
                    children: `Instagram`,
                  }),
                  jsxRuntime.jsx(`a`, {
                    href: `/privacy.html`,
                    children: `Privacy`,
                  }),
                  jsxRuntime.jsxs(`a`, {
                    className: `foot__dash`,
                    href: `https://avorastudio.vercel.app/admin`,
                    rel: `nofollow`,
                    children: [
                      jsxRuntime.jsxs(`svg`, {
                        width: `14`,
                        height: `14`,
                        viewBox: `0 0 24 24`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `2.2`,
                        "aria-hidden": `true`,
                        children: [
                          jsxRuntime.jsx(`rect`, {
                            x: `5`,
                            y: `11`,
                            width: `14`,
                            height: `9`,
                            rx: `2`,
                          }),
                          jsxRuntime.jsx(`path`, {
                            d: `M8 11V8a4 4 0 0 1 8 0v3`,
                          }),
                        ],
                      }),
                      `Team dashboard`,
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        jsxRuntime.jsx(MascotScene, {}),
      ],
    })
  );
}
ReactDOM.createRoot(document.getElementById(`root`)).render(
  jsxRuntime.jsx(React.StrictMode, {
    children: jsxRuntime.jsx(App, {}),
  }),
);
