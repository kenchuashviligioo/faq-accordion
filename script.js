const questions = document.querySelectorAll(".question");

console.log(questions);

for (let question of questions) {
  question.addEventListener("click", (e) => {
    question.nextElementSibling.classList.toggle("hidden");

    question.children[1].classList.toggle("hidden");
    question.children[2].classList.toggle("hidden");
  });
}
