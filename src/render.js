import { filterByCategory } from "./lib.js";
import { images } from "./data";

export function render(gallery) {
  for (let item of gallery) {
    const article = document.createElement("article");
    article.innerHTML = `
        <img src="${item.url}" width="200" height="200"/>`;
    document.querySelector("#gallery__container").appendChild(article);
  }
}

export function renderBtns(iterator) {
  for (let category of iterator) {
    const button = document.createElement("button");
    button.textContent = category;
    button.id = `btn__${category}`;
    document.querySelector("#filtering__btns").appendChild(button);
  }

  document.querySelector("#filtering__btns").addEventListener("click", (e) => {
    const category = e.target.id.split("__")[1];

    document.querySelector("#gallery__container").innerHTML = "";

    if (category === "All") {
      return render(images);
    }

    const filteredImages = filterByCategory(category);

    render(filteredImages);
  });
}
