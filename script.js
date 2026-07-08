const startBtn = document.getElementById("startBtn");
const wand = document.getElementById("wand");
const speechBubble = document.getElementById("speechBubble");
const numbersRow = document.getElementById("numbersRow");
const fireworkLayer = document.getElementById("fireworkLayer");
const iconOrbit = document.getElementById("iconOrbit");
const teacher = document.getElementById("teacher");

const READINGS = [
  "일 일은 일",
  "일 이는 이",
  "일 삼은 삼",
  "일 사는 사",
  "일 오는 오",
  "일 육은 육",
  "일 칠은 칠",
  "일 팔은 팔",
  "일 구는 구",
];

const ICONS = ["🍎", "⭐", "💖"];
const SPARK_COLORS = ["#ff6f91", "#ffd93d", "#84fab0", "#8fd3f4", "#a18cd1", "#ff9a3d"];
const STEP_DELAY = 1700;

function say(text) {
  speechBubble.textContent = text;
  speechBubble.classList.remove("pulse");
  void speechBubble.offsetWidth;
  speechBubble.classList.add("pulse");
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ko-KR";
  utter.pitch = 1.4;
  utter.rate = 0.95;
  const voices = window.speechSynthesis.getVoices();
  const koVoice = voices.find((v) => v.lang && v.lang.startsWith("ko"));
  if (koVoice) utter.voice = koVoice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

function waveWand() {
  wand.classList.remove("waving");
  void wand.offsetWidth;
  wand.classList.add("waving");
}

function burstFireworks() {
  const rect = fireworkLayer.getBoundingClientRect();
  const originX = rect.width / 2;
  for (let i = 0; i < 16; i++) {
    const spark = document.createElement("div");
    spark.className = "spark";
    const angle = (Math.PI * 2 * i) / 16;
    const distance = 40 + Math.random() * 30;
    spark.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    spark.style.setProperty("--dy", `${Math.sin(angle) * distance - 10}px`);
    spark.style.left = `${originX}px`;
    spark.style.top = "20px";
    spark.style.background = SPARK_COLORS[i % SPARK_COLORS.length];
    fireworkLayer.appendChild(spark);
    spark.addEventListener("animationend", () => spark.remove());
  }
}

function spawnIcon(index) {
  const icon = document.createElement("div");
  icon.className = "floaty-icon";
  icon.textContent = ICONS[index % ICONS.length];
  const angle = Math.random() * Math.PI * 2;
  const radius = 70 + Math.random() * 30;
  const cx = iconOrbit.clientWidth / 2 + Math.cos(angle) * radius;
  const cy = iconOrbit.clientHeight / 2 + Math.sin(angle) * radius * 0.6;
  icon.style.left = `${cx}px`;
  icon.style.top = `${cy}px`;
  iconOrbit.appendChild(icon);
  icon.addEventListener("animationend", () => icon.remove());
}

function addNumberChip(i) {
  const chip = document.createElement("div");
  chip.className = "num-chip";
  chip.textContent = `1 x ${i} = ${i}`;
  numbersRow.appendChild(chip);
  return chip;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function playSequence() {
  startBtn.disabled = true;
  startBtn.textContent = "여행 중...";
  numbersRow.innerHTML = "";

  say("구구단 여행을 떠나볼까요?");
  speak("구구단 여행을 떠나볼까요?");
  await wait(1200);

  for (let i = 1; i <= 9; i++) {
    waveWand();
    burstFireworks();
    spawnIcon(i - 1);
    addNumberChip(i);
    const reading = READINGS[i - 1];
    say(`${reading}!`);
    speak(`${reading}!`);
    await wait(STEP_DELAY);
  }

  await wait(300);
  document.querySelectorAll(".num-chip").forEach((chip) => chip.classList.add("grand-glow"));
  teacher.classList.add("celebrate");
  say("참 잘했어요! 👍");
  speak("참 잘했어요!");
  burstFireworks();
  burstFireworks();

  await wait(2200);

  say("다시 한번 빠르게 복습해볼까요?");
  speak("다시 한번 빠르게 복습해볼까요?");
  await wait(1200);

  for (let i = 1; i <= 9; i++) {
    say(`1 x ${i} = ${i}`);
    waveWand();
    await wait(350);
  }

  say("참 잘했어요! 다시 도전해볼까요?");
  startBtn.disabled = false;
  startBtn.textContent = "🌟 다시 도전하기 🌟";
}

startBtn.addEventListener("click", playSequence);

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {};
}
