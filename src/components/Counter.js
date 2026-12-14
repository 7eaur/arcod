import {
  arc_a as React,
  arc_Q as jsxRuntime,
  arc_Dy as Dy,
  arc_Oy as Oy,
  arc_Qy as Qy,
  arc_$y as $y,
  arc_t2 as t2,
  arc_n2 as n2,
  arc_r2 as r2,
  arc_i2 as i2,
  arc_a2 as a2,
  arc_o2 as o2,
  arc_s2 as s2,
  arc_c2 as c2,
  arc_l2 as l2,
  arc_d2 as d2,
  arc_f2 as f2,
  arc_p2 as p2,
  arc_m2 as m2,
} from "../assets/index-BbIZOPof.js";
function Counter({
  to: e,
  from: t = 0,
  direction: n = `up`,
  delay: r = 0,
  duration: i = 2,
  className: o = ``,
  style: s,
  startWhen: c = true,
  separator: l = ``,
  prefix: u = ``,
  suffix: d = ``,
  mode: f = `count`,
  easing: p = `easeOut`,
  decimals: m,
  format: h = `standard`,
  trigger: g = `view`,
  replayOnHover: _ = false,
  onStart: v,
  onEnd: y,
}) {
  let b = React.useRef(null),
    x = React.useRef(null),
    S = React.useRef([]),
    C = React.useRef([]),
    w = React.useId().replace(/[^\w-]/g, ``),
    T = n === `down` ? e : t,
    E = n === `down` ? t : e,
    D = React.useRef(T),
    O = React.useRef(false),
    k = React.useRef(false),
    [A, j] = React.useState(null),
    M = Oy(b, {
      once: true,
      margin: `0px`,
    }),
    N = g === `load` || M,
    P = h === `compact`,
    F = m ?? Math.max(l2(t), l2(e)),
    I = React.useCallback(
      (e) => {
        let { size: t, label: n, digits: r } = d2(e, P, m, F),
          i = f2(e, r, t);
        return `${u}${i.negative ? `-` : ``}${p2(i.int, l)}${i.frac ? `.${i.frac}` : ``}${n}${d}`;
      },
      [P, m, F, l, u, d],
    ),
    L = React.useMemo(
      () =>
        f === `roll`
          ? m2(A ? A.from : T, A ? A.to : E, !!A?.spin, {
              compact: P,
              decimals: m,
              places: F,
              separator: l,
            })
          : null,
      [f, A, T, E, P, m, F, l],
    ),
    [R] = React.useState(() => I(T)),
    z = React.useRef(null);
  (r2(() => {
    z.current = {
      formatValue: I,
      onStart: v,
      onEnd: y,
      model: L,
      mode: f,
      easing: p,
      duration: Math.max(0, i),
      delay: r,
    };
  }),
    r2(() => {
      (O.current || (D.current = T),
        f === `count` &&
          !k.current &&
          x.current &&
          (x.current.textContent = I(D.current)));
    }, [f, T, I]),
    React.useEffect(() => {
      N &&
        c &&
        ((O.current = true),
        j((e) => ({
          id: (e?.id || 0) + 1,
          from: D.current,
          to: E,
          spin: false,
          wait: true,
        })));
    }, [N, c, E]),
    React.useEffect(() => {
      let e = z.current;
      if (!A || !e) return;
      let t = c2[e.easing] || c2.easeOut,
        n = e.duration,
        r = (e) => (n > 0 ? i2(e / n) : 1),
        i;
      if (e.mode === `roll` && e.model && b.current) {
        let { columns: a, slots: o } = e.model,
          s = Qy * (parseFloat(getComputedStyle(b.current).fontSize) || 16),
          c = a.length > 1 ? Math.min($y, (n * 0.4) / (a.length - 1)) : 0,
          l = Math.max(0.001, n - c * (a.length - 1)),
          u = a.map((n) => {
            let r = S.current[n.slot],
              i = r?.firstChild;
            return {
              ...n,
              box: r,
              strip: i,
              blur: C.current[n.index],
              cells: i ? Array.from(i.childNodes, (e) => e.firstChild) : [],
              width: r ? r.scrollWidth : 0,
              ease:
                e.easing === `spring`
                  ? s2(
                      Math.min(
                        0.12,
                        Math.max(0.01, 0.35 / Math.max(1, Math.abs(n.delta))),
                      ),
                    )
                  : t,
              base: Math.floor(n.from),
              sigma: 0,
              presence: +!n.enter,
            };
          }),
          d = o
            .map((e, t) => ({
              ...e,
              node: S.current[t],
            }))
            .filter(
              (e) =>
                `char` in e &&
                !!e.node &&
                (!!e.enter || !!e.leave || e.follow !== void 0),
            )
            .map((e) => ({
              ...e,
              width: e.node.scrollWidth,
            })),
          f = (e, t, n, r) => {
            e &&
              ((e.style.width = r ? `` : `${(n * t).toFixed(2)}px`),
              (e.style.opacity = r ? `` : n.toFixed(3)));
          };
        i = (e) => {
          u.forEach((t, n) => {
            if (!t.strip) return;
            let r = i2((e - n * c) / l),
              i = t.from + t.delta * t.ease(r),
              a = Math.floor(i);
            (a !== t.base &&
              ((t.base = a),
              t.cells.forEach((e, t) => {
                e && (e.nodeValue = String(o2(a + t - 1)));
              })),
              (t.strip.style.transform = `translateY(${(-(1 + i - a) * Qy).toFixed(4)}em)`));
            let o = Math.max(0, r - 0.004),
              u = Math.min(1, r + 0.004),
              d =
                u > o
                  ? (Math.abs(t.delta) * Math.abs(t.ease(u) - t.ease(o))) /
                    (u - o) /
                    l
                  : 0,
              p = r > 0 && r < 1 ? Math.min(s * 0.05, (d * s) / 600) : 0;
            ((Math.abs(p - t.sigma) > 0.05 || (p === 0 && t.sigma !== 0)) &&
              ((t.sigma = p),
              p > 0.2 && t.blur
                ? (t.blur.setAttribute(`stdDeviation`, `0 ${p.toFixed(2)}`),
                  (t.strip.style.filter = `url(#${w}-${n})`))
                : (t.strip.style.filter = ``)),
              (t.enter || t.leave) &&
                ((t.presence = t.enter ? a2(0, 0.45, r) : 1 - a2(0.55, 1, r)),
                f(t.box, t.width, t.presence, t.enter && r >= 1)));
          });
          let n = r(e);
          (d.forEach((e) => {
            if (e.follow !== void 0) {
              let t = u[e.follow];
              t &&
                (t.enter || t.leave) &&
                f(e.node, e.width, t.presence, t.enter && t.presence >= 1);
            } else {
              let t = e.enter ? a2(0, 0.3, n) : 1 - a2(0.7, 1, n);
              f(e.node, e.width, t, !!e.enter && n >= 1);
            }
          }),
            (D.current = A.from + (A.to - A.from) * t(n)));
        };
      } else
        i = (e) => {
          let n = A.from + (A.to - A.from) * t(r(e));
          ((D.current = n),
            x.current &&
              (x.current.textContent = z.current?.formatValue(n) ?? ``));
        };
      ((k.current = true), typeof e.onStart == `function` && e.onStart());
      let a = () => {
        (i(1 / 0),
          (D.current = A.to),
          (k.current = false),
          z.current?.onEnd?.());
      };
      if (window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches) {
        a();
        return;
      }
      let o = Dy(0, n, {
        duration: n,
        delay: A.wait ? e.delay : 0,
        ease: `linear`,
        onUpdate: i,
        onComplete: a,
      });
      return () => {
        (o.stop(), (k.current = false));
      };
    }, [A, w]));
  let ee = () => {
      _ &&
        !k.current &&
        O.current &&
        j((e) =>
          f === `roll`
            ? {
                id: (e?.id || 0) + 1,
                from: D.current,
                to: D.current,
                spin: true,
              }
            : {
                id: (e?.id || 0) + 1,
                from: T,
                to: E,
                spin: false,
              },
        );
    },
    B = I(A ? A.to : E);
  return jsxRuntime.jsx(`span`, {
    className: o,
    ref: b,
    style: {
      fontVariantNumeric: `tabular-nums`,
      ...s,
    },
    onPointerEnter: _ ? ee : void 0,
    children: L
      ? jsxRuntime.jsxs(jsxRuntime.Fragment, {
          children: [
            jsxRuntime.jsxs(
              `span`,
              {
                "aria-hidden": `true`,
                style: {
                  display: `inline-flex`,
                  whiteSpace: `pre`,
                  userSelect: `none`,
                },
                children: [
                  u &&
                    jsxRuntime.jsx(`span`, {
                      style: t2,
                      children: u,
                    }),
                  L.slots.map((e, t) => {
                    let n = (
                      `char` in e
                        ? e.enter ||
                          (e.follow !== void 0 && L.columns[e.follow].enter)
                        : e.enter
                    )
                      ? {
                          width: 0,
                          opacity: 0,
                        }
                      : null;
                    return `char` in e
                      ? jsxRuntime.jsx(
                          `span`,
                          {
                            ref: (e) => {
                              S.current[t] = e;
                            },
                            style: {
                              ...t2,
                              overflow: `hidden`,
                              ...n,
                            },
                            children: e.char,
                          },
                          t,
                        )
                      : jsxRuntime.jsx(
                          `span`,
                          {
                            ref: (e) => {
                              S.current[t] = e;
                            },
                            style: {
                              ...t2,
                              position: `relative`,
                              overflow: `hidden`,
                              ...n,
                            },
                            children: jsxRuntime.jsx(`span`, {
                              style: {
                                display: `flex`,
                                flexDirection: `column`,
                                transform: `translateY(-1.2em)`,
                              },
                              children: [-1, 0, 1, 2].map((t) =>
                                jsxRuntime.jsx(
                                  `span`,
                                  {
                                    style: {
                                      height: `${Qy}em`,
                                    },
                                    children: o2(e.from + t),
                                  },
                                  t,
                                ),
                              ),
                            }),
                          },
                          t,
                        );
                  }),
                  L.label &&
                    jsxRuntime.jsx(`span`, {
                      style: t2,
                      children: L.label,
                    }),
                  d &&
                    jsxRuntime.jsx(`span`, {
                      style: t2,
                      children: d,
                    }),
                ],
              },
              `roll-${A?.id || 0}`,
            ),
            jsxRuntime.jsx(`span`, {
              style: n2,
              children: B,
            }),
            jsxRuntime.jsx(`svg`, {
              "aria-hidden": `true`,
              width: `0`,
              height: `0`,
              style: {
                position: `absolute`,
              },
              children: jsxRuntime.jsx(`defs`, {
                children: L.columns.map((e) =>
                  jsxRuntime.jsx(
                    `filter`,
                    {
                      id: `${w}-${e.index}`,
                      x: `-20%`,
                      y: `-50%`,
                      width: `140%`,
                      height: `200%`,
                      colorInterpolationFilters: `sRGB`,
                      children: jsxRuntime.jsx(`feGaussianBlur`, {
                        ref: (t) => {
                          C.current[e.index] = t;
                        },
                        stdDeviation: `0 0`,
                      }),
                    },
                    e.index,
                  ),
                ),
              }),
            }),
          ],
        })
      : jsxRuntime.jsx(
          `span`,
          {
            ref: x,
            children: R,
          },
          `count`,
        ),
  });
}
export { Counter };
