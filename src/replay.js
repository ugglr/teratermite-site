// Writes the recorded reply again, at the speed of the button that was pressed.
const figure = document.querySelector(".replay");
const pre = figure.querySelector("pre");
const status = figure.querySelector(".status");
const [said, count] = status.querySelectorAll("span");
const text = pre.textContent;
const tokens = Number(figure.dataset.tokens);
const buttons = document.querySelectorAll("button[data-rate]");
let frame;

function finish(message) {
  cancelAnimationFrame(frame);
  pre.textContent = text;
  said.textContent = message;
  count.textContent = "";
  status.querySelector("button").hidden = true;
  buttons.forEach((b) => b.removeAttribute("aria-pressed"));
}

function play(button) {
  const { name, rate } = button.dataset;
  finish(`${name}, ${rate} tokens a second.`);
  button.setAttribute("aria-pressed", "true");
  status.hidden = false;
  status.querySelector("button").hidden = false;
  pre.textContent = "";
  figure.scrollIntoView({ block: "nearest" });
  const start = performance.now();
  frame = requestAnimationFrame(function write(now) {
    const seconds = Math.max(0, now - start) / 1000;
    const written = Math.floor(seconds * rate);
    if (written >= tokens) return finish(`${name}, ${rate} tokens a second: ${tokens} tokens take ${(tokens / rate).toFixed(1)} seconds.`);
    pre.textContent = text.slice(0, Math.round((written / tokens) * text.length));
    pre.scrollTop = pre.scrollHeight;
    count.textContent = `${written} of ${tokens} written, ${seconds.toFixed(1)} s`;
    frame = requestAnimationFrame(write);
  });
}

buttons.forEach((b) => { b.hidden = false; b.addEventListener("click", () => play(b)); });
status.querySelector("button").addEventListener("click", () => finish(""));
figure.querySelector("figcaption span").hidden = false;
