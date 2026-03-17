document.addEventListener("DOMContentLoaded", function () {
  
  window.redirectToGmail = function () {
    const email = "olatimi2014@gmail.com";
    const subject = encodeURIComponent("Photography Enquiry — Bluevert");
    const body = encodeURIComponent(
      "Hello,\n\nI'd love to discuss a project with you.\n\n",
    );
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };


  const header = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 80) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    let currentSection = "";
    sections.forEach(function (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 150 && rect.bottom >= 150) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + currentSection) {
        link.classList.add("active");
      }
    });
  });

  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-menu a");

  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    mobileMenu.classList.toggle("active");
    document.body.style.overflow = mobileMenu.classList.contains("active")
      ? "hidden"
      : "";
  });

  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      hamburger.classList.remove("active");
      mobileMenu.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  const galleryItems = document.querySelectorAll(".gallery-item");

  const galleryObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const delay =
            (Array.from(galleryItems).indexOf(entry.target) % 3) * 100;
          setTimeout(function () {
            entry.target.classList.add("animate-in");
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 },
  );

  galleryItems.forEach(function (item) {
    galleryObserver.observe(item);
  });

 
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.querySelector(".lightbox-caption");
  const lightboxCounter = document.querySelector(".lightbox-counter");
  const lightboxClose = document.querySelector(".lightbox-close");
  const lightboxPrev = document.querySelector(".lightbox-prev");
  const lightboxNext = document.querySelector(".lightbox-next");

  
  const lightboxEligible = Array.from(
    document.querySelectorAll(".gallery-item.photo, .gallery-item.framed"),
  );
  const lightboxData = [];
  let currentImageIndex = 0;

  lightboxEligible.forEach(function (item) {
    const img = item.querySelector("img");
    if (img) {
      lightboxData.push({
        src: img.src,
        category: item.getAttribute("data-category"),
        year: item.getAttribute("data-year"),
      });

      item.addEventListener("click", function () {
        const idx = lightboxData.findIndex((d) => d.src === img.src);
        openLightbox(idx >= 0 ? idx : 0);
      });
    }
  });

  function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  function updateLightboxImage() {
    const data = lightboxData[currentImageIndex];
    lightboxImg.style.opacity = "0";
    setTimeout(function () {
      lightboxImg.src = data.src;
      lightboxImg.alt = data.category + " photograph from " + data.year;
      lightboxCaption.textContent = data.category + " · " + data.year;
      lightboxCounter.textContent =
        currentImageIndex + 1 + " / " + lightboxData.length;
      lightboxImg.style.opacity = "1";
    }, 200);
  }

  function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % lightboxData.length;
    updateLightboxImage();
  }

  function prevImage() {
    currentImageIndex =
      (currentImageIndex - 1 + lightboxData.length) % lightboxData.length;
    updateLightboxImage();
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxNext.addEventListener("click", nextImage);
  lightboxPrev.addEventListener("click", prevImage);

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") nextImage();
    else if (e.key === "ArrowLeft") prevImage();
  });

  
  setTimeout(function () {
    document.body.classList.add("loaded");
  }, 100);

  const heroLine = document.querySelector(".hero-line");
  if (heroLine) {
    setTimeout(function () {
      heroLine.classList.add("drawn");
    }, 100);
  }
});

// =====================================================
// GALLERY FILTER FUNCTIONALITY
// FIX: When filtering, apply a layout class to the grid
// so items reflow cleanly instead of using broken nth-child
// positions. Also re-triggers the animation on visible items.
// =====================================================
document.addEventListener("DOMContentLoaded", function () {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const galleryGrid = document.getElementById("galleryGrid");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      // Remove all filter layout classes
      galleryGrid.classList.remove(
        "filter-all",
        "filter-photo",
        "filter-video",
        "filter-framed",
      );

      if (filterValue !== "all") {
        galleryGrid.classList.add("filter-" + filterValue);
      }

      galleryItems.forEach(function (item) {
        item.classList.remove("animate-in");

        if (filterValue === "all") {
          item.classList.remove("hidden");
        } else {
          if (item.classList.contains(filterValue)) {
            item.classList.remove("hidden");
          } else {
            item.classList.add("hidden");
          }
        }

        // Re-trigger entrance animation for visible items
        if (!item.classList.contains("hidden")) {
          requestAnimationFrame(function () {
            item.classList.add("animate-in");
          });
        }
      });
    });
  });
});
