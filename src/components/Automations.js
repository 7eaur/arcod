import {
  arc_a as React,
  arc_K as gsap,
  arc_Z as ScrollTrigger,
  arc_Qs as useGSAP,
  arc_Q as jsxRuntime,
} from "../assets/index-BbIZOPof.js";
import { MascotSeat } from "./MascotScene.js";
gsap.registerPlugin(ScrollTrigger, useGSAP);
var S4 = {
    bag: `M6 8h12l-1.2 12H7.2L6 8zM9 8a3 3 0 0 1 6 0`,
    doc: `M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5`,
    send: `M3 11 21 3l-7 18-3-7-8-3zM11 14l4-4`,
    chat: `M4 5h16v11H10l-5 4v-4H4z`,
    pay: `M3 7h18v10H3zM3 11h18M7 15h3`,
    bolt: `M13 2 4 14h7l-1 8 9-12h-7l1-8z`,
  },
  C4 = [
    {
      app: `Website`,
      act: `New order placed`,
      icon: S4.bag,
      x: `0%`,
      y: `8%`,
      h: `Order received`,
      d: `Captured from your website and added to the dashboard.`,
    },
    {
      app: `Invoicing`,
      act: `Create & email invoice`,
      icon: S4.doc,
      x: `20.5%`,
      y: `52%`,
      h: `Invoice sent`,
      d: `PDF generated and emailed to the customer, no typing.`,
    },
    {
      app: `Dispatch`,
      act: `Assign nearest driver`,
      icon: S4.send,
      x: `41%`,
      y: `8%`,
      h: `Driver assigned`,
      d: `Nearest free driver booked and the route optimised.`,
    },
    {
      app: `WhatsApp`,
      act: `Send live updates`,
      icon: S4.chat,
      x: `61.5%`,
      y: `52%`,
      h: `Customer updated`,
      d: `WhatsApp message: “Arriving in about 20 minutes.”`,
    },
    {
      app: `Payments`,
      act: `Mark as paid`,
      icon: S4.pay,
      x: `82%`,
      y: `8%`,
      h: `Delivered & paid`,
      d: `Proof of delivery synced and the invoice marked paid.`,
    },
  ],
  w4 = C4.length,
  T4 = 0.45,
  E4 = ({ d: e, cls: t }) =>
    jsxRuntime.jsx(`svg`, {
      className: t,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `2.2`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: jsxRuntime.jsx(`path`, {
        d: e,
      }),
    });
