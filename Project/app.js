var left = document.querySelector(".left");
var right = document.querySelector(".right");
var lists = document.querySelectorAll(".list");
var container = document.querySelector(".container");

for (listitems of lists) {
  listitems.addEventListener("dragstart", (e) => {
    var selected = e.target;

    right.addEventListener("dragover", (e) => {
      e.preventDefault();
    });
    right.addEventListener("drop", () => {
      right.appendChild(selected);
      selected = null;
    });
    left.addEventListener("dragover", (e) => {
      e.preventDefault();
    });
    left.addEventListener("drop", () => {
      left.appendChild(selected);
      selected = null;
    });
    container.addEventListener("dragover", (e) => {
      e.preventDefault();
    });
    container.addEventListener("drop", () => {
      container.appendChild(selected);
      selected = null;
    });
  });
}
