// Keep the background fitted on older mobile browsers without dynamic viewport units.
if (!CSS.supports("height", "100dvh")) {
  function fitViewport() {
    document.documentElement.style.setProperty("--viewport-height", window.innerHeight + "px");
  }

  fitViewport();
  window.addEventListener("resize", fitViewport);
}
