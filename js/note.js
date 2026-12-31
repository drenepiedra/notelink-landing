/**
 * The live note. Lines are calculated by js/engine.js, which is the app's own
 * engine compiled to JavaScript, so what a visitor types here gives the same
 * answer it gives in NoteLink. Nothing typed leaves the page.
 */

import { getLang, getNoteLines, money, onLangChange, t } from "./i18n.js";

const MAX_LINES = 40;
const CATEGORIES = [
  "food", "groceries", "transport", "home", "health", "fun",
  "shopping", "education", "debt", "pets", "other",
];

const MAX_COLUMNS = 5;
const columns = new Map();

const reducedMotion =
  !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let list;
let typing = 0;
let selected = null;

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

    delete row.dataset.category;
    if (line.value && !line.income && !line.total && !isWhatIf) {
      const amount = toNumber(line.value);
      const category = CATEGORIES.includes(line.category) ? line.category : "other";
      if (amount > 0) {
        byCategory.set(category, (byCategory.get(category) || 0) + amount);
        row.dataset.category = category;
      }
    }
  });

  setText("[data-spent]", result.spent || zero);
  setText("[data-income]", result.income || zero);
  setText("[data-balance]", result.balance || result.spent || zero);
  renderSummary(byCategory);
}

/* One column per category, the largest first; the same button is reused so its
   height animates. Tapping it marks its lines in the note. */
function renderSummary(byCategory) {
  const holder = document.querySelector("[data-columns]");
  if (!holder) return;

  const entries = Array.from(byCategory).sort((a, b) => b[1] - a[1]).slice(0, MAX_COLUMNS);
  const largest = entries.length ? entries[0][1] : 1;
  if (!byCategory.has(selected)) selected = null;

  columns.forEach((column, id) => {
    if (entries.some(([entry]) => entry === id)) return;
    column.remove();
    columns.delete(id);
  });

  entries.forEach(([id, amount], index) => {
    let column = columns.get(id);
    if (!column) {
      column = document.createElement("button");
      column.type = "button";
      column.className = "column";
      column.style.setProperty("--color", `var(--c-${id})`);
      column.append(document.createElement("i"), document.createElement("span"));
      column.addEventListener("click", () => {
        selected = selected === id ? null : id;
        finish();
        calculate();
      });
      columns.set(id, column);
    }
    column.style.setProperty("--ratio", amount / largest);
    column.lastElementChild.textContent = t("cat_" + id);
    column.setAttribute("aria-label", `${t("cat_" + id)}: ${money(amount)}`);
    column.setAttribute("aria-pressed", String(selected === id));
    if (holder.children[index] !== column) holder.insertBefore(column, holder.children[index] || null);
  });

  holder.classList.toggle("is-picked", !!selected);
  list.classList.toggle("is-picked", !!selected);
  inputs().forEach((input) => {
    const row = input.parentElement;
    row.classList.toggle("is-match", !!selected && row.dataset.category === selected);
  });
  document.querySelector("[data-chart-text]").textContent = !entries.length
    ? t("s_empty")
    : selected ? `${t("cat_" + selected)}: ${money(byCategory.get(selected))}` : t("s_hint");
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

/** Puts a line on the first free place at the end of the note. */
export function addLine(text) {
  if (!list) return;
  finish();
  selected = null;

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
    button.addEventListener("click", () => addLine(button.textContent));
  });

  onLangChange(() => {
    typing = -1;
    fill(getNoteLines());
  });

  play();
}