function Automations() {
  let e = React.useRef(null);
  return (
    useGSAP(
      () => {
        let t = gsap.utils.selector(e),
          n = gsap.matchMedia(),
          r = t(`.a3__stage`)[0],
          i = t(`.a4-node`),
          a = t(`.a4-wire`),
          o = t(`.a4-live`),
          s = t(`.a4-dot`),
          c = t(`.a4-st b`),
          l = t(`.a3-cap`),
          u = t(`.a3-seg`),
          d = t(`.a3-done`)[0],
          f = t(`.a3-left`)[0],
          p = [],
          m = -0.3,
          h = -1,
          g = (e, t = false) => {
            ((m = e),
              i.forEach((n, r) => {
                let i = e >= r + T4 ? `done` : e >= r ? `run` : `wait`;
                (n.dataset.s !== i || t) &&
                  ((n.dataset.s = i),
                  n.classList.toggle(`run`, i === `run`),
                  n.classList.toggle(`done`, i === `done`),
                  (c[r].textContent =
                    i === `done`
                      ? `Done`
                      : i === `run`
                        ? `Running…`
                        : `Waiting`));
              }));
            for (let t = 0; t < w4 - 1; t++) {
              if (!p[t]) continue;
              let n = Math.min(1, Math.max(0, (e - t - T4) / 0.55));
              if (
                ((o[t].style.strokeDashoffset = `${p[t] * (1 - n)}`),
                n > 0 && n < 1)
              ) {
                let e = o[t].getPointAtLength(p[t] * n);
                (s[t].setAttribute(`cx`, `${e.x}`),
                  s[t].setAttribute(`cy`, `${e.y}`),
                  (s[t].style.opacity = `1`));
              } else s[t].style.opacity = `0`;
            }
            let n = i.filter((t, n) => e >= n + T4).length;
            (n !== h || t) &&
              ((h = n),
              u.forEach((e, t) => e.classList.toggle(`on`, t < n)),
              l.forEach((e, t) => e.classList.toggle(`on`, t === n)),
              (d.textContent = String(n)),
              (f.textContent = String(Math.round(24 - (24 * n) / w4))));
          },
          _ = () => {
            let e = r.getBoundingClientRect(),
              t = matchMedia(`(max-width: 900px)`).matches;
            for (let n = 0; n < w4 - 1; n++) {
              let r = i[n].getBoundingClientRect(),
                s = i[n + 1].getBoundingClientRect(),
                c;
              if (t) {
                let t = r.left - e.left + 34;
                c = `M${t} ${r.bottom - e.top} L${t} ${s.top - e.top}`;
              } else {
                let t = r.right - e.left,
                  n = r.top - e.top + r.height / 2,
                  i = s.left - e.left,
                  a = s.top - e.top + s.height / 2,
                  o = Math.max(40, (i - t) * 0.6);
                c = `M${t} ${n} C${t + o} ${n} ${i - o} ${a} ${i} ${a}`;
              }
              (a[n].setAttribute(`d`, c),
                o[n].setAttribute(`d`, c),
                (p[n] = o[n].getTotalLength() || 1),
                (o[n].style.strokeDasharray = `${p[n]}`));
            }
            g(m, true);
          };
        _();
        let v = new ResizeObserver(_);
        return (
          v.observe(r),
          n.add(
            `(min-width: 901px) and (prefers-reduced-motion: no-preference)`,
            () => {
              let e = {
                v: -0.3,
              };
              return (
                g(-0.3, true),
                gsap
                  .timeline({
                    defaults: {
                      ease: `none`,
                    },
                    scrollTrigger: {
                      trigger: t(`.a3__pin`)[0],
                      start: `top top`,
                      end: `+=1900`,
                      pin: true,
                      scrub: 0.8,
                      invalidateOnRefresh: true,
                    },
                  })
                  .to(
                    e,
                    {
                      v: w4,
                      duration: 1,
                      onUpdate: () => g(e.v),
                    },
                    0,
                  )
                  .to(
                    {},
                    {
                      duration: 0.08,
                    },
                  ),
                () => g(w4, true)
              );
            },
          ),
          n.add(
            `(max-width: 900px) and (prefers-reduced-motion: no-preference)`,
            () => {
              let t = {
                  v: -0.3,
                },
                n = gsap.timeline({
                  repeat: -1,
                  repeatDelay: 1.6,
                  paused: true,
                });
              n.fromTo(
                t,
                {
                  v: -0.3,
                },
                {
                  v: w4,
                  duration: 9,
                  ease: `none`,
                  onUpdate: () => g(t.v),
                },
              );
              let r = ScrollTrigger.create({
                trigger: e.current,
                start: `top 85%`,
                end: `bottom 15%`,
                onToggle: (e) => (e.isActive ? n.play() : n.pause()),
              });
              return () => {
                (n.kill(), r.kill());
              };
            },
          ),
          n.add(`(prefers-reduced-motion: reduce)`, () => g(w4, true)),
          () => v.disconnect()
        );
      },
      {
        scope: e,
      },
    ),
    jsxRuntime.jsx(`section`, {
      className: `a3`,
      id: `automations`,
      ref: e,
      "aria-labelledby": `a3-h`,
      children: jsxRuntime.jsxs(`div`, {
        className: `a3__pin`,
        children: [
          jsxRuntime.jsxs(`div`, {
            className: `wrap a3__head`,
            children: [
              jsxRuntime.jsx(MascotSeat, {
                at: `auto`,
              }),
              jsxRuntime.jsx(`div`, {
                children: jsxRuntime.jsxs(`h2`, {
                  className: `h2 a3__h`,
                  id: `a3-h`,
                  children: [
                    `Let the work `,
                    jsxRuntime.jsx(`span`, {
                      className: `serif`,
                      children: `run itself.`,
                    }),
                  ],
                }),
              }),
              jsxRuntime.jsxs(`div`, {
                className: `a3__side`,
                children: [
                  jsxRuntime.jsx(`p`, {
                    children: `We connect your website, invoices, WhatsApp and payments so repetitive tasks happen on their own. Here's one order at a sample logistics company, start to finish.`,
                  }),
                  jsxRuntime.jsxs(`div`, {
                    className: `a3__nums`,
                    children: [
                      jsxRuntime.jsxs(`span`, {
                        children: [
                          jsxRuntime.jsx(`b`, {
                            className: `a3-left`,
                            children: `24`,
                          }),
                          jsxRuntime.jsx(`small`, {
                            children: `manual steps`,
                          }),
                        ],
                      }),
                      jsxRuntime.jsxs(`span`, {
                        children: [
                          jsxRuntime.jsx(`b`, {
                            className: `a3-done`,
                            children: `0`,
                          }),
                          jsxRuntime.jsx(`small`, {
                            children: `automated`,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          jsxRuntime.jsx(`div`, {
            className: `wrap a3__stagewrap`,
            children: jsxRuntime.jsxs(`div`, {
              className: `a3__stage`,
              "aria-hidden": `true`,
              children: [
                jsxRuntime.jsx(`div`, {
                  className: `a4-grid`,
                }),
                jsxRuntime.jsxs(`svg`, {
                  className: `a4-wires`,
                  children: [
                    C4.slice(1).map((e) =>
                      jsxRuntime.jsx(
                        `path`,
                        {
                          className: `a4-wire`,
                        },
                        `b` + e.app,
                      ),
                    ),
                    C4.slice(1).map((e) =>
                      jsxRuntime.jsx(
                        `path`,
                        {
                          className: `a4-live`,
                        },
                        `l` + e.app,
                      ),
                    ),
                    C4.slice(1).map((e) =>
                      jsxRuntime.jsx(
                        `circle`,
                        {
                          className: `a4-dot`,
                          r: `5`,
                        },
                        `d` + e.app,
                      ),
                    ),
                  ],
                }),
                jsxRuntime.jsx(`div`, {
                  className: `a4-flow`,
                  children: C4.map((e, t) =>
                    jsxRuntime.jsxs(
                      `div`,
                      {
                        className: `a4-node`,
                        style: {
                          "--x": e.x,
                          "--y": e.y,
                        },
                        children: [
                          t === 0 &&
                            jsxRuntime.jsxs(`span`, {
                              className: `a4-trig`,
                              children: [
                                jsxRuntime.jsx(E4, {
                                  d: S4.bolt,
                                }),
                                `TRIGGER`,
                              ],
                            }),
                          jsxRuntime.jsx(`span`, {
                            className: `a4-ic`,
                            children: jsxRuntime.jsx(E4, {
                              d: e.icon,
                            }),
                          }),
                          jsxRuntime.jsx(`span`, {
                            className: `a4-app`,
                            children: e.app,
                          }),
                          jsxRuntime.jsx(`span`, {
                            className: `a4-act`,
                            children: e.act,
                          }),
                          jsxRuntime.jsxs(`span`, {
                            className: `a4-st`,
                            children: [
                              jsxRuntime.jsx(`i`, {}),
                              jsxRuntime.jsx(`b`, {
                                children: `Waiting`,
                              }),
                            ],
                          }),
                        ],
                      },
                      e.app,
                    ),
                  ),
                }),
              ],
            }),
          }),
          jsxRuntime.jsxs(`div`, {
            className: `wrap a3__foot`,
            children: [
              jsxRuntime.jsxs(`div`, {
                className: `a3__caps`,
                "aria-live": `polite`,
                children: [
                  jsxRuntime.jsxs(`p`, {
                    className: `a3-cap on`,
                    children: [
                      jsxRuntime.jsx(`span`, {
                        className: `mono`,
                        children: `Start`,
                      }),
                      jsxRuntime.jsx(`b`, {
                        children: `A new order comes in.`,
                      }),
                    ],
                  }),
                  C4.map((e, t) =>
                    jsxRuntime.jsxs(
                      `p`,
                      {
                        className: `a3-cap`,
                        children: [
                          jsxRuntime.jsxs(`span`, {
                            className: `mono`,
                            children: [`0`, t + 1, ` / 05`],
                          }),
                          jsxRuntime.jsxs(`b`, {
                            children: [e.h, `.`],
                          }),
                          ` `,
                          e.d,
                        ],
                      },
                      e.h,
                    ),
                  ),
                ],
              }),
              jsxRuntime.jsx(`div`, {
                className: `a3__segs`,
                children: C4.map((e) =>
                  jsxRuntime.jsx(
                    `i`,
                    {
                      className: `a3-seg`,
                    },
                    e.app,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
    })
  );
}
export { Automations };
