/**
 * Translations and language handling.
 *
 * Every user-facing string lives here. HTML nodes opt in with `data-t="key"`.
 */

const SUPPORTED_LANGS = ["en", "es"];
const DEFAULT_LANG = "en";

const TRANSLATIONS = {
  en: {
    title: "NoteLink · Write your spending the way you say it",
    meta: "A notepad that understands your spending as you write it and does the math. Free for Android, Windows and Mac, with no account.",
    langLabel: "Language",
    themeD: "Switch to dark mode",
    themeL: "Switch to light mode",

    /* Navigation */
    nav_download: "Downloads",
    nav_features: "Features",
    nav_news: "What's new",
    nav_faq: "FAQ",
    nav_more: "Other products",

    /* Other products page */
    o_page: "Other products · NoteLink",
    o_meta: "Other apps and tools from the maker of NoteLink, free to download.",
    o_sub: "Other things we are making, besides NoteLink.",
    nn_alt: "NautaNotch: 23:46:56 of internet left, and a notice that Claude has finished",
    nn_1: "A notch that is always in view on your PC with the Nauta internet time you have left. It warns you at 30, 10, 5 and 1 minutes, and also if the session drops, and you connect or disconnect from it.",
    nn_2: "If you use Claude Code, it also tells you whether it is working, has finished or needs you. And when you open the browser, it moves away from the tabs. The program is in Spanish.",
    nn_note: "This is not an official ETECSA program. Your password is stored encrypted on your PC and is only sent to the Nauta portal.",

    /* Hero */
    sub: "Write your spending the way you say it and NoteLink does the math. It is free, asks for no account, and your notes stay on your device.",
    dl_any: "Download NoteLink",
    dl_android: "Get it on Google Play",
    dl_windows: "Download for Windows",
    dl_mac: "Download for Mac",
    dl_others: "Android, Windows and Mac",

    /* Live note */
    noteLabel: "Try the NoteLink note",
    lineLabel: "Line",
    placeholder: "write an expense here",
    spent: "Spent",
    income: "Income",
    balance: "Balance",
    tryit: "This note works. Write in it.",
    ex1: "coffee 3.20 x 8",
    ex2: "spent twenty on gas",
    ex3: "pharmacy 15 + 7",
    ex4: "goal trip 500",
    ex5: "savings trip 50",

    /* Downloads */
    d_title: "Download NoteLink",
    d_sub: "Free and without limits. The same version for Android, Windows and Mac.",
    goalOf: "{saved} of {target}",
    d_version: "Version",
    d_yours: "Your device",
    d_get: "Download",
    d_how: "How to install it",
    d_android_req: "Android 7.0 or later",
    d_arch: "Type of phone",
    d_arch_64: "ARM64 (64-bit)",
    d_arch_32: "32-bit ARM (older)",
    d_best: "Recommended",
    d_arch_64_hint: "For almost every phone. If it won't install, choose the 32-bit one.",
    d_arch_32_hint: "Only for older phones, where the ARM64 one won't install.",
    d_arch_yours: "This is the right one for this phone.",
    d_apk: "Or download the .apk file",
    d_android_1: "Open the downloaded file on your phone.",
    d_android_2: "If Android asks, allow your browser to install apps.",
    d_android_3: "If it says the app can't be installed over the one you have, save a backup from the menu, uninstall the old one and import the backup into the new one.",
    d_android_4: "This file and the Google Play app don't update each other. Choose one of the two.",
    d_windows_req: "Windows 10 (1809) or later",
    d_windows_1: "Open the installer. Windows will show a blue warning because the app has no commercial signature yet.",
    d_windows_2: "Click “More info”, then “Run anyway”.",
    d_windows_3: "If your browser blocks the file, download the same installer as a .zip.",
    d_windows_zip: "Download .zip",
    d_mac_req: "macOS 12 or later",
    d_mac_1: "Open the file and drag NoteLink to Applications.",
    d_mac_2: "The first time, macOS will say it can't verify the app, because it has no Apple signature yet.",
    d_mac_3: "Go to System Settings, Privacy & Security, and click “Open Anyway”.",

    /* Categories */
    s_title: "Where did it go?",
    cat_food: "Food",
    cat_groceries: "Groceries",
    cat_transport: "Transport",
    cat_home: "Home",
    cat_health: "Health",
    cat_fun: "Leisure",
    cat_shopping: "Shopping",
    cat_education: "Education",
    cat_debt: "Debt & finance",
    cat_pets: "Pets",
    cat_other: "Other",

    /* Photo */
    c_title: "From photo to note",
    c_l0: "Market",
    c_l1: "rice 4.50",
    c_l2: "chicken 12",
    c_l3: "tomatoes 3.20",
    c_l4: "bread 2",
    c_total: "Total",
    c_v1: "$4.50",
    c_v2: "$12.00",
    c_v3: "$3.20",
    c_v4: "$2.00",
    c_v5: "$21.70",

    /* Widget and the rest */
    w_hint: "Android widget",
    w_title: "Write it from the home screen",
    w_today: "Spent today",
    w0: "History as a timeline",
    w0_t: "All your notes in order by date. The ones you delete keep their place, and one tap restores them.",
    w2: "Daily reminder",
    w3: "Categories that learn",
    w3_t: "Correct a category once and NoteLink remembers it for next time. You can review and delete what it has learned.",
    w4: "Your country's currency",
    w4_t: "The automatic currency now follows your country, each one appears with its flag, and the Cuban peso has been added.",

    /* What surrounds the note */
    x_title: "And what surrounds your spending",
    x_clip: "Clipboard",
    x_clip_t: "The links you copy are saved with their title and price while the app is open. If something has a price, add it to a note as an expense.",
    x_cal: "Calendar",
    x_cal_t: "Bills, income and subscriptions by date, with a reminder two days before and another on the day.",
    x_debt: "Debts",
    x_debt_t: "Who owes you and who you owe, with the net total. Tick it off when it's settled.",

    /* Themes */
    t_title: "Change the theme",
    t_lila: "Lilac",
    t_noche: "Night",
    t_ambar: "Amber",
    t_clasico: "Classic",

    /* Privacy */
    p_title: "Your accounts are nobody else's business",
    p_text: "There is no account to create and no server of ours: notes are saved on your device, with no ads or tracking. To take them to another device, export a backup and import it there.",
    p_link: "Read the privacy policy",

    /* FAQ */
    faq: "Frequently asked questions",
    q1: "Is it really free?",
    a1: "Yes. NoteLink has no plans, purchases or limits on lines, notes or links.",
    q2: "Do my notes sync between my phone and my computer?",
    a2: "No. Each device keeps its own notes. You can move them with a backup: export it from the menu on one device and import it on the other.",
    q3: "Why do Windows and Mac show a warning when I open it?",
    a3: "Because the installers don't carry a paid signature from Microsoft or Apple yet. The steps to open them are under each download.",
    q4: "How do I have to write my expenses?",
    a4: "However you like, as long as there is an amount: “lunch 12.50”, “movies 2x10”, “dinner 60 / 3”, “yesterday taxi 8”. If a line can't be read, the app marks it with a “?” and shows you examples.",
    q5: "Is there a version for iPhone?",
    a5: "Not yet. For now NoteLink is available for Android, Windows and Mac.",

    q6: "I already have version 1.2 on Android. Will I lose my notes?",
    a6: "No. If you installed it from Google Play, it updates from there. If you downloaded it from this page, install the new version over it and your notes stay where they are. Saving a backup first never hurts.",
    q7: "Do Windows and Mac have the same features as Android?",
    a7: "Almost all of them, and always on the same version. The widget is for Android only, and the daily reminder is on Android and Mac.",
    q8: "How do I find out about new versions?",
    a8: "On Windows and Mac, the app tells you when you open it and you decide whether to update. If you are still on 1.2, install this version by hand once, because that one doesn't tell you yet. On Android, download the new version here and install it over the old one.",

    /* Blog */
    blogh: "What's new",
    blogmore: "Show all updates",
    blogl: "Show less",
    blogload: "Loading updates...",
    blogempty: "No updates yet.",
    blogerr: "Couldn't load the updates. Reload the page to try again.",
    postmore: "Read more",
    postless: "Read less",
    tag_novedad: "New",
    tag_ui: "Design",
    tag_pago: "Purchases",
    tag_fix: "Fix",

    h1: "A notepad that can add.",
    g_title: "Goal: trip",
    g_label: "Saved for the trip",
    g_left: "{saved} of {target} · {left} to go",
    g_done: "{target}. Goal reached.",
    v_title: "Say it, no internet",
    v_label: "Play a dictation example",
    v_idle: "Tap the microphone.",
    v_say: "“lunch twelve”",
    v_done: "Written in the note.",
    v_line: "lunch 12",
    s_hint: "It reads your note. Tap a column.",
    s_empty: "Write an expense in the note.",
    c_shoot: "Take the photo",
    c_scan: "Reading...",
    c_add: "Add to the note",
    c_again: "Added. Do it again",
    da_on: "We will ask you every day at 21:00. On Android and Mac.",
    da_off: "Fine, no reminders.",
    cal_none: "Nothing due this day.",
    cal_rent: "Rent",
    cal_gym: "Gym",
    cal_net: "Internet",
    cal_pay: "Salary",
    de1: "Friday dinner",
    de2: "Movie tickets",
    de3: "Trip hotel",
    de4: "Gas",
    de_net: "Net total",
    sp_title: "Split the bill",
    sp_less: "One person less",
    sp_more: "One person more",
    sp_people: "{n} people",
    sp_line: "dinner 60 / {n}",
    sp_each: "{amount} each",
    w_add: "Add a coffee",
    w_line: "coffee 3.20",
    w_last: "{line}, added",
    b_title: "Budget and CSV",
    b_text: "Set a monthly budget, get a warning at 80%, compare with last month and export everything to CSV.",
    /* Footer */
    priv: "Privacy",
  },

  es: {
    title: "NoteLink · Escribe tus gastos como los dices",
    meta: "Un bloc de notas que entiende tus gastos tal como los escribes y hace las cuentas. Gratis para Android, Windows y Mac, sin crear una cuenta.",
    langLabel: "Idioma",
    themeD: "Cambiar a modo oscuro",
    themeL: "Cambiar a modo claro",

    /* Navigation */
    nav_download: "Descargas",
    nav_features: "Funciones",
    nav_news: "Novedades",
    nav_faq: "Preguntas",
    nav_more: "Otros productos",

    /* Other products page */
    o_page: "Otros productos · NoteLink",
    o_meta: "Otras apps y herramientas del creador de NoteLink, para descargar gratis.",
    o_sub: "Otras cosas que vamos haciendo, además de NoteLink.",
    nn_alt: "NautaNotch: quedan 23:46:56 de internet, y aviso de que Claude terminó",
    nn_1: "Un notch siempre a la vista en tu PC con el tiempo que te queda de internet Nauta. Te avisa a los 30, 10, 5 y 1 minutos, también si se cae la sesión, y conectas o desconectas desde ahí.",
    nn_2: "Si usas Claude Code, también te dice si está trabajando, si terminó o si te necesita. Y cuando abres el navegador, se aparta de las pestañas.",
    nn_note: "No es un programa oficial de ETECSA. Tu contraseña se guarda cifrada en tu PC y solo se envía al portal de Nauta.",

    /* Hero */
    sub: "Escribe tus gastos como los dices y NoteLink hace las cuentas. Es gratis, no pide cuenta y tus notas se quedan en tu dispositivo.",
    dl_any: "Descargar NoteLink",
    dl_android: "Descargar en Google Play",
    dl_windows: "Descargar para Windows",
    dl_mac: "Descargar para Mac",
    dl_others: "Android, Windows y Mac",

    /* Live note */
    noteLabel: "Prueba la nota de NoteLink",
    lineLabel: "Línea",
    placeholder: "escribe aquí un gasto",
    spent: "Gastos",
    income: "Ingresos",
    balance: "Balance",
    tryit: "Esta nota funciona. Escribe en ella.",
    ex1: "café 3,20 x 8",
    ex2: "gasté veinte en gasolina",
    ex3: "farmacia 15 + 7",
    ex4: "meta viaje 500",
    ex5: "ahorro viaje 50",

    /* Downloads */
    d_title: "Descarga NoteLink",
    d_sub: "Gratis y sin límites. La misma versión para Android, Windows y Mac.",
    goalOf: "{saved} de {target}",
    d_version: "Versión",
    d_yours: "Tu dispositivo",
    d_get: "Descargar",
    d_how: "Cómo instalarla",
    d_android_req: "Android 7.0 o posterior",
    d_arch: "Tipo de móvil",
    d_arch_64: "ARM64 (64 bits)",
    d_arch_32: "ARM de 32 bits (antiguos)",
    d_best: "Recomendada",
    d_arch_64_hint: "Para casi todos los móviles. Si no se instala, elige la de 32 bits.",
    d_arch_32_hint: "Solo para móviles antiguos, en los que la de ARM64 no se instala.",
    d_arch_yours: "Es la que le toca a este móvil.",
    d_apk: "O descarga el archivo .apk",
    d_android_1: "Abre en tu teléfono el archivo descargado.",
    d_android_2: "Si Android lo pide, permite que tu navegador instale aplicaciones.",
    d_android_3: "Si dice que no se puede instalar sobre la que ya tienes, guarda una copia de seguridad desde el menú, desinstala la anterior e importa la copia en la nueva.",
    d_android_4: "Este archivo y la app de Google Play no se actualizan entre sí. Elige uno de los dos.",
    d_windows_req: "Windows 10 (1809) o posterior",
    d_windows_1: "Abre el instalador. Windows mostrará un aviso azul porque la app todavía no tiene firma comercial.",
    d_windows_2: "Pulsa «Más información» y luego «Ejecutar de todas formas».",
    d_windows_3: "Si tu navegador bloquea el archivo, descarga el mismo instalador en .zip.",
    d_windows_zip: "Descargar .zip",
    d_mac_req: "macOS 12 o posterior",
    d_mac_1: "Abre el archivo y arrastra NoteLink a Aplicaciones.",
    d_mac_2: "La primera vez, macOS dirá que no puede verificar la app, porque todavía no tiene la firma de Apple.",
    d_mac_3: "Entra en Ajustes del Sistema, Privacidad y seguridad, y pulsa «Abrir igualmente».",

    /* Categories */
    s_title: "¿A dónde se fue?",
    cat_food: "Comida",
    cat_groceries: "Mercado",
    cat_transport: "Transporte",
    cat_home: "Hogar",
    cat_health: "Salud",
    cat_fun: "Ocio",
    cat_shopping: "Compras",
    cat_education: "Educación",
    cat_debt: "Deudas y finanzas",
    cat_pets: "Mascotas",
    cat_other: "Otros",

    /* Photo */
    c_title: "De la foto a la nota",
    c_l0: "Mercado",
    c_l1: "arroz 4,50",
    c_l2: "pollo 12",
    c_l3: "tomates 3,20",
    c_l4: "pan 2",
    c_total: "Total",
    c_v1: "$4,50",
    c_v2: "$12,00",
    c_v3: "$3,20",
    c_v4: "$2,00",
    c_v5: "$21,70",

    /* Widget and the rest */
    w_hint: "Widget de Android",
    w_title: "Anota desde la pantalla de inicio",
    w_today: "Gastado hoy",
    w0: "Historial en línea de tiempo",
    w0_t: "Todas tus notas ordenadas por fecha. Las que eliminas se quedan en su sitio y las restauras con un toque.",
    w2: "Recordatorio diario",
    w3: "Categorías que aprenden",
    w3_t: "Corrige una categoría una vez y NoteLink la recordará. Puedes revisar y borrar lo aprendido.",
    w4: "La moneda de tu país",
    w4_t: "La moneda automática ahora sigue a tu país, cada una aparece con su bandera y se añade el peso cubano.",

    /* What surrounds the note */
    x_title: "Y lo que rodea a tus gastos",
    x_clip: "Portapapeles",
    x_clip_t: "Los enlaces que copias se guardan con su título y su precio mientras la app está abierta. Si algo tiene precio, pásalo a una nota como gasto.",
    x_cal: "Calendario",
    x_cal_t: "Facturas, ingresos y suscripciones por fecha, con un recordatorio dos días antes y otro el mismo día.",
    x_debt: "Deudas",
    x_debt_t: "Quién te debe y a quién debes, con el total neto. Márcala cuando quede saldada.",

    /* Themes */
    t_title: "Cambia de tema",
    t_lila: "Lila",
    t_noche: "Noche",
    t_ambar: "Ámbar",
    t_clasico: "Clásico",

    /* Privacy */
    p_title: "Tus cuentas son solo tuyas",
    p_text: "No hay que crear una cuenta ni tenemos servidores: las notas se guardan en tu dispositivo, sin anuncios ni rastreo. Para llevarlas a otro equipo, exporta una copia de seguridad e impórtala allí.",
    p_link: "Leer la política de privacidad",

    /* FAQ */
    faq: "Preguntas frecuentes",
    q1: "¿De verdad es gratis?",
    a1: "Sí. NoteLink no tiene planes, compras ni límites de líneas, notas o enlaces.",
    q2: "¿Se sincronizan las notas entre el teléfono y la computadora?",
    a2: "No. Cada dispositivo guarda sus propias notas. Puedes pasarlas con una copia de seguridad: expórtala desde el menú en un dispositivo e impórtala en el otro.",
    q3: "¿Por qué Windows y Mac muestran un aviso al abrirla?",
    a3: "Porque los instaladores todavía no llevan la firma de pago de Microsoft o de Apple. Debajo de cada descarga están los pasos para abrirlos.",
    q4: "¿Cómo tengo que escribir los gastos?",
    a4: "Como quieras, mientras haya un monto: «almuerzo 12,50», «cine 2x10», «cena 60 entre 3», «ayer taxi 8». Si una línea no se puede leer, la app la marca con un «?» y te muestra ejemplos.",
    q5: "¿Hay versión para iPhone?",
    a5: "Todavía no. Por ahora NoteLink está disponible para Android, Windows y Mac.",

    q6: "Ya tengo la 1.2 en Android. ¿Pierdo mis notas?",
    a6: "No. Si la instalaste desde Google Play, se actualiza desde allí. Si la descargaste de esta página, instala la versión nueva encima y tus notas seguirán en su sitio. Aun así, nunca está de más guardar antes una copia de seguridad.",
    q7: "¿Windows y Mac tienen las mismas funciones que Android?",
    a7: "Casi todas, y siempre en la misma versión. El widget es solo para Android, y el recordatorio diario está en Android y Mac.",
    q8: "¿Cómo me entero de las versiones nuevas?",
    a8: "En Windows y Mac, la app te avisa al abrirla y tú decides si actualizas. Si todavía tienes la 1.2, instala esta versión a mano una vez, porque aquella aún no avisa. En Android, descarga aquí la versión nueva e instálala encima.",

    /* Blog */
    blogh: "Novedades",
    blogmore: "Ver todas las novedades",
    blogl: "Ver menos",
    blogload: "Cargando novedades...",
    blogempty: "Todavía no hay novedades.",
    blogerr: "No se pudieron cargar las novedades. Recarga la página para intentarlo de nuevo.",
    postmore: "Leer más",
    postless: "Leer menos",
    tag_novedad: "Novedad",
    tag_ui: "Diseño",
    tag_pago: "Compras",
    tag_fix: "Arreglo",

    h1: "Un bloc de notas que sabe sumar.",
    g_title: "Meta: viaje",
    g_label: "Ahorrado para el viaje",
    g_left: "{saved} de {target} · faltan {left}",
    g_done: "{target}. Meta cumplida.",
    v_title: "Dilo sin internet",
    v_label: "Ver un ejemplo de dictado",
    v_idle: "Toca el micrófono.",
    v_say: "«almuerzo doce»",
    v_done: "Escrito en la nota.",
    v_line: "almuerzo 12",
    s_hint: "Lee tu nota. Toca una columna.",
    s_empty: "Escribe un gasto en la nota.",
    c_shoot: "Hacer la foto",
    c_scan: "Leyendo...",
    c_add: "Agregar a la nota",
    c_again: "Agregado. Repetir",
    da_on: "Te preguntará cada día a las 21:00. En Android y Mac.",
    da_off: "Vale, sin avisos.",
    cal_none: "Este día no toca nada.",
    cal_rent: "Alquiler",
    cal_gym: "Gimnasio",
    cal_net: "Internet",
    cal_pay: "Sueldo",
    de1: "Cena del viernes",
    de2: "Entradas del cine",
    de3: "Hotel del viaje",
    de4: "Gasolina",
    de_net: "Total neto",
    sp_title: "Divide la cuenta",
    sp_less: "Una persona menos",
    sp_more: "Una persona más",
    sp_people: "{n} personas",
    sp_line: "cena 60 entre {n}",
    sp_each: "{amount} por persona",
    w_add: "Anotar un café",
    w_line: "café 3,20",
    w_last: "{line}, anotado",
    b_title: "Presupuesto y CSV",
    b_text: "Fija un presupuesto mensual, recibe un aviso al llegar al 80 %, compara con el mes anterior y exporta todo a CSV.",
    /* Footer */
    priv: "Privacidad",
  },
};

