import type { CSSProperties } from "react";

/**
 * First-visit intro on the homepage: the wordmark assembles, the tagline
 * appears, and the curtain lifts into the hero. Pure CSS after one tiny inline
 * check, so it starts at first paint and never waits for JavaScript bundles.
 * It never takes pointer events and is hidden from assistive technology; it
 * shows once per visitor and never with reduced motion.
 */
const CHECK = `(function(){try{
if(location.pathname!=="/")return;
if(!matchMedia("(prefers-reduced-motion: no-preference)").matches)return;
if(localStorage.getItem("ruya-intro"))return;
localStorage.setItem("ruya-intro","1");
document.documentElement.setAttribute("data-intro","");
}catch(e){}})();`;

export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: CHECK }} />
      <div className="intro" aria-hidden="true">
        <p className="intro__word">
          {"RUYALAB".split("").map((ch, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {ch}
            </span>
          ))}
        </p>
        <p className="intro__tag">( Build ) + ( Create ) + ( Grow )</p>
      </div>
    </>
  );
}
