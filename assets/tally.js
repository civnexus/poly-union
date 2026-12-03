const tallyWidgetUrl = "https://tally.so/widgets/embed.js";

function loadTallyEmbeds() {
  if (window.Tally) {
    window.Tally.loadEmbeds();
    return;
  }

  for (const frame of document.querySelectorAll("iframe[data-tally-src]:not([src])")) {
    const url = new URL(frame.dataset.tallySrc);
    if (url.origin === "https://tally.so") {
      frame.src = url.href;
    }
  }
}

if (window.Tally) {
  loadTallyEmbeds();
} else {
  const widget = document.createElement("script");
  widget.src = tallyWidgetUrl;
  widget.async = true;
  widget.addEventListener("load", loadTallyEmbeds);
  widget.addEventListener("error", loadTallyEmbeds);
  document.body.appendChild(widget);
}
