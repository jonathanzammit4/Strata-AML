export const lessons = [
  {
    id: "linear",
    group: "Regression",
    title: "Linear regression",
    intro:
      "Fit a straight line to data and see how each prediction error shapes the best fit.",
    lab: "Fit the line",
    tip: "Adjust the slope and intercept to minimise the mean squared error.",
    text: "How does weekly study time relate to test scores? Each dot represents one student. Read up from their study hours to the line to predict their score out of ten. The orange segment is the gap between prediction and observation. A steep line can predict scores above ten, a limitation of an unbounded model.",
    steps: [
      [
        "Predict a score",
        "ŷ = mx + b",
        "x is hours studied. The slope m is the predicted change per extra hour. The intercept b is the prediction at zero hours. With m = 0.6 and b = 1, four hours gives 3.4.",
      ],
      [
        "Measure the miss",
        "eᵢ = yᵢ − ŷᵢ",
        "For a score of 5 the residual is 1.6. Squaring gives 2.56 and prevents opposite errors cancelling.",
      ],
      [
        "Average the cost",
        "MSE = Σᵢ eᵢ² / n",
        "Sum over all n observations. Errors of 1 and −3 give (1 + 9)/2 = 5. Large misses carry disproportionate weight.",
      ],
      [
        "Find the minimum",
        "m = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)²",
        "Setting the derivative with respect to b to zero forces mean residual zero, so b = ȳ − mx̄. Substituting into the slope derivative gives this ratio. It requires variation in x. The quadratic cost is convex, so this stationary point is a global minimum.",
      ],
    ],
    q: "What happens to one point’s contribution to MSE if its residual doubles?",
    answers: ["It doubles", "It quadruples", "It stays unchanged"],
    correct: 1,
    why: "(2e)² = 4e² and the sample count stays fixed.",
  },
  {
    id: "descent",
    group: "Optimisation",
    title: "Gradient descent",
    intro:
      "Learn how repeated small adjustments can bring a model closer to its lowest possible loss.",
    lab: "Follow the gradient",
    tip: "Change the learning rate, then step forward. Try a rate above 1.",
    text: "Imagine tuning a single constant prediction w for two customers who spent 2 and 4 euros. The curve shows average squared error. The dot tracks your current prediction. Watch what happens when each correction is too large.",
    steps: [
      [
        "Construct the objective",
        "J(w) = ((w − 2)² + (w − 4)²)/2",
        "Expanding gives w² − 6w + 10 = (w − 3)² + 1. Even the best constant cannot match both customers.",
      ],
      [
        "Calculate the slope",
        "J′(w) = 2(w − 3)",
        "At w = 1 the slope is −4. Increasing w locally reduces loss.",
      ],
      [
        "Move downhill",
        "w ← w − η J′(w)",
        "At η = 0.25, the next prediction is 1 − 0.25(−4) = 2.",
      ],
      [
        "Check convergence",
        "wₜ₊₁ − 3 = (1 − 2η)(wₜ − 3)",
        "Each update scales the distance by |1 − 2η|. This contracts for 0 < η < 1 on this objective. Different curvature changes the stable range.",
      ],
    ],
    q: "Starting at 1, what does η = 1 do here?",
    answers: ["Alternates between 1 and 5", "Converges to 3", "Stays at 1"],
    correct: 0,
    why: "The signed distance from 3 is multiplied by −1 at each update.",
  },
  {
    id: "logistic",
    group: "Classification",
    title: "Logistic regression",
    intro:
      "Turn a linear score into a probability and explore how a decision threshold changes predictions.",
    lab: "Set a decision boundary",
    tip: "Move the threshold to trade missed positives against false alarms.",
    text: "Suppose we predict whether a student passes. Dots at 1 indicate passes and dots at 0 indicate failures. The green curve estimates pass probability. Cases on or above the orange probability threshold are classified as passes. Count how many actual failures fall to the right of the boundary.",
    steps: [
      [
        "Compute a score",
        "z = m(x − 5)",
        "For m = 1 and six hours the score is 1. Centering fixes the midpoint at five hours.",
      ],
      [
        "Map to probability",
        "p = 1 / (1 + exp(−z))",
        "At z = 1 the estimated probability is about 0.731. At z = 0 it is 0.5.",
      ],
      [
        "Choose a class",
        "x ≥ 5 + ln(t / (1 − t)) / m",
        "Solve p ≥ t for positive m by taking log odds. At threshold t = 0.8 the example becomes a negative prediction.",
      ],
      [
        "Understand training",
        "ℓ = −y ln p − (1 − y) ln(1 − p)",
        "For independent Bernoulli labels, multiply probabilities of observed outcomes. Taking negative logs turns that product into a sum of these losses. A confident wrong prediction incurs a large penalty.",
      ],
    ],
    q: "At fixed probabilities, raising the threshold can never increase which count?",
    answers: ["False negatives", "True negatives", "Predicted positives"],
    correct: 2,
    why: "Some probabilities may fall below the higher cutoff. No previously negative case can cross above it.",
  },
  {
    id: "knn",
    group: "Classification",
    title: "K-nearest neighbours",
    intro: "Classify a new observation using the labels of nearby examples.",
    lab: "Explore the neighbourhood",
    tip: "Move the query point or change k to see which neighbours vote.",
    text: "Sort fruit into apples and pears using width and height in centimetres. The black diamond is an unknown fruit. Lines connect it to the closest training examples. A single unusual fruit can dominate at k = 1. At larger k, a local minority may disappear.",
    steps: [
      [
        "Measure distance",
        "d = √((x₁ − q₁)² + (x₂ − q₂)²)",
        "For fruit (6, 8) and query (3, 4), the distance is √(9 + 16) = 5.",
      ],
      [
        "Rank examples",
        "Nₖ(q) = k closest training points",
        "Sorting by squared distance gives the same order because square root is increasing. Equal distances here keep dataset order.",
      ],
      [
        "Vote",
        "p̂(apple | q) = apple votes / k",
        "Two apples among three neighbours give a fraction of 2/3. Predict apple by majority. This local fraction can be poorly calibrated.",
      ],
      [
        "Validate the choice",
        "k* = argminₖ validation error(k)",
        "Compare candidate values on held-out examples. Fit any feature scaling on training data alone. Reserve a separate test set for final evaluation.",
      ],
    ],
    q: "What can happen if one coordinate is converted from cm to mm?",
    answers: [
      "Distances always stay proportional",
      "That coordinate can dominate",
      "The vote always reverses",
    ],
    correct: 1,
    why: "A tenfold increase in one coordinate multiplies its squared contribution by 100.",
  },
];
export const terms = {
  Feature: "An input variable such as study hours.",
  Target: "The value the model tries to predict.",
  Residual: "Observed value minus predicted value.",
  MSE: "Mean squared error, the average of squared residuals. Its units are squared target units.",
  Gradient:
    "Vector of partial derivatives pointing in the direction of steepest local increase under Euclidean distance.",
  "Learning rate": "Multiplier controlling the size of a gradient update.",
  Sigmoid: "S-shaped function mapping a real score into (0, 1).",
  "False positive": "An actual negative classified as positive.",
  "Validation set": "Examples held aside for model selection.",
  Overfitting:
    "Learning patterns specific to training data that fail to generalise.",
  Hyperparameter: "A setting chosen outside the fitting procedure, such as k.",
  "Convex function":
    "A function whose graph lies on or below each chord between two points on it.",
};
