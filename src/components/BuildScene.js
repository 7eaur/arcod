import {
  arc_i as i,
  arc_a as React,
  arc_K as gsap,
  arc_Q as jsxRuntime,
} from "../assets/index-BbIZOPof.js";
import { MascotSeat, _2 } from "./MascotScene.js";
var C2 = [
    {
      name: `Design agent`,
      tint: `#d9b77a`,
    },
    {
      name: `Copy agent`,
      tint: `#1f4d3a`,
    },
    {
      name: `Build agent`,
      tint: `#c3953f`,
    },
  ],
  w2 = [
    {
      a: 0,
      slot: `nav`,
      say: `Laying out the nav`,
    },
    {
      a: 1,
      slot: `h1`,
      say: `Writing the headline`,
    },
    {
      a: 0,
      slot: `img`,
      say: `Drawing the hero image`,
    },
    {
      a: 1,
      slot: `h2`,
      say: `Writing the subline`,
    },
    {
      a: 1,
      slot: `copy`,
      say: `Writing body copy`,
    },
    {
      a: 2,
      slot: `cta`,
      say: `Wiring the button`,
    },
    {
      a: 2,
      slot: `c1`,
      say: `Building feature cards`,
    },
    {
      a: 0,
      slot: `c2`,
      say: `Polishing the cards`,
    },
    {
      a: 2,
      slot: `c3`,
      say: `Building feature cards`,
    },
  ],
  T2 = 1.1,
  E2 = 0.5,
  D2 = ({ id: e, children: t }) =>
    jsxRuntime.jsx(`div`, {
      className: `ac__slot ac__s-${/^c\d$/.test(e) ? `c` : e}`,
      "data-slot": e,
      children: jsxRuntime.jsx(`span`, {
        className: `ac__fill`,
        children: t,
      }),
    }),
  O2 = ({ k: e }) =>
    jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        jsxRuntime.jsx(`b`, {
          style: {
            background: e,
          },
        }),
        jsxRuntime.jsx(`i`, {}),
        jsxRuntime.jsx(`i`, {
          style: {
            width: `55%`,
          },
        }),
      ],
    });
