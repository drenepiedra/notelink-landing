/**
 * The small working samples of the mosaic. Each one is independent, and those
 * that make an expense write it in the live note, which does the math.
 */

import { fillText, getLang, money, onLangChange, t } from "./i18n.js";
import { addLine } from "./note.js";

const $ = (selector) => document.querySelector(selector);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Draws now and again whenever the language changes. */
function live(draw) {
  onLangChange(draw);
  draw();
}

function initGoal() {
  const range = $("[data-goal]");
  const draw = () => {
    const saved = Number(range.value);
    const target = Number(range.max);
    const text =
      saved >= target
        ? fillText("g_done", { target: money(target) })
        : fillText("g_left", { saved: money(saved), target: money(target), left: money(target - saved) });
    const share = (saved / target) * 100;
    range.style.setProperty("--pos", saved / target);
    range.setAttribute("aria-valuetext", text);
    range.closest(".tile").classList.toggle("is-done", saved >= target);
    $("[data-goal-share]").textContent = Math.round(share) + (getLang() === "es" ? " %" : "%");
    $("[data-goal-text]").textContent = text;
  };
  range.addEventListener("input", draw);
  live(draw);
}

function initVoice() {
  const button = $("[data-voice]");
  const text = $("[data-voice-text]");
  let state = "v_idle";
  const show = (next) => {
    state = next;
    text.textContent = t(state);
    button.closest(".tile").classList.toggle("is-listening", state === "v_say");
  };

  button.addEventListener("click", async () => {
    if (state === "v_say") return;
    show("v_say");
    await wait(1500);
    addLine(t("v_line"));
    show("v_done");
  });
  live(() => show(state));
}

function initPhoto() {
  const cam = $("[data-cam]");
  const button = $("[data-cam-btn]");
  const labels = { ready: "c_shoot", reading: "c_scan", read: "c_add", added: "c_again" };
  const show = (state) => {
    cam.dataset.cam = state;
    button.textContent = t(labels[state]);
  };

  button.addEventListener("click", async () => {
    const state = cam.dataset.cam;
    if (state === "reading") return;
    if (state === "read") {
      ["c_l1", "c_l2", "c_l3", "c_l4"].forEach((key) => addLine(t(key)));
      show("added");
      return;
    }
    show("reading");
    await wait(1400);
    show("read");
  });
  live(() => show(cam.dataset.cam));
}

function initDaily() {
  const button = $("[data-daily]");
  const draw = () => {
    const on = button.getAttribute("aria-checked") === "true";
    $("[data-daily-text]").textContent = t(on ? "da_on" : "da_off");
  };
  button.addEventListener("click", () => {
    button.setAttribute("aria-checked", String(button.getAttribute("aria-checked") !== "true"));
    draw();
  });
  live(draw);
}

/** The current month, with sample payments on it. */
function initCalendar() {
  const events = { 1: ["cal_pay", 2000], 5: ["cal_rent", -450], 12: ["cal_gym", -18], 20: ["cal_net", -30] };
  const holder = $("[data-cal]");
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const days = new Date(year, month + 1, 0).getDate();
  let picked = Number(Object.keys(events).find((day) => day >= now.getDate()) || 20);

  const draw = () => {
    const lang = getLang();
    /* Weeks start on Monday in Spanish and on Sunday in English. */
    const first = lang === "es" ? 1 : 0;
    const title = now.toLocaleDateString(lang, { month: "long", year: "numeric" });
    $("[data-cal-month]").textContent = title[0].toUpperCase() + title.slice(1);

    const cells = [];
    for (let index = 0; index < 7; index += 1) {
      const name = document.createElement("small");
      name.textContent = new Date(2023, 0, 1 + first + index).toLocaleDateString(lang, { weekday: "narrow" });
      name.setAttribute("aria-hidden", "true");
      cells.push(name);
    }
    for (let day = 1; day <= days; day += 1) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.textContent = day;
      cell.dataset.day = day;
      cell.setAttribute("aria-pressed", String(day === picked));
      if (events[day]) {
        cell.className = events[day][1] > 0 ? "has-income" : "has-bill";
        cell.setAttribute("aria-label", `${day}: ${t(events[day][0])}`);
      }
      if (day === 1) cell.style.gridColumnStart = ((new Date(year, month, 1).getDay() - first + 7) % 7) + 1;
      cells.push(cell);
    }
    holder.replaceChildren(...cells);

    const event = events[picked];
    $("[data-cal-text]").textContent = event
      ? `${t(event[0])} ${event[1] > 0 ? "+" : ""}${money(event[1])}`
      : t("cal_none");
  };

  holder.addEventListener("click", (event) => {
    const day = event.target.dataset.day;
    if (!day) return;
    picked = Number(day);
    draw();
    holder.querySelector(`[data-day="${day}"]`).focus({ preventScroll: true });
  });
  live(draw);
}

function initDebts() {
  const boxes = Array.from(document.querySelectorAll("[data-debt]"));
  const draw = () => {
    let net = 0;
    boxes.forEach((box) => {
      const amount = Number(box.dataset.debt);
      if (!box.checked) net += amount;
      const value = box.closest("label").querySelector("output");
      value.textContent = (amount > 0 ? "+" : "") + money(amount);
      value.classList.toggle("is-income", amount > 0);
    });
    $("[data-debt-net]").textContent = (net > 0 ? "+" : "") + money(net);
  };
  boxes.forEach((box) => box.addEventListener("change", draw));
  live(draw);
}

function initSplit() {
  let people = 3;
  const buttons = document.querySelectorAll("[data-split]");
  const draw = () => {
    $("[data-split-line]").textContent = fillText("sp_line", { n: people });
    $("[data-split-total]").textContent = fillText("sp_each", { amount: money(60 / people) });
    $("[data-split-people]").textContent = fillText("sp_people", { n: people });
    buttons.forEach((button) => {
      const next = people + Number(button.dataset.split);
      button.disabled = next < 2 || next > 10;
    });
  };
  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      people += Number(button.dataset.split);
      draw();
    })
  );
  live(draw);
}

function initWidget() {
  let coffees = 0;
  const draw = () => {
    $("[data-widget-total]").textContent = money(20.5 + coffees * 3.2);
    $("[data-widget-last]").textContent = coffees ? fillText("w_last", { line: t("w_line") }) : t("w_hint");
  };
  $("[data-widget]").addEventListener("click", () => {
    coffees += 1;
    addLine(t("w_line"));
    draw();
  });
  live(draw);
}

export function initTiles() {
  [initGoal, initVoice, initPhoto, initDaily, initCalendar, initDebts, initSplit, initWidget].forEach((start) => start());
}
