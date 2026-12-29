export const questions = {
  learning: [
    "Training error is 3% and validation error is 14%. Find the gap in percentage points.",
    11,
    "Subtract 3 from 14.",
  ],
  strategy: [
    "You have €800 at €4 per label. Reserve 20% for testing. How many development examples remain?",
    160,
    "200 labels minus 40 test examples.",
  ],
  metrics: [
    "You have 12 TP, 4 FP and 8 FN. Give precision as a decimal.",
    0.75,
    "12 of the 16 positive calls were correct.",
  ],
  quality: [
    "Find the RMSE of errors 0 and 4. Round to two decimals.",
    2.83,
    "Square, average and take the square root of 8.",
  ],
  knn: [
    "What is the Manhattan distance from (1, 3) to (4, 7)?",
    7,
    "Add the absolute differences 3 and 4.",
  ],
  svm: [
    "A point has score −6 and the weight vector has norm 3. Find the distance to the plane.",
    2,
    "Divide the absolute score by the norm.",
  ],
  pca: [
    "Eigenvalues are 6, 3 and 1. What percentage of variance do two leading components retain?",
    90,
    "The two largest sum to 9 out of 10.",
  ],
  linear: [
    "With m = 2 and b = 1, find the signed residual for (3, 5).",
    -2,
    "The prediction is 7. Subtract it from the observed 5.",
  ],
  multiple: [
    "Find the prediction for β₀ = 4, β₁ = −2, β₂ = 3 and inputs (2, 5).",
    15,
    "4 − 4 + 15 = 15.",
  ],
  descent: [
    "From w = 5, use J′ = 4 and η = 0.1. Find the next weight.",
    4.6,
    "Subtract 0.4 from 5.",
  ],
  logistic: [
    "What probability corresponds to odds of 3 to 1?",
    0.75,
    "Divide three successes by four total outcomes.",
  ],
  means: [
    "Find the SSE for one cluster containing 2, 4 and 6 around its mean.",
    8,
    "The mean is 4. Squared deviations are 4, 0 and 4.",
  ],
  density: [
    "For positions 0, 1, 2, 3 and 7, how many points are core with ε = 1 and min_pts = 3?",
    2,
    "Only positions 1 and 2 have neighbours on both sides.",
  ],
  tree: [
    "What is the complete linkage distance between {1, 4} and {5, 9}?",
    8,
    "The largest distance is 9 − 1.",
  ],
  neuron: [
    "Compute ReLU at a weighted sum of −3 and bias +2.",
    0,
    "The total is −1. ReLU clips negative values to zero.",
  ],
  rnn: [
    "A model assigns the correct token probability 0.5. Find the loss in nats to two decimals.",
    0.69,
    "Negative natural log of 0.5 is approximately 0.693.",
  ],
  lstm: [
    "Old context 2, forget mask 0.4, add mask 0.5 and candidate −0.2. Find the new context.",
    0.7,
    "Retain 0.8 and add −0.1.",
  ],
  attention: [
    "A dot product of 12 uses key dimension 16. Find the scaled score.",
    3,
    "Divide 12 by the square root of 16.",
  ],
  blocks: [
    "How many coordinates result from concatenating six heads of width 32?",
    192,
    "Concatenation adds the widths of all heads.",
  ],
};
export function practice(root, id) {
  if (!questions[id]) return;
  const [question, value, reason] = questions[id];
  root.insertAdjacentHTML(
    "beforeend",
    `<form class="card"><h5>Optional calculation</h5><h2>${question}</h2><input aria-label="Numerical answer" type="number" step="any" placeholder="Your answer" required><button class="primary">Check calculation</button><p aria-live="polite"></p></form>`,
  );
  const form = root.querySelector("form");
  form.onsubmit = (e) => {
    e.preventDefault();
    form.querySelector("p").textContent =
      Math.abs(form.querySelector("input").valueAsNumber - value) < 0.005
        ? "Correct. " + reason
        : "Try again. " + reason;
  };
}
