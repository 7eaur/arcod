import {
  arc_a as React,
  arc_K as gsap,
  arc_Z as ScrollTrigger,
  arc_Qs as useGSAP,
  arc_Q as jsxRuntime,
} from "../assets/index-BbIZOPof.js";
import { contactEmail } from "../content/contact.js";
gsap.registerPlugin(ScrollTrigger, useGSAP);
var BrandIcon = ({ size: e = 28 }) =>
    jsxRuntime.jsxs(`svg`, {
      className: `logo`,
      width: e,
      height: e,
      viewBox: `0 0 64 64`,
      "aria-hidden": `true`,
      children: [
        jsxRuntime.jsx(`rect`, {
          width: `64`,
          height: `64`,
          rx: `18`,
          fill: `#1f4d3a`,
        }),
        jsxRuntime.jsx(`path`, {
          className: `logo__arch`,
          d: `M19 49V31a13 13 0 0 1 26 0v18`,
          fill: `none`,
          stroke: `#f5f1e8`,
          strokeWidth: `6`,
          strokeLinecap: `round`,
        }),
        jsxRuntime.jsx(`path`, {
          className: `logo__bar`,
          d: `M19 39h26`,
          fill: `none`,
          stroke: `#f5f1e8`,
          strokeWidth: e === 32 ? 6 : 5,
          strokeLinecap: `round`,
        }),
        jsxRuntime.jsx(`circle`, {
          className: `logo__sun`,
          cx: `32`,
          cy: `29`,
          r: `4.5`,
          fill: `#d9b77a`,
        }),
      ],
    }),
  emailFallback = `mailto:${contactEmail}?subject=A%20project`;
function CopyEmail() {
  let [e, t] = React.useState(false);
  return jsxRuntime.jsxs(`button`, {
    type: `button`,
    className: `btn btn--lg btn--ghost`,
    onClick: async () => {
      try {
        (await navigator.clipboard.writeText(contactEmail),
          t(true),
          setTimeout(() => t(false), 1800));
      } catch {
        location.href = emailFallback;
      }
    },
    children: [
      e
        ? jsxRuntime.jsxs(jsxRuntime.Fragment, {
            children: [
              jsxRuntime.jsx(`svg`, {
                width: `16`,
                height: `16`,
                viewBox: `0 0 24 24`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `2.4`,
                "aria-hidden": `true`,
                children: jsxRuntime.jsx(`path`, {
                  d: `m5 12 5 5 9-10`,
                }),
              }),
              `تم النسخ`,
            ],
          })
        : jsxRuntime.jsxs(jsxRuntime.Fragment, {
            children: [
              jsxRuntime.jsxs(`svg`, {
                width: `16`,
                height: `16`,
                viewBox: `0 0 24 24`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `2`,
                "aria-hidden": `true`,
                children: [
                  jsxRuntime.jsx(`rect`, {
                    x: `9`,
                    y: `9`,
                    width: `11`,
                    height: `11`,
                    rx: `2`,
                  }),
                  jsxRuntime.jsx(`path`, {
                    d: `M5 15V5a2 2 0 0 1 2-2h10`,
                  }),
                ],
              }),
              `انسخ البريد`,
            ],
          }),
      jsxRuntime.jsx(`span`, {
        className: `sr-only`,
        "aria-live": `polite`,
        children: e ? `نُسخ البريد الإلكتروني` : ``,
      }),
    ],
  });
}
export { BrandIcon, CopyEmail };
