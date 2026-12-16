// Everything the loader does lives in this inline script, so it runs while the HTML
// is still being parsed: the page never flashes first, and Skip works even before
// React has hydrated. Visibility is the data-loader attribute (see globals.css).
const loaderScript = `(function () {
  var root = document.documentElement;
  var frame = document.getElementById("site-loader-frame");
  var key = "punjabi-dairy-loader-shown";
  var show = true;
  try {
    var nav = performance.getEntriesByType("navigation")[0];
    var isRefresh = !!nav && nav.type === "reload";
    show = isRefresh || !sessionStorage.getItem(key);
    sessionStorage.setItem(key, "true");
  } catch (e) {}
  if (!show || !frame) return;

  function close() {
    clearTimeout(timer);
    window.removeEventListener("message", onMessage);
    root.removeAttribute("data-loader");
  }
  function onMessage(e) {
    if (
      e.origin === location.origin &&
      e.source === frame.contentWindow &&
      e.data === "punjabi-loader:done"
    ) close();
  }
  // Safety net in case the iframe never loads.
  var timer = setTimeout(close, 13000);
  window.addEventListener("message", onMessage);
  root.setAttribute("data-loader", "");
  frame.src = "/punjabi-loader.html";
})();`;

export default function Loader() {
  return (
    <>
      {/* Sits above the WhatsApp button, which is z-[9999]. */}
      <div id="site-loader" className="fixed inset-0 z-[10000] bg-[#EAF3FF]">
        <iframe
          id="site-loader-frame"
          title="Punjabi Dairy Delight Loader"
          className="h-full w-full border-0"
          suppressHydrationWarning
        />
      </div>
      <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
    </>
  );
}
