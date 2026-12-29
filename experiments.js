const controls = {
  learning: [["Complexity", 1, 10, 1, 6]],
  strategy: [
    ["Budget (€)", 100, 2000, 50, 600],
    ["Cost per label", 1, 10, 1, 3],
  ],
  metrics: [
    ["Threshold", 0, 1, 0.05, 0.5],
    ["β", 0.5, 3, 0.5, 1],
  ],
  quality: [["Offset", 0, 80, 1, 10]],
  svm: [["Boundary", 3, 7, 0.1, 4]],
  pca: [["Angle (°)", -90, 90, 1, 15]],
  multiple: [["Penalty λ", 0, 5, 0.1, 1]],
  means: [
    ["Clusters k", 1, 4, 1, 3],
    ["Iteration", 0, 8, 1, 1],
  ],
  density: [
    ["Radius ε", 0.2, 3, 0.1, 1.1],
    ["min_pts", 2, 7, 1, 4],
  ],
  tree: [
    ["Cut height", 0, 10, 0.1, 2],
    ["Linkage", 1, 2, 1, 2],
  ],
  neuron: [["Threshold", 0, 2, 0.1, 0.5]],
  rnn: [["Weight U", -2, 2, 0.1, 0.8]],
  lstm: [
    ["Forget", 0, 1, 0.05, 0.75],
    ["Add", 0, 1, 0.05, 0.5],
    ["Output", 0, 1, 0.05, 0.8],
  ],
  attention: [
    ["Position", 1, 4, 1, 3],
    ["Strength", -4, 4, 0.1, 2],
  ],
  blocks: [["Temperature", 0.1, 4, 0.1, 1]],
};
const green = "var(--green)",
  orange = "#df853b",
  ink = "var(--ink)",
  colors = [green, orange, "#8172d3", "#3699c1"];
const seq = (n) => Array.from({ length: n }, (_, i) => i),
  sum = (x) => x.reduce((a, b) => a + b, 0),
  fmt = (x) => Number(x.toFixed(3));
const line = (x, y, u, v, c = green, d = "") =>
  `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="2.6" stroke-dasharray="${d}"/>`;
const dot = (x, y, c = green, r = 6, fill = c) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="2"/>`;
const label = (x, y, t, c = ink) =>
  `<text x="${x}" y="${y}" style="fill:${c};font-size:16px;font-weight:700">${t}</text>`;
const rect = (x, y, w, h, c, op = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" opacity="${op}"/>`;
function bars(names, vals, max = 1) {
  const gap = 490 / vals.length,
    base = vals.some((x) => x < 0) ? 140 : 240;
  return (
    line(15, base, 505, base, ink) +
    vals
      .map((v, i) => {
        let x = 15 + (i + 0.5) * gap,
          h = ((base - 40) * v) / max;
        return (
          rect(
            x - gap * 0.32,
            base - Math.max(0, h),
            gap * 0.64,
            Math.abs(h),
            v < 0 ? orange : green,
            0.85,
          ) +
          label(x, base - h + (v < 0 ? 21 : -10), fmt(v)) +
          label(x, 270, names[i])
        );
      })
      .join("")
  );
}
const points = [
  [1, 2],
  [2, 2],
  [2, 3],
  [7, 4],
  [1.3, 2.7],
  [2.5, 2.3],
  [4, 6],
  [4.4, 6.6],
  [5, 6],
  [4.9, 5.5],
  [3.6, 5.4],
  [7, 3],
  [7.6, 3.8],
  [8, 3],
  [8.4, 3.7],
  [9.4, 6.5],
  [5, 1],
];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const px = (x) => 80 + 36 * x,
  py = (y) => 270 - 36 * y;
