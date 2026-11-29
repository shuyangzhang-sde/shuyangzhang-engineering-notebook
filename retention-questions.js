document.querySelectorAll('.retention-questions').forEach(panel => {
  const questions = [
    { title: '10:01 一共发生了多少次 edit?', answer: '能', explanation: 'Minute Rollup 保存了 edit 的 Count，可以知道共有 4 次编辑。' },
    { title: '10:01 哪个页面被编辑最多?', answer: '不能', explanation: '聚合结果不再包含页面名称，无法还原每个页面的编辑次数。' },
    { title: '10:01 有多少个不同页面被编辑?', answer: '不能', explanation: '4 次编辑不代表 4 个不同页面，原始记录可能重复指向同一页面。' },
    { title: '10:01 有多少个不同用户参与编辑?', answer: '不能', explanation: '当前 Rollup 不保存用户身份，无法重新计算精确去重人数。' }
  ];
  let index = 2;
  function render() {
    const question = questions[index];
    panel.querySelector('.retention-question-index').textContent = `问题 ${index + 1}/4`;
    panel.querySelector('.retention-question-title').textContent = question.title;
    const answer = panel.querySelector('.retention-answer');
    answer.textContent = question.answer;
    answer.classList.toggle('can-answer', question.answer === '能');
    panel.querySelector('.retention-question-explanation').textContent = question.explanation;
  }
  panel.querySelector('.retention-previous').addEventListener('click', () => { index = (index + 3) % 4; render(); });
  panel.querySelector('.retention-next').addEventListener('click', () => { index = (index + 1) % 4; render(); });
  render();
});
