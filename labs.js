import { examples } from "./examples.js";
import { experiment } from "./experiments.js";
const data = [
  [0.6, 1.3],
  [1, 2.4],
  [1.5, 1.6],
  [2, 3.8],
  [2.5, 2.8],
  [3, 4.6],
  [3.6, 3.2],
  [4, 5],
  [4.4, 4],
  [5, 6.1],
  [5.6, 5],
  [6, 7],
  [6.5, 5.9],
  [7, 7.8],
  [7.6, 6.9],
  [8, 8.6],
  [8.6, 7.8],
  [9.3, 9.2],
];
const binary = [
  [1, 0],
  [2, 0],
  [3, 0],
  [4, 1],
  [5, 0],
  [6, 1],
  [7, 0],
  [8, 1],
  [9, 1],
];
const fruit = [
  [2, 3],
  [3, 6],
  [4, 4],
  [2, 5],
  [5, 7],
  [6, 4],
  [7, 7],
  [8, 5],
  [6, 6],
  [3, 8],
];
export const python = {
  ...examples,
  linear: `from statistics import mean
points = ${JSON.stringify(data)}
X, Y = zip(*points)
a, c = mean(X), mean(Y)
m = sum((x-a)*(y-c) for x,y in points) / sum((x-a)**2 for x in X)
b = c - m*a
print(m, b)
print(mean((y-m*x-b)**2 for x,y in points))`,
  descent: `w, rate = 1, 0.25
for step in range(10):
    print(step, w, (w-3)**2 + 1)
    w -= rate * 2*(w-3)`,
  logistic: `from math import exp
points = ${JSON.stringify(binary)}
m, threshold = 1, 0.5
errors = 0
for x,y in points:
    p = 1/(1+exp(-m*(x-5)))
    errors += (p >= threshold) != y
print(errors)`,
  knn: `from math import dist
points = ${JSON.stringify(fruit)}
q, k = (5,5), 3
order = sorted(range(len(points)), key=lambda i: dist(points[i], q))
apples = sum(i < 5 for i in order[:k])
print(apples, 'apple' if apples > k/2 else 'pear')`,
};
const specs = {
  linear: [
    ["Slope (m)", -1, 2, 0.05, 0.6],
    ["Intercept (b)", -3, 5, 0.05, 1],
  ],
  descent: [["Learning rate", 0.05, 1.25, 0.05, 0.25]],
  logistic: [
    ["Slope", 0.2, 3, 0.1, 1],
    ["Threshold", 0.05, 0.95, 0.05, 0.5],
  ],
  knn: [
    ["Neighbours (k)", 1, 9, 2, 3],
    ["Query width", 0, 10, 0.1, 5],
    ["Query height", 0, 10, 0.1, 5],
  ],
};
export function lab(id, root) {
  if (id in examples) return experiment(id, root);
  const s = specs[id],
    v = s.map((r) => r[4]);
  let w = 1,
    n = 0;
  root.innerHTML = `<div class="plot"></div><section>${s.map(([name, min, max, step, value], i) => `<label>${name}<output></output><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`).join("")}<div class="metric" aria-live="polite"></div>${["linear", "descent"].includes(id) ? `<button class="primary">${id === "linear" ? "Find best fit" : "Next step →"}</button>` : ""}</section>`;
  function draw() {
    let [a, b, c] = v,
      max = 10,
      start = 0,
      end = 10,
      shapes = "",
      legend = "",
      metric = "",
      xlabel = "Study hours",
      ylabel = "Test score";
    const X = (x) => 50 + (480 * (x - start)) / (end - start),
      Y = (y) => 272 - (244 * y) / max;
    const line = (x, y, u, z, orange = false) =>
      `<line x1="${X(x)}" y1="${Y(y)}" x2="${X(u)}" y2="${Y(z)}" class="${orange ? "dash" : "fit"}"/>`;
    const dot = ([x, y], i = 0) =>
      `<circle cx="${X(x)}" cy="${Y(y)}" r="5.6" fill="${i >= 5 ? "#ed9343" : "var(--green)"}" stroke="var(--card)" stroke-width="1.6"><title>${x}, ${y}</title></circle>`;
    const curve = (f) =>
      Array.from({ length: 120 }, (_, i) => {
        let x = start + ((end - start) * i) / 120,
          u = x + (end - start) / 120;
        return line(x, f(x), u, f(u));
      }).join("");
    if (id === "linear") {
      let f = (x) => a * x + b;
      shapes =
        data.map(([x, y]) => line(x, y, x, f(x), true)).join("") +
        line(0, b, 10, f(10)) +
        data.map((p) => dot(p)).join("");
      metric =
        "Mean squared error|" +
        (
          data.reduce((t, [x, y]) => t + (y - f(x)) ** 2, 0) / data.length
        ).toFixed(3);
      legend = "●  Data points　 ━  Prediction　 <em>┄  Residuals</em>";
    } else if (id === "descent") {
      let radius = Math.max(3, Math.abs(w - 3) * 1.1);
      start = 3 - radius;
      end = 3 + radius;
      max = radius ** 2 + 1;
      let f = (x) => (x - 3) ** 2 + 1;
      shapes = curve(f) + dot([w, f(w)]);
      metric = "Loss at step " + n + "|" + f(w).toFixed(3);
      legend = "●  Current w = " + w.toFixed(3);
      xlabel = "Prediction w";
      ylabel = "Loss";
    } else if (id === "logistic") {
      max = 1;
      ylabel = "Probability";
      let f = (x) => 1 / (1 + Math.exp(-a * (x - 5))),
        t = 5 + Math.log(b / (1 - b)) / a;
      shapes =
        curve(f) +
        line(0, b, 10, b, true) +
        line(t, 0, t, b, true) +
        binary.map((p) => dot(p)).join("");
      metric =
        "Classification errors|" +
        binary.filter(([x, y]) => Number(f(x) >= b) !== y).length +
        " / 9";
      legend = "●  Outcomes　 ━  Probability　 <em>┄  Threshold</em>";
    } else {
      xlabel = "Width (cm)";
      ylabel = "Height (cm)";
      let nearest = fruit
        .map(([x, y], i) => ({ x, y, i, d: Math.hypot(x - b, y - c) }))
        .sort((l, r) => l.d - r.d)
        .slice(0, a);
      shapes =
        nearest.map((p) => line(p.x, p.y, b, c)).join("") +
        fruit.map(dot).join("") +
        `<path transform="translate(${X(b)} ${Y(c)})" fill="currentColor" d="M0 -9L9 0 0 9 -9 0Z"/>`;
      metric =
        "Majority vote|" +
        (nearest.filter((p) => p.i < 5).length > a / 2 ? "Apple" : "Pear");
      legend = "●  Apple　 <em>●  Pear</em>　 ◆  Query";
    }
    root.querySelector(".plot").innerHTML =
      `<svg role="img" aria-label="${ylabel} versus ${xlabel}" viewBox="0 0 558 320"><defs><clipPath id="bounds"><rect x="41" y="18" width="498" height="264"/></clipPath></defs>${Array.from(
        { length: 6 },
        (_, i) => {
          let x = 50 + 96 * i,
            y = 272 - (244 * i) / 5;
          return `<path class="grid" d="M50 ${y}H530 M${x} 28V272"/><text x="${x}" y="293">${+(start + ((end - start) * i) / 5).toFixed(1)}</text><text x="32" y="${y + 4}">${+((max * i) / 5).toFixed(1)}</text>`;
        },
      ).join(
        "",
      )}<text x="290" y="316">${xlabel}</text><text transform="translate(11 150) rotate(-90)">${ylabel}</text><g clip-path="url(#bounds)">${shapes}</g></svg><small>${legend}</small>`;
    root.querySelector(".metric").innerHTML =
      metric.replace("|", "<strong>") + "</strong>";
    root
      .querySelectorAll("output")
      .forEach((el, i) => (el.value = v[i].toFixed(id === "knn" ? 1 : 2)));
  }
  root.querySelectorAll("input").forEach(
    (el, i) =>
      (el.oninput = () => {
        v[i] = +el.value;
        draw();
      }),
  );
  let btn = root.querySelector("button");
  if (btn)
    btn.onclick = () => {
      if (id === "descent") {
        w -= 2 * v[0] * (w - 3);
        if (++n === 12) btn.disabled = true;
      } else {
        let avg = (f) =>
          data.reduce((t, [x, y]) => t + f(x, y), 0) / data.length;
        let x0 = avg((x) => x),
          y0 = avg((x, y) => y);
        v[0] = avg((x, y) => (x - x0) * (y - y0)) / avg((x) => (x - x0) ** 2);
        v[1] = y0 - v[0] * x0;
        root.querySelectorAll("input").forEach((el, i) => {
          el.step = "0.001";
          el.value = v[i];
        });
      }
      draw();
    };
  draw();
}