function cluster(id, a, b) {
  let groups,
    svg = "",
    core,
    info,
    score;
  if (id === "means") {
    let centres = points.slice(0, a);
    for (let t = 0; t <= b; t++) {
      groups = points.map((p) => {
        const d = centres.map((c) => dist(c, p));
        return d.indexOf(Math.min(...d));
      });
      if (t < b)
        centres = centres.map((c, i) => {
          const subset = points.filter((_, j) => groups[j] === i);
          return subset.length
            ? [0, 1].map((k) => sum(subset.map((p) => p[k])) / subset.length)
            : c;
        });
    }
    score = fmt(sum(points.map((p, i) => dist(p, centres[groups[i]]) ** 2)));
    info = "Within-cluster SSE";
    svg = centres
      .map(([u, v]) => {
        let x = px(u),
          y = py(v);
        return (
          line(x - 11, y, x + 11, y, ink) + line(x, y - 11, x, y + 11, ink)
        );
      })
      .join("");
  } else {
    const near = points.map((p) =>
      points.flatMap((q, i) => (dist(p, q) <= a + 1e-10 ? [i] : [])),
    );
    core = near.map((n) => n.length >= b);
    groups = points.map(() => -1);
    let k = 0;
    points.forEach((_, i) => {
      if (!core[i] || groups[i] >= 0) return;
      const queue = [i];
      groups[i] = k;
      for (const j of queue)
        for (const m of near[j])
          if (groups[m] < 0) {
            groups[m] = k;
            if (core[m]) queue.push(m);
          }
      k++;
    });
    svg = dot(px(1), py(2), ink, a * 36, "none");
    score = k + " / " + groups.filter((g) => g < 0).length;
    info = "Clusters / noise points";
  }
  return [
    points
      .map(([u, v], i) => {
        let x = px(u),
          y = py(v),
          c = colors[groups[i] % 4];
        return c
          ? dot(x, y, c, 6, core && !core[i] ? "var(--card)" : c)
          : line(x - 4, y - 4, x + 4, y + 4, "#89908e") +
              line(x + 4, y - 4, x - 4, y + 4, "#89908e");
      })
      .join("") + svg,
    info,
    score,
  ];
}
function tree(cut, link) {
  let nodes = [0, 1, 3, 6, 7, 10].map((p, i) => ({
    x: 50 + i * 84,
    h: 0,
    values: [p],
  }));
  let svg = nodes.map((n) => label(n.x, 275, n.values[0])).join(""),
    count = nodes.length;
  const y = (h) => 250 - 22 * h;
  while (nodes.length > 1) {
    let best = Infinity,
      index;
    nodes.slice(1).forEach((n, i) => {
      let distances = n.values.flatMap((x) =>
        nodes[i].values.map((z) => Math.abs(x - z)),
      );
      let d = (link === 1 ? Math.min : Math.max)(...distances);
      if (d < best) {
        best = d;
        index = i;
      }
    });
    const [l, r] = nodes.splice(index, 2),
      h = y(best);
    svg +=
      line(l.x, y(l.h), l.x, h) +
      line(l.x, h, r.x, h) +
      line(r.x, h, r.x, y(r.h));
    nodes.splice(index, 0, {
      x: (l.x + r.x) / 2,
      h: best,
      values: l.values.concat(r.values),
    });
    if (best <= cut) count--;
  }
  return [
    svg +
      line(34, y(cut), 505, y(cut), orange, "6 4") +
      label(15, y(cut) + 5, fmt(cut), orange),
    "Groups",
    count,
  ];
}
function plot(id, [a, b, c]) {
  if (["means", "density"].includes(id)) return cluster(id, a, b);
  if (id === "tree") return tree(a, b);
  if (id === "learning") {
    const train = (x) => 30 / x + 1,
      valid = (x) => train(x) + 0.6 * (x - 3) ** 2 + 2;
    let X = (x) => x * 48,
      Y = (y) => 250 - y * 6;
    let svg = seq(10)
      .map((i) => label(X(i + 1), 275, i + 1))
      .join("");
    for (const f of [train, valid]) {
      const color = f === train ? green : orange;
      svg +=
        seq(9)
          .map((i) => line(X(i + 1), Y(f(i + 1)), X(i + 2), Y(f(i + 2)), color))
          .join("") + dot(X(a), Y(f(a)), color);
    }
    return [
      line(X(a), 20, X(a), 250, ink, "3 6") +
        svg +
        label(155, 20, "Training error (%)", green) +
        label(365, 20, "Validation error (%)", orange) +
        [0, 10, 20, 30].map((t) => label(20, Y(t), t)).join(""),
      "Training / validation",
      fmt(train(a)) + "% / " + fmt(valid(a)) + "%",
    ];
  }
  if (id === "strategy") {
    let n = Math.floor(a / b),
      m = Math.floor(n * 0.2);
    return [bars(["Train + validate", "Test"], [n - m, m], n), "Labels", n];
  }
  if (id === "metrics") {
    let [tp, fn, fp, tn] = [0, 0, 0, 0],
      counts = [0, 0, 0, 0];
    [0.95, 0.85, 0.7, 0.4, 0.75, 0.55, 0.35, 0.25, 0.15, 0.05].forEach(
      (s, i) => counts[(i < 4 ? 0 : 2) + (s < a ? 1 : 0)]++,
    );
    [tp, fn, fp, tn] = counts;
    const F = ((1 + b * b) * tp) / ((1 + b * b) * tp + b * b * fn + fp);
    return [
      label(220, 32, "Predicted +") +
        label(395, 32, "Predicted −") +
        label(72, 105, "Actual +") +
        label(72, 208, "Actual −") +
        counts
          .map((n, i) => {
            let x = 140 + 175 * (i % 2),
              y = 48 + 102 * Math.floor(i / 2);
            return (
              rect(x, y, 160, 91, [0, 3].includes(i) ? green : orange, 0.22) +
              label(x + 80, y + 53, ["TP", "FN", "FP", "TN"][i] + "   " + n)
            );
          })
          .join("") +
        label(
          260,
          278,
          "Pr  " +
            (tp + fp ? fmt(tp / (tp + fp)) : "undefined") +
            "     Rc  " +
            tp / 4 +
            "     Specificity  " +
            fmt(tn / 6),
        ),
      "Fβ",
      fmt(F),
    ];
  }
  if (id === "quality") {
    return [
      [0, 1]
        .map(
          (i) =>
            seq(64)
              .map((j) => {
                let x = j % 8,
                  y = Math.floor(j / 8),
                  v = 45 + 12 * x + 6 * y + i * a * ((x + y) % 2);
                return rect(
                  23 + 250 * i + x * 28,
                  20 + y * 28,
                  28,
                  28,
                  "rgb(" + [v, v, v] + ")",
                );
              })
              .join("") +
            label(135 + 250 * i, 273, i ? "Reconstruction" : "Reference"),
        )
        .join(""),
      "PSNR",
      a ? fmt(10 * Math.log10(255 ** 2 / ((a * a) / 2))) + " dB" : "∞",
    ];
  }
  if (id === "svm") {
    let r = Math.min(a - 3, 7 - a),
      X = (x) => x * 50;
    return [
      rect(X(a - r), 15, 100 * r, 229, green, 0.09) +
        [a - r, a + r]
          .map((x) => line(X(x), 15, X(x), 246, ink, "4 5"))
          .join("") +
        line(X(a), 15, X(a), 246) +
        [1, 2, 3, 1.5, 2.4, 7, 8, 9, 7.8, 8.5]
          .map((x, i) => dot(X(x), 40 + 45 * (i % 5), x < 5 ? green : orange))
          .join("") +
        seq(9)
          .map((i) => label(X(i + 1), 270, i + 1))
          .join(""),
      "Closest distance",
      fmt(r),
    ];
  }
  if (id === "pca") {
    let u = Math.cos((a * Math.PI) / 180),
      v = -Math.sin((a * Math.PI) / 180),
      total = 0,
      kept = 0;
    const pts = [
      [-95, 50],
      [-80, 65],
      [-40, -10],
      [-52, 31],
      [15, 17],
    ];
    let svg = line(260 - u * 135, 140 - v * 135, 260 + u * 135, 140 + v * 135);
    for (const [x, y] of pts.concat(pts.map(([x, y]) => [-x, -y]))) {
      let t = x * u + y * v;
      total += x * x + y * y;
      kept += t * t;
      svg +=
        line(260 + x, 140 + y, 260 + t * u, 140 + t * v, orange, "4 3") +
        dot(260 + x, 140 + y);
    }
    return [svg, "Variance retained", fmt((100 * kept) / total) + "%"];
  }
  if (id === "multiple")
    return [
      bars(["β₁", "β₂"], [4 / (1 + a), 2 / (1 + a)], 4),
      "Prediction",
      fmt(10 + 8 / (1 + a)),
    ];
  if (id === "neuron") {
    let vals = [0, 1, 1, 2].map((x) => Number(x >= a && x < 1.5));
    return [
      bars(["00", "01", "10", "11"], vals),
      "Correct outputs",
      vals.filter((x, i) => x === [0, 1, 1, 0][i]).length + " / 4",
    ];
  }
  if (id === "rnn") {
    let h = 0,
      vals = seq(8).map((i) => (h = Math.tanh(a * h + Number(!i))));
    return [
      bars(
        seq(8).map((i) => "t" + (i + 1)),
        vals,
      ),
      "Final state",
      fmt(h),
    ];
  }
  if (id === "lstm") {
    let k = 0.8 * a,
      j = -0.6 * b,
      h = c * Math.tanh(k + j);
    return [
      bars(["Retain", "Write", "Context", "Output"], [k, j, k + j, h]),
      "Hidden state",
      fmt(h),
    ];
  }
  let head = id === "attention",
    scores = head
      ? [0, 1, 0.5, -1].map((x, i) => (i < a ? x * b : -Infinity))
      : [3, 2, 1, 0].map((x) => x / a);
  let masses = scores.map((x) => Math.exp(x - Math.max(...scores))),
    probs = masses.map((x) => x / sum(masses));
  return [
    bars(
      head
        ? ["the", "river", "bank", "flooded"]
        : ["flows", "rose", "runs", "sleeps"],
      probs,
    ),
    head ? "Weighted value" : "Top probability",
    fmt(head ? 3 * probs[1] + probs[0] + 2 * probs[2] : probs[0]),
  ];
}
export function experiment(id, root) {
  const specs = controls[id];
  root.innerHTML =
    '<div class="plot"></div><section>' +
    specs
      .map(
        ([name, min, max, step, value]) =>
          `<label>${name}<output></output><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`,
      )
      .join("") +
    '<div class="metric" aria-live="polite"></div></section>';
  root.oninput = () => {
    let values = Array.from(root.querySelectorAll("input"), (el) => +el.value);
    root.querySelectorAll("output").forEach((el, i) => (el.value = values[i]));
    const [svg, title, value] = plot(id, values);
    root.querySelector(".plot").innerHTML =
      `<svg viewBox="0 0 520 290" role="img" aria-label="${title} ${value}">${svg}</svg>`;
    root.querySelector(".metric").innerHTML =
      title + "<strong>" + value + "</strong>";
  };
  root.oninput();
}
export { plot, controls };
