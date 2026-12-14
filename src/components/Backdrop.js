import {
  arc_a as React,
  arc_K as gsap,
  arc_Q as jsxRuntime,
} from "../assets/index-BbIZOPof.js";
const crossPositions = [
    [8, 22, 1],
    [31, 12, 0.8],
    [47, 80, 0.9],
    [62, 8, 0.7],
    [88, 18, 1],
    [93, 70, 0.8],
    [22, 88, 0.7],
    [72, 92, 0.9],
  ],
  dotPositions = [
    [14, 40, 5, `#c3953f`],
    [40, 30, 3, `#1f4d3a`],
    [55, 60, 4, `#d9b77a`],
    [80, 45, 3, `#1f4d3a`],
    [26, 70, 4, `#d9b77a`],
    [68, 25, 5, `#c3953f`],
    [90, 85, 4, `#1f4d3a`],
  ];
function Backdrop() {
  let e = React.useRef(null);
  return (
    React.useEffect(() => {
      let t = e.current;
      if (matchMedia(`(prefers-reduced-motion: reduce)`).matches) return;
      let n = gsap.utils.selector(t),
        r = gsap.context(() => {
          (n(`.hbd-arch`).forEach((e, t) => {
            let n = e.getTotalLength();
            (gsap.set(e, {
              strokeDasharray: n,
              strokeDashoffset: n,
            }),
              gsap
                .timeline({
                  repeat: -1,
                  delay: 0.6 + t * 1.4,
                  repeatDelay: 1.5,
                })
                .to(e, {
                  strokeDashoffset: 0,
                  duration: 4,
                  ease: `power2.inOut`,
                })
                .to(e, {
                  opacity: 0.35,
                  duration: 2.5,
                  ease: `sine.inOut`,
                  yoyo: true,
                  repeat: 1,
                })
                .to(e, {
                  strokeDashoffset: -n,
                  duration: 3.5,
                  ease: `power2.inOut`,
                }));
          }),
            gsap.to(n(`.hbd-path`), {
              strokeDashoffset: -40,
              duration: 3,
              ease: `none`,
              repeat: -1,
            }));
          let e = n(`.hbd-path`)[0],
            t = n(`.hbd-sun`)[0],
            r = e.getTotalLength(),
            i = {
              t: 0,
            };
          (gsap.to(i, {
            t: 1,
            duration: 16,
            ease: `sine.inOut`,
            repeat: -1,
            yoyo: true,
            onUpdate: () => {
              let n = e.getPointAtLength(i.t * r);
              gsap.set(t, {
                attr: {
                  cx: n.x,
                  cy: n.y,
                },
              });
            },
          }),
            n(`.hbd-spark`).forEach((e, t) =>
              gsap.fromTo(
                e,
                {
                  scale: 0.2,
                  opacity: 0,
                  rotation: -30,
                  transformOrigin: `50% 50%`,
                },
                {
                  scale: 1,
                  opacity: 1,
                  rotation: 15,
                  duration: 1.4,
                  ease: `sine.inOut`,
                  yoyo: true,
                  repeat: -1,
                  repeatDelay: 1.5 + (t % 3),
                  delay: t * 0.7,
                },
              ),
            ),
            n(`.hbd-dot`).forEach((e, t) =>
              gsap.to(e, {
                x: gsap.utils.random(-40, 40),
                y: gsap.utils.random(-30, 30),
                duration: gsap.utils.random(7, 12),
                ease: `sine.inOut`,
                yoyo: true,
                repeat: -1,
                delay: t * 0.4,
              }),
            ));
        }, t);
      return () => r.revert();
    }, []),
    jsxRuntime.jsxs(`svg`, {
      className: `hero__backdrop`,
      ref: e,
      viewBox: `0 0 1000 600`,
      preserveAspectRatio: `xMidYMid slice`,
      "aria-hidden": `true`,
      children: [
        jsxRuntime.jsxs(`g`, {
          fill: `none`,
          strokeLinecap: `round`,
          children: [
            jsxRuntime.jsx(`path`, {
              className: `hbd-arch`,
              d: `M600 640V330a210 210 0 0 1 420 0v310`,
              stroke: `#1f4d3a`,
              strokeOpacity: `.09`,
              strokeWidth: `2`,
            }),
            jsxRuntime.jsx(`path`, {
              className: `hbd-arch`,
              d: `M660 640V340a150 150 0 0 1 300 0v300`,
              stroke: `#c3953f`,
              strokeOpacity: `.14`,
              strokeWidth: `2`,
            }),
            jsxRuntime.jsx(`path`, {
              className: `hbd-arch`,
              d: `M-60 640V420a170 170 0 0 1 340 0v220`,
              stroke: `#1f4d3a`,
              strokeOpacity: `.07`,
              strokeWidth: `2`,
            }),
            jsxRuntime.jsx(`path`, {
              className: `hbd-path`,
              d: `M-20 150C180 60 330 230 520 140S860 40 1020 120`,
              stroke: `#c3953f`,
              strokeOpacity: `.22`,
              strokeWidth: `1.5`,
              strokeDasharray: `2 10`,
            }),
          ],
        }),
        jsxRuntime.jsx(`circle`, {
          className: `hbd-sun`,
          cx: `0`,
          cy: `150`,
          r: `5`,
          fill: `#d9b77a`,
          opacity: `.7`,
        }),
        dotPositions.map(([e, t, n, r], i) =>
          jsxRuntime.jsx(
            `circle`,
            {
              className: `hbd-dot`,
              cx: e * 10,
              cy: t * 6,
              r: n,
              fill: r,
              opacity: `.14`,
            },
            i,
          ),
        ),
        crossPositions.map(([e, t, n], r) =>
          jsxRuntime.jsx(
            `path`,
            {
              className: `hbd-spark`,
              d: `M${e * 10} ${t * 6 - 8 * n}v${16 * n}M${e * 10 - 8 * n} ${t * 6}h${16 * n}`,
              stroke: `#c3953f`,
              strokeOpacity: `.4`,
              strokeWidth: `1.6`,
              strokeLinecap: `round`,
            },
            r,
          ),
        ),
      ],
    })
  );
}
export { Backdrop };
