/* Reusable quiz widget.
   Markup: <div class="quiz"> <div class="q" data-answer="1"> <p>Question</p>
           <button class="opt">A</button><button class="opt">B</button>...
           <div class="why">Explanation</div></div> ... <div class="score"></div></div>
   data-answer is the 0-based index of the correct option. One attempt per question. */
document.querySelectorAll('.quiz').forEach(quiz => {
  const qs = [...quiz.querySelectorAll('.q')];
  const score = quiz.querySelector('.score');
  let done = 0, right = 0;
  const update = () => { if (score) score.textContent = `${right} / ${done} correct` + (done === qs.length ? ' · come back in two days and try again without scrolling up' : ''); };
  qs.forEach(q => {
    const ans = +q.dataset.answer;
    const opts = [...q.querySelectorAll('button.opt')];
    opts.forEach((b, i) => b.addEventListener('click', () => {
      if (q.classList.contains('done')) return;
      q.classList.add('done'); done++;
      if (i === ans) { b.classList.add('right'); right++; }
      else { b.classList.add('wrong'); opts[ans].classList.add('right'); }
      update();
    }));
  });
  update();
});
