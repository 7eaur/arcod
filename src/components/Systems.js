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
      t: `Collect`,
      d: `Clients, plans and documents live in one place instead of chats and spreadsheets.`,
    },
    {
      k: `02`,
      t: `Track`,
      d: `Payments, due dates and progress update themselves the moment something changes.`,
    },
    {
      k: `03`,
      t: `Record`,
      d: `Every edit is logged with who, what and when, so nothing slips and nobody has to ask.`,
    },
  ],
  U2 = [
    [`16 Nov`, `2nd term`, `Updated`, `₹2,00,000 → ₹3,60,000`],
    [`02 Nov`, `2nd term`, `Added`, `₹3,60,000 due 30 Nov`],
    [`24 Oct`, `1st term`, `Paid`, `Receipt sent to client`],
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
                  ((r.textContent = Math.round(e) + `% received`),
                    (o.textContent = s(Math.round((12e3 * e) / 100) * 100)),
                    gsap.set(i, {
                      scaleX: e / 100,
                    }));
                  let t = e > 60 ? `paid` : e > 30 ? `part` : `due`;
                  ((a.textContent =
                    t === `paid` ? `Paid` : t === `part` ? `Part paid` : `Due`),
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
                      xPercent: -70,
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
                      xPercent: -40,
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
                      x: -30,
                      opacity: 0,
                      stagger: 0.12,
                      duration: 0.6,
                    },
                    0.5,
                  )
                  .from(
                    t(`.fc--project`),
                    {
                      xPercent: 60,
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
                      xPercent: 80,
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
                    `Your busywork, `,
                    jsxRuntime.jsx(`span`, {
                      className: `serif`,
                      children: `on autopilot.`,
                    }),
                  ],
                }),
                jsxRuntime.jsx(`p`, {
                  className: `flow__lead`,
                  children: `Beyond the website, we build the systems that run your business: client portals and dashboards that make your process automated, structured and smooth. Like the payments manager we built for Livewell Design Studios.`,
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
              "aria-label": `Illustration of a client payments dashboard: a client list, project payment progress, a payment row and an automatic activity log`,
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
                            children: `Clients`,
                          }),
                          jsxRuntime.jsx(`span`, {
                            className: `fc-btn`,
                            children: `+ Add`,
                          }),
                        ],
                      }),
                      jsxRuntime.jsxs(`div`, {
                        className: `fc-tabs`,
                        children: [
                          jsxRuntime.jsxs(`span`, {
                            className: `on`,
                            children: [
                              `Ongoing `,
                              jsxRuntime.jsx(`i`, {
                                children: `2`,
                              }),
                            ],
                          }),
                          jsxRuntime.jsxs(`span`, {
                            children: [
                              `Completed `,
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
                                children: `Aarav Homes`,
                              }),
                              jsxRuntime.jsx(`small`, {
                                children: `Sector 54 residence`,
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
                                children: `Mehra Studio`,
                              }),
                              jsxRuntime.jsx(`small`, {
                                children: `Café fit-out`,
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
                        children: `New client`,
                      }),
                      jsxRuntime.jsxs(`div`, {
                        className: `fc-field`,
                        children: [
                          `Kapoor Residence`,
                          jsxRuntime.jsx(`span`, {
                            className: `fc-caret`,
                          }),
                        ],
                      }),
                      jsxRuntime.jsx(`div`, {
                        className: `fc-field fc-field--dim`,
                        children: `30 – 40 – 30 plan`,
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
                                children: `Sector 54 residence`,
                              }),
                              jsxRuntime.jsx(`small`, {
                                className: `fc-sub`,
                                children: `Aarav Homes · 30 – 40 – 30 plan`,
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
                                children: `Project payment progress`,
                              }),
                              jsxRuntime.jsx(`small`, {
                                className: `fc-pct`,
                                children: `72% received`,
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
                                    children: `Received`,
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
                                    children: `Remaining`,
                                  }),
                                  jsxRuntime.jsx(`b`, {
                                    children: `auto`,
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
                            children: `2nd term`,
                          }),
                          jsxRuntime.jsx(`small`, {
                            children: `Due 30 Nov · auto reminder`,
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
                        children: `Paid`,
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
                                children: `Record`,
                              }),
                              jsxRuntime.jsx(`span`, {
                                className: `fc-title`,
                                children: `Payment history`,
                              }),
                            ],
                          }),
                          jsxRuntime.jsx(`span`, {
                            className: `fc-btn fc-btn--ghost`,
                            children: `Logged automatically`,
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
                                    `fc-act fc-act--` + e[2].toLowerCase(),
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
                      `Receipt emailed to client`,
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
                      `Synced · 0 manual steps`,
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
