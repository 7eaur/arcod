import {
  arc_a as React,
  arc_Q as jsxRuntime,
} from "../assets/index-BbIZOPof.js";
function ProjectVideo({ name: name, label: label }) {
  let videoRef = React.useRef(null);
  return (
    React.useEffect(() => {
      let e = videoRef.current;
      if (!e) return;
      if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
        (e.removeAttribute(`autoplay`), e.pause());
        return;
      }
      let t = new IntersectionObserver(
        ([t]) => {
          t.isIntersecting ? e.play().catch(() => {}) : e.pause();
        },
        {
          threshold: 0.25,
        },
      );
      return (t.observe(e), () => t.disconnect());
    }, []),
    jsxRuntime.jsx(`video`, {
      ref: videoRef,
      className: `pcard__video`,
      src: `/video/${name}-demo.mp4`,
      poster: `/video/${name}-poster.jpg`,
      muted: true,
      loop: true,
      playsInline: true,
      preload: `metadata`,
      "aria-label": label,
    })
  );
}
export { ProjectVideo };
