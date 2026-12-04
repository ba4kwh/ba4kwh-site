/* =========================================================
   BA4KWH · Personal Radio Log
   Dependency-free interactions
   ========================================================= */

(function () {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme ---------- */

  const themeToggle = document.getElementById("theme-toggle");

  function paintTheme() {
    if (!themeToggle) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    const label = isDark ? "切换到浅色模式" : "切换到深色模式";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
  }

  paintTheme();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      paintTheme();
      try {
        localStorage.setItem("ba4kwh-theme", next);
      } catch (error) {}
    });
  }

  /* ---------- Local time ---------- */

  const timeFormatter = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  function paintTime() {
    const time = timeFormatter.format(new Date());
    document.querySelectorAll(".local-time").forEach(function (node) {
      node.textContent = time;
    });
  }

  paintTime();
  window.setInterval(paintTime, 30000);

  /* ---------- Header + scroll progress ---------- */

  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("progress-bar");
  let scrollTicking = false;

  function updateScrollUI() {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 20);

    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.width = ratio * 100 + "%";
    }
    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  updateScrollUI();
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);

  /* ---------- Mobile menu ---------- */

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  let menuOpen = false;

  function setMenu(open, returnFocus) {
    if (!menuToggle || !mobileMenu) return;
    menuOpen = open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    mobileMenu.setAttribute("aria-hidden", String(!open));
    mobileMenu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);

    if (open) {
      const firstLink = mobileMenu.querySelector("a");
      if (firstLink) {
        window.setTimeout(function () { firstLink.focus(); }, 180);
      }
    } else if (returnFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      setMenu(!menuOpen, false);
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false, false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuOpen) {
        setMenu(false, true);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && menuOpen) {
        setMenu(false, false);
      }
    });
  }

  /* ---------- Active navigation ---------- */

  const navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  const sections = ["about", "station", "ariss", "qsl", "contact"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function activateNav(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-nav") === id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const visibleSections = new Set();

    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        const activeSection = sections.find(function (section) {
          return visibleSections.has(section.id);
        });

        activateNav(activeSection ? activeSection.id : null);
      },
      { rootMargin: "-36% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- Reveal on scroll ---------- */

  const revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  document.querySelectorAll(".radio-notes article, .qsl-grid .qsl-item").forEach(function (item, index) {
    item.style.setProperty("--reveal-delay", Math.min(index, 3) * 90 + "ms");
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
    );

    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  /* ---------- Image lightbox ---------- */

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(source, alt, caption) {
    if (!lightbox || !lightboxImg) return;

    lightboxImg.src = source;
    lightboxImg.alt = alt || "";
    if (lightboxCaption) lightboxCaption.textContent = caption || "";

    document.body.classList.add("modal-open");
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }

    if (lightboxClose) lightboxClose.focus();
  }

  document.querySelectorAll("[data-lightbox]").forEach(function (button) {
    button.addEventListener("click", function () {
      openLightbox(
        button.getAttribute("data-lightbox"),
        button.getAttribute("data-lightbox-alt"),
        button.getAttribute("data-lightbox-caption")
      );
    });
  });

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target !== lightbox) return;
      const rect = lightbox.getBoundingClientRect();
      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;
      if (outside && typeof lightbox.close === "function") lightbox.close();
    });

    lightbox.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
    });
  }

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener("click", function () {
      if (typeof lightbox.close === "function") {
        lightbox.close();
      } else {
        lightbox.removeAttribute("open");
        document.body.classList.remove("modal-open");
      }
    });
  }

  /* ---------- Copy callsign ---------- */

  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2300);
  }

  function fallbackCopy(text) {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.top = "-1000px";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }
    field.remove();
    return copied;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return fallbackCopy(text); }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      const text = button.getAttribute("data-copy") || "";
      copyText(text).then(function (ok) {
        showToast(ok ? "呼号已复制 · " + text + " · 73" : "复制失败，请手动选择：" + text);
      });
    });
  });
})();
