// 「AI 하나만 쓰면 손해일까?」 글의 놀이. 이 파일이 없어도 그림과 설명은 모두 보인다.
{
  const $ = (box, s) => box.querySelector(s), all = (box, s) => [...box.querySelectorAll(s)]
  const each = (s, run) => document.querySelectorAll(s).forEach(run)
  // 바꿔 쓰는 말. 한국어와 영어의 자리를 같게 둔다. 처음부터 보이는 말은 _data/multi-ai.yml과 _data/en/multi-ai.yml에 있다.
  const T = {
    ko: {
      same: (rate, heads) => `나와 같은 답은 ${rate}%. ` + (rate < 1 ? '100명 가운데 한 명이 채 안 돼요.' : `100명 가운데 ${heads}명쯤이에요.`),
      agree: '온가족 AI도 같은 생각이에요!', mainOk: '주력 AI에 맡겨도 괜찮아요. ',
      score: n => ` 여섯 가지 가운데 ${n}가지를 같게 골랐어요. 정답은 아니니 내 일에 맞게 바꿔도 돼요.`,
      again: '처음부터 다시', next: '다음 일',
      money: n => n + '달러', out: n => `100개 중 ${n}개`,
      twice: less => `두 번씩 돈을 내느라 주력 AI만 쓸 때보다 ${less > -2 ? '조금' : '오히려'} 비싸요.`,
      even: '주력 AI만 쓸 때와 거의 같아요.', save: less => `주력 AI만 쓸 때보다 약 ${less}% 적어요.`,
      cost: (main, result) => `가벼운 AI 0.02달러에 주력 AI ${main}달러를 더해요. ${result}`,
      madeUp: '지어낸 예시예요. ', total: (n, one, two) => `${n}가지 일을 더하면 AI 1은 ${one}분, AI 2는 ${two}분. `,
      alike: '비슷하니 더 싼 쪽을 써도 좋아요.', faster: (first, gap) => `${first ? 'AI 1을' : 'AI 2를'} 고치는 시간이 ${gap}분 짧으니 그쪽이 내 일에 더 맞아요.`,
      more: ' 다섯 가지를 다 채우면 더 믿을 만해요.',
      copied: '복사했어요. 쓰는 AI에 붙여 넣고 [ ] 안을 바꿔 보세요.', picked: '글을 골라 두었어요. 복사 단추나 단축키로 복사해 주세요.'
    },
    en: {
      same: (rate, heads) => `${rate}% gave the same answer as you. ` + (rate < 1 ? 'That’s fewer than 1 in 100 people.' : `That’s about ${heads} out of 100 people.`),
      agree: 'We think so, too!', mainOk: 'Your main AI would be fine, too. ',
      score: n => ` You matched our picks on ${n} of 6. These aren’t right answers, so change them to fit your own work.`,
      again: 'Start over', next: 'Next job',
      money: n => '$' + n, out: n => `${n} out of 100`,
      twice: less => `You’re paying twice, so it costs ${less > -2 ? 'a little more' : 'more'} than using only the main AI.`,
      even: 'That’s about the same as using only the main AI.', save: less => `It costs about ${less}% less than using only the main AI.`,
      cost: (main, result) => `That’s $0.02 for the light AI plus $${main} for the main AI. ${result}`,
      madeUp: 'This is a made-up example. ', total: (n, one, two) => `Across ${n} ${n === 1 ? 'job' : 'jobs'}, AI 1 took ${one} min to fix and AI 2 took ${two} min. `,
      alike: 'They’re close, so you could go with the cheaper one.', faster: (first, gap) => `${first ? 'AI 1' : 'AI 2'} took ${gap} min less to fix, so it’s a better fit for your work.`,
      more: ' Fill in all five for a more reliable answer.',
      copied: 'Copied. Paste it into your AI and replace the parts in [ ].', picked: 'The text is selected. Use your copy button or shortcut to copy it.'
    }
  }[document.documentElement.lang]
  const onReturn = run => addEventListener('pageshow', run) // 뒤로 가기로 돌아오면 브라우저가 전에 넣은 값을 되살린다

  each('.mx-tools', box => {
    const show = pick => {
      const { rate } = pick.dataset, heads = all(box, `.mx-crowd .g${pick.value}`).length
      box.dataset.on = ''
      all(box, '.mx-crowd i, .mx-key li').forEach(e => e.classList.toggle('on', e.classList.contains('g' + pick.value)))
      $(box, '.mx-say').textContent = T.same(rate, heads)
    }
    box.addEventListener('change', e => show(e.target))
    onReturn(() => { const kept = $(box, 'input:checked'); if (kept) show(kept) })
  })

  each('.mx-sort', box => {
    const jobs = all(box, '.mx-job'), say = $(box, '.mx-say'), next = $(box, '.mx-next')
    let now, same
    function show(i) {
      now = i
      if (!i) {
        same = 0
        all(box, 'button[data-pick]').forEach(b => { b.removeAttribute('aria-disabled'); b.removeAttribute('aria-pressed'); b.classList.remove('best') })
      }
      jobs.forEach((job, j) => { job.hidden = j !== i; $(job, '.mx-why').hidden = true })
      say.textContent = ''
      next.hidden = true
    }
    jobs.forEach(job => job.addEventListener('click', e => {
      const button = e.target.closest('button[data-pick]')
      if (!button || button.hasAttribute('aria-disabled')) return
      const { best } = job.dataset, { pick } = button.dataset, why = $(job, '.mx-why')
      all(job, 'button').forEach(b => {
        b.setAttribute('aria-disabled', 'true')
        b.setAttribute('aria-pressed', b === button)
        b.classList.toggle('best', b.dataset.pick === best)
      })
      if (pick === best) same++
      const head = pick === best ? T.agree : (best === 'light' && pick === 'main' ? T.mainOk : '') + $(why, 'b').textContent
      const last = now === jobs.length - 1
      say.textContent = `${head} ${why.lastChild.textContent.trim()}` + (last ? T.score(same) : '')
      next.textContent = last ? T.again : T.next
      next.hidden = false
    }))
    next.addEventListener('click', () => {
      show((now + 1) % jobs.length)
      $(jobs[now], '.mx-task').focus({ preventScroll: true })
    })
    show(0)
  })

  each('.mx-cascade', box => {
    const slide = $(box, 'input'), LIGHT = .02, MAIN = .59, FULL = .61
    const first = all(box, '.mx-dots:not(.two) i'), second = all(box, '.two i'), bars = all(box, '.mx-cost i')
    function draw() {
      const n = +slide.value, again = MAIN * n / 100, sum = LIGHT + again, less = Math.round((1 - sum / MAIN) * 100)
      first.forEach((dot, i) => dot.classList.toggle('on', i >= 100 - n))
      second.forEach((dot, i) => dot.classList.toggle('on', i < n))
      bars[0].style.width = LIGHT / FULL * 100 + '%'
      bars[1].style.width = again / FULL * 100 + '%'
      $(box, '.mx-n').textContent = n
      $(box, '.mx-sum').textContent = T.money(sum.toFixed(2))
      $(box, 'output').textContent = T.out(n)
      const result = sum > MAIN ? T.twice(less) : less < 5 ? T.even : T.save(less)
      $(box, '.mx-say').textContent = T.cost(again.toFixed(2), result)
      slide.setAttribute('aria-valuetext', `${T.out(n)}, ${T.money(sum.toFixed(2))}. ${result}`)
    }
    slide.addEventListener('input', draw)
    onReturn(draw)
  })

  each('.mx-test', box => {
    const rows = all(box, 'tbody tr').map(tr => all(tr, 'input')), say = $(box, '.mx-say'), start = say.textContent
    const tidy = n => +n.toFixed(1), EXAMPLE = [[2, 3], [6, 2], [4, 4], [9, 5], [5, 3]]
    function draw() {
      const done = rows.filter(([, a, b]) => a.value && b.value && a.validity.valid && b.validity.valid)
      if (!done.length) return say.textContent = start
      const [one, two] = [1, 2].map(i => done.reduce((sum, row) => sum + +row[i].value, 0))
      const gap = Math.abs(one - two), alike = gap <= Math.max(one, two) * .2 + 1e-9 // 20%까지 비슷함. 소수 계산 오차를 봐준다
      const made = rows.every(([, a, b], i) => a.value == EXAMPLE[i][0] && b.value == EXAMPLE[i][1])
      say.textContent = (made ? T.madeUp : '') + T.total(done.length, tidy(one), tidy(two)) +
        (alike ? T.alike : T.faster(one < two, tidy(gap))) +
        (done.length < 5 ? T.more : '')
    }
    box.addEventListener('input', draw)
    $(box, '.mx-eg').addEventListener('click', () => {
      EXAMPLE.forEach((time, i) => {
        rows[i][0].value ||= rows[i][0].placeholder
        rows[i][1].value = time[0]
        rows[i][2].value = time[1]
      })
      draw()
    })
    $(box, '.mx-clear').addEventListener('click', () => { rows.flat().forEach(i => { i.value = '' }); draw() })
    onReturn(draw)
  })

  each('.mx-copy', box => $(box, 'button').addEventListener('click', async () => {
    const text = $(box, '.mx-paste'), say = $(box, '.mx-say')
    try {
      await navigator.clipboard.writeText(text.innerText)
      say.textContent = T.copied
    } catch {
      getSelection().selectAllChildren(text)
      say.textContent = T.picked
    }
  }))
}
