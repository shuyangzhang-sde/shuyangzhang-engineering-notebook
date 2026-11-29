document.querySelectorAll('.websocket-quiz').forEach(quiz => {
  const feedback = quiz.querySelector('.websocket-quiz-feedback');
  quiz.addEventListener('submit', event => event.preventDefault());
  quiz.addEventListener('change', event => {
    if (!event.target.matches('input[type="radio"]')) return;
    feedback.hidden = event.target.value !== 'b';
  });
});
