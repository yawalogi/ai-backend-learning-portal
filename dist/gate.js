(() => {
  const STORAGE_KEY = "ai-backend-portal-access-v1";
  const EXPECTED =
    "c2db2321552ef5e4393cab3e8aeec6afe4c4182cfb5da7489d8ccc5db8130c3c";

  const unlocked = () => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  };

  async function sha256Hex(text) {
    const data = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(digest)]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function notifyReady() {
    document.dispatchEvent(new CustomEvent("portal:ready"));
  }

  function unlock() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch (_) {}
    document.documentElement.classList.remove("portal-locked");
    const gate = document.getElementById("access-gate");
    if (gate) gate.remove();
    ensureLeaveButton();
    notifyReady();
  }

  function leave() {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
    location.hash = "";
    location.reload();
  }

  function ensureLeaveButton() {
    if (document.getElementById("portal-leave")) return;
    const btn = document.createElement("button");
    btn.id = "portal-leave";
    btn.type = "button";
    btn.textContent = "退室する";
    btn.addEventListener("click", leave);
    const footer = document.querySelector("#portal-actions") || document.querySelector("footer");
    if (footer) footer.appendChild(btn);
    else document.body.appendChild(btn);
  }

  function renderGate() {
    document.documentElement.classList.add("portal-locked");
    if (document.getElementById("access-gate")) return;

    const gate = document.createElement("div");
    gate.id = "access-gate";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.setAttribute("aria-labelledby", "access-gate-title");
    gate.innerHTML =
      '<div class="access-gate-card">' +
      '<p class="access-gate-eyebrow">受講者のための学びの拠点</p>' +
      '<h1 id="access-gate-title">学習ポータル</h1>' +
      "<p>AIと一緒に、仕事を前へ。</p>" +
      '<form id="access-gate-form" novalidate>' +
      '<label for="access-password">パスワード</label>' +
      '<input id="access-password" name="password" type="password" autocomplete="current-password" required autofocus>' +
      '<button type="submit">入室する</button>' +
      '<p id="access-gate-error" class="access-gate-error" role="alert" aria-live="assertive" hidden>パスワードが違います</p>' +
      "</form></div>";
    document.body.prepend(gate);

    const form = document.getElementById("access-gate-form");
    const input = document.getElementById("access-password");
    const error = document.getElementById("access-gate-error");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      error.hidden = true;
      try {
        const hash = await sha256Hex(input.value);
        if (hash === EXPECTED) {
          unlock();
          return;
        }
        error.textContent = "パスワードが違います";
      } catch (_) {
        error.textContent =
          "この環境では認証できません。HTTPSで開いてください。";
      }
      error.hidden = false;
      input.select();
    });
  }

  if (unlocked()) {
    document.documentElement.classList.remove("portal-locked");
    if (document.body) {
      ensureLeaveButton();
      notifyReady();
    } else {
      document.addEventListener(
        "DOMContentLoaded",
        () => {
          ensureLeaveButton();
          notifyReady();
        },
        { once: true }
      );
    }
    return;
  }

  document.documentElement.classList.add("portal-locked");
  if (document.body) renderGate();
  else document.addEventListener("DOMContentLoaded", renderGate, { once: true });
})();
