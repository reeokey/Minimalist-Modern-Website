/* ==========================================================
   REVALDIOKEY — INTERAKSI NAVIGASI
   Fitur: header scroll, menu mobile, dan menu aktif otomatis.
   ========================================================== */

(() => {
  "use strict";

  // Ambil elemen utama dari halaman.
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  // Hentikan inisialisasi jika elemen navigasi tidak ditemukan.
  if (!header || !menuToggle || !mainNav) return;

  // Tambahkan tampilan header ketika halaman digulir.
  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 30);
  }

  // Atur status menu sekaligus atribut aksesibilitasnya.
  function setMenuState(isOpen) {
    mainNav.classList.toggle("open", isOpen);
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Tutup navigasi" : "Buka navigasi"
    );
  }

  function closeMenu() {
    setMenuState(false);
  }

  function toggleMenu() {
    const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    setMenuState(isOpen);
  }

  // Tampilkan penanda aktif pada menu sesuai section yang terlihat.
  function setActiveLink(sectionId) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Event dasar header dan tombol menu.
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
  menuToggle.addEventListener("click", toggleMenu);

  // Tutup menu setelah salah satu tautan dipilih.
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href")?.slice(1);
      if (targetId) setActiveLink(targetId);
      closeMenu();
    });
  });

  // Klik di luar header atau tombol Escape menutup menu.
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  // Pastikan menu mobile tidak tertinggal terbuka di desktop.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });

  // Perbarui menu aktif ketika section masuk ke area pandang.
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) setActiveLink(visibleSection.target.id);
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.15, 0.35, 0.6]
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
})();
