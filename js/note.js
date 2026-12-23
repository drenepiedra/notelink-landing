/**
 * The live note. Lines are calculated by js/engine.js, which is the app's own
 * engine compiled to JavaScript, so what a visitor types here gives the same
 * answer it gives in NoteLink. Nothing typed leaves the page.
 */

import { getLang, getNoteLines, onLangChange, t } from "./i18n.js";

const MAX_LINES = 40;
const CATEGORIES = [
  "food", "groceries", "transport", "home", "health", "fun",
  "shopping", "education", "debt", "pets", "other",
];

const reducedMotion =
  !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let list;
let typing = 0;

const inputs = () => Array.from(list.querySelectorAll("input"));

function createRow(text = "") {
  const row = document.createElement("li");
  row.className = "line";

  const input = document.createElement("input");
  input.type = "text";
  input.value = text;
  input.maxLength = 80;
  input.spellcheck = false;
  input.autocomplete = "off";
  input.setAttribute("autocapitalize", "off");
  input.setAttribute("enterkeyhint", "enter");

  const value = document.createElement("output");
  row.append(input, value);
  return row;
}

/** "$1.234,50" or "$1,234.50" back to a number, for the bar widths. */
function toNumber(money) {
  const digits = money.replace(/[^\d.,]/g, "");
  return Number(getLang() === "es" ? digits.replace(/\./g, "").replace(",", ".") : digits.replace(/,/g, ""));
}

function setText(selector, text) {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = text;
  });
}

function calculate() {
  if (typeof window.notelinkCompute !== "function") return;

  const lang = getLang();
  const rows = inputs();
  const result = JSON.parse(
    window.notelinkCompute(JSON.stringify(rows.map((input) => input.value)), lang)
  );
  const zero = lang === "es" ? "$0,00" : "$0.00";
  const byCategory = new Map();

  rows.forEach((input, index) => {
    const line = result.lines[index];
    const row = input.parentElement;
    const text = input.value.trim();
    const isWhatIf = text.startsWith("?");

    row.lastElementChild.textContent = line.goal
      ? t("goalOf").replace("{saved}", line.goal.saved).replace("{target}", line.goal.target)
      : line.value ? (line.income ? "+" : "") + line.value : "";
    row.classList.toggle("is-goal", !!line.goal);
    row.style.setProperty("--goal", line.goal ? line.goal.ratio : 0);
    row.classList.toggle("is-income", line.income);
    row.classList.toggle("is-total", line.total);
    row.classList.toggle("is-comment", text.startsWith("//"));
    input.setAttribute("aria-label", t("lineLabel") + " " + (index + 1));
    input.placeholder = index === rows.length - 1 && index > 0 ? t("placeholder") : "";

    if (line.value && !line.income && !line.total && !isWhatIf) {
      const amount = toNumber(line.value);
      if (amount > 0) {
        byCategory.set(line.category, (byCategory.get(line.category) || 0) + amount);
      }
    }
  });

  setText("[data-spent]", result.spent || zero);
  setText("[data-income]", result.income || zero);
  setText("[data-balance]", result.balance || result.spent || zero);
  renderSummary(byCategory);
}

