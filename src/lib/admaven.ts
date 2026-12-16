/**
 * AdMaven ads for models.codelove.in (account 907803). The owner wants Pop and Floater both on here (2026-12-15).
 * These zone ids belong to this site only; every other CodeLove site has its own zones.
 *
 * The third value of each zone is the site's default (1 = on, 0 = off); "w" = the zone's code is on the wbbcd host.
 * The admin (admin.codelove.in → Ads → AdMaven) switches each zone on or off without a deploy: the page loads
 * admin.codelove.in/am.js, which reads those switches and makes the Floater's X really close it. If am.js can't
 * load, the default zones run here as they are.
 * The script goes in <head> (app/layout) and loads the ads once the page has finished loading (or after 4 s at most):
 * - not inside another site's frame, and not with ?ads=off
 * - the Floater sits at the bottom of the screen on phones and computers (AdMaven's default is the top right)
 * Never put AdMaven on codelove.in (AdSense review).
 */
export const ADMAVEN_ZONES: [string, string, number, string?][] = [
  ["pop", "1738976", 1, "w"],
  ["floater", "1738977", 1],
];

/** Loads admin.codelove.in/am.js with the zones (window.CL_AM); on a load error it runs the default zones itself. */
const AM_BOOT = "function(Z){if(window.CL_AM)return;var d=document;window.CL_AM={zones:Z,fallback:function(){if(window.__clAmF)return;window.__clAmF=1;Z.forEach(function(z){if(!z[2])return;var s=d.createElement(\"script\");s.async=true;s.setAttribute(\"data-cfasync\",\"false\");s.src=z[3]===\"w\"?\"https://dcbbwymp1bhlf.cloudfront.net/?wbbcd=\"+z[1]:\"https://d7oc8z3lu6svo.cloudfront.net/?lzcod=\"+z[1];d.head.appendChild(s);});}};var a=d.createElement(\"script\");a.async=true;a.src=\"https://admin.codelove.in/am.js\";a.onerror=function(){window.CL_AM.fallback();};d.head.appendChild(a);}";

/** Moves the Floater from the top to the bottom of the screen. */
const FLOATER_BOTTOM = 'html>iframe[style*="position: fixed"][style*="Top;"]{translate:0 calc(100vh - 100% - 30px);translate:0 calc(100dvh - 100% - 30px)}';

/** Inline script for <head> (always there: am.js decides which zones run). */
export const ADMAVEN_SCRIPT = `(function(){function go(){if(window.top!==window.self||/[?&]ads=off/.test(location.search))return;var c=document.createElement("style");c.textContent=${JSON.stringify(FLOATER_BOTTOM)};document.head.appendChild(c);(${AM_BOOT})(${JSON.stringify(ADMAVEN_ZONES)});}if(document.readyState==="complete")go();else{window.addEventListener("load",go,{once:true});setTimeout(go,4000);}})();`;
