const messages = [
  "You are allowed to grow at your own pace. 🌷",
  "Small steps still move you forward. ✨",
  "Your kindness makes a difference. 💗",
  "You have made it through difficult days before.",
  "There is something lovely about being yourself. 🌼",
  "Pause for a moment. You are doing your best.",
  "A fresh start can begin with one tiny step. ☀️",
  "You deserve moments of peace and happiness. 🕊️",
  "Your ideas are worth exploring. Keep creating! 🎨",
  "Today doesn't have to be perfect to be meaningful.",
  "You bring something unique to the world. ⭐",
  "Celebrate the little things. They matter too. 🍓",
  "Be patient with yourself. Good things take time.",
  "You can learn, change, and begin again. 🌱",
  "Let yourself enjoy this moment. You deserve it. 💫"
];

const messageElement = document.getElementById("message");
const pickButton = document.getElementById("pickButton");
let previousIndex = -1;

pickButton.addEventListener("click", () => {
  let randomIndex;

  // Pick a different message from the previous one.
  do {
    randomIndex = Math.floor(Math.random() * messages.length);
  } while (randomIndex === previousIndex);

  previousIndex = randomIndex;
  messageElement.textContent = messages[randomIndex];

  messageElement.animate(
    [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    { duration: 350, easing: "ease-out" }
  );
});
