// Fetch React as soon as the page has parsed (module scripts run after parsing, so first paint isn't held up).
// Waiting for load + idle made the tool's preview image, the page's largest paint, arrive ~200 ms later
// on a throttled phone with no gain in blocking time (measured 5 Dec 2026). The mount point reserves
// the tool's space in CSS, so nothing moves when it arrives.
import("./main.jsx");
