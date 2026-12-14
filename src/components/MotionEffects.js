import {
  arc_a as React,
  arc_Q as jsxRuntime,
  arc_K0 as K0,
  arc_J0 as J0,
  arc_Yv as Yv,
  arc_Xv as Xv,
  arc_Dy as Dy,
  arc_Zy as Zy,
} from "../assets/index-BbIZOPof.js";
function K2(...e) {
  return e.filter(Boolean).join(` `);
}
var q2 =
    typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect,
  J2 =
    typeof Intl < `u` && Intl.Segmenter
      ? new Intl.Segmenter(`en`, {
          granularity: `grapheme`,
        })
      : null,
  Y2 = (e) =>
    J2 ? Array.from(J2.segment(e), (e) => e.segment) : Array.from(e),
  X2 = (e, t) =>
    e && typeof e == `object` && !Array.isArray(e)
      ? {
          ...e,
          filter: t,
        }
      : e,
  Z2 = {
    type: `spring`,
    damping: 25,
    stiffness: 300,
  },
  Q2 = {
    type: `spring`,
    damping: 34,
    stiffness: 320,
  },
  $2 = {
    transformOrigin: `50% 50% -0.45em`,
    backfaceVisibility: `hidden`,
  },
  e4 = {
    slide: (e) => ({
      initial: {
        y: e ? `100%` : `-100%`,
        opacity: 0,
      },
      animate: {
        y: 0,
        opacity: 1,
      },
      exit: {
        y: e ? `-120%` : `120%`,
        opacity: 0,
      },
      transition: {
        type: `spring`,
        damping: 25,
        stiffness: 300,
      },
    }),
    flip: (e) => ({
      initial: {
        rotateX: e ? -90 : 90,
        opacity: 0,
        transformPerspective: 480,
      },
      animate: {
        rotateX: 0,
        opacity: 1,
        transformPerspective: 480,
      },
      exit: {
        rotateX: e ? 90 : -90,
        opacity: 0,
        transformPerspective: 480,
      },
      transition: {
        type: `tween`,
        duration: 0.6,
        ease: [0.34, 1.4, 0.64, 1],
      },
      exitTransition: {
        type: `tween`,
        duration: 0.32,
        ease: [0.5, 0, 0.75, 0],
      },
    }),
    blur: (e) => ({
      initial: {
        y: e ? `45%` : `-45%`,
        opacity: 0,
      },
      animate: {
        y: 0,
        opacity: 1,
      },
      exit: {
        y: e ? `-45%` : `45%`,
        opacity: 0,
      },
      transition: {
        type: `tween`,
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
    scale: (e) => ({
      initial: {
        scale: e ? 0.35 : 1.7,
        opacity: 0,
      },
      animate: {
        scale: 1,
        opacity: 1,
      },
      exit: {
        scale: e ? 1.7 : 0.35,
        opacity: 0,
      },
      transition: {
        type: `spring`,
        damping: 17,
        stiffness: 240,
      },
    }),
    drop: () => ({
      initial: {
        y: `-110%`,
        opacity: 0,
      },
      animate: {
        y: 0,
        opacity: 1,
      },
      exit: {
        y: `110%`,
        opacity: 0,
      },
      transition: {
        type: `spring`,
        damping: 18,
        stiffness: 320,
        mass: 0.9,
      },
      exitTransition: {
        type: `tween`,
        duration: 0.3,
        ease: [0.55, 0, 1, 0.45],
      },
    }),
  },
  t4 = (e) => {
    let t = String(e ?? ``).trim(),
      n = null,
      r = t.match(/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
    if (r) {
      let e =
        r[1].length < 6
          ? [...r[1].slice(0, 3)].map((e) => e + e).join(``)
          : r[1].slice(0, 6);
      n = [0, 2, 4].map((t) => parseInt(e.slice(t, t + 2), 16));
    } else {
      let e = t.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
      e && (n = e.slice(1, 4).map(Number));
    }
    if (!n) return;
    let [i, a, o] = n.map((e) => {
      let t = Math.min(Math.max(e / 255, 0), 1);
      return t <= 0.04045 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * i + 0.7152 * a + 0.0722 * o > 0.3 ? `#0b0b0c` : `#ffffff`;
  },
  RotatingText = React.forwardRef((e, t) => {
    let {
        texts: n,
        transition: r,
        initial: i,
        animate: o,
        exit: s,
        effect: c = `slide`,
        direction: l = `up`,
        highlight: u = false,
        highlightColor: d = `#a855f7`,
        animatePresenceMode: f = `wait`,
        animatePresenceInitial: p = false,
        rotationInterval: m = 2e3,
        staggerDuration: h = 0,
        staggerFrom: g = `first`,
        loop: _ = true,
        auto: v = true,
        pauseOnHover: y = false,
        blur: b = 0,
        splitBy: x = `characters`,
        onNext: S,
        onMouseEnter: C,
        onMouseLeave: w,
        mainClassName: T,
        splitLevelClassName: E,
        elementLevelClassName: D,
        style: O,
        ...k
      } = e,
      [A, j] = React.useState(0),
      [M, N] = React.useState(false),
      P = React.useRef(0),
      F = React.useRef(S);
    F.current = S;
    let I = React.useRef(null),
      L = Yv(`auto`),
      R = Xv(),
      z = Math.max(n.length - 1, 0),
      ee = Math.min(A, z),
      B = React.useMemo(() => {
        let e = n[ee] ?? ``;
        if (x === `characters`) {
          let t = e.split(` `);
          return t.map((e, n) => ({
            characters: Y2(e),
            needsSpace: n !== t.length - 1,
          }));
        }
        return x === `words`
          ? e.split(` `).map((e, t, n) => ({
              characters: [e],
              needsSpace: t !== n.length - 1,
            }))
          : x === `lines`
            ? e
                .split(
                  `
`,
                )
                .map((e, t, n) => ({
                  characters: [e],
                  needsSpace: t !== n.length - 1,
                }))
            : e.split(x).map((e, t, n) => ({
                characters: [e],
                needsSpace: t !== n.length - 1,
              }));
      }, [n, ee, x]),
      te = React.useMemo(() => {
        let e = B.reduce((e, t) => e + t.characters.length, 0);
        return {
          total: e,
          shuffled: Array.from(
            {
              length: e,
            },
            (e, t) => t,
          ).sort(() => Math.random() - 0.5),
        };
      }, [B]),
      V = (e) => {
        let { total: t, shuffled: n } = te;
        return g === `first`
          ? e * h
          : g === `last`
            ? (t - 1 - e) * h
            : g === `center`
              ? Math.abs(Math.floor(t / 2) - e) * h
              : g === `random`
                ? n[e] * h
                : Math.abs(g - e) * h;
      },
      ne = React.useCallback((e) => {
        e !== P.current && ((P.current = e), j(e), F.current?.(e));
      }, []),
      re = React.useCallback(() => {
        let e = Math.min(P.current, z);
        ne(e < z ? e + 1 : _ ? 0 : e);
      }, [z, _, ne]),
      ie = React.useCallback(() => {
        let e = Math.min(P.current, z);
        ne(e > 0 ? e - 1 : _ ? z : e);
      }, [z, _, ne]),
      H = React.useCallback((e) => ne(Math.max(0, Math.min(e, z))), [z, ne]),
      ae = React.useCallback(() => ne(0), [ne]);
    React.useImperativeHandle(
      t,
      () => ({
        next: re,
        previous: ie,
        jumpTo: H,
        reset: ae,
      }),
      [re, ie, H, ae],
    );
    let oe = y && M;
    (React.useEffect(() => {
      if (!v || oe) return;
      let e = setTimeout(re, m);
      return () => clearTimeout(e);
    }, [re, m, v, oe, ee]),
      q2(() => {
        let e = I.current;
        if (!u || !e) {
          L.set(`auto`);
          return;
        }
        let t = null,
          n = false,
          r = () => {
            let r = e.offsetWidth + 1;
            (t?.stop(), !n || R ? ((n = true), L.set(r)) : (t = Dy(L, r, Q2)));
          };
        r();
        let i = typeof ResizeObserver < `u` ? new ResizeObserver(r) : null;
        return (
          i?.observe(e),
          () => {
            (i?.disconnect(), t?.stop());
          }
        );
      }, [u, R, L]));
    let U = (e) => {
        (y && N(true), C?.(e));
      },
      se = (e) => {
        (N(false), w?.(e));
      },
      ce = (e4[c] ?? e4.slide)(l !== `down`),
      le = b > 0 ? b : c === `blur` ? 10 : 0,
      ue = i ?? ce.initial,
      de = o ?? ce.animate,
      fe = s ?? ce.exit,
      pe = r ?? ce.transition,
      me = r || s ? null : ce.exitTransition,
      he = le > 0 ? X2(ue, `blur(${le}px)`) : ue,
      W = le > 0 ? X2(de, `blur(0px)`) : de,
      ge = le > 0 ? X2(fe, `blur(${le}px)`) : fe,
      _e = c === `flip` ? $2 : void 0,
      ve = u
        ? {
            ...O,
            width: L,
            backgroundColor: d,
            color: t4(d) ?? O?.color,
          }
        : O,
      ye = jsxRuntime.jsx(K0, {
        mode: f,
        initial: p,
        children: jsxRuntime.jsx(
          Zy.span,
          {
            className: K2(x === `lines` ? `text-rotate-lines` : `text-rotate`),
            layout: !u,
            "aria-hidden": `true`,
            children: B.map((e, t, n) => {
              let r = n
                .slice(0, t)
                .reduce((e, t) => e + t.characters.length, 0);
              return jsxRuntime.jsxs(
                `span`,
                {
                  className: K2(`text-rotate-word`, E),
                  children: [
                    e.characters.map((e, t) => {
                      let n = V(r + t);
                      return jsxRuntime.jsx(
                        Zy.span,
                        {
                          initial: he,
                          animate: W,
                          exit: me
                            ? {
                                ...ge,
                                transition: {
                                  ...me,
                                  delay: n,
                                },
                              }
                            : ge,
                          transition: {
                            ...pe,
                            delay: n,
                          },
                          className: K2(`text-rotate-element`, D),
                          style: _e,
                          children: e,
                        },
                        t,
                      );
                    }),
                    e.needsSpace &&
                      jsxRuntime.jsx(`span`, {
                        className: `text-rotate-space`,
                        children: ` `,
                      }),
                  ],
                },
                t,
              );
            }),
          },
          ee,
        ),
      });
    return jsxRuntime.jsx(J0, {
      reducedMotion: `user`,
      children: jsxRuntime.jsxs(Zy.span, {
        className: K2(`text-rotate`, u && `text-rotate-highlight`, T),
        ...k,
        style: ve,
        onMouseEnter: U,
        onMouseLeave: se,
        layout: !u,
        transition: r ?? Z2,
        children: [
          jsxRuntime.jsx(`span`, {
            className: `text-rotate-sr-only`,
            children: n[ee],
          }),
          u
            ? jsxRuntime.jsx(`span`, {
                ref: I,
                className: `text-rotate-highlight-content`,
                children: ye,
              })
            : ye,
        ],
      }),
    });
  });
RotatingText.displayName = `RotatingText`;
var r4 = {
    linear: (e) => e,
    "ease-in": (e) => e * e,
    "ease-out": (e) => 1 - (1 - e) ** 3,
    "ease-in-out": (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
    spring: (e) => 1 + 2.4 * (e - 1) ** 3 + 1.4 * (e - 1) ** 2,
  },
  i4 = [`line`, `streak`, `dot`, `star`],
  a4 = 32,
  o4 = 500,
  s4 = 320,
  c4 = (e, t, n) => Math.min(n, Math.max(t, e)),
  l4 = (e, t, n) => {
    let r = c4((n - e) / (t - e), 0, 1);
    return r * r * (3 - 2 * r);
  },
  u4 = (e) => {
    let t = (Array.isArray(e) ? e : [e]).filter(Boolean);
    return t.length ? t : [`#ffffff`];
  },
  d4 = (e, t, n, r, i) => {
    let a = r * 0.16;
    (e.beginPath(), e.moveTo(t + Math.cos(i) * r, n + Math.sin(i) * r));
    for (let o = 1; o <= 4; o++) {
      let s = i + (o * Math.PI) / 2,
        c = s - Math.PI / 4;
      e.quadraticCurveTo(
        t + Math.cos(c) * a,
        n + Math.sin(c) * a,
        t + Math.cos(s) * r,
        n + Math.sin(s) * r,
      );
    }
    e.closePath();
  },
  f4 = (e, t) => {
    e.fillStyle = t;
    let n = String(e.fillStyle),
      r = /^#([0-9a-f]{6})$/i.exec(n);
    if (r) {
      let e = parseInt(r[1], 16);
      return [(e >> 16) & 255, (e >> 8) & 255, e & 255];
    }
    let i = /^rgba?\(([^)]+)\)$/i.exec(n);
    return i
      ? i[1]
          .split(`,`)
          .slice(0, 3)
          .map((e) => parseFloat(e))
      : [0, 0, 0];
  },
  ClickSpark = React.forwardRef(
    (
      {
        sparkColor: e = `#fff`,
        sparkSize: t = 14,
        sparkRadius: n = 30,
        sparkCount: r = 8,
        sparkWidth: i = 2,
        duration: o = 500,
        easing: s = `ease-out`,
        extraScale: c = 1,
        shape: l = `line`,
        randomness: u = 0.2,
        gravity: d = 0,
        spread: f = 360,
        direction: p = 0,
        glow: m = 0,
        ring: h = false,
        layer: g = `front`,
        disabled: _ = false,
        className: v = ``,
        style: y,
        children: b,
      },
      x,
    ) => {
      let S = React.useRef(null),
        C = React.useRef(null),
        w = React.useRef(null),
        T = {
          colors: u4(e),
          size: Math.max(0, t),
          radius: Math.max(0, n) * Math.max(0, c),
          count: c4(Math.round(r), 1, 64),
          width: Math.max(0.5, i),
          duration: Math.max(60, o),
          ease: r4[s] ?? r4[`ease-out`],
          shape: i4.includes(l) ? l : `line`,
          randomness: c4(u, 0, 1),
          gravity: Math.max(0, d),
          spread: c4(f, 0, 360),
          direction: p,
          glow: c4(m, 0, 1),
          ring: h,
          disabled: _,
        },
        E = React.useRef(T);
      return (
        (E.current = T),
        React.useEffect(() => {
          let e = S.current,
            t = C.current;
          if (!e || !t) return;
          let n = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
            r = [],
            i = 0,
            a = {
              time: -1e9,
              x: 0,
              y: 0,
            },
            o = (e, t) => 0.5 * e.gravity * o4 * t * t,
            s = (e, t, n, r) => [
              e.x + Math.cos(t.angle) * n,
              e.y + Math.sin(t.angle) * n + o(e.settings, r),
            ],
            c = (e, t, r, i) => {
              let a = t.settings,
                o = n ? s4 : a.duration * r.life,
                c = i / o;
              if (c >= 1) return false;
              let l = n ? 0.55 : a.ease(c4(c, 0, 1)),
                u = n ? 0 : i / 1e3,
                d = a.radius * r.reach * l,
                f = a.width * r.scale,
                p = n ? 1 - c : 1 - l4(a.shape === `line` ? 0.55 : 0.7, 1, c);
              if (p <= 0) return true;
              if (
                ((e.strokeStyle = r.color),
                (e.fillStyle = r.color),
                a.shape === `line`)
              ) {
                let i = a.size * r.scale * (n ? 0.5 : (1 - c) ** 1.6),
                  [o, l] = s(t, r, d, u),
                  [m, h] = s(t, r, d + Math.max(0.01, i), u);
                return (
                  (e.lineCap = `round`),
                  r.glow > 0 &&
                    ((e.globalAlpha = p * 0.14 * r.glow),
                    (e.lineWidth = f * 4.5),
                    e.beginPath(),
                    e.moveTo(o, l),
                    e.lineTo(m, h),
                    e.stroke()),
                  (e.globalAlpha = p),
                  (e.lineWidth = f),
                  e.beginPath(),
                  e.moveTo(o, l),
                  e.lineTo(m, h),
                  e.stroke(),
                  true
                );
              }
              if (a.shape === `streak`) {
                let c = n ? 0 : Math.min(i, 70 + a.size * 4 * r.scale),
                  l = n ? 0.4 : a.ease(c4((i - c) / o, 0, 1)),
                  [m, h] = s(t, r, d, u),
                  [g, _] = s(
                    t,
                    r,
                    a.radius * r.reach * l,
                    Math.max(0, u - c / 1e3),
                  ),
                  v = m - g,
                  y = h - _,
                  b = Math.hypot(v, y) || 1,
                  x = (-y / b) * f * 0.5,
                  S = (v / b) * f * 0.5,
                  C = (t, n) => {
                    let i = e.createLinearGradient(g, _, m, h);
                    (i.addColorStop(0, r.clear),
                      i.addColorStop(1, r.color),
                      (e.globalAlpha = n),
                      (e.fillStyle = i),
                      e.beginPath(),
                      e.moveTo(g, _),
                      e.lineTo(m + x * t, h + S * t),
                      e.lineTo(m - x * t, h - S * t),
                      e.closePath(),
                      e.fill(),
                      (e.fillStyle = r.color),
                      e.beginPath(),
                      e.arc(m, h, f * 0.5 * t, 0, Math.PI * 2),
                      e.fill());
                  };
                return (r.glow > 0 && C(3.2, p * 0.16 * r.glow), C(1, p), true);
              }
              if (a.shape === `dot`) {
                let [n, i] = s(t, r, d, u),
                  a = f * 1.25 * (1 - 0.5 * l);
                return (
                  r.glow > 0 &&
                    ((e.globalAlpha = p * 0.18 * r.glow),
                    e.beginPath(),
                    e.arc(n, i, a * 2.6, 0, Math.PI * 2),
                    e.fill()),
                  (e.globalAlpha = p),
                  e.beginPath(),
                  e.arc(n, i, a, 0, Math.PI * 2),
                  e.fill(),
                  true
                );
              }
              let [m, h] = s(t, r, d, u),
                g = n ? 1 - c : Math.sin(Math.PI * c4(c * 1.1, 0, 1)) ** 0.7,
                _ = a.size * 0.6 * r.scale * g,
                v = r.angle + r.spin * c * Math.PI * 0.5;
              return (
                _ <= 0.05 ||
                  (r.glow > 0 &&
                    ((e.globalAlpha = p * 0.2 * r.glow),
                    e.beginPath(),
                    e.arc(m, h, _ * 1.1, 0, Math.PI * 2),
                    e.fill()),
                  (e.globalAlpha = p),
                  d4(e, m, h, _, v),
                  e.fill()),
                true
              );
            },
            l = (e, t, r) => {
              let i = t.settings,
                a = r / (n ? s4 : i.duration * 0.8);
              if (a >= 1) return false;
              let o = 2 + i.radius * 0.6 * (n ? 0.6 : r4[`ease-out`](a));
              return (
                (e.globalAlpha = (1 - a) ** 2 * 0.7),
                (e.strokeStyle = t.sparks[0]?.color ?? i.colors[0]),
                (e.lineWidth = Math.max(0.5, i.width * (1 - a) * 0.9)),
                e.beginPath(),
                e.arc(t.x, t.y, o, 0, Math.PI * 2),
                e.stroke(),
                true
              );
            },
            u = (e) => {
              e.canvas.remove();
              let t = r.indexOf(e);
              t >= 0 && r.splice(t, 1);
            },
            d = (e) => {
              i = 0;
              for (let t of [...r]) {
                let n = e - t.start,
                  r = t.ctx;
                (r.setTransform(1, 0, 0, 1, 0, 0),
                  r.clearRect(0, 0, t.canvas.width, t.canvas.height),
                  r.setTransform(
                    t.ratio,
                    0,
                    0,
                    t.ratio,
                    -t.left * t.ratio,
                    -t.top * t.ratio,
                  ));
                let i = false;
                t.settings.ring && l(r, t, n) && (i = true);
                for (let e of t.sparks) c(r, t, e, n) && (i = true);
                ((r.globalAlpha = 1), i || u(t));
              }
              r.length && (i = requestAnimationFrame(d));
            },
            f = (n, a) => {
              let s = E.current;
              if (s.disabled) return;
              let c = e.getBoundingClientRect(),
                l = Math.floor(Math.random() * s.colors.length),
                f = s.spread >= 359.5,
                p = (s.spread * Math.PI) / 180,
                m = ((s.direction - 90) * Math.PI) / 180,
                h = f
                  ? (Math.PI * 2) / s.count
                  : s.count > 1
                    ? p / (s.count - 1)
                    : 0,
                g = Array.from(
                  {
                    length: s.count,
                  },
                  (e, t) => ({
                    angle:
                      (f ? m + h * t : s.count > 1 ? m - p / 2 + h * t : m) +
                      (Math.random() - 0.5) *
                        s.randomness *
                        (h || p || 1) *
                        0.9,
                    reach: 1 + (Math.random() - 0.5) * 0.7 * s.randomness,
                    scale: 1 + (Math.random() - 0.5) * 0.8 * s.randomness,
                    life: 1 + (Math.random() - 0.5) * 0.5 * s.randomness,
                    spin: Math.random() - 0.5,
                    color: s.colors[(t + l) % s.colors.length],
                    clear: ``,
                    glow: 0,
                  }),
                ),
                _ = s.duration * (1 + 0.25 * s.randomness),
                v = o(s, _ / 1e3),
                y =
                  s.radius *
                    (1 + 0.35 * s.randomness) *
                    (s.ease === r4.spring ? 1.15 : 1) +
                  s.size * (1 + 0.4 * s.randomness) +
                  s.width * (s.glow > 0 ? 6 : 2) +
                  6,
                b = {
                  left: Math.max(n - y, 0),
                  top: Math.max(a - y, 0),
                  right: Math.min(n + y, window.innerWidth),
                  bottom: Math.min(a + y + v, window.innerHeight),
                };
              if (b.right - b.left < 1 || b.bottom - b.top < 1) return;
              let x = Math.min(window.devicePixelRatio || 1, 2),
                S = document.createElement(`canvas`);
              ((S.width = Math.ceil((b.right - b.left) * x)),
                (S.height = Math.ceil((b.bottom - b.top) * x)),
                Object.assign(S.style, {
                  position: `absolute`,
                  left: `${b.left - c.left}px`,
                  top: `${b.top - c.top}px`,
                  width: `${b.right - b.left}px`,
                  height: `${b.bottom - b.top}px`,
                  display: `block`,
                  pointerEvents: `none`,
                }),
                S.setAttribute(`aria-hidden`, `true`),
                t.appendChild(S));
              let C = S.getContext(`2d`);
              if (!C) S.remove();
              else {
                for (let e of g) {
                  let [t, n, r] = f4(C, e.color);
                  ((e.clear = `rgba(${t}, ${n}, ${r}, 0)`),
                    (e.glow =
                      s.glow *
                      (0.35 +
                        0.65 *
                          ((0.2126 * t + 0.7152 * n + 0.0722 * r) / 255))));
                }
                for (
                  r.push({
                    x: n,
                    y: a,
                    start: performance.now(),
                    sparks: g,
                    settings: {
                      ...s,
                    },
                    canvas: S,
                    ctx: C,
                    ratio: x,
                    left: b.left,
                    top: b.top,
                  });
                  r.length > a4;
                )
                  u(r[0]);
                i ||= requestAnimationFrame(d);
              }
            },
            p = (e) => {
              e.pointerType === `mouse` &&
                e.button === 0 &&
                ((a = {
                  time: performance.now(),
                  x: e.clientX,
                  y: e.clientY,
                }),
                f(e.clientX, e.clientY));
            },
            m = (t) => {
              if (!(`pointerType` in t && t.pointerType === `mouse`)) {
                if (t.detail === 0) {
                  let n = (
                    t.target instanceof Element ? t.target : e
                  ).getBoundingClientRect();
                  f(n.left + n.width / 2, n.top + n.height / 2);
                } else
                  (performance.now() - a.time < 700 &&
                    Math.hypot(t.clientX - a.x, t.clientY - a.y) < 12) ||
                    f(t.clientX, t.clientY);
              }
            };
          return (
            e.addEventListener(`pointerdown`, p),
            e.addEventListener(`click`, m),
            (w.current = {
              spark: (t, n) => {
                let r = e.getBoundingClientRect();
                f(r.left + (t ?? r.width / 2), r.top + (n ?? r.height / 2));
              },
            }),
            () => {
              (cancelAnimationFrame(i),
                e.removeEventListener(`pointerdown`, p),
                e.removeEventListener(`click`, m));
              for (let e of [...r]) u(e);
              w.current = null;
            }
          );
        }, []),
        React.useImperativeHandle(
          x,
          () => ({
            spark: (e, t) => w.current?.spark(e, t),
          }),
          [],
        ),
        jsxRuntime.jsxs(`div`, {
          ref: S,
          className: v,
          style: {
            position: `relative`,
            width: `100%`,
            height: `100%`,
            isolation: `isolate`,
            ...y,
          },
          children: [
            b,
            jsxRuntime.jsx(`span`, {
              ref: C,
              "aria-hidden": `true`,
              style: {
                position: `absolute`,
                inset: 0,
                zIndex: g === `back` ? -1 : 1,
                overflow: `visible`,
                pointerEvents: `none`,
              },
            }),
          ],
        })
      );
    },
  );
ClickSpark.displayName = `ClickSpark`;
export { RotatingText, ClickSpark };
