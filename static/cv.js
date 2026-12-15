// ---------- helper: แจ้งเตือนเล็กๆ ด้านล่างจอ ----------
const toastEl = document.getElementById("toast");
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

// ---------- Contact info ----------
const contactBtn = document.getElementById("contact-btn");
const contactBox = document.getElementById("contact-box");
contactBtn.addEventListener("click", () => {
  contactBox.hidden = !contactBox.hidden;
});

document.getElementById("copy-btn").addEventListener("click", async () => {
  const email = document.getElementById("email-text").textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    toast("Email copied");
  } catch (e) {
    toast("Copy failed. Select the email and copy it manually.");
  }
});

// ---------- About: see more / see less ----------
const aboutText = document.getElementById("about-text");
const aboutToggle = document.getElementById("about-toggle");
aboutToggle.addEventListener("click", () => {
  const clamped = aboutText.classList.toggle("clamped");
  aboutToggle.textContent = clamped ? "…see more" : "see less";
});

// ---------- Connect / Message ----------
const connectBtn = document.getElementById("connect-btn");
connectBtn.addEventListener("click", () => {
  const pending = connectBtn.classList.toggle("done");
  connectBtn.textContent = pending ? "Pending" : "Connect";
  toast(pending ? "Invitation sent" : "Invitation withdrawn");
});

document.getElementById("message-btn").addEventListener("click", () => {
  const email = document.getElementById("email-text").textContent.trim();
  window.location.href = "mailto:" + email;
});

// ---------- Save as PDF (ใช้ print ของเบราว์เซอร์) ----------
document.getElementById("print-btn").addEventListener("click", () => window.print());

// ---------- Skills: endorse ----------
document.querySelectorAll(".skill").forEach((btn) => {
  const label = btn.textContent.trim();
  btn.addEventListener("click", () => {
    const on = btn.classList.toggle("endorsed");
    btn.textContent = on ? label + " \u00B7 1" : label;
    toast(on ? "Endorsed " + label : "Endorsement removed");
  });
});
