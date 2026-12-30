/* The enquiry form: choosing a service, checking the fields, writing the message. */
import { WORKS } from "./works.js";

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const raw = window.SITE_CONTACT || {};
export const contact = {
  whatsapp: String(raw.whatsapp || "").replace(/\D/g, ""),
  email: String(raw.email || "").trim(),
  phone: String(raw.phone || "").trim(),
};

const form = $("#form"), starter = $("#starter"), result = $("#result");
const f = form.elements;
const listeners = { work: [], cover: [], sent: [] };
const emit = (type, value) => listeners[type].forEach((fn) => fn(value));
export const on = (type, fn) => listeners[type].push(fn);

const value = (name) => f[name].value.trim();
export const state = {
  get work() { return f.work.value; },
  get cover() { const w = WORKS[f.work.value]; return { title: value("topic") || w.coverTitle, name: value("name") || "Your name", line: w.coverLine }; },
};

export function applyWork(work, first = false) {
  const w = WORKS[work], site = work === "website";
  f.work.value = work; starter.elements.start.value = work;
  document.documentElement.dataset.work = work;
  $('meta[name="theme-color"]').content = w.set;
  f.topic.placeholder = w.example; f.need.placeholder = w.need;
  $("#start-topic").placeholder = w.example;
  $("#topic-label").textContent = site ? "What the website is for" : "Topic or working title";
  $("#start-label").textContent = site ? "Say what it is for and it goes on the cover" : "Type your topic and it goes on the cover";
  $("#org-label").textContent = site ? "Organisation (optional)" : "University (optional)";
  /* the pictures that stand in for the 3D volume match its cloth */
  $$(".poster").forEach((img) => { img.src = `assets/volume/${img.classList.contains("poster-open") ? "open" : "closed"}-${work}.webp`; });
  if (first) $("#headline").textContent = w.headline;
  else emit("work", work);
}

form.addEventListener("change", (e) => e.target.name === "work" && applyWork(e.target.value));
starter.addEventListener("change", (e) => e.target.name === "start" && applyWork(e.target.value));
$("#start-topic").addEventListener("input", (e) => { f.topic.value = e.target.value; emit("cover", "topic"); });
f.topic.addEventListener("input", () => { $("#start-topic").value = f.topic.value.slice(0, 120); emit("cover", "topic"); });
f.name.addEventListener("input", () => emit("cover", "name"));

function check(name) {
  const ok = value(name) !== "";
  $(`#${name}-error`).hidden = ok;
  if (ok) f[name].removeAttribute("aria-invalid"); else f[name].setAttribute("aria-invalid", "true");
  return ok;
}
["topic", "name"].forEach((n) => f[n].addEventListener("input", () => f[n].hasAttribute("aria-invalid") && check(n)));

function buildMessage() {
  const site = value("work") === "website";
  const lines = [`Hello, I would like help with ${WORKS[f.work.value].phrase}.`, "", (site ? "Purpose: " : "Topic: ") + value("topic"), "Name: " + value("name")];
  if (value("org")) lines.push((site ? "Organisation: " : "University: ") + value("org"));
  if (value("need")) lines.push("What I need: " + value("need"));
  return lines.join("\n");
}
function showResult(text, message) {
  const note = document.createElement("p"), copy = document.createElement("button");
  note.textContent = text; copy.type = "button"; copy.textContent = "Copy the message";
  copy.addEventListener("click", () => navigator.clipboard.writeText(message).then(
    () => { copy.textContent = "Message copied"; }, () => { copy.textContent = "Copying is blocked in this browser"; }));
  result.replaceChildren(note, copy);
}
function open(url, newTab) {
  const link = document.createElement("a");
  link.href = url;
  if (newTab) { link.target = "_blank"; link.rel = "noopener"; }
  link.click();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const topicOk = check("topic"), nameOk = check("name");
  if (!topicOk || !nameOk) { result.replaceChildren(); f[topicOk ? "name" : "topic"].focus(); return; }
  const message = buildMessage();
  const channel = (event.submitter && event.submitter.dataset.channel) || (contact.whatsapp ? "whatsapp" : "email");
  if (!contact[channel]) {
    showResult(`This site has no ${channel === "email" ? "email address" : "WhatsApp number"} yet. The owner can add one in config.js.`, message);
    return;
  }
  if (channel === "whatsapp") {
    open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`, true);
    showResult("WhatsApp should now be open with your message. Press send there to reach us.", message);
  } else {
    const subject = `Enquiry about ${WORKS[f.work.value].phrase}`;
    open(`mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.replace(/\n/g, "\r\n"))}`, false);
    showResult(`Your email app should now be open with your message. Press send there to reach us at ${contact.email}.`, message);
  }
  emit("sent");
});

/* Once one channel is set, hide the one that is not. */
if (contact.whatsapp || contact.email) $$("[data-channel]", form).forEach((b) => { b.hidden = !contact[b.dataset.channel]; });

function addContact(text, href) {
  $$(".contacts").forEach((list) => {
    const item = document.createElement("li"), link = document.createElement("a");
    link.href = href; link.textContent = text; item.append(link); list.append(item);
  });
}
if (contact.whatsapp) addContact("WhatsApp us", "https://wa.me/" + contact.whatsapp);
if (contact.phone) addContact(contact.phone, "tel:" + contact.phone.replace(/[^\d+]/g, ""));
if (contact.email) addContact(contact.email, "mailto:" + contact.email);

/* Reviews, people and past work come from config.js. A section shows once its list has an entry. */
(window.SITE_REVIEWS || []).forEach((review) => {
  if (!review.quote || !review.who) return;
  const item = document.createElement("li"), quote = document.createElement("blockquote"), who = document.createElement("p");
  quote.textContent = `\u201C${review.quote}\u201D`; 
  /* "Law thesis, 4 stars on Google" goes on two lines: what it was, then where it was said. */
  const cut = review.who.lastIndexOf(", ");
  who.textContent = cut > 0 ? review.who.slice(0, cut) : review.who;
  if (cut > 0) { const source = document.createElement("span"); source.textContent = review.who.slice(cut + 2); who.append(source); }
  item.append(quote, who); $("#reviews ul").append(item); $("#reviews").hidden = false;
});
for (const [id, entries] of [["people", window.SITE_PEOPLE], ["work", window.SITE_WORK]]) {
  (entries || []).forEach((entry) => {
    if (!entry.title) return;
    const item = document.createElement("li"), heading = document.createElement("h3"), detail = document.createElement("p");
    if (/^https?:\/\//.test(entry.link || "")) {
      const link = document.createElement("a"); link.href = entry.link; link.textContent = entry.title; heading.append(link);
    } else heading.textContent = entry.title;
    detail.textContent = entry.detail || "";
    item.append(heading, detail); $(`#${id} ul`).append(item); $(`#${id}`).hidden = false;
  });
}

/* A shared link can open on one service, for example index.html?for=website */
const asked = new URLSearchParams(window.location.search).get("for");
applyWork(Object.hasOwn(WORKS, asked) ? asked : f.work.value, true);
