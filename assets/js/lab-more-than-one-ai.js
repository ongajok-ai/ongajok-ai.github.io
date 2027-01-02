// 「싼 모델에게 먼저 맡기면 얼마나 아낄까」의 해 보기와 코드 복사. 이 파일이 없어도 기본값의 결과는 모두 보인다.
{
  const box = document.querySelector('.mo-play')
  if (box) {
    const all = s => [...box.querySelectorAll(s)], inputs = all('input'), S = .02
    const unit = { r: v => `${v}%`, x: v => `${v}배`, s: v => `${v}%`, l: v => `${v}%`, k: v => `${v}%`, v: v => v ? `${v}번` : '0' }
    const pct = a => `${(a * 100).toFixed(1)}%`, won = c => `${c.toFixed(3)}달러`, pt = d => `${Math.abs(d * 100).toFixed(1)}점`
    const model = ({ r, x, s, l, k, v }) => {
      r /= 100; s /= 100; l /= 100; k /= 100
      const L = S * x, first = S * (1 + v), cost = first + r * L
      const top = r ? Math.min(1, (1 - s) / r) : 1, wrong = (1 - s) + k * (top - (1 - s)) // 넘긴 것 가운데 싼 모델이 틀린 비율
      const score = s - r * (1 - wrong) + r * l, q = (cost - S) / (L - S)
      return { L, cost, score, s, l, q, mix: s + Math.min(1, q) * (l - s), even: 1 - first / L }
    }
    const draw = () => {
      const m = model(Object.fromEntries(inputs.map(i => [i.name, +i.value])))
      inputs.forEach(i => {
        const text = unit[i.name](+i.value); i.closest('.lab-slide').querySelector('output').textContent = text; i.setAttribute('aria-valuetext', text)
        const [less, more] = i.parentElement.querySelectorAll('button'); less.disabled = +i.value <= +i.min; more.disabled = +i.value >= +i.max
      })
      const wide = Math.max(m.L, m.cost) * 1.4, X = c => c / wide * 100, Y = a => 100 - a * 100
      box.querySelector('polyline').setAttribute('points', `${X(S)},${Y(m.s)} ${X(m.L)},${Y(m.l)}`)
      const at = (c, x, y) => { const e = box.querySelector(`.lab-plot i.${c}`); e.style.left = `${x}%`; e.style.top = `${y}%` }
      at('small', X(S), Y(m.s)); at('large', X(m.L), Y(m.l)); at('same', X(m.cost), Y(m.score)); all('.lab-plot s')[1].style.left = `${X(m.L)}%`
      const over = m.cost >= m.L - 1e-9, rows = [[S, m.s], [m.cost, m.score], [m.cost, m.mix], [m.L, m.l]]
      all('.mo-tab tbody tr').forEach((tr, i) => { const [a, b] = tr.querySelectorAll('td'); a.textContent = i === 2 && over ? '비교 못 함' : won(rows[i][0]); b.textContent = i === 2 && over ? '–' : pct(rows[i][1]) })
      const same = d => Math.abs(d) < .0005, win = m.score - m.mix, gap = m.score - m.l, save = 1 - m.cost / m.L
      const even = m.even > 0 ? `본전은 ${pct(m.even)}를 넘길 때예요.` : '먼저 내는 돈이 이미 더 많아 본전이 없어요.'
      const say = [
        [!over, over ? `늘 비싼 모델보다 ${Math.round(-save * 100)}% 더 내요. ${even}` : `늘 비싼 모델보다 ${Math.round(save * 100)}% 덜 내요. ${even}`],
        [!over && win > .0005, over ? '이 돈이면 모든 요청을 비싼 모델에 맡길 수 있어요.' : same(win) ? '무작위와 같아요.' : win > 0 ? `무작위보다 ${pt(win)} 높아요. 검사한 보람이 있어요.` : `무작위보다 ${pt(win)} 낮아요. 검사가 제값을 못 해요.`],
        [gap > -.0005, same(gap) ? '늘 비싼 모델과 같아요.' : `늘 비싼 모델보다 ${pt(gap)} ${gap > 0 ? '높아요' : '낮아요'}.`]]
      all('.mo-judge li').forEach((li, i) => { li.className = say[i][0] ? 'yes' : 'no'; li.querySelector('span').textContent = say[i][1] })
      box.querySelector('.lab-say').textContent = '판정: ' + (m.l <= m.s ? '넘길 까닭이 없어요. 늘 싼 모델을 쓰면 충분해요.'
        : over ? (gap > .0005 ? '돈을 더 내고 정확도를 사는 셈이에요. 아끼는 방법은 아니에요.' : '손해예요. 처음부터 비싼 모델에 맡기세요.')
        : gap > -.0005 ? '이득이에요. 덜 내고도 정확도를 지켰어요.'
        : win > .0005 ? `돈을 아끼는 대신 정확도를 ${pt(gap)} 내줘요. 그래도 같은 돈을 쓰는 방법 가운데서는 나아요.`
        : '손해예요. 이 돈이면 제비뽑기로 보내도 이만큼은 맞혀요.')
    }
    box.addEventListener('input', draw)
    box.addEventListener('click', e => {
      const b = e.target.closest('.mo-range button'); if (!b) return
      const i = b.parentElement.querySelector('input'); b.nextElementSibling ? i.stepDown(i.name === 'x' ? 5 : 1) : i.stepUp(i.name === 'x' ? 5 : 1); draw()
    })
    draw()
  }
  document.querySelectorAll('.lab-code .cta').forEach(button => button.addEventListener('click', async () => {
    const pre = button.closest('.lab-code').querySelector('pre')
    try { await navigator.clipboard.writeText(pre.textContent.trim() + '\n'); button.textContent = '복사했어요' }
    catch { getSelection().selectAllChildren(pre); button.textContent = '골라 두었어요. 복사해 주세요' }
  }))
}
