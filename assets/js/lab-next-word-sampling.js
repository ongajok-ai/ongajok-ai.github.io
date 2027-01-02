// 「점수는 어떻게 다음 말이 될까」의 뽑아 보기와 코드 복사. 이 파일이 없어도 온도 1의 막대는 그대로 보인다.
{
  const SHOW = 10
  // 저장해 둔 것은 상위 50개의 점수 z와, 온도마다 잰 나머지 전체의 몫 rest다. 온도 → top-k → top-p 순서로 자른다(transformers와 같은 순서).
  function spread(d, t, k, topp) {
    const n = d.z.length
    if (t === 0) return { p: d.z.map((_, i) => +(i === 0)), tail: 0, kept: 1 }
    const e = d.z.map(z => Math.exp((z - d.z[0]) / t)), top = e.reduce((a, b) => a + b, 0), rest = d.rest[Math.round(t * 10) - 1]
    let p = e.map(x => x / top * (1 - rest)), tail = rest, kept = Infinity
    if (k) { const sum = p.slice(0, k).reduce((a, b) => a + b, 0); p = p.map((x, i) => i < k ? x / sum : 0); tail = 0; kept = k }
    if (topp < 1) {
      let sum = 0, i = 0
      while (i < n && p[i] > 0 && sum < topp - 1e-9) sum += p[i++]
      if (sum < topp - 1e-9 && tail) { // 경계가 50등 밖이다. 남는 몫은 topp와 거의 같다(차이는 토큰 하나의 확률보다 작다)
        p = p.map(x => x / topp); tail = (topp - sum) / topp
      } else { p = p.map((x, j) => j < i ? x / sum : 0); tail = 0; kept = i }
    }
    return { p, tail, kept }
  }
  const pct = x => x === 0 ? '0%' : x < .001 ? '0.1% 미만' : `${(x * 100).toFixed(1)}%`

  document.querySelectorAll('.nw-play').forEach(box => {
    const $ = s => box.querySelector(s), data = JSON.parse($('script').textContent), rows = [...box.querySelectorAll('.nw-rows li')]
    const [temp, topk, topp] = ['temp', 'topk', 'topp'].map(n => $(`[name=nw-${n}]`)), tally = $('.nw-tally'), say = $('.lab-say')
    let counts = new Map(), now
    const ctx = () => data[$('[name=nw-ctx]:checked').value]
    function draw() {
      const d = ctx(), t = +temp.value, k = +topk.value, q = +topp.value
      now = spread(d, t, k, q)
      const vals = [...now.p.slice(0, SHOW), now.p.slice(SHOW).reduce((a, b) => a + b, 0), now.tail]
      rows.forEach((row, i) => {
        if (i < SHOW) row.querySelector('span').textContent = d.w[i]
        row.style.setProperty('--w', vals[i]); row.classList.toggle('cut', vals[i] === 0); row.querySelector('b').textContent = pct(vals[i])
      })
      $('.nw-said').textContent = d.said
      const show = (input, text) => { input.closest('label').querySelector('output').textContent = text; input.setAttribute('aria-valuetext', text) }
      show(temp, t ? t.toFixed(1) : '0 (1등만)'); show(topk, k ? `${k}개` : '끔'); show(topp, q < 1 ? q.toFixed(2) : '끔')
      const left = now.kept === Infinity ? (q < 1 ? '50개보다 많아요' : '모든 토큰이에요') : `${now.kept}개예요`
      say.textContent = `남은 후보는 ${left}. 1등의 확률은 ${pct(now.p[0])}예요.`
    }
    function reset() { counts = new Map(); tally.textContent = '' }
    function pick(n) {
      const d = ctx()
      for (let j = 0; j < n; j++) {
        let r = Math.random(), i = 0
        while (i < now.p.length && (r -= now.p[i]) >= 0) i++
        if (i === now.p.length && !now.tail) i = now.p.findLastIndex(x => x > 0) // 반올림으로 남은 아주 작은 몫
        counts.set(i, (counts.get(i) || 0) + 1) // i가 50이면 50등 밖의 여러 토큰을 합친 묶음
      }
      const out = counts.get(now.p.length) || 0, list = [...counts].filter(([i]) => i < now.p.length).sort((a, b) => b[1] - a[1] || a[0] - b[0])
      const total = list.reduce((a, x) => a + x[1], out), chips = list.slice(0, 12).map(([i, c]) => `${i + 1}. ${d.w[i]} ×${c}`)
      if (list.length > 12) chips.push(`50등 안에서 ${list.length - 12}가지 더`)
      tally.replaceChildren(...chips.map(text => { const li = document.createElement('li'); li.textContent = text; return li }))
      if (out) { const li = document.createElement('li'); li.className = 'out'; li.textContent = `50등 밖 모두 합쳐 ${out}번`; tally.append(li) }
      const tie = list.filter(x => x[1] === list[0][1]).length
      say.textContent = `모두 ${total}번 뽑았어요. ` + (list.length ? `50등 안에서는 ${list.length}가지가 나왔고, 가장 많은 것은 ${d.w[list[0][0]]}${tie > 1 ? ` 등 ${tie}가지` : ''}, ${list[0][1]}번${tie > 1 ? '씩' : ''}이에요.` : '50등 안의 토큰은 나오지 않았어요.') + (out ? ` 50등 밖은 여러 토큰을 합쳐 ${out}번이에요.` : '')
    }
    box.addEventListener('input', () => { reset(); draw() })
    box.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => pick(+b.dataset.n)))
    $('.nw-clear').addEventListener('click', () => { reset(); draw() })
    draw()
  })
  document.querySelectorAll('.lab-code .cta').forEach(button => button.addEventListener('click', async () => {
    const pre = button.closest('.lab-code').querySelector('pre')
    try { await navigator.clipboard.writeText(pre.textContent.trim() + '\n'); button.textContent = '복사했어요' }
    catch { getSelection().selectAllChildren(pre); button.textContent = '골라 두었어요. 복사해 주세요' }
  }))
}
