"use strict";

const content = window.cardContent;
const byId = (id) => document.getElementById(id);
const gate = byId("gate");
const card = byId("card");
const form = byId("gate-form");
const code = byId("code");
const codeMessage = byId("code-message");
const intro = byId("intro");
const grid = byId("intro-grid");
const heart = byId("intro-heart");
const heartFill = byId("heart-fill");
const stroke = byId("heart-stroke");
const point = byId("heart-point");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let frame = 0;
let curtainTimer = 0;

document.querySelectorAll("[data-copy]").forEach((element) => {
  element.textContent = content[element.dataset.copy];
});

function setImage(element, { src, alt = "" }) {
  element.alt = alt;
  if (src) element.src = src;
}

function addPrints(target, photos) {
  const template = byId("print-template");
  for (const photo of photos) {
    const print = template.content.cloneNode(true);
    setImage(print.querySelector("img"), photo);
    print.querySelector("figcaption").textContent = photo.caption || "";
    const doodle = print.querySelector(".scribble");
    if (photo.doodle === "♡") doodle.classList.add("round-heart", "outline");
    else doodle.textContent = photo.doodle || "";
    target.append(print);
  }
}

for (const photo of content.collage) {
  const img = document.createElement("img");
  img.loading = "lazy";
  img.decoding = "async";
  setImage(img, photo);
  byId("collage").append(img);
}
addPrints(byId("series"), content.series);
setImage(byId("playlist-cover"), { src: content.playlist.cover });
setImage(byId("playlist-disc"), { src: content.playlist.cover });

const playlistLink = byId("playlist-link");
try {
  const url = new URL(content.playlist.url);
  if (url.protocol === "https:") {
    playlistLink.href = url.href;
    playlistLink.hidden = false;
    byId("playlist-placeholder").hidden = true;
    byId("playlist-note").hidden = true;
  }
} catch {
  // Пустая настройка оставляет видимым место для ссылки.
}

const video = byId("video");
const poster = byId("video-poster");
const play = byId("play");
const videoAction = byId("video-action");
const videoNote = byId("video-note");
const media = content.video;

function resetVideo() {
  video.pause();
  video.hidden = true;
  poster.hidden = false;
  videoAction.hidden = false;
  videoNote.textContent = media.src ? "" : media.missing;
}

function videoError() {
  if (video.hidden) return;
  resetVideo();
  videoNote.textContent = media.error;
  play.focus({ preventScroll: true });
}

videoNote.textContent = media.src ? "" : media.missing;
setImage(poster, { src: media.poster });
if (media.poster) video.poster = media.poster;
video.addEventListener("error", videoError);

play.addEventListener("click", async () => {
  if (!media.src) {
    videoNote.textContent = media.missingOnPlay;
    return;
  }

  video.hidden = false;
  poster.hidden = true;
  videoAction.hidden = true;
  videoNote.textContent = "";
  video.src = media.src;
  try {
    await video.play();
    if (!video.hidden && !card.hidden) video.focus({ preventScroll: true });
  } catch {
    videoError();
  }
});

const path = Array.from({ length: 541 }, (_, index) => {
  const t = index / 540 * Math.PI * 2;
  const x = 16 * Math.sin(t) ** 3;
  const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 2.45;
  return `${index === 0 ? "M" : "L"}${x.toFixed(3)},${y.toFixed(3)}`;
}).join(" ") + " Z";
stroke.setAttribute("d", path);
heartFill.setAttribute("d", path);

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

function ease(value) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

function beat(time, at, duration) {
  return Math.sin(Math.PI * clamp((time - at) / duration)) ** 2;
}

function finishIntro() {
  if (intro.hidden || intro.inert) return;
  cancelAnimationFrame(frame);
  clearTimeout(curtainTimer);
  intro.inert = true;
  card.hidden = false;
  document.body.classList.remove("intro-active");
  window.scrollTo(0, 0);
  byId("card-title").focus({ preventScroll: true });
  intro.classList.add("is-leaving");
  curtainTimer = window.setTimeout(() => { intro.hidden = true; }, motion.matches ? 0 : 550);
}

