const prompts = [
  "Try one small thing today. It all adds up.",
  "Could you take a reusable cup on your next outing?",
  "Switch off a light when you leave the room.",
  "Enjoy a short walk if your next trip is nearby.",
  "See what you can make with food you already have.",
  "Spend a moment noticing the nature around you."
];

const promptText = document.querySelector("#prompt-text");
const promptButton = document.querySelector("#new-prompt");

if (promptText && promptButton) {
  promptButton.addEventListener("click", () => {
    const current = prompts.indexOf(promptText.textContent);
    const next = (current + 1) % prompts.length;
    promptText.textContent = prompts[next];
  });
}
