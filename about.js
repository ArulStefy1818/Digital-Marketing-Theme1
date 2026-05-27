// ================= SCROLL ANIMATION =================

const scrollElements = document.querySelectorAll(
  ".about-content, .about-image, .section-title, .choose-card, .counter-box, .cta-content"
);

const elementInView = (el, offset = 100) => {
  return (
    el.getBoundingClientRect().top <=
    window.innerHeight - offset
  );
};

const displayScrollElement = (element) => {
  element.classList.add("show");
};

const hideScrollElement = (element) => {
  element.classList.remove("show");
};

const handleScrollAnimation = () => {

  scrollElements.forEach((el) => {

    if (elementInView(el)) {
      displayScrollElement(el);
    } else {
      hideScrollElement(el);
    }

  });

};

// EVENT
window.addEventListener("scroll", handleScrollAnimation);

// LOAD ANIMATION
handleScrollAnimation();