import {
  arc_i as i,
  arc_a as React,
  arc_K as gsap,
  arc_Q as jsxRuntime,
} from "../assets/index-BbIZOPof.js";
var MascotSeat = ({ at: e }) =>
    jsxRuntime.jsx(`i`, {
      className: `avoseat avoseat--${e}`,
      "data-avo": e,
      "aria-hidden": `true`,
    }),
  _2 = (e) =>
    window.dispatchEvent(
      new CustomEvent(`avo`, {
        detail: e,
      }),
    ),
  v2 = 96,
  y2 = 0.78,
  b2 = 0.9,
  x2 = 7.6;
function MascotScene() {
  let e = React.useRef(null);
  return (
    React.useEffect(() => {
      let t = e.current,
        n = t.querySelector(`.avog__hop`),
        r = t.querySelector(`.avog__body`),
        i = gsap.utils.selector(t),
        a = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        o = gsap.utils.toArray(`[data-avo]`);
      if (!o.length) return;
      let s = -1,
        c = 0,
        l = 0,
        u = 0,
        d = 0,
        f = 0,
        p = 0,
        m = 1,
        h = 0,
        g = false,
        _ = -1,
        v = 0,
        y = () =>
          gsap
            .timeline()
            .to(i(`.avo__armR`), {
              rotation: -75,
              svgOrigin: `96 88`,
              duration: 0.18,
              ease: `power2.out`,
            })
            .to(i(`.avo__armR`), {
              rotation: -40,
              svgOrigin: `96 88`,
              duration: 0.15,
              yoyo: true,
              repeat: 3,
              ease: `sine.inOut`,
            })
            .to(i(`.avo__armR`), {
              rotation: 0,
              svgOrigin: `96 88`,
              duration: 0.3,
              ease: `power2.inOut`,
            }),
        b = a
          ? []
          : i(`.avo__pupil`).map((e) => ({
              x: gsap.quickTo(e, `x`, {
                duration: 0.4,
                ease: `power3`,
              }),
              y: gsap.quickTo(e, `y`, {
                duration: 0.4,
                ease: `power3`,
              }),
            })),
        x = (e, t) => {
          let n = Math.hypot(e, t) || 1,
            r = Math.min(1, n / 240) * 4;
          b.forEach((i) => {
            (i.x((e / n) * r), i.y((t / n) * r));
          });
        },
        S = (e) => {
          let t = 0;
          return (
            e.forEach((e, n) => {
              e.width && e.top < innerHeight * (n <= s ? b2 : y2) && (t = n);
            }),
            t
          );
        },
        C = (e, n) => {
          v++;
          let r = scrollY;
          if (r === _ && !g && s > 0 && v % 15) return;
          _ = r;
          let i = o.map((e) => e.getBoundingClientRect()),
            b = S(i),
            C = i[b];
          if (!C.width) return;
          let w = gsap.utils.clamp(0.001, 0.25, n / 1e3),
            T = C.left,
            E = C.top + r,
            D = C.width / v2;
          if (b !== s) {
            if (s === -1 || a) ((c = l = u = d = 0), (m = D));
            else {
              let e = gsap.utils.clamp(r - C.height, r + innerHeight, p);
              ((c = f - T),
                (l = e - E),
                (g = true),
                t.classList.add(`is-flying`));
            }
            s = b;
          }
          if (g) {
            let e = Math.ceil(w * 120),
              n = w / e;
            for (let t = 0; t < e; t++)
              ((u += (-21 * c - x2 * u) * n),
                (d += (-21 * l - x2 * d) * n),
                (c += u * n),
                (l += d * n));
            (x(-c, -l),
              Math.hypot(c, l) < 10 &&
                t.classList.contains(`is-flying`) &&
                (t.classList.remove(`is-flying`), y()),
              Math.hypot(c, l) < 0.3 &&
                Math.hypot(u, d) < 4 &&
                ((c = l = u = d = 0), (g = false)));
          }
          ((m += (D - m) * (a ? 1 : 1 - Math.exp(-5.6 * w))),
            Math.abs(D - m) < 0.002 ? (m = D) : (g ||= !a),
            (h +=
              (gsap.utils.clamp(-18, 18, u * 0.03) - h) *
              (1 - Math.exp(-7.6 * w))),
            (f = T + c),
            (p = E + l));
          let O = Math.min(f, document.documentElement.clientWidth - v2 * m);
          t.style.transform = `translate3d(${O.toFixed(2)}px,${p.toFixed(2)}px,0) scale(${m.toFixed(4)}) rotate(${h.toFixed(2)}deg)`;
        },
        w = gsap.context(() => {
          a
            ? gsap.set(n, {
                opacity: 1,
              })
            : (gsap.fromTo(
                n,
                {
                  opacity: 0,
                  y: -60,
                  scale: 0.6,
                },
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  duration: 1.1,
                  ease: `back.out(1.8)`,
                  delay: 0.9,
                },
              ),
              gsap.to(r, {
                y: -10,
                rotation: 3,
                duration: 1.8,
                ease: `sine.inOut`,
                yoyo: true,
                repeat: -1,
              }),
              gsap.to(i(`.avog__shadow`), {
                scaleX: 0.7,
                opacity: 0.45,
                duration: 1.8,
                ease: `sine.inOut`,
                yoyo: true,
                repeat: -1,
              }),
              gsap.to(i(`.avo__sun`), {
                rotation: 8,
                y: -2,
                svgOrigin: `60 30`,
                duration: 1.2,
                ease: `sine.inOut`,
                yoyo: true,
                repeat: -1,
              }),
              gsap.to(i(`.avo__body`), {
                scaleY: 1.03,
                transformOrigin: `50% 100%`,
                duration: 1.5,
                ease: `sine.inOut`,
                yoyo: true,
                repeat: -1,
              }),
              gsap
                .timeline({
                  repeat: -1,
                  repeatDelay: 3,
                })
                .to(i(`.avo__eye`), {
                  scaleY: 0.1,
                  transformOrigin: `50% 60%`,
                  duration: 0.08,
                })
                .to(i(`.avo__eye`), {
                  scaleY: 1,
                  duration: 0.12,
                }),
              gsap.to(i(`.avo__armL`), {
                rotation: 10,
                svgOrigin: `24 88`,
                duration: 0.9,
                ease: `sine.inOut`,
                yoyo: true,
                repeat: -1,
              }));
        }, t),
        T = false,
        E = () => {
          T ||
            a ||
            ((T = true),
            gsap
              .timeline({
                onComplete: () => {
                  T = false;
                },
              })
              .to(n, {
                y: -40,
                duration: 0.3,
                ease: `power2.out`,
              })
              .to(
                n,
                {
                  rotation: `+=360`,
                  duration: 0.6,
                  ease: `power2.inOut`,
                },
                `<`,
              )
              .to(
                n,
                {
                  y: 0,
                  duration: 0.35,
                  ease: `bounce.out`,
                },
                `-=0.25`,
              )
              .set(n, {
                rotation: 0,
              }),
            y());
        },
        D = (e) => {
          if (g || e.pointerType === `touch`) return;
          let n = t.getBoundingClientRect();
          x(
            e.clientX - (n.left + n.width / 2),
            e.clientY - (n.top + n.height / 2),
          );
        },
        O = () => {
          a || y();
        },
        k = (e) => {
          a ||
            s !== 0 ||
            g ||
            (y(),
            e.detail === `cheer` &&
              gsap.to(n, {
                y: -26,
                duration: 0.3,
                yoyo: true,
                repeat: 1,
                ease: `power2.out`,
              }));
        };
      (addEventListener(`pointermove`, D, {
        passive: true,
      }),
        addEventListener(`avo`, k),
        r.addEventListener(`click`, E),
        r.addEventListener(`pointerenter`, O));
      let A = requestAnimationFrame(() => gsap.ticker.add(C));
      return () => {
        (cancelAnimationFrame(A),
          gsap.ticker.remove(C),
          w.revert(),
          removeEventListener(`pointermove`, D),
          removeEventListener(`avo`, k),
          r.removeEventListener(`click`, E),
          r.removeEventListener(`pointerenter`, O));
      };
    }, []),
    jsxRuntime.jsx(`div`, {
      className: `avog`,
      ref: e,
      "aria-hidden": `true`,
      children: jsxRuntime.jsxs(`div`, {
        className: `avog__hop`,
        children: [
          jsxRuntime.jsx(`span`, {
            className: `avog__shadow`,
          }),
          jsxRuntime.jsx(`span`, {
            className: `avog__body`,
            children: jsxRuntime.jsx(i, {}),
          }),
        ],
      }),
    })
  );
}
export { MascotSeat, _2, MascotScene };
