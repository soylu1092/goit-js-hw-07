const images = [
  {
    url: "https://picsum.photos/id/237/300/200",
    alt: "Dog"
  },
  {
    url: "https://picsum.photos/id/238/300/200",
    alt: "Nature"
  },
  {
    url: "https://picsum.photos/id/239/300/200",
    alt: "Mountain"
  }
];

const gallery = document.querySelector(".gallery");

const markup = images
  .map(
    image =>
      `<li class="gallery-item">
        <img src="${image.url}" alt="${image.alt}">
      </li>`
  )
  .join("");

gallery.insertAdjacentHTML("beforeend", markup);
