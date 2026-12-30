// 글 안에서 직접 해 보는 놀이(_includes/play). front matter에 play: true를 쓴 글에서만 부른다.
// 점수는 설명하려고 정한 숫자이고, 내용은 _data/play.yml에 있다.
{
  const all = (box, s) => [...box.querySelectorAll(s)]
  const each = (s, run) => document.querySelectorAll(s).forEach(run)
  const quote = s => `‘${s.replace(/[.“”]/g, '')}’`

  function setBars(rows, scores) {
    const best = Math.max(...scores)
    rows.forEach((row, i) => {
      row.style.setProperty('--v', scores[i])
      row.querySelector('b').textContent = Math.round(scores[i])
      row.classList.toggle('top', scores[i] === best)
    })
  }

  // 목소리는 누를 때만, 한 번에 하나씩 나온다
  const player = new Audio()
  function playSounds(urls) {
    const [now, ...rest] = urls
    player.onended = rest.length ? () => playSounds(rest) : null
    player.src = now
    player.play().catch(() => {}) // 소리가 막혀 있어도 놀이는 계속된다
  }

  each('.context', box => {
    const rows = all(box, '.bars li'), lead = box.querySelector('.lead'), say = box.querySelector('.say')
    const show = pick => {
      lead.textContent = pick.dataset.label
      lead.hidden = !pick.dataset.label
      setBars(rows, JSON.parse(pick.dataset.scores))
      say.textContent = pick.dataset.note
    }
    box.addEventListener('change', e => show(e.target))
    addEventListener('pageshow', () => show(box.querySelector('input:checked'))) // 뒤로 가기로 돌아오면 브라우저가 전에 고른 것을 되살린다
  })

  each('.chain', box => {
    const next = JSON.parse(box.dataset.next), line = box.querySelector('.line'), bars = box.querySelector('.bars')
    const one = box.querySelector('.one'), rest = box.querySelector('.all'), say = box.querySelector('.say')
    const made = box.querySelector('.made'), hint = box.querySelector('.hint')
    let words, running = 0

    const options = () => Object.entries(next[words.at(-1)] || {})
    function draw() {
      line.replaceChildren(...words.flatMap((w, i) => {
        const slip = document.createElement('span')
        slip.className = 'slip' + (i ? ' new' : '')
        slip.textContent = w
        return [slip, ' ']
      }))
      const now = options()
      bars.replaceChildren(...now.map(([word, score]) => {
        const row = document.createElement('li'), button = document.createElement('button')
        button.type = 'button'
        button.innerHTML = '<span></span><i></i><b></b>'
        button.firstChild.textContent = word
        button.disabled = !!running
        button.onclick = () => add(word, true)
        row.append(button)
        return row
      }))
      setBars([...bars.children], now.map(([, score]) => score))
      hint.hidden = bars.hidden = !now.length
      one.textContent = now.length ? 'AI처럼 하나 뽑기' : '처음부터 다시 쓰기'
      rest.hidden = !now.length
      for (const b of [one, rest]) b.setAttribute('aria-disabled', !!running) // disabled를 쓰면 키보드 초점을 잃는다
    }
    function add(word, mine) {
      const now = options(), score = now.find(([w]) => w === word)[1], best = Math.max(...now.map(([, s]) => s))
      const inside = bars.contains(document.activeElement), last = document.activeElement === rest
      words.push(word)
      say.textContent = `${mine ? '고른' : '뽑힌'} 말은 ${quote(word)}, 점수는 ${score}점.` + (!mine && score < best ? ' 1등이 아니어도 가끔 뽑혀요.' : '')
      if (!options().length) {
        const item = document.createElement('li')
        item.textContent = words.join(' ')
        made.hidden = false
        made.querySelector('ol').append(item)
        say.textContent = `완성! ${item.textContent} ${box.dataset.again}`
        stop()
      }
      draw()
      if (inside) (bars.querySelector('button') || one).focus({ preventScroll: true })
      if (last && rest.hidden) one.focus({ preventScroll: true })
    }
    function draws() { // 점수만큼 자주 뽑는다
      const now = options()
      let ball = Math.random() * now.reduce((sum, [, s]) => sum + s, 0)
      add((now.find(([, s]) => (ball -= s) < 0) || now[0])[0])
    }
    function stop() { clearInterval(running); running = 0 }
    function reset() { words = [box.dataset.start]; draw() }

    one.onclick = () => {
      if (running) return
      if (options().length) return draws()
      say.textContent = ''
      reset()
    }
    rest.onclick = () => {
      if (running) return
      running = setInterval(draws, 750)
      draws()
    }
    reset()
  })

  each('.practice', box => {
    const rows = all(box, '.bars li'), first = JSON.parse(box.dataset.scores), names = rows.map(r => r.firstElementChild.textContent)
    const guess = box.querySelector('.guess'), one = box.querySelector('.one'), again = box.querySelector('.restart'), say = box.querySelector('.say')
    const start = say.textContent
    let scores = first, count = 0
    function draw() {
      const best = scores.indexOf(Math.max(...scores))
      setBars(rows, scores)
      guess.textContent = names[best]
      guess.classList.toggle('no', best > 0)
      again.hidden = !count
      one.hidden = count === 10
      say.textContent = !count ? start
        : best ? `연습 ${count}번. 정답 점수가 조금 올랐지만 아직 틀려요.`
        : count < 10 ? `연습 ${count}번. 이제 ‘고친다’가 1등이에요. 조금씩 고치니 점수가 계속 올라요.`
        : '연습 10번. 이 문장은 거의 틀리지 않아요. 진짜 AI는 엄청나게 많은 글로 이 연습을 해요.'
    }
    one.onclick = () => {
      count++
      scores = scores.map((s, i) => i ? s * .8 : s + (100 - s) * .2) // 정답 쪽으로 다섯 걸음 가운데 한 걸음
      draw()
      if (one.hidden) again.focus({ preventScroll: true })
    }
    again.onclick = () => { count = 0; scores = first; draw(); one.focus({ preventScroll: true }) }
  })

  each('.dinner', box => {
    const cards = all(box, '.menus li'), more = box.querySelector('.more'), say = box.querySelector('.say'), start = say.textContent
    const show = () => {
      const on = all(box, 'input:checked')
      more.textContent = on.map(i => ' ' + i.dataset.say).join('')
      cards.forEach(card => card.classList.toggle('out', on.some(i => !card.dataset.fits.split(' ').includes(i.value))))
      const left = cards.filter(card => !card.classList.contains('out')).map(card => card.querySelector('b').textContent)
      say.textContent = on.length ? `${left.length}가지로 좁혀졌어요: ${left.join(', ')}` : start
    }
    box.addEventListener('change', show)
    addEventListener('pageshow', show)
  })

  const results = {}
  function tally() {
    const list = Object.values(results), total = document.querySelectorAll('.duel').length
    const me = list.filter(r => r.me).length, ai = list.filter(r => r.ai).length
    each('.tally', box => {
      box.querySelector('[data-me]').textContent = me
      box.querySelector('[data-ai]').textContent = ai
      box.querySelector('.restart').hidden = !list.length
      box.querySelector('p').textContent = list.length < total ? `${total - list.length}라운드 남았어요.`
        : me > ai ? '네가 이겼어! 겪은 일과 이상한 점은 네가 더 잘 알아.' : me === ai ? '비겼어! 한 번 더 겨뤄 볼까?' : '척척이가 이겼어. 다시 도전해 봐!'
    })
  }
  each('.duel', box => {
    const { key, right, good, bad, same } = box.dataset, buttons = all(box, 'button'), say = box.querySelector('.say'), hole = box.querySelector('.hole')
    const scores = JSON.parse(box.dataset.scores), ai = scores.indexOf(Math.max(...scores))
    box.reset = () => {
      box.classList.remove('done')
      delete results[key]
      say.textContent = ''
      hole.textContent = '?'
      hole.classList.remove('new')
      buttons.forEach(b => { b.removeAttribute('aria-disabled'); b.classList.remove('mine', 'ai'); b.querySelector('.sr')?.remove() })
    }
    box.reset()
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      if (results[key]) return
      const answer = right === '' ? i : Number(right) // 정답이 비어 있으면 나만 아는 문제다
      results[key] = { me: i === answer, ai: ai === answer }
      setBars(all(box, '.bars li'), scores)
      box.classList.add('done')
      buttons.forEach((b, n) => {
        b.setAttribute('aria-disabled', 'true')
        b.classList.toggle('mine', n === i)
        b.classList.toggle('ai', n === ai)
        const who = [n === i && '내 답', n === ai && '척척이 답'].filter(Boolean).join(', ')
        if (who) b.insertAdjacentHTML('beforeend', `<span class="sr">${who}</span>`)
      })
      hole.textContent = buttons[answer].firstElementChild.textContent
      hole.classList.add('new')
      say.textContent = i !== answer ? bad : same && ai === answer ? same : good
      tally()
    }))
  })
  each('.tally .restart', button => button.addEventListener('click', () => {
    each('.duel', box => box.reset())
    tally()
    const first = document.querySelector('.duel button')
    first.focus({ preventScroll: true })
    first.closest('.duel').scrollIntoView({ block: 'center' })
  }))

  each('.odd', box => {
    const cards = all(box, 'li'), say = box.querySelector('.say'), total = all(box, '[data-odd]').length
    cards.forEach(card => card.querySelector('button').addEventListener('click', e => {
      card.classList.add('open')
      e.currentTarget.setAttribute('aria-disabled', 'true')
      const found = all(box, '[data-odd].open').length
      say.textContent = found === total ? '함정 세 개를 모두 찾았어!' : ('odd' in card.dataset ? '함정을 찾았어! ' : '이건 괜찮은 문제야. ') + `찾은 함정 ${found}개`
    }))
  })

  each('.hear', button => button.addEventListener('click', () => playSounds([button.dataset.sound])))
  each('.animals', box => {
    const say = box.querySelector('.say'), buttons = all(box, '.two button')
    say.textContent = ''
    buttons.forEach(button => button.addEventListener('click', () => {
      const right = 'right' in button.dataset
      buttons.forEach(b => b.classList.toggle('picked', b === button))
      box.classList.remove('won')
      if (right) {
        void box.offsetWidth // 다시 눌러도 움직이게 한다
        box.classList.add('won')
        playSounds([box.dataset.ok])
      } else player.pause()
      say.textContent = right ? box.dataset.good : box.dataset.bad
    }))
  })

  each('.snow', box => {
    const buttons = all(box, '.story button')
    buttons.forEach(button => button.addEventListener('click', () => {
      box.dataset.mood = ''
      void box.offsetWidth // 같은 단추를 다시 눌러도 움직이게 한다
      box.dataset.mood = button.dataset.mood
      buttons.forEach(b => b.setAttribute('aria-pressed', b === button))
      box.querySelector('.line').textContent = button.dataset.line
      box.querySelector('.say').textContent = button.dataset.note
      playSounds(button.dataset.sounds.split(' '))
    }))
  })
}
