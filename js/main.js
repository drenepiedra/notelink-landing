/**
 * Entry point: wires the independent modules together.
 */

import { initI18n, onLangChange } from "./i18n.js";
import { initTheme } from "./theme.js";
import { initNote } from "./note.js";
import { initDownloads } from "./downloads.js";
import { initBlog, renderBlog } from "./blog.js";

initI18n();
initTheme();
initDownloads();
initNote();
initBlog();

onLangChange(renderBlog);
