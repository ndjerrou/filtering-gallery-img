import { render, renderBtns } from "./render";
import { extractCategories } from "./lib.js";
import { images } from "./data";

import "./style.css";

document.querySelector("#app").innerHTML = `
  <div>
    <div id="filtering__btns">
    
    </div>
    <section id="gallery__container">
    
    </section>
  </div>
`;

function init() {
  render(images);

  const iteratorCategories = extractCategories().values();

  renderBtns(iteratorCategories);
}

init();
