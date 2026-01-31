const span = document.querySelectorAll("span");

span.forEach((element) => {
  element.addEventListener("click", () => {
    element.classList.toggle("active");
  });
});
