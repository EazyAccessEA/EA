// Fetch React only after the page has painted, so the 69 KB bundle never delays the first view.
// The mount point reserves the tool's space in CSS, so nothing moves when it arrives.
const go = () => import("./main.jsx");
const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 1));
if (document.readyState === "complete") idle();
else addEventListener("load", idle, { once: true });
