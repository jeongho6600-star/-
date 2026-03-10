const form = document.getElementById("chance-form");
const themeToggleBtn = document.getElementById("theme-toggle");
const name1Input = document.getElementById("name1");
const name2Input = document.getElementById("name2");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");
const pairTextEl = document.getElementById("pair-text");
const percentTextEl = document.getElementById("percent-text");
const messageTextEl = document.getElementById("message-text");
const THEME_KEY = "inyeon-theme";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggleBtn.textContent = theme === "dark" ? "라이트모드" : "다크모드";
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
    return;
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(prefersDark ? "dark" : "light");
}

function randomChance() {
  return Math.floor(Math.random() * 101);
}

function messageByChance(chance) {
  if (chance >= 90) return "운명급 인연이에요. 바로 연락하세요!";
  if (chance >= 70) return "꽤 좋은 흐름이에요. 잘 맞을 가능성이 높아요.";
  if (chance >= 40) return "천천히 알아가면 의외로 잘 맞을 수 있어요.";
  if (chance >= 20) return "노력이 필요하지만 가능성은 있어요.";
  return "아직은 낮지만, 인연은 언제든 바뀔 수 있어요.";
}

themeToggleBtn.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  localStorage.setItem(THEME_KEY, nextTheme);
  applyTheme(nextTheme);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name1 = name1Input.value.trim();
  const name2 = name2Input.value.trim();

  errorEl.textContent = "";

  if (!name1 || !name2) {
    resultEl.hidden = true;
    errorEl.textContent = "두 이름을 모두 입력해 주세요.";
    return;
  }

  if (name1 === name2) {
    resultEl.hidden = true;
    errorEl.textContent = "서로 다른 두 이름을 입력해 주세요.";
    return;
  }

  const chance = randomChance();
  pairTextEl.textContent = `${name1} ❤ ${name2}`;
  percentTextEl.textContent = `${chance}%`;
  messageTextEl.textContent = messageByChance(chance);
  resultEl.hidden = false;
});

initTheme();
