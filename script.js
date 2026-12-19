const toggle = document.querySelector(".nav__toggle");
const navLinks = document.querySelector(".nav__links");

toggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

const modal = document.querySelector(".video-modal");
const videoFrame = modal.querySelector("iframe");
const videoUrl = videoFrame.src;

document.querySelectorAll("[data-video]").forEach((button) => {
  button.addEventListener("click", () => {
    videoFrame.src = videoUrl;
    modal.showModal();
  });
});

function closeVideo() {
  videoFrame.src = "";
  modal.close();
}

document.querySelector(".video-modal__close").addEventListener("click", closeVideo);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeVideo();
});
