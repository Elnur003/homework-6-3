function updateClock() {
  const now = new Date();

  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();

  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  document.querySelector("#hours").textContent = h;
  document.querySelector("#minutes").textContent = m;
  document.querySelector("#seconds").textContent = s;
}

updateClock();

setInterval(updateClock, 1000);