/* Site content is stored in content.en.json and content.kn.json. */
const SITE_CONFIG = { productionUrl: "" };
const supported = ["en", "kn"];
const page = location.pathname.endsWith("courses.html") ? "courses" : location.pathname.endsWith("contact.html") ? "contact" : "home";
const saved = localStorage.getItem("dic-language");
let currentLanguage = supported.includes(saved) ? saved : "en";
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const arrow = '<span aria-hidden="true">↗</span>';

async function loadContent(language) {
  const response = await fetch(`content.${language}.json`);
  if (!response.ok) throw new Error(`Could not load ${language} content`);
  return response.json();
}

function header(c) {
  const nav = c.nav;
  return `<header class="header"><a class="brand" href="index.html" aria-label="${escapeHtml(c.brand)} home"><span class="brand-mark" aria-hidden="true">D</span><span class="brand-name">${escapeHtml(c.brand)}</span></a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${escapeHtml(nav.menu)}"><span></span><span></span><span></span></button>
    <nav class="nav" id="site-nav" aria-label="${escapeHtml(nav.home)}"><a class="${page === "home" ? "active" : ""}" href="index.html">${escapeHtml(nav.home)}</a><a class="${page === "courses" ? "active" : ""}" href="courses.html">${escapeHtml(nav.courses)}</a><a class="${page === "contact" ? "active" : ""}" href="contact.html">${escapeHtml(nav.contact)}</a><button class="language-button" type="button" aria-label="${currentLanguage === "en" ? "Switch to Kannada" : "ಇಂಗ್ಲಿಷ್‌ಗೆ ಬದಲಿಸಿ"}">${escapeHtml(nav.switch)}</button><a class="nav-cta" href="contact.html">${escapeHtml(nav.enquire)} ${arrow}</a></nav></header>`;
}
function navBrand(c) { return c.brandSub; }
function footer(c) {
  return `<footer class="footer"><div class="footer-top"><a class="brand footer-brand" href="index.html"><span class="brand-mark" aria-hidden="true">D</span><span class="brand-name">${escapeHtml(c.brand)}</span></a><p>${escapeHtml(c.home.footerLine)}</p></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} ${escapeHtml(c.brand)}</span><div><a href="courses.html">${escapeHtml(c.nav.courses)}</a><a href="contact.html">${escapeHtml(c.nav.contact)}</a></div></div></footer>`;
}
function home(c) {
  const h = c.home;
  return `<main id="main"><section class="hero wrap"><div class="hero-copy"><p class="eyebrow"><span></span>${escapeHtml(h.eyebrow)}</p><h1>${escapeHtml(h.title).replace("\n", "<br>")}</h1><p class="lead">${escapeHtml(h.intro)}</p><div class="actions"><a class="button dark" href="courses.html">${escapeHtml(h.primary)} ${arrow}</a><a class="underlink" href="contact.html">${escapeHtml(h.secondary)} <span aria-hidden="true">↓</span></a></div><div class="location-chip"><span class="pin" aria-hidden="true">⌖</span><span>${escapeHtml(c.location)}</span></div></div><section class="hero-carousel" aria-roledescription="carousel" aria-label="${escapeHtml(h.carouselLabel)}"><div class="carousel-frame">${h.carouselImages.map((slide, index) => `<figure class="carousel-slide" role="group" aria-roledescription="slide" aria-label="${index + 1} ${escapeHtml(h.slideCounter.split(" ")[0])}" ${index === 0 ? "" : "hidden"} aria-hidden="${index === 0 ? "false" : "true"}"><img class="carousel-image ${slide.fit === "contain" ? "contain" : ""}" src="${escapeHtml(slide.src)}" alt="${escapeHtml(slide.alt)}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}><figcaption>${escapeHtml(slide.caption)}</figcaption></figure>`).join("")}</div><div class="carousel-controls"><button class="carousel-prev" type="button" aria-label="${escapeHtml(h.previousImage)}">‹</button><p class="carousel-status" aria-live="polite" aria-atomic="true">${escapeHtml(h.slideCounter.replace("{current}", "1").replace("{total}", String(h.carouselImages.length)))}</p><button class="carousel-next" type="button" aria-label="${escapeHtml(h.nextImage)}">›</button></div></section></section>
  <section class="intro wrap"><p class="eyebrow"><span></span>${escapeHtml(h.aboutLabel)}</p><div class="intro-grid"><h2>${escapeHtml(h.aboutTitle)}</h2><p>${escapeHtml(h.about)}</p></div></section>
  <section class="highlights"><div class="wrap"><p class="eyebrow"><span></span>${escapeHtml(h.highLabel)}</p><h2>${escapeHtml(h.highTitle)}</h2><div class="highlight-grid">${h.highlights.map((item, index) => `<article class="highlight"><span class="count">0${index + 1}</span><div class="spark" aria-hidden="true">${["✳", "↗", "◌"][index]}</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>`).join("")}</div></div></section>
  <section class="course-preview wrap"><div><p class="eyebrow"><span></span>${escapeHtml(h.previewLabel)}</p><h2>${escapeHtml(h.previewTitle)}</h2><p>${escapeHtml(h.previewText)}</p><a class="button outline" href="courses.html">${escapeHtml(h.previewCta)} ${arrow}</a></div><div class="preview-note"><span aria-hidden="true">✳</span><p>${escapeHtml(h.previewNote)}</p></div></section>
  <section class="final-cta"><div class="wrap"><p class="eyebrow"><span></span>${escapeHtml(c.contact.eyebrow)}</p><h2>${escapeHtml(h.ctaTitle)}</h2><p>${escapeHtml(h.ctaText)}</p><a class="button light" href="contact.html">${escapeHtml(h.cta)} ${arrow}</a></div></section></main>`;
}
function courses(c) {
  const d = c.courses;
  return `<main id="main"><section class="page-intro wrap"><p class="eyebrow"><span></span>${escapeHtml(d.eyebrow)}</p><h1>${escapeHtml(d.title)}</h1><p class="lead">${escapeHtml(d.intro)}</p></section><section class="course-list wrap">${d.items.map((item, i) => `<article class="course-card"><div class="course-top"><span>${String(i + 1).padStart(2, "0")}</span><span class="sample-tag">${escapeHtml(item.category)}</span></div><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p>${item.topics ? `<ul class="course-topics">${item.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join("")}</ul>` : ""}<dl class="course-meta"><div><dt>${escapeHtml(d.duration)}</dt><dd>${escapeHtml(item.duration)}</dd></div><div><dt>${escapeHtml(d.eligibility)}</dt><dd>${escapeHtml(item.eligibility)}</dd></div></dl><a class="underlink" href="contact.html">${escapeHtml(d.ask)} ${arrow}</a></article>`).join("")}</section><section class="course-help wrap"><p>${escapeHtml(d.help)}</p><a class="button dark" href="contact.html">${escapeHtml(c.nav.contact)} ${arrow}</a></section></main>`;
}
function contact(c) {
  const d = c.contact;
  return `<main id="main"><section class="page-intro wrap"><p class="eyebrow"><span></span>${escapeHtml(d.eyebrow)}</p><h1>${escapeHtml(d.title)}</h1><p class="lead">${escapeHtml(d.intro)}</p></section><section class="contact-layout contact-details-only wrap"><div class="contact-info"><h2>${escapeHtml(c.nav.contact)}</h2><div class="detail"><b>${escapeHtml(d.personLabel)}</b><span>${escapeHtml(d.person)}</span></div><div class="detail"><b>${escapeHtml(d.phoneLabel)}</b><div class="phone-list">${d.phones.map((phone) => `<a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a>`).join("")}</div></div><div class="detail"><b>${escapeHtml(d.emailLabel)}</b><span>${escapeHtml(d.emailValue)}</span></div><div class="detail"><b>${escapeHtml(d.addressLabel)}</b><span>${escapeHtml(d.address)}</span></div><div class="detail"><b>${escapeHtml(d.instagramLabel)}</b><a href="${escapeHtml(d.instagramUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(d.instagramProfile)} ↗</a></div></div></section>
  <section class="qr-block wrap"><div><p class="eyebrow"><span></span>${escapeHtml(d.qrTitle)}</p><p>${escapeHtml(d.qrText)}</p></div><span class="qr-pending">${escapeHtml(d.qrPending)}</span></section></main>`;
}
function wireInteractions(c) {
  const languageButton = document.querySelector(".language-button");
  languageButton.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "kn" : "en";
    localStorage.setItem("dic-language", currentLanguage);
    render();
  });
  const menu = document.querySelector(".menu-button");
  const nav = document.querySelector(".nav");
  menu.addEventListener("click", () => {
    const expanded = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!expanded));
    menu.setAttribute("aria-label", expanded ? c.nav.menu : c.nav.close);
    nav.classList.toggle("open", !expanded);
  });
  document.querySelectorAll(".nav a").forEach((link) => link.addEventListener("click", () => {
    localStorage.setItem("dic-language", currentLanguage);
  }));
  const carousel = document.querySelector(".hero-carousel");
  if (carousel) {
    const slides = [...carousel.querySelectorAll(".carousel-slide")];
    const status = carousel.querySelector(".carousel-status");
    const frame = carousel.querySelector(".carousel-frame");
    const track = document.createElement("div");
    track.className = "carousel-track";
    slides.forEach((slide) => {
      slide.hidden = false;
      track.append(slide);
    });
    frame.append(track);
    const hero = carousel.closest(".hero");
    const heroCopy = hero?.querySelector(".hero-copy");
    hero?.classList.add("hero-full");
    const siteHeader = document.querySelector(".header");
    if (siteHeader) hero?.style.setProperty("--site-header-height", `${siteHeader.offsetHeight}px`);
    slides.forEach((slide) => {
      const image = slide.querySelector(".carousel-image");
      if (image) {
        image.loading = "eager";
        const backdrop = document.createElement("div");
        backdrop.className = "carousel-backdrop";
        backdrop.setAttribute("aria-hidden", "true");
        backdrop.style.backgroundImage = `url("${image.src}")`;
        slide.prepend(backdrop);
      }
    });
    const pagination = document.createElement("div");
    pagination.className = "carousel-pagination";
    pagination.setAttribute("role", "group");
    pagination.setAttribute("aria-label", c.home.carouselLabel);
    const indicators = slides.map((_, index) => {
      const button = document.createElement("button");
      button.className = "carousel-indicator";
      button.type = "button";
      button.textContent = "";
      button.setAttribute("aria-label", c.home.slideLabel.replace("{number}", String(index + 1)));
      button.addEventListener("click", () => {
        showSlide(index);
      });
      pagination.append(button);
      return button;
    });
    carousel.append(pagination);
    let current = 0;
    let timer = null;
    const updateMobileFrameAspect = () => {
      if (!window.matchMedia("(max-width: 600px)").matches) {
        frame.style.removeProperty("--mobile-slide-ratio");
        return;
      }
      const image = slides[current]?.querySelector(".carousel-image");
      if (image?.naturalWidth && image?.naturalHeight) {
        frame.style.setProperty("--mobile-slide-ratio", `${image.naturalWidth} / ${image.naturalHeight}`);
      }
    };
    slides.forEach((slide) => slide.querySelector(".carousel-image")?.addEventListener("load", updateMobileFrameAspect));
    window.addEventListener("resize", updateMobileFrameAspect);
    const startTimer = () => {
      clearInterval(timer);
      timer = setInterval(() => showSlide(current + 1), 4500);
    };
    const showSlide = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === current;
        slide.hidden = false;
        slide.setAttribute("aria-hidden", String(!active));
        slide.setAttribute("aria-label", c.home.slideCounter.replace("{current}", String(slideIndex + 1)).replace("{total}", String(slides.length)));
        indicators[slideIndex].setAttribute("aria-current", String(active));
      });
      track.style.transform = `translateX(-${current * 100}%)`;
      updateMobileFrameAspect();
      if (heroCopy) heroCopy.hidden = current === 0;
      status.textContent = c.home.slideCounter.replace("{current}", String(current + 1)).replace("{total}", String(slides.length));
    };
    showSlide(0);
    startTimer();
  }
}
async function render() {
  const c = await loadContent(currentLanguage);
  document.documentElement.lang = currentLanguage;
  const titleMap = { home: currentLanguage === "en" ? "Home" : "ಮುಖಪುಟ", courses: c.nav.courses, contact: c.nav.contact };
  document.title = `${titleMap[page]} | ${c.brand}`;
  const content = page === "courses" ? courses(c) : page === "contact" ? contact(c) : home(c);
  document.getElementById("site").innerHTML = `${header(c)}${content}${footer(c)}`;
  if (page === "contact") {
    const emailRow = [...document.querySelectorAll(".contact-info .detail")].find((row) => row.querySelector("b")?.textContent === c.contact.emailLabel);
    const emailText = emailRow?.querySelector("span");
    if (emailText && c.contact.emailValue !== "Not provided" && c.contact.emailValue !== "ಒದಗಿಸಿಲ್ಲ") {
      const emailLink = document.createElement("a");
      emailLink.href = `mailto:${c.contact.emailValue}`;
      emailLink.textContent = c.contact.emailValue;
      emailText.replaceWith(emailLink);
    }
    const phoneRow = document.querySelector(".phone-list")?.closest(".detail");
    if (phoneRow) {
      const whatsappRow = document.createElement("div");
      whatsappRow.className = "detail";
      whatsappRow.innerHTML = `<b>${escapeHtml(c.contact.whatsappLabel)}</b><a href="${escapeHtml(c.contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.contact.whatsappNumber)} — ${escapeHtml(c.contact.whatsappAction)} ↗</a>`;
      phoneRow.insertAdjacentElement("afterend", whatsappRow);
    }
  }
  wireInteractions(c);
}
render().catch((error) => {
  document.getElementById("site").innerHTML = `<main class="load-error"><h1>Site content could not be loaded.</h1><p>Open this folder through a local web server as described in README.md.</p><p>${escapeHtml(error.message)}</p></main>`;
});
