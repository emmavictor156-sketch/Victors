document.addEventListener("DOMContentLoaded", function () {
  var year = document.querySelector("[data-year]");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  var heroImages = Array.from(document.querySelectorAll(".hero-image"));
  if (heroImages.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var activeHeroIndex = 0;
    window.setInterval(function () {
      var currentImage = heroImages[activeHeroIndex];
      activeHeroIndex = (activeHeroIndex + 1) % heroImages.length;
      var nextImage = heroImages[activeHeroIndex];

      currentImage.classList.remove("is-active");
      currentImage.classList.add("is-leaving");
      currentImage.setAttribute("aria-hidden", "true");
      nextImage.classList.add("is-active");
      nextImage.removeAttribute("aria-hidden");

      window.setTimeout(function () {
        currentImage.classList.remove("is-leaving");
      }, 900);
    }, 6000);
  }

  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.querySelector(".primary-nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".nav-wrap") && menuButton.getAttribute("aria-expanded") === "true") {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
        menuButton.focus();
      }
    });
  }

  var galleryItems = Array.from(document.querySelectorAll(".gallery-page .gallery-item[data-image]"));
  var lightbox = document.querySelector(".gallery-lightbox");
  if (galleryItems.length && lightbox && typeof lightbox.showModal === "function") {
    var lightboxImage = lightbox.querySelector(".gallery-lightbox-image");
    var lightboxCaption = lightbox.querySelector(".gallery-lightbox-caption");
    var activeGalleryIndex = 0;

    function showGalleryImage(index) {
      activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
      var selectedItem = galleryItems[activeGalleryIndex];
      lightboxImage.src = selectedItem.dataset.image;
      lightboxImage.alt = selectedItem.dataset.caption;
      lightboxCaption.textContent = selectedItem.dataset.caption + " (" + (activeGalleryIndex + 1) + " of " + galleryItems.length + ")";
    }

    galleryItems.forEach(function (item, index) {
      item.addEventListener("click", function () {
        showGalleryImage(index);
        lightbox.showModal();
      });
    });

    lightbox.querySelector(".gallery-lightbox-close").addEventListener("click", function () {
      lightbox.close();
    });
    lightbox.querySelector(".gallery-lightbox-previous").addEventListener("click", function () {
      showGalleryImage(activeGalleryIndex - 1);
    });
    lightbox.querySelector(".gallery-lightbox-next").addEventListener("click", function () {
      showGalleryImage(activeGalleryIndex + 1);
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });
  }

  var graduationButton = document.querySelector(".graduation-image-button");
  var graduationLightbox = document.querySelector(".graduation-lightbox");
  if (graduationButton && graduationLightbox && typeof graduationLightbox.showModal === "function") {
    var graduationImage = graduationLightbox.querySelector(".gallery-lightbox-image");
    var graduationCaption = graduationLightbox.querySelector(".gallery-lightbox-caption");

    graduationButton.addEventListener("click", function () {
      graduationImage.src = graduationButton.dataset.image;
      graduationImage.alt = graduationButton.dataset.caption;
      graduationCaption.textContent = graduationButton.dataset.caption;
      graduationLightbox.showModal();
    });

    graduationLightbox.querySelector(".gallery-lightbox-close").addEventListener("click", function () {
      graduationLightbox.close();
    });
    graduationLightbox.addEventListener("click", function (event) {
      if (event.target === graduationLightbox) {
        graduationLightbox.close();
      }
    });
  }

  var contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = contactForm.querySelector(".form-status");
      if (status) {
        status.textContent = "Your message has not been sent because this preview form isn't connected to email yet. Please contact the school directly once its contact details have been added.";
      }
    });
  }
});