function startIntro() {
  gate.hidden = true;
  intro.hidden = false;
  intro.inert = false;
  intro.classList.remove("is-leaving");
  document.body.classList.add("intro-active");
  byId("intro-skip").focus({ preventScroll: true });

  const length = stroke.getTotalLength();
  stroke.style.strokeDasharray = length;
  stroke.style.strokeDashoffset = length;
  heartFill.style.opacity = 0;
  heart.style.transform = "none";
  point.style.opacity = 0;
  grid.style.opacity = 0;
  heart.style.opacity = 0;

  if (motion.matches) {
    heart.style.opacity = 1;
    stroke.style.strokeDashoffset = 0;
    curtainTimer = window.setTimeout(finishIntro, 240);
    return;
  }

  const compact = matchMedia("(max-width: 650px)").matches;
  const drawFor = compact ? 1820 : 2080;
  const drawingStarts = 280;
  const drawn = drawingStarts + drawFor;
  const dive = drawn + 1050;
  const end = dive + 890;
  let start;

  function render(now) {
    start ??= now;
    const time = now - start;
    const progress = ease((time - drawingStarts) / drawFor);
    const zoom = ease((time - dive) / 890);
    grid.style.opacity = ease(time / 330) * (1 - ease((time - drawn) / 420));
    heart.style.opacity = ease((time - drawingStarts) / 130);
    stroke.style.strokeDashoffset = length * (1 - progress);
    const tip = stroke.getPointAtLength(length * progress);
    point.setAttribute("cx", tip.x);
    point.setAttribute("cy", tip.y);
    point.style.opacity = progress < 1 ? 1 : 0;

    const pulse = .07 * beat(time, drawn + 390, 330) + .045 * beat(time, drawn + 750, 300);
    let scale = 1 + pulse;
    if (zoom > 0) {
      // The heart contains a centered 12×12 square within its 40×40 viewBox.
      const finalScale = Math.max(intro.clientWidth, intro.clientHeight) * 40 / (12 * heart.clientWidth) * 1.12;
      scale += zoom * (finalScale - 1);
    }
    heart.style.transform = `scale(${scale})`;
    heartFill.style.opacity = ease((time - dive + 50) / 520);
    if (time >= end) {
      finishIntro();
      return;
    }
    frame = requestAnimationFrame(render);
  }

  frame = requestAnimationFrame(render);
}

function clearCodeMessage() {
  code.removeAttribute("aria-invalid");
  codeMessage.textContent = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const entry = code.value.replace(/\s/g, "");
  if (entry !== content.code.replace(/\s/g, "")) {
    codeMessage.textContent = entry ? "Почти. Попробуй ещё раз." : "Введи наш пароль.";
    code.setAttribute("aria-invalid", "true");
    code.focus();
    code.select();
    return;
  }
  clearCodeMessage();
  form.reset();
  startIntro();
});

code.addEventListener("input", clearCodeMessage);
byId("intro-skip").addEventListener("click", finishIntro);
motion.addEventListener("change", (event) => {
  if (event.matches && !intro.hidden && !intro.inert) finishIntro();
});
const envelope = byId("open-letter");
const letterSlot = byId("letter-slot");
const closeLetter = byId("close-letter");
let letterFocusTimer;

for (const text of content.letterParagraphs) {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  byId("letter-paragraphs").append(paragraph);
}
function toggleLetter(open) {
  clearTimeout(letterFocusTimer);
  envelope.closest(".letter-section").classList.toggle("is-open", open);
  envelope.setAttribute("aria-expanded", String(open));
  envelope.tabIndex = open ? -1 : 0;
  letterSlot.inert = !open;
  letterFocusTimer = window.setTimeout(() => {
    if (document.activeElement === envelope || document.activeElement === document.body) {
      (open ? closeLetter : envelope).focus({ preventScroll: true });
    }
  }, motion.matches ? 0 : open ? 1120 : 680);
}

envelope.addEventListener("click", () => toggleLetter(envelope.getAttribute("aria-expanded") !== "true"));
closeLetter.addEventListener("click", () => toggleLetter(false));

// Включаем вход после подключения обработчиков и данных.
clearCodeMessage();
code.disabled = false;
form.querySelector('button[type="submit"]').disabled = false;
