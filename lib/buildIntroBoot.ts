// Server-safe (no "use client"): imported by app/layout.tsx.

export const SEEN_KEY = "bi-seen-v1";

/**
 * Runs BEFORE first paint (inlined in <head>). Decides whether this visit gets
 * the intro and hides [data-build] content right away, so there is no flash
 * of the finished page before the start screen.
 *
 * Intro plays when: first visit, or ?build in the URL (handy for testing).
 * Never plays with prefers-reduced-motion.
 * Safety net: if the app hasn't hydrated within 5s, show the page anyway.
 */
export const buildIntroBootScript = `(function(){try{
var d=document.documentElement;
var force=/[?&]build\\b/.test(location.search);
var seen=false;try{seen=!!localStorage.getItem('${SEEN_KEY}')}catch(e){}
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!rm&&(force||!seen)){d.classList.add('bi','bi-pending');
setTimeout(function(){if(!window.__biReady){d.classList.remove('bi','bi-pending')}},5000);}
}catch(e){}})();`;
