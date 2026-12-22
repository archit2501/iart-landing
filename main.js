(function () {
  "use strict";

  var WORK = {
    phd: {
      phrase: "a PhD thesis",
      cloth: "#6E1423",
      headline: "We help you get from a topic to a bound thesis.",
      example: "e.g. Soil moisture forecasting for small farms",
      need: "e.g. Chapter 4 statistics, by March",
    },
    masters: {
      phrase: "a Master's thesis",
      cloth: "#1E2F5E",
      headline: "We help you get from a blank page to a bound thesis.",
      example: "e.g. Heat loss through hostel roofs",
      need: "e.g. Choosing a method, by next week",
    },
    research: {
      phrase: "a research paper",
      cloth: "#484C4A",
      headline: "We help you get from raw results to a finished paper.",
      example: "e.g. Battery ageing in electric rickshaws",
      need: "e.g. Replying to reviewers, by the 15th",
    },
    review: {
      phrase: "a review paper",
      cloth: "#14493A",
      headline: "We help you get from a pile of papers to a clear review.",
      example: "e.g. Low-cost sensors for water quality",
      need: "e.g. Search strategy and screening, by May",
    },
    website: {
      phrase: "a website",
      cloth: "#000000",
      headline: "We help you get from an idea to a working website.",
      example: "e.g. A site for our department conference",
      need: "e.g. Five pages, live by February",
    },
  };

  var raw = window.SITE_CONTACT || {};
  var contact = {
    whatsapp: String(raw.whatsapp || "").replace(/\D/g, ""),
    email: String(raw.email || "").trim(),
    phone: String(raw.phone || "").trim(),
  };
  var configured = Boolean(contact.whatsapp || contact.email);

  var form = document.getElementById("enquiry");
  var result = document.getElementById("result");
  var topicLabel = document.getElementById("topic-label");
  var orgLabel = document.getElementById("org-label");

  /* The page takes the binding colour of the chosen work. */
  function applyWork(work) {
    var isWebsite = work === "website";
    document.documentElement.dataset.work = work;
    document.getElementById("headline").textContent = WORK[work].headline;
    form.elements.topic.placeholder = WORK[work].example;
    form.elements.need.placeholder = WORK[work].need;
    document.querySelector('meta[name="theme-color"]').content = WORK[work].cloth;
    topicLabel.textContent = isWebsite ? "What the website is for" : "Topic or working title";
    orgLabel.textContent = isWebsite ? "Organisation (optional)" : "University (optional)";
  }

  form.addEventListener("change", function (event) {
    if (event.target.name === "work") applyWork(event.target.value);
  });
  /* A shared link can open on one service, for example index.html?for=website */
  var asked = new URLSearchParams(window.location.search).get("for");
  if (Object.hasOwn(WORK, asked)) form.elements.work.value = asked;
  /* Browsers can also restore an earlier choice on reload. */
  applyWork(form.elements.work.value);

  document.querySelectorAll("[data-pick]").forEach(function (link) {
    link.addEventListener("click", function () {
      form.elements.work.value = link.dataset.pick;
      applyWork(link.dataset.pick);
      form.elements.topic.focus({ preventScroll: true });
    });
  });

  function value(name) {
    return form.elements[name].value.trim();
  }

  function check(name) {
    var field = form.elements[name];
    var ok = value(name) !== "";
    document.getElementById(name + "-error").hidden = ok;
    if (ok) field.removeAttribute("aria-invalid");
    else field.setAttribute("aria-invalid", "true");
    return ok;
  }

  ["topic", "name"].forEach(function (name) {
    form.elements[name].addEventListener("input", function () {
      if (form.elements[name].hasAttribute("aria-invalid")) check(name);
    });
  });

  function buildMessage() {
    var isWebsite = value("work") === "website";
    var lines = [
      "Hello, I would like help with " + WORK[form.elements.work.value].phrase + ".",
      "",
      (isWebsite ? "Purpose: " : "Topic: ") + value("topic"),
      "Name: " + value("name"),
    ];
    if (value("org")) lines.push((isWebsite ? "Organisation: " : "University: ") + value("org"));
    if (value("need")) lines.push("What I need: " + value("need"));
    return lines.join("\n");
  }

  function showResult(text, message) {
    var note = document.createElement("p");
    note.textContent = text;
    var copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "Copy the message";
    copy.addEventListener("click", function () {
      navigator.clipboard.writeText(message).then(
        function () { copy.textContent = "Message copied"; },
        function () { copy.textContent = "Copying is blocked in this browser"; }
      );
    });
    result.replaceChildren(note, copy);
  }

  function open(url, newTab) {
    var link = document.createElement("a");
    link.href = url;
    if (newTab) {
      link.target = "_blank";
      link.rel = "noopener";
    }
    link.click();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var topicOk = check("topic");
    var nameOk = check("name");
    if (!topicOk || !nameOk) {
      result.replaceChildren();
      form.elements[topicOk ? "name" : "topic"].focus();
      return;
    }

    var message = buildMessage();
    var fallback = contact.whatsapp ? "whatsapp" : "email";
    var channel = (event.submitter && event.submitter.dataset.channel) || fallback;

    if (!contact[channel]) {
      showResult("This site has no " + (channel === "email" ? "email address" : "WhatsApp number") + " yet. The owner can add one in config.js.", message);
      return;
    }
    if (channel === "whatsapp") {
      open("https://wa.me/" + contact.whatsapp + "?text=" + encodeURIComponent(message), true);
      showResult("WhatsApp should now be open with your message. Press send there to reach us.", message);
    } else {
      var subject = "Enquiry about " + WORK[form.elements.work.value].phrase;
      open("mailto:" + contact.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message.replace(/\n/g, "\r\n")), false);
      showResult("Your email app should now be open with your message. Press send there to reach us at " + contact.email + ".", message);
    }
  });

  /* Once one channel is set, hide the one that is not. */
  if (configured) {
    form.querySelectorAll("[data-channel]").forEach(function (button) {
      button.hidden = !contact[button.dataset.channel];
    });
    if (!contact.whatsapp) form.querySelector('[data-channel="email"]').classList.remove("button-quiet");
  }

  function addContact(text, href) {
    document.querySelectorAll(".contacts").forEach(function (list) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = href;
      link.textContent = text;
      item.append(link);
      list.append(item);
    });
    document.getElementById("direct").hidden = false;
  }
  if (contact.whatsapp) addContact("WhatsApp us", "https://wa.me/" + contact.whatsapp);
  if (contact.phone) addContact(contact.phone, "tel:" + contact.phone.replace(/[^\d+]/g, ""));
  if (contact.email) addContact(contact.email, "mailto:" + contact.email);

  /* People and past work. A section appears once its list in config.js has an entry. */
  function fillProof(id, entries) {
    var section = document.getElementById(id);
    (entries || []).forEach(function (entry) {
      if (!entry.title) return;
      var item = document.createElement("li");
      var heading = document.createElement("h3");
      if (/^https?:\/\//.test(entry.link || "")) {
        var link = document.createElement("a");
        link.href = entry.link;
        link.textContent = entry.title;
        heading.append(link);
      } else {
        heading.textContent = entry.title;
      }
      var detail = document.createElement("p");
      detail.textContent = entry.detail || "";
      item.append(heading, detail);
      section.querySelector("ul").append(item);
      section.hidden = false;
    });
  }
  /* Reviews: the reviewer's own words and who said them. */
  (window.SITE_REVIEWS || []).forEach(function (review) {
    if (!review.quote || !review.who) return;
    var section = document.getElementById("reviews");
    var item = document.createElement("li");
    var quote = document.createElement("blockquote");
    quote.textContent = "\u201C" + review.quote + "\u201D";
    var who = document.createElement("p");
    who.textContent = review.who;
    item.append(quote, who);
    section.querySelector("ul").append(item);
    section.hidden = false;
  });
  fillProof("people", window.SITE_PEOPLE);
  fillProof("work", window.SITE_WORK);

  /* Offer a way back to the form once it has scrolled away, but not over the footer. */
  var floating = document.getElementById("float-contact");
  var footer = document.querySelector("footer");
  function placeFloating() {
    floating.hidden =
      form.getBoundingClientRect().bottom > 0 ||
      footer.getBoundingClientRect().top < window.innerHeight;
  }
  var watcher = new IntersectionObserver(placeFloating);
  watcher.observe(form);
  watcher.observe(footer);
})();
