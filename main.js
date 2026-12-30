import { home } from "./home.js";
import "katex/dist/katex.min.css";
import { equation } from "./equations.js";
import { practice } from "./practice.js";
import "@fontsource-variable/manrope";
import "./style.css";
import {
  createIcons,
  Layers,
  PanelLeft,
  Search,
  Moon,
  Sun,
  BookOpen,
  BookMarked,
  ChevronRight,
  Check,
  FlaskConical,
  RotateCcw,
  CodeXml,
  Sigma,
  CircleHelp,
  X,
  GraduationCap,
} from "lucide";
import { lessons, terms } from "./course";
import { python, lab } from "./labs";
const $ = (q) => document.querySelector(q),
  dialog = $("dialog");
const icon = (name) => `<i data-lucide="${name}"></i>`;
const icons = () =>
  createIcons({
    icons: {
      Layers,
      PanelLeft,
      Search,
      Moon,
      Sun,
      BookOpen,
      BookMarked,
      ChevronRight,
      Check,
      FlaskConical,
      RotateCcw,
      CodeXml,
      Sigma,
      CircleHelp,
      X,
      GraduationCap,
    },
  });
const done = new Set(JSON.parse(localStorage.strataDone || "[]"));
document.body.classList.toggle("dark", localStorage.strataTheme === "dark");
const tabs = ["Overview", "Mathematics", "Python", "Quiz"];
let current, tab;
function mesh() {
  const path = (u, v) => {
    let x = u * 250 + v * 108,
      y =
        98 +
        v * 55 -
        78 * Math.exp(-((u - 0.66) ** 2 * 17 + (v - 0.35) ** 2 * 5)) -
        37 * Math.sin(6 * u + 3 * v);
    return x.toFixed(1) + " " + y.toFixed(1);
  };
  return (
    '<svg class="mesh" aria-hidden="true" viewBox="0 0 360 200">' +
    [0, 1]
      .map((k) =>
        Array.from(
          { length: 34 },
          (_, i) =>
            '<path d="M' +
            Array.from({ length: 65 }, (_, j) =>
              k ? path(i / 33, j / 64) : path(j / 64, i / 33),
            ).join("L") +
            '"/>',
        ).join(""),
      )
      .join("") +
    "</svg>"
  );
}
function navigate(id, t = 0) {
  location.hash = id + "/" + t;
  document.body.classList.remove("open");
  dialog.close();
}
function sidebar() {
  $("aside").innerHTML =
    `<div class="brand">${icon("layers")}Strata<button class="close" aria-label="Close navigation">${icon("x")}</button></div>
<div class="course">${icon("graduation-cap")} MSc Artificial Intelligence</div><h3>Applied Machine Learning</h3>
<div class="row"><small>Course progress</small><b>${done.size} / ${lessons.length}</b></div><progress value="${done.size}" max="${lessons.length}"></progress>
<button id="homeLink" class="${current.group === "Home" ? "active" : ""}">${icon("layers")} Home</button>
<button id="terms">${icon("book-marked")} Technical glossary</button>
<div class="curriculum">${lessons.map((l, i) => `${lessons[i - 1]?.group === l.group ? "" : "<h5>" + l.group + " - " + { L1: "Foundations", L2: "Evaluation", L3: "Classical models", "L4-5": "Regression", L6: "Clustering", L7: "Hierarchy", L8: "Neural networks", L9: "Transformers" }[l.group] + "</h5>"}<button class="lesson ${l === current ? "active" : ""}" data-id="${l.id}"><span>${done.has(l.id) ? icon("check") : String(i + 1).padStart(2, "0")}</span>${l.title}</button>`).join("")}</div>`;
  $(".active").scrollIntoView({ block: "nearest" });
  $(".close").onclick = () => document.body.classList.remove("open");
  $("#homeLink").onclick = () => navigate("home");
  $("#terms").onclick = () => search(true);
  document
    .querySelectorAll("[data-id]")
    .forEach((el) => (el.onclick = () => navigate(el.dataset.id)));
}
function search(glossary = false) {
  dialog.innerHTML = `<div class="row"><h3>${glossary ? "Technical glossary" : "Search academy"}</h3><button aria-label="Close">${icon("x")}</button></div><input type="search" placeholder="Search ${glossary ? "terms" : "lessons and terms"}..." aria-label="Search"><article></article>`;
  $("dialog button").onclick = () => dialog.close();
  let field = $("dialog input");
  field.oninput = () => {
    let match = (s) =>
      s.toLowerCase().includes(field.value.trim().toLowerCase());
    $("article").innerHTML =
      (glossary
        ? ""
        : lessons
            .filter((l) => match(JSON.stringify(l)))
            .map(
              (l) =>
                `<button data-result="${l.id}">${icon("book-open")}${l.title}</button>`,
            )
            .join("")) +
        Object.entries(terms)
          .sort()
          .filter((t) => match(t.join(" ")))
          .map(([k, v]) => `<p><b>${k}</b><br>${v}</p>`)
          .join("") || "<p>No results found.</p>";
    document
      .querySelectorAll("[data-result]")
      .forEach((el) => (el.onclick = () => navigate(el.dataset.result)));
    icons();
  };
  field.oninput();
  dialog.showModal();
  field.focus();
}
function header() {
  $("header").innerHTML =
    `<button id="menu" aria-label="Toggle navigation">${icon("panel-left")}</button><span>Applied Machine Learning</span>${icon("chevron-right")}<b>${current.group}</b><button id="search">${icon("search")} Search <kbd>${/Mac/.test(navigator.platform) ? "Cmd" : "Ctrl"} K</kbd></button><button id="theme" aria-label="Toggle theme">${icon(document.body.classList.contains("dark") ? "sun" : "moon")}</button>`;
  $("#menu").onclick = () =>
    document.body.classList.toggle(
      matchMedia("(max-width: 850px)").matches ? "open" : "collapsed",
    );
  $("#theme").onclick = () => {
    localStorage.strataTheme = document.body.classList.toggle("dark")
      ? "dark"
      : "light";
    header();
    icons();
  };
  $("#search").onclick = () => search();
}
function render() {
  let [id, t] = location.hash.slice(1).split("/");
  if (!id || id === "home") {
    current = { group: "Home" };
    document.title = "What is AI? - Strata";
    sidebar();
    header();
    home($("main"), lessons);
    icons();
    scrollTo(0, 0);
    return;
  }
  current =
    lessons.find((l) => l.id === (id || localStorage.lastLesson)) || lessons[0];
  tab = tabs[+t] ? +t : 0;
  let l = current,
    i = lessons.indexOf(l);
  localStorage.lastLesson = l.id;
  document.title = l.title + " - Strata";
  sidebar();
  header();
  $("main").innerHTML =
    `<div class="hero">${mesh()}<h5>Lesson ${String(i + 1).padStart(2, "0")} / ${l.source}</h5><h1>${l.title}</h1><p>${l.intro}</p></div>
<nav>${tabs.map((name, j) => `<button class="${j === tab ? "selected" : ""}">${icon(["book-open", "sigma", "code-xml", "circle-help"][j])}${name}</button>`).join("")}</nav>
<div class="panel"></div><details id="notes"><summary>My study notes</summary><textarea aria-label="Study notes" placeholder="Write a question or explain the idea in your own words..."></textarea><small>Saved automatically in this browser</small></details><footer><button class="primary" id="next">${tab < 3 ? "Continue to " + tabs[tab + 1] : i === lessons.length - 1 ? "Back to first lesson" : "Next lesson"} ${icon("chevron-right")}</button></footer>`;
  document
    .querySelectorAll("nav button")
    .forEach((el, j) => (el.onclick = () => navigate(l.id, j)));
  $("#next").onclick = () =>
    tab < 3
      ? navigate(l.id, tab + 1)
      : navigate(lessons[(i + 1) % lessons.length].id);
  let panel = $(".panel");
  const note = $("textarea");
  note.value = localStorage["note-" + l.id] || "";
  note.oninput = () => (localStorage["note-" + l.id] = note.value);
  if (!tab) {
    panel.innerHTML = `<div class="reading"><h5>Lecture summary - ${l.source}</h5><p>${l.summary.split("\n")[0]}</p><details><summary>Read the full explanation</summary>${l.summary
      .split("\n")
      .slice(1)
      .map((t) => "<p>" + t + "</p>")
      .join(
        "",
      )}</details></div><div class="card"><h5>Supplementary lab</h5><div class="row"><h2><span>${icon("flask-conical")}</span>${l.lab}</h2><button id="reset">${icon("rotate-ccw")} Reset</button></div><p>${l.tip}</p><div id="lab"></div></div><h2>What to look for</h2><p>${l.text}</p>`;
    $("#reset").onclick = () => lab(l.id, $("#lab"));
    $("#reset").onclick();
  } else if (tab === 1)
    panel.innerHTML = l.steps
      .map(
        ([name, eq, txt], j) =>
          `<div class="card"><h2>${j + 1}. ${name}</h2><blockquote>${equation(l.id, j, eq)}</blockquote><p>${txt}</p></div>`,
      )
      .join("");
  else if (tab === 2) {
    panel.innerHTML =
      '<h2>Try it in Python</h2><p>Run this example with Python 3.10+ and compare the output with the simulator. Only the standard library is needed.</p><pre></pre><button id="copy">Copy code</button>';
    $("pre").textContent = python[l.id];
    $("#copy").onclick = async (e) => {
      let btn = e.currentTarget;
      try {
        await navigator.clipboard.writeText(python[l.id]);
        btn.textContent = "Copied";
      } catch {
        btn.textContent = "Select the code above to copy";
      }
    };
  } else {
    panel.innerHTML = `<div class="card"><h2>${l.q}</h2>${l.answers.map((a) => `<button class="answer">${a}</button>`).join("")}<p role="status">${done.has(l.id) ? "Lesson completed. Practise again anytime." : "Answer correctly to complete this lesson."}</p></div>`;
    practice(panel, l.id);
    document.querySelectorAll(".answer").forEach(
      (el, j) =>
        (el.onclick = () => {
          let ok = j === l.correct;
          $(".panel [role=status]").textContent =
            (ok ? "Correct! " : "Try again. ") + l.why;
          if (ok) {
            done.add(l.id);
            localStorage.strataDone = JSON.stringify([...done]);
            sidebar();
            icons();
          }
        }),
    );
  }
  if (tab)
    panel.insertAdjacentHTML(
      "afterbegin",
      "<h5>Supplementary " +
        ["", "worked steps", "implementation", "knowledge check"][tab] +
        " - " +
        l.source +
        "</h5>",
    );
  icons();
  scrollTo(0, 0);
}
window.onhashchange = render;
window.onkeydown = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    search();
  }
  if (e.key === "Escape") document.body.classList.remove("open");
};
render();
