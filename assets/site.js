const menu = document.querySelector(".menu-toggle");
const mobileLayout = window.matchMedia("(max-width: 62rem)");

if (menu) {
  const syncNavigation = () => {
    menu.hidden = !mobileLayout.matches;
    menu.setAttribute("aria-expanded", String(!mobileLayout.matches));
  };

  syncNavigation();
  mobileLayout.addEventListener("change", syncNavigation);
  menu.addEventListener("click", () => {
    const expanded = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!expanded));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileLayout.matches && menu.getAttribute("aria-expanded") === "true") {
      menu.setAttribute("aria-expanded", "false");
      menu.focus();
    }
  });
}

for (const form of document.querySelectorAll("[data-email-form]")) {
  form.hidden = false;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const body = Array.from(fields, ([label, value]) => `${label}: ${value}`).join("\r\n\r\n");
    const subject = encodeURIComponent(form.dataset.subject);
    window.location.href = `mailto:info@polynesianunion.com?subject=${subject}&body=${encodeURIComponent(body)}`;
  });
}

const copyButton = document.querySelector("[data-copy-wallet]");
if (copyButton && navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    const address = document.querySelector("#wallet-address");
    const status = document.querySelector("[data-wallet-status]");
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      status.textContent = "Address copied.";
    } catch {
      status.textContent = "Select and copy the address manually.";
    }
  });
}