function BuildScene() {
  let e = React.useRef(null);
  return (
    React.useEffect(() => {
      let t = e.current,
        n = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        r = gsap.utils.selector(t),
        i = r(`.ac__agent`),
        a = (e) => t.querySelector(`[data-slot="${e}"]`),
        o = t.querySelector(`.ac__prog em`),
        s = (e, t, n) => {
          let r = i[e];
          ((r.querySelector(`.ac__say`).textContent = t),
            r.classList.toggle(`busy`, n === `busy`),
            r.classList.toggle(`done`, n === `done`));
        };
      if (n) {
        (gsap.set(r(`.ac__fill`), {
          scale: 1,
        }),
          r(`.ac__slot`).forEach((e) => e.classList.add(`on`)),
          gsap.set(r(`.ac__live, .ac__toast`), {
            opacity: 1,
          }),
          (o.style.width = `100%`),
          C2.forEach((e, t) => s(t, `Done`, `done`)));
        return;
      }
      let c = gsap.context(() => {
          (gsap.from(r(`.ac__card`), {
            y: 60,
            opacity: 0,
            scale: 0.92,
            duration: 1.4,
            ease: `expo.out`,
            stagger: 0.12,
            delay: 0.4,
          }),
            r(`.ac__float`).forEach((e, t) =>
              gsap.to(e, {
                y: [-10, 9, -8, 11, -7][t % 5],
                rotation: [0.6, -0.8, 0.7, -0.5, 0.8][t % 5],
                duration: [4.2, 3.4, 3.8, 3.1, 4.6][t % 5],
                ease: `sine.inOut`,
                yoyo: true,
                repeat: -1,
                delay: t * 0.3,
              }),
            ));
        }, t),
        l = (e, n) => {
          let r = t.getBoundingClientRect(),
            o = i[e].querySelector(`.ac__ava`).getBoundingClientRect(),
            s = a(n).getBoundingClientRect(),
            c = o.left + o.width / 2 - r.left,
            l = o.top + o.height / 2 - r.top,
            u = s.left + s.width / 2 - r.left,
            d = s.top + s.height / 2 - r.top,
            f = (c + u) / 2,
            p = Math.min(l, d) - 80,
            m = document.createElement(`span`);
          ((m.className = `ac__tok`),
            (m.style.background =
              getComputedStyle(a(n)).getPropertyValue(`--c`).trim() ||
              `#d9b77a`),
            t.appendChild(m));
          let h = {
            t: 0,
          };
          (gsap.set(m, {
            x: c,
            y: l,
            xPercent: -50,
            yPercent: -50,
            scale: 0,
          }),
            gsap
              .timeline({
                onComplete: () => m.remove(),
              })
              .to(m, {
                scale: 1,
                duration: 0.22,
                ease: `back.out(3)`,
              })
              .to(h, {
                t: 1,
                duration: 0.72,
                ease: `power2.inOut`,
                onUpdate: () => {
                  let e = h.t,
                    t = 1 - e;
                  gsap.set(m, {
                    x: t * t * c + 2 * t * e * f + e * e * u,
                    y: t * t * l + 2 * t * e * p + e * e * d,
                    rotation: e * 200,
                  });
                },
              })
              .to(m, {
                scale: 0.2,
                opacity: 0,
                duration: 0.14,
              }));
        },
        u = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.4,
          paused: true,
        });
      (u.call(
        () => {
          (r(`.ac__slot`).forEach((e) => e.classList.remove(`on`)),
            (o.style.width = `0%`),
            C2.forEach((e, t) => s(t, `Waiting for a task`, ``)));
        },
        [],
        0,
      ),
        u.call(() => _2(`wave`), [], 0.3));
      let d = C2.map((e, t) => w2.map((e) => e.a).lastIndexOf(t));
      w2.forEach((e, t) => {
        let n = E2 + t * T2,
          r = i[e.a].querySelector(`.ac__ava`);
        (u
          .call(() => s(e.a, e.say, `busy`), [], n)
          .to(
            r,
            {
              y: -7,
              duration: 0.18,
              yoyo: true,
              repeat: 1,
              ease: `power2.out`,
            },
            n + 0.1,
          )
          .call(() => l(e.a, e.slot), [], n + 0.25)
          .call(
            () => {
              (a(e.slot).classList.add(`on`),
                (o.style.width = `${((t + 1) / w2.length) * 100}%`));
            },
            [],
            n + 1.1,
          )
          .fromTo(
            a(e.slot).querySelector(`.ac__fill`),
            {
              scale: 0,
            },
            {
              scale: 1,
              duration: 0.5,
              ease: `back.out(1.8)`,
            },
            n + 1.1,
          )
          .fromTo(
            a(e.slot),
            {
              boxShadow: `0 0 0 0 rgba(195,149,63,.55)`,
            },
            {
              boxShadow: `0 0 0 10px rgba(195,149,63,0)`,
              duration: 0.7,
              ease: `power2.out`,
            },
            n + 1.1,
          ),
          d[e.a] === t && u.call(() => s(e.a, `Done`, `done`), [], n + 1.3));
      });
      let f = E2 + w2.length * T2 + 0.7;
      u.fromTo(
        r(`.ac__live`),
        {
          opacity: 0,
          scale: 0.6,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: `back.out(2.5)`,
        },
        f,
      )
        .fromTo(
          r(`.ac__site`),
          {
            boxShadow: `0 0 0 0 rgba(31,77,58,.35)`,
          },
          {
            boxShadow: `0 0 0 18px rgba(31,77,58,0)`,
            duration: 1,
            ease: `power2.out`,
            clearProps: `boxShadow`,
          },
          f,
        )
        .fromTo(
          r(`.ac__toast`),
          {
            opacity: 0,
            y: 24,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: `back.out(2)`,
          },
          f + 0.25,
        )
        .fromTo(
          r(`.ac__spark`),
          {
            scale: 0,
            opacity: 1,
          },
          {
            scale: 1,
            opacity: 0,
            duration: 0.9,
            ease: `power2.out`,
            stagger: 0.05,
          },
          f + 0.2,
        )
        .call(() => _2(`cheer`), [], f + 0.3)
        .to(
          r(`.ac__agent .ac__ava`),
          {
            rotation: 360,
            duration: 0.7,
            ease: `power2.inOut`,
            stagger: 0.1,
          },
          f + 0.3,
        )
        .set(r(`.ac__agent .ac__ava`), {
          rotation: 0,
        })
        .to(
          r(`.ac__toast`),
          {
            opacity: 0,
            y: 14,
            duration: 0.4,
            ease: `power2.in`,
          },
          f + 3.6,
        )
        .to(
          r(`.ac__live`),
          {
            opacity: 0,
            duration: 0.3,
          },
          f + 3.6,
        )
        .to(
          r(`.ac__fill`),
          {
            scale: 0,
            duration: 0.35,
            ease: `back.in(2)`,
            stagger: {
              each: 0.04,
              from: `end`,
            },
          },
          f + 3.7,
        )
        .call(
          () => {
            (r(`.ac__slot`).forEach((e) => e.classList.remove(`on`)),
              (o.style.width = `0%`));
          },
          [],
          f + 4.3,
        );
      let p = r(`.ac__card`).map((e) => ({
          k: Number(e.dataset.depth || 10),
          x: gsap.quickTo(e, `x`, {
            duration: 1,
            ease: `power3`,
          }),
          y: gsap.quickTo(e, `y`, {
            duration: 1,
            ease: `power3`,
          }),
        })),
        m = (e) => {
          let t = e.clientX / innerWidth - 0.5,
            n = e.clientY / innerHeight - 0.5;
          p.forEach((e) => {
            (e.x(t * e.k), e.y(n * e.k));
          });
        };
      addEventListener(`pointermove`, m, {
        passive: true,
      });
      let h = new IntersectionObserver(([e]) => {
        e.isIntersecting ? u.resume() : u.pause();
      });
      h.observe(t);
      let g = gsap.delayedCall(1.2, () => u.play());
      return () => {
        (g.kill(),
          u.kill(),
          c.revert(),
          h.disconnect(),
          removeEventListener(`pointermove`, m),
          t.querySelectorAll(`.ac__tok`).forEach((e) => e.remove()));
      };
    }, []),
    jsxRuntime.jsxs(`div`, {
      className: `ac`,
      ref: e,
      role: `img`,
      "aria-label": `Avora's agents building a website: design, copy and build agents fill in the page piece by piece, then it goes live`,
      children: [
        jsxRuntime.jsx(`div`, {
          className: `ac__float ac__float--site`,
          children: jsxRuntime.jsxs(`div`, {
            className: `ac__card ac__site`,
            "data-depth": `8`,
            children: [
              jsxRuntime.jsxs(`div`, {
                className: `ac__chrome`,
                children: [
                  jsxRuntime.jsx(`i`, {}),
                  jsxRuntime.jsx(`i`, {}),
                  jsxRuntime.jsx(`i`, {}),
                  jsxRuntime.jsx(`span`, {
                    className: `ac__url`,
                    children: `your-site.com`,
                  }),
                  jsxRuntime.jsx(`span`, {
                    className: `ac__prog`,
                    children: jsxRuntime.jsx(`em`, {}),
                  }),
                  jsxRuntime.jsxs(`span`, {
                    className: `ac__live`,
                    children: [jsxRuntime.jsx(`b`, {}), `Live`],
                  }),
                ],
              }),
              jsxRuntime.jsxs(`div`, {
                className: `ac__body`,
                children: [
                  jsxRuntime.jsxs(D2, {
                    id: `nav`,
                    children: [
                      jsxRuntime.jsx(`b`, {
                        className: `ac__logo`,
                      }),
                      jsxRuntime.jsx(`i`, {}),
                      jsxRuntime.jsx(`i`, {}),
                      jsxRuntime.jsx(`i`, {}),
                      jsxRuntime.jsx(`em`, {}),
                    ],
                  }),
                  jsxRuntime.jsxs(`div`, {
                    className: `ac__hero`,
                    children: [
                      jsxRuntime.jsxs(`div`, {
                        className: `ac__copy`,
                        children: [
                          jsxRuntime.jsx(D2, {
                            id: `h1`,
                          }),
                          jsxRuntime.jsx(D2, {
                            id: `h2`,
                          }),
                          jsxRuntime.jsxs(D2, {
                            id: `copy`,
                            children: [
                              jsxRuntime.jsx(`i`, {}),
                              jsxRuntime.jsx(`i`, {
                                style: {
                                  width: `70%`,
                                },
                              }),
                            ],
                          }),
                          jsxRuntime.jsx(D2, {
                            id: `cta`,
                            children: `Start →`,
                          }),
                        ],
                      }),
                      jsxRuntime.jsx(D2, {
                        id: `img`,
                        children: jsxRuntime.jsxs(`svg`, {
                          viewBox: `0 0 160 120`,
                          preserveAspectRatio: `xMidYMid meet`,
                          "aria-hidden": `true`,
                          children: [
                            jsxRuntime.jsx(`circle`, {
                              className: `ac__sun`,
                              cx: `104`,
                              cy: `44`,
                              r: `11`,
                              fill: `#c3953f`,
                            }),
                            jsxRuntime.jsx(`path`, {
                              d: `M58 100V76a22 22 0 0 1 44 0v24`,
                              fill: `none`,
                              stroke: `#1f4d3a`,
                              strokeWidth: `8`,
                              strokeLinecap: `round`,
                            }),
                            jsxRuntime.jsx(`path`, {
                              d: `M30 101h100`,
                              stroke: `rgba(20,20,20,.18)`,
                              strokeWidth: `2`,
                              strokeLinecap: `round`,
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  jsxRuntime.jsxs(`div`, {
                    className: `ac__cards`,
                    children: [
                      jsxRuntime.jsx(D2, {
                        id: `c1`,
                        children: jsxRuntime.jsx(O2, {
                          k: `#1f4d3a`,
                        }),
                      }),
                      jsxRuntime.jsx(D2, {
                        id: `c2`,
                        children: jsxRuntime.jsx(O2, {
                          k: `#d9b77a`,
                        }),
                      }),
                      jsxRuntime.jsx(D2, {
                        id: `c3`,
                        children: jsxRuntime.jsx(O2, {
                          k: `#c3953f`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              Array.from(
                {
                  length: 6,
                },
                (e, t) =>
                  jsxRuntime.jsx(
                    `span`,
                    {
                      className: `ac__spark ac__spark--${t}`,
                    },
                    t,
                  ),
              ),
            ],
          }),
        }),
        C2.map((e, t) =>
          jsxRuntime.jsx(
            `div`,
            {
              className: `ac__float ac__float--a${t}`,
              children: jsxRuntime.jsxs(`div`, {
                className: `ac__card ac__agent`,
                "data-depth": [18, -16, 14][t],
                children: [
                  jsxRuntime.jsx(`span`, {
                    className: `ac__ava`,
                    style: {
                      "--t": e.tint,
                    },
                    children: jsxRuntime.jsx(i, {}),
                  }),
                  jsxRuntime.jsxs(`span`, {
                    className: `ac__txt`,
                    children: [
                      jsxRuntime.jsx(`strong`, {
                        children: e.name,
                      }),
                      jsxRuntime.jsx(`span`, {
                        className: `ac__say`,
                        children: `Waiting for a task`,
                      }),
                    ],
                  }),
                  jsxRuntime.jsx(`span`, {
                    className: `ac__dot`,
                  }),
                ],
              }),
            },
            e.name,
          ),
        ),
        jsxRuntime.jsx(MascotSeat, {
          at: `hero`,
        }),
        jsxRuntime.jsx(`div`, {
          className: `ac__float ac__float--toast`,
          children: jsxRuntime.jsxs(`div`, {
            className: `ac__card ac__toast`,
            "data-depth": `-22`,
            children: [
              jsxRuntime.jsx(`span`, {
                className: `ac__tick`,
                children: `✓`,
              }),
              jsxRuntime.jsxs(`span`, {
                children: [
                  jsxRuntime.jsx(`strong`, {
                    children: `Deployed`,
                  }),
                  jsxRuntime.jsx(`small`, {
                    children: `42 checks passed · live in 1.2s`,
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    })
  );
}
export { BuildScene };
