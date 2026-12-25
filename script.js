// "Send a request": shows the path a request takes through the three tiers.
const layers = document.querySelectorAll(".layer");
const statusLine = document.getElementById("status");
const sendButton = document.getElementById("send");

const steps = [
  [0, "1. The presentation layer receives your input."],
  [1, "2. The application layer validates and processes it."],
  [2, "3. The data layer retrieves the record."],
  [1, "4. The application layer prepares the response."],
  [0, "5. The presentation layer displays the result."]
];
let timer;

sendButton.addEventListener("click", () => {
  clearTimeout(timer);
  const run = i => {
    layers.forEach((layer, n) => layer.classList.toggle("active", n === steps[i][0]));
    statusLine.textContent = steps[i][1];
    if (i < steps.length - 1) timer = setTimeout(run, 1500, i + 1);
  };
  run(0);
});

// The cover button also runs the request demo.
document.getElementById("demo").addEventListener("click", () => sendButton.click());
