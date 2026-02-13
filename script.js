const noPhrases = [
  "Ești sigură? ",
  "Mai gândește-te puțin la decizie baby",
  "Chiar așa fraier sunt?",
  "Ultima șansă",
  "Ok, atunci pierzi cel mai smecher sigma, alpha, gentleman "
];

let noClicks = 0;

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const mainImg = document.getElementById("mainImg");
const buttons = document.getElementById("buttons");

yesBtn.addEventListener("click", () => {
  mainImg.src = "https://media.tenor.com/yAKJsNu5Si4AAAAM/cats-kittens.gif";
  question.textContent = "YESSS BABYY💖💖💖💖😎😎";
  question.classList.add("final");
  buttons.style.display = "none";
});

noBtn.addEventListener("click", () => {
  noClicks++;

  const newSize = 16 + (noClicks * 8);
  yesBtn.style.fontSize = newSize + "px";

  noBtn.textContent = noClicks === 1
    ? "Nu"
    : noPhrases[Math.min(noClicks - 1, noPhrases.length - 1)];
});