/** Lines of the live note: a title, then lines the app understands. */
const NOTE_LINES = {
  en: [
    "{month} spending",
    "salary 2000",
    "lunch 12.50",
    "movies 2x10",
    "dinner 60 / 3",
    "groceries 45.90",
    "yesterday taxi 8",
    "internet 30 (half)",
  ],
  es: [
    "Gastos de {month}",
    "sueldo 2.000",
    "almuerzo 12,50",
    "cine 2x10",
    "cena 60 entre 3",
    "mercado 45,90",
    "ayer taxi 8",
    "internet 30 (mitad)",
  ],
};

let lang = DEFAULT_LANG;
const listeners = [];

function detectLang() {
  try {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (SUPPORTED_LANGS.includes(fromUrl)) return fromUrl;

    const stored = localStorage.getItem("lang");
    if (SUPPORTED_LANGS.includes(stored)) return stored;
  } catch (error) {
    /* ignore unavailable storage */
  }

  /* First visit: the first browser language the page is written in. */
  const preferred = (navigator.languages || [navigator.language || ""])
    .map((tag) => tag.slice(0, 2).toLowerCase())
    .find((tag) => SUPPORTED_LANGS.includes(tag));

  return preferred || DEFAULT_LANG;
}

export function getLang() {
  return lang;
}

