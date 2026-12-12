// One pointermove listener for every .spotlight card on the page. Sets --mx/--my
// at most once per frame, mouse only. Inline script because the build strips
// the React runtime (scripts/strip-runtime.mjs).
const code = `(()=>{if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;let f=0,e=null;const u=()=>{f=0;const c=e&&e.target instanceof Element&&e.target.closest(".spotlight");if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")};document.addEventListener("pointermove",v=>{e=v;f||(f=requestAnimationFrame(u))},{passive:true})})();`;

export function SpotlightEffect() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
