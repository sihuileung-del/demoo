const button = document.querySelector("#sparkButton");

button.addEventListener("click", () => {
  document.body.classList.toggle("celebrate");
  button.textContent = document.body.classList.contains("celebrate")
    ? "已经迈出第一步"
    : "点我一下";
});
