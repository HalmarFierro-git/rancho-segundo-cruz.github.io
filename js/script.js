/* =========================================================
   RANCHO SEGUNDO CRUZ — Interacciones
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Menú móvil ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const links  = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Cerrar el menú al elegir un enlace (en móvil)
    links.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Header con sombra al hacer scroll ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Resaltar enlace de navegación activo ---------- */
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    const href = link.getAttribute("href");
    if (href === current || (current === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });

  /* ---------- Revelado al hacer scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("is-visible"));
  }

  /* ---------- Resaltar categoría activa en el menú ---------- */
  const menuNavLinks = document.querySelectorAll(".menu-nav a");
  const menuSections = document.querySelectorAll(".menu-section");

  if (menuNavLinks.length && menuSections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          menuNavLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    }, { rootMargin: "-40% 0px -50% 0px" });

    menuSections.forEach(section => sectionObserver.observe(section));
  }

  /* ---------- Lightbox de la galería ---------- */
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox      = document.querySelector(".lightbox");

  if (galleryItems.length && lightbox) {
    const frame   = lightbox.querySelector(".lightbox-frame");
    const caption = lightbox.querySelector(".lightbox-caption");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn  = lightbox.querySelector(".lightbox-prev");
    const nextBtn  = lightbox.querySelector(".lightbox-next");

    const items = Array.from(galleryItems);
    let activeIndex = 0;

    const open = (index) => {
      activeIndex = (index + items.length) % items.length;
      const item = items[activeIndex];
      const photo = item.querySelector(".ph-img");

      frame.style.backgroundImage = photo.style.backgroundImage || "none";
      frame.dataset.label = photo.getAttribute("data-label") || "";
      frame.className = "ph-img lightbox-frame " +
        (photo.classList.contains("tone-sea") ? "tone-sea" : "") +
        (photo.classList.contains("tone-coral") ? "tone-coral" : "");

      caption.textContent = item.getAttribute("data-caption") || "";
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    };

    const close = () => {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
    };

    items.forEach((item, index) => {
      item.addEventListener("click", () => open(index));
    });

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => open(activeIndex - 1));
    nextBtn.addEventListener("click", () => open(activeIndex + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") open(activeIndex - 1);
      if (e.key === "ArrowRight") open(activeIndex + 1);
    });
  }

  /* ---------- Formulario de contacto (demo) ---------- */
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#nombre")?.value || "amigo/a";
      const note = form.querySelector(".form-feedback");
      if (note) {
        note.textContent = `¡Gracias, ${name}! Tu mensaje quedó listo. Conecta este formulario a tu correo o WhatsApp para recibirlo (ver comentarios en el HTML).`;
      }
      form.reset();
    });
  }

});
