let container = document.getElementById("container");
let count = 50;
for (let i = 0; i < 50; i++) {
  let leftSnow = Math.floor(Math.random() * container.clientWidth);
  let topSnow = Math.floor(Math.random() * container.clientHeight);
  let widthSnow = Math.floor(Math.random() * 100);
  let timeSnow = Math.floor(Math.random() * 5 + 5);
  let blurSnow = Math.floor(Math.random() * 20);

  let div = document.createElement("div");
  div.classList.add("snow");
  div.style.left = leftSnow + "px";
  div.style.top = topSnow + "px";
  div.style.width = widthSnow + "px";
  div.style.height = widthSnow + "px";
  div.style.animationDuration = timeSnow + "s";
  div.style.filter = `blur(${blurSnow}px`;
  container.appendChild(div);
}
