const btnEl = document.querySelector(".btn");

btnEl.addEventListener("mouseover", (e) => {
    const x = e.clientX - btnEl.offsetLeft;
    const y = e.clientY - btnEl.offsetTop;
    btnEl.style.setProperty("--xPos", `${x}px`);
    btnEl.style.setProperty("--yPos", `${y}px`);
});