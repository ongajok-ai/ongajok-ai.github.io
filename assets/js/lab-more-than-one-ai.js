// 「싼 모델에게 먼저 맡기면 얼마나 아낄까」의 해 보기와 코드 복사. 이 파일이 없어도 기본값의 결과는 모두 보인다.
{
  const box = document.querySelector('.mo-play')
  if (box) {
    const all = s => [...box.querySelectorAll(s)], inputs = all('input'), S = .02
    const unit = { r: v => `${v}%`, x: v => `${v}배`, s: v => `${v}%`, l: v => `${v}%`, k: v => `${v}%`, v: v => v ? `${v}번` : '0' }
    // 정확도는 표에 적는 자리(0.1%)로 반올림해 견주고, 비용은 반올림하지 않고 견준다. 눈금이 만드는 비용은 모두 0.0001달러 단위라 네 자리면 차이가 다 보인다
    const cut = a => Math.round(a * 1000 + 1e-7), pct = n => `${(n / 10).toFixed(1)}%`, won = c => `${c.toFixed(4)}달러`, pt = n => `${(Math.abs(n) / 10).toFixed(1)}점`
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
        const [less, more] = i.parentElement.querySelectorAll('button'); less.setAttribute('aria-disabled', +i.value <= +i.min); more.setAttribute('aria-disabled', +i.value >= +i.max) // disabled는 초점을 잃게 한다
      })
      const wide = Math.max(m.L, m.cost) * 1.4, X = c => c / wide * 100, Y = a => 100 - a * 100
      box.querySelector('polyline').setAttribute('points', `${X(S)},${Y(m.s)} ${X(m.L)},${Y(m.l)}`)
      const at = (c, x, y) => { const e = box.querySelector(`.lab-plot i.${c}`); e.style.left = `${x}%`; e.style.top = `${y}%` }
      at('small', X(S), Y(m.s)); at('large', X(m.L), Y(m.l)); at('same', X(m.cost), Y(m.score)); all('.lab-plot s')[1].style.left = `${X(m.L)}%`
      const near = (a, b) => Math.abs(a - b) < 1e-9, [small, mine, large] = [S, m.cost, m.L], level = near(mine, large), [s, got, mix, l] = [m.s, m.score, m.mix, m.l].map(cut), over = mine > large && !level
      const rows = [[small, s], [mine, got], [mine, mix], [large, l]]
      all('.mo-tab tbody tr').forEach((tr, i) => { const [a, b] = tr.querySelectorAll('td'); a.textContent = i === 2 && over ? '비교 못 함' : won(rows[i][0]); b.textContent = i === 2 && over ? '–' : pct(rows[i][1]) })
      const win = got - mix, gap = got - l, off = Math.round(Math.abs(1 - mine / large) * 100), rate = off ? `${off}%` : '1% 못 되게'
      const even = m.even > 1e-9 ? `본전은 ${pct(cut(m.even))}를 넘길 때예요.` : m.even > -1e-9 ? '하나도 넘기지 않아야 본전이에요.' : '먼저 내는 돈이 이미 더 많아 본전이 없어요.'
      const sign = d => d > 0 ? 'yes' : d < 0 ? 'no' : 'tie'
      const say = [
        [level ? 'tie' : sign(large - mine), (level ? '늘 비싼 모델과 값이 같아요. ' : `늘 비싼 모델보다 ${rate} ${over ? '더' : '덜'} 내요. `) + even],
        over ? ['no', '이 돈이면 모든 요청을 비싼 모델에 맡기고도 남아요.'] : [sign(win), !win ? '무작위와 같아요.' : win > 0 ? `무작위보다 ${pt(win)} 높아요. 검사한 보람이 있어요.` : `무작위보다 ${pt(win)} 낮아요. 검사가 제값을 못 해요.`],
        [sign(gap), !gap ? '늘 비싼 모델과 같아요.' : `늘 비싼 모델보다 ${pt(gap)} ${gap > 0 ? '높아요' : '낮아요'}.`]]
      all('.mo-judge li').forEach((li, i) => { li.className = say[i][0]; li.querySelector('span').textContent = say[i][1] })
      box.querySelector('.lab-say').textContent = '판정: ' + (
        got === s && near(mine, small) ? '늘 싼 모델과 값도 정확도도 같아요.'
        : got === s ? '손해예요. 늘 싼 모델도 이만큼 맞히는데 돈은 더 내요.'
        : got < s ? '손해예요. 늘 싼 모델에 맡기는 편이 돈도 덜 들고 더 잘 맞혀요.'
        : over ? (gap > 0 ? `늘 비싼 모델보다 돈을 더 내고 정확도 ${pt(gap)}을 사는 셈이에요. 아끼는 방법은 아니에요.` : gap ? '손해예요. 늘 비싼 모델에 맡기는 편이 돈도 덜 들고 더 잘 맞혀요.' : '손해예요. 늘 비싼 모델도 이만큼 맞히는데 돈은 더 내요.')
        : level ? (gap > 0 ? `이득이에요. 늘 비싼 모델과 같은 돈으로 ${pt(gap)} 더 맞혀요.` : gap ? '손해예요. 같은 돈이면 늘 비싼 모델이 더 잘 맞혀요.' : '늘 비싼 모델과 값도 정확도도 같아요.')
        : gap > 0 ? `이득이에요. 늘 비싼 모델보다 덜 내고 ${pt(gap)} 더 맞혀요.`
        : !gap ? '이득이에요. 덜 내고도 늘 비싼 모델만큼 맞혀요.'
        : win > 0 ? `돈을 아끼는 대신 정확도를 ${pt(gap)} 내줘요. 그래도 같은 돈 무작위보다는 나아요.`
        : win ? '손해예요. 이 돈이면 제비뽑기로 보내는 편이 더 잘 맞혀요.' : '같은 돈 무작위와 같아요. 검사한 보람이 없어요.')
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
