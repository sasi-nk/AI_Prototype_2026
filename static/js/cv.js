const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Toast ----------
const toastEl = document.getElementById("toast");
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

// ---------- Dark mode (จำค่าไว้ในเบราว์เซอร์) ----------
const themeBtn = document.getElementById("theme-btn");
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.innerHTML = dark ? "&#9728;" : "&#9790;";
  try { localStorage.setItem("cv-dark", dark ? "1" : "0"); } catch (e) {}
}
try { setTheme(localStorage.getItem("cv-dark") === "1"); } catch (e) {}
themeBtn.addEventListener("click", () => setTheme(!document.body.classList.contains("dark")));

// ---------- Scroll progress bar ----------
const progress = document.getElementById("progress");
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
}, { passive: true });

// ---------- Typing effect ----------
const typed = document.getElementById("typed");
const roles = JSON.parse(typed.dataset.roles);
if (reduceMotion) {
  typed.textContent = roles[0];
} else {
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    c += del ? -1 : 1;
    typed.textContent = word.slice(0, c);
    let wait = del ? 40 : 90;
    if (!del && c === word.length) { del = true; wait = 1400; }
    else if (del && c === 0) { del = false; r = (r + 1) % roles.length; wait = 300; }
    setTimeout(tick, wait);
  })();
}

// ---------- Count-up stats ----------
document.querySelectorAll(".stat b").forEach((el) => {
  const target = +el.dataset.count;
  if (reduceMotion || target === 0) { el.textContent = target; return; }
  let n = 0;
  const step = setInterval(() => {
    el.textContent = ++n;
    if (n >= target) clearInterval(step);
  }, 120);
});

// ---------- Reveal sections + animate skill bars ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll(".fill").forEach((f) => (f.style.width = f.dataset.level + "%"));
    io.unobserve(en.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- Contact info ----------
const contactBox = document.getElementById("contact-box");
document.getElementById("contact-btn").addEventListener("click", () => {
  contactBox.hidden = !contactBox.hidden;
});
document.getElementById("copy-btn").addEventListener("click", async () => {
  const email = document.getElementById("email-text").textContent.trim();
  try { await navigator.clipboard.writeText(email); toast("Email copied"); }
  catch (e) { toast("Copy failed. Select the email and copy it manually."); }
});

// ---------- About: see more / less ----------
const aboutText = document.getElementById("about-text");
const aboutToggle = document.getElementById("about-toggle");
aboutToggle.addEventListener("click", () => {
  const clamped = aboutText.classList.toggle("clamped");
  aboutToggle.textContent = clamped ? "…see more" : "see less";
});

// ---------- Connect / Message / PDF ----------
const connectBtn = document.getElementById("connect-btn");
connectBtn.addEventListener("click", () => {
  const pending = connectBtn.classList.toggle("done");
  connectBtn.textContent = pending ? "Pending" : "Connect";
  toast(pending ? "Invitation sent" : "Invitation withdrawn");
});
document.getElementById("message-btn").addEventListener("click", () => {
  window.location.href = "mailto:" + document.getElementById("email-text").textContent.trim();
});
document.getElementById("print-btn").addEventListener("click", () => window.print());

// ---------- Endorse skills ----------
document.querySelectorAll(".endorse").forEach((btn) => {
  btn.addEventListener("click", () => {
    const on = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", on);
    btn.textContent = on ? "\u2713 Endorsed" : "+ Endorse";
    toast(on ? "Endorsed " + btn.dataset.name : "Endorsement removed");
  });
});
