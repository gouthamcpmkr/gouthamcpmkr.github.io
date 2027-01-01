(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const copyEmailBtn = document.getElementById("copy-email");
  const yearEl = document.getElementById("year");

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  }

  function handleThemeToggle() {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setTheme(current === "dark" ? "light" : "dark");
  }

  function closeMobileNav() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function handleMenuToggle() {
    if (!mobileNav || !menuToggle) return;
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  }

  async function handleCopyEmail() {
    const email = "gouthamcp2007@gmail.com";
    if (!copyEmailBtn) return;

    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied";
      setTimeout(function () {
        copyEmailBtn.textContent = "Copy";
      }, 1800);
    } catch (e) {
      window.location.href = "mailto:" + email;
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", handleThemeToggle);
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", handleMenuToggle);
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", handleCopyEmail);
  }

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
