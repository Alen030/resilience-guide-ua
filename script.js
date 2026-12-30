const questions = [
  "Що я можу зробити сьогодні, щоб відчувати себе трохи більш собою?",
  "Де в моєму житті я відчуваю внутрішню силу?",
  "Яке маленьке рішення принесе мені спокій, а не схвалення інших?",
  "Що я можу відпустити, не вважаючи себе слабким?",
  "За що я хочу подякувати собі сьогодні?",
];

const questionText = document.querySelector("#reflectionText");
const nextQuestion = document.querySelector("#nextQuestion");
let questionIndex = 0;

nextQuestion.addEventListener("click", () => {
  questionIndex = (questionIndex + 1) % questions.length;
  questionText.animate(
    [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration: 280, easing: "ease-out" },
  );
  questionText.textContent = questions[questionIndex];
});

document.querySelectorAll(".day").forEach((day) => {
  day.addEventListener("click", () => {
    day.classList.toggle("completed");
  });
});