export function t(key) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
  const value = dict[key];
  if (value != null) return value;
  return TRANSLATIONS[DEFAULT_LANG][key] ?? "";
}

export function getNoteLines() {
  const month = new Date().toLocaleDateString(lang, { month: "long" });
  return NOTE_LINES[lang].map((line) => line.replace("{month}", month));
}

/** 1234.5 as the app writes it: "$1.234,50" in Spanish, "$1,234.50" in English. */
export function money(amount) {
  const digits = new Intl.NumberFormat(lang === "es" ? "es-CO" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(amount));
  return (amount < 0 ? "-$" : "$") + digits;
}

/** The text of `key` with its {placeholders} filled in. */
export function fillText(key, values) {
  return t(key).replace(/\{(\w+)\}/g, (_, name) => values[name]);
}

export function onLangChange(listener) {
  listeners.push(listener);
  return () => {
    const index = listeners.indexOf(listener);
    if (index !== -1) listeners.splice(index, 1);
  };
}

export function applyTranslations() {
  document.querySelectorAll("[data-t]").forEach((element) => {
    const value = t(element.getAttribute("data-t"));
    element.textContent = value;
  });

  document.querySelectorAll("[data-t-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.getAttribute("data-t-label")));
  });

  document.querySelectorAll("[data-t-alt]").forEach((element) => {
    element.setAttribute("alt", t(element.getAttribute("data-t-alt")));
  });

  document.documentElement.lang = lang;
  document.title = t(document.body.dataset.title || "title");

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t(document.body.dataset.meta || "meta"));

  const langGroup = document.querySelector(".lang");
  if (langGroup) langGroup.setAttribute("aria-label", t("langLabel"));

  document.querySelectorAll(".lang button").forEach((button) => {
    const pressed = button.getAttribute("data-lang") === lang;
    button.setAttribute("aria-pressed", pressed ? "true" : "false");
  });
}

export function setLang(nextLang) {
  if (!SUPPORTED_LANGS.includes(nextLang) || nextLang === lang) return;

  lang = nextLang;

  try {
    localStorage.setItem("lang", lang);
  } catch (error) {
    /* ignore unavailable storage */
  }

  applyTranslations();
  listeners.forEach((listener) => listener(lang));
}

export function initI18n() {
  lang = detectLang();

  document.querySelectorAll(".lang button").forEach((button) => {
    button.addEventListener("click", () => setLang(button.getAttribute("data-lang")));
  });

  applyTranslations();
}