function renderSummary(byCategory) {
  const total = Array.from(byCategory.values()).reduce((sum, amount) => sum + amount, 0);
  const entries = Array.from(byCategory).sort((a, b) => b[1] - a[1]);
  const format = new Intl.NumberFormat(getLang() === "es" ? "es-CO" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  setText("[data-category-total]", "$" + format.format(total));

  const bar = document.querySelector("[data-bar]");
  const rows = document.querySelector("[data-categories]");
  bar.replaceChildren();
  rows.replaceChildren();

  entries.forEach(([id, amount]) => {
    const known = CATEGORIES.includes(id) ? id : "other";
    const share = (amount / total) * 100;
    const color = `var(--c-${known})`;

    const segment = document.createElement("span");
    segment.style.flexGrow = String(amount);
    segment.style.background = color;
    bar.append(segment);

    const row = document.createElement("li");
    const dot = document.createElement("i");
    dot.style.background = color;
    const name = document.createElement("span");
    name.textContent = t("cat_" + known);
    const percent = document.createElement("small");
    percent.textContent = Math.round(share) + "%";
    const value = document.createElement("b");
    value.textContent = "$" + format.format(amount);
    row.append(dot, name, percent, value);
    rows.append(row);
  });
}

function fill(lines) {
  list.replaceChildren(...lines.map((line) => createRow(line)), createRow());
  calculate();
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Types `text` into `input`; stops as soon as another run or the visitor takes over. */
async function type(input, text, run, delay) {
  for (let length = 1; length <= text.length; length += 1) {
    if (run !== typing) return false;
    input.value = text.slice(0, length);
    calculate();
    await wait(delay);
  }
  return run === typing;
}

async function play() {
  const run = ++typing;
  const lines = getNoteLines();

  if (reducedMotion) {
    fill(lines);
    return;
  }

  /* All rows are there from the start, so the page never jumps. */
  fill(lines.slice(0, 2).concat(lines.slice(2).map(() => "")));
  const rows = inputs();

  await wait(500);
  for (let index = 2; index < lines.length; index += 1) {
    if (!(await type(rows[index], lines[index], run, 26))) return;
    await wait(200);
  }
}

/** The visitor took over: finish the example at once and leave the note alone. */
function finish() {
  if (typing < 0) return;
  const lines = getNoteLines();
  typing = -1;
  inputs().forEach((input, index) => {
    if (index < lines.length) input.value = lines[index];
  });
  calculate();
}

function addAfter(row, text = "") {
  if (list.children.length >= MAX_LINES) return null;
  const next = createRow(text);
  row.after(next);
  calculate();
  return next.firstElementChild;
}

function onKeydown(event) {
  const input = event.target;
  if (input.tagName !== "INPUT" || event.isComposing) return;

  const rows = inputs();
  const index = rows.indexOf(input);
  let next = null;

  if (event.key === "Enter") {
    next = rows[index + 1] && !rows[index + 1].value ? rows[index + 1] : addAfter(input.parentElement);
  } else if (event.key === "ArrowDown") {
    next = rows[index + 1];
  } else if (event.key === "ArrowUp") {
    next = rows[index - 1];
  } else if (event.key === "Backspace" && !input.value && rows.length > 1) {
    next = rows[index - 1] || rows[index + 1];
    input.parentElement.remove();
    calculate();
  } else {
    return;
  }

  event.preventDefault();
  if (next) next.focus({ preventScroll: false });
}

/** Puts an example on the first free line at the end of the note. */
function tryExample(text) {
  finish();

  let last = inputs().pop();
  if (last.value) last = addAfter(last.parentElement);
  if (!last) return;

  last.value = text;
  addAfter(last.parentElement);
  calculate();
  list.scrollTop = list.scrollHeight;

  const row = last.parentElement;
  row.classList.add("is-new");
  setTimeout(() => row.classList.remove("is-new"), 900);
}

function insertSymbol(symbol) {
  finish();
  const input = list.contains(document.activeElement) ? document.activeElement : inputs().pop();
  const position = input.selectionStart ?? input.value.length;
  input.setRangeText(symbol, position, input.selectionEnd ?? position, "end");
  input.focus({ preventScroll: true });
  calculate();
}

export function initNote() {
  list = document.querySelector("[data-note]");
  if (!list) return;

  list.addEventListener("pointerdown", finish);
  list.addEventListener("focusin", finish);
  list.addEventListener("input", calculate);
  list.addEventListener("keydown", onKeydown);

  document.querySelectorAll("[data-symbol]").forEach((key) => {
    /* Keeps the focus, and the phone keyboard, on the line being written. */
    key.addEventListener("pointerdown", (event) => event.preventDefault());
    key.addEventListener("click", () => insertSymbol(key.dataset.symbol));
  });

  document.querySelectorAll("[data-example]").forEach((button) => {
    button.addEventListener("click", () => tryExample(button.textContent));
  });

  onLangChange(() => {
    typing = -1;
    fill(getNoteLines());
  });

  play();
}
