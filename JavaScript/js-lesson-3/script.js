const title = document.querySelector("h1");
const button = document.querySelector("#change-btn");
const changeColor = document.querySelector("#theme-btn")

button.addEventListener("click", function () {
    title.textContent = "درود آرمین";
});

changeColor.addEventListener("click", function () {
    document.body.classList.toggle("dark")
});