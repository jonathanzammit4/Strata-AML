import "./home.css";
const topics = [
  [
    "Artificial intelligence",
    "AI is the broad field of building systems that can reason, perceive, plan or use language. Some solve problems by following explicit rules or searching through possible actions.",
    "A navigation app searches a road network for the fastest route. A search algorithm can do this with a map and fixed travel times.",
    "strategy",
  ],
  [
    "Machine learning",
    "Machine learning (ML) is part of AI. A model learns patterns from examples during training. Using the trained model to make a prediction on a new example is called inference.",
    "The same app learns from previous trips to predict how long a road segment will take at 8 am. The route planner can use that estimate.",
    "learning",
  ],
  [
    "Deep learning",
    "Deep learning is a type of ML that uses neural networks with multiple layers. Each layer transforms the information from the preceding one.",
    "A driver assistance camera might detect edges, combine them into shapes and recognise a pedestrian. Performance can fall in unfamiliar weather.",
    "neuron",
  ],
  [
    "Generative AI",
    "Generative AI describes a capability. A model produces new content such as text, images or audio. Many modern generators use deep learning. Many deep networks simply predict labels or numbers.",
    "A travel assistant drafts an itinerary. A plausible hotel name can be invented, so verify it against a current listing before booking.",
    "blocks",
  ],
  [
    "Language and vision",
    "Natural language processing (NLP) and computer vision describe problems AI systems tackle. Both can use rules, machine learning or deep learning. Robotics combines perception with planning and physical action.",
    "A robot reads a sign with computer vision, interprets its instruction with NLP and plans a safe route. It may use several different algorithms.",
    "attention",
  ],
];
const cases = [
  [
    "Healthcare",
    "A screening system can flag scans for earlier review. A missed case could delay care. Check recall across patient groups and keep clinicians involved.",
    "metrics",
    "Measure missed cases",
  ],
  [
    "Energy",
    "A utility can use past demand and weather forecasts to plan electricity supply. A new heat record may push the model outside its training range.",
    "multiple",
    "Predict demand",
  ],
  [
    "Accessibility",
    "Live captions help people follow a lecture. Errors in names and technical terms can change the meaning. Compare transcripts across accents and allow corrections.",
    "rnn",
    "Explore sequences",
  ],
];
function surface() {
  const curves = Array.from({ length: 82 }, (_, i) => {
    const t = (i * Math.PI) / 41;
    const d = Array.from({ length: 121 }, (_, j) => {
      const a = (j * Math.PI) / 60,
        r = 112 + 40 * Math.cos(t + 3 * a),
        x = r * Math.cos(a),
        y = r * Math.sin(a),
        z = 45 * Math.sin(t + 3 * a) + 32 * Math.sin(2 * a);
      return (
        (j ? "L" : "M") +
        (194 + x * 0.92 + y * 0.25).toFixed(1) +
        " " +
        (146 + y * 0.61 - x * 0.29 + z * 0.84).toFixed(1)
      );
    }).join("");
    return (
      '<path d="' +
      d +
      '" stroke="hsl(' +
      (148 + i * 0.4) +
      " 82% " +
      (68 + 16 * Math.sin(t)) +
      '%)"/>'
    );
  }).join("");
  return (
    '<svg aria-hidden="true" viewBox="0 0 390 300" fill="none" stroke-width=".8" opacity=".85">' +
    curves +
    "</svg>"
  );
}
export function home(root, lessons) {
  const last = lessons.find((l) => l.id === localStorage.lastLesson);
  root.innerHTML = `<div class="welcome">
<section class="introAI"><div><h5>Strata　 /　 AI foundations</h5><h1>What is AI?</h1>
<p>Artificial intelligence helps computers perform tasks such as recognising speech, planning a journey and making predictions. How do they do it?</p>
<div class="actions"><button id="explore">Explore the basics ↓</button><a id="resume" href="#${last?.id || lessons[0].id}/0">${last ? "Resume lesson" : "Start course"} →</a></div>
${last ? `<small>Last lesson · ${last.title}</small>` : ""}</div>${surface()}</section>
<div class="guide"><h5>01　 /　 The big picture</h5><h2>Where does machine learning fit?</h2>
<p>AI is the broadest field. Select a topic to see how the ideas connect.</p>
<div class="concepts"><div class="choices">${topics.map(([title], i) => `<button data-topic="${i}">${title}<span>›</span></button>`).join("")}</div><div class="detail" aria-live="polite"></div></div></div>
<div class="guide"><h5>02　 /　 Everyday decisions</h5><h2>Why AI matters today</h2><p>More digital data, faster computing and better algorithms have made it practical to analyse millions of examples. That scale can bring services to more people. It can also repeat the same mistake thousands of times.</p>
<div class="cases">${cases.map(([title, copy, id, link]) => `<div><h3>${title}</h3><p>${copy}</p><a href="#${id}/0">${link} →</a></div>`).join("")}</div>
<p>Before trusting a prediction, ask who supplied the data, whose privacy is at stake and who can challenge a mistake. For a fixed rule such as calculating sales tax, a simple formula is usually easier to verify.</p></div>
<div class="guide"><h5>03　 /　 Quick check</h5><h2>Which part learns from examples?</h2><p>A maps app offers three features. Pick the one that uses machine learning.</p>
${["Adds the distances of the roads in a route", "Estimates traffic delays from thousands of past journeys using a trained model", "Shows a warning whenever a speed limit is exceeded"].map((s, i) => `<button class="answer" data-check="${i}">${s}</button>`).join("")}<p role="status"></p></div>
<div class="finish"><small>Supplementary introduction · Outside assessed course progress</small><a href="#${lessons[0].id}/0">Start lesson 01 →</a></div></div>`;
  const buttons = root.querySelectorAll("[data-topic]");
  buttons.forEach(
    (button, i) =>
      (button.onclick = () => {
        buttons.forEach((el) =>
          el.setAttribute("aria-pressed", String(el === button)),
        );
        const [title, definition, example, id] = topics[i];
        root.querySelector(".detail").innerHTML =
          `<h3>${title}</h3><p>${definition}</p><p><b>On the road</b> · ${example}</p><a href="#${id}/0">Explore ${lessons.find((l) => l.id === id).title} →</a>`;
      }),
  );
  buttons[0].click();
  root.querySelector("#explore").onclick = () => {
    buttons[0].focus({ preventScroll: true });
    root.querySelector(".guide").scrollIntoView();
  };
  root.querySelectorAll("[data-check]").forEach(
    (el, i) =>
      (el.onclick = () => {
        root.querySelector("[role=status]").textContent = [
          "Adding distances uses arithmetic. Look for a feature that adapts to historical data.",
          "Correct. Past journeys provide training examples. The model uses their patterns to estimate a delay for a new trip.",
          "A speed warning only needs a fixed comparison. Which option uses past trips?",
        ][i];
      }),
  );
}
