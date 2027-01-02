// 「코드와 가중치, 무엇이 새면 무엇이 달라질까」의 해 보기와 코드 복사. 이 파일이 없어도 기본값의 결과는 모두 보인다.
{
  const box = document.querySelector('.gg-play')
  if (box) {
    const all = s => [...box.querySelectorAll(s)], sliders = all('input[type=range]'), models = all('input[type=radio]'), put = (k, t) => { box.querySelector(`[data-k=${k}]`).textContent = t }
    const list = { // n은 10억 개, d는 조 개 단위
      n: [.1, .135, .2, .3, .5, .7, 1, 1.5, 2, 3, 5, 8, 13, 20, 30, 50, 70, 100, 150, 250, 405, 500, 700, 850, 1000],
      b: [4, 8, 16, 32],
      d: [.01, .02, .05, .1, .2, .5, 1, 1.5, 2, 5, 10, 15, 15.6, 20, 30, 40, 50, 70, 100] }
    // 토큰 하나의 KV 캐시(16비트, 바이트): 2 x 층 x KV 머리 x 머리 길이 x 2. 네 모델의 값을 로그 눈금에서 곧은 선으로 잇는다
    const kv = [[.135, 23040], [8, 131072], [70, 327680], [405, 516096]]
    const cache = n => {
      const i = n < 8 ? 0 : n < 70 ? 1 : 2, [a, x] = kv[i], [b, y] = kv[i + 1]
      return n === b ? y : x * (y / x) ** (Math.log(n / a) / Math.log(b / a))
    }
    const round3 = v => { const p = 10 ** (Math.floor(Math.log10(v)) - 2); return Math.round(v / p) * p } // 유효숫자 셋
    const text = v => v >= 100 ? Math.round(v).toLocaleString('ko-KR') : String(+v.toFixed(v >= 10 ? 1 : 2))
    const big = v => { v = round3(v); const [u, t] = [[1e16, '경'], [1e12, '조'], [1e8, '억'], [1e4, '만'], [1, '']].find(([u]) => v >= u) || [1, '']; return text(v / u) + t }
    const unit = (v, u) => { const t = big(v); return t + (/\d$/.test(t) ? '' : ' ') + u }
    const bytes = v => { v = round3(v); return v >= 1e12 ? `${text(v / 1e12)}TB` : v >= 1e9 ? `${text(v / 1e9)}GB` : `${text(v / 1e6)}MB` }
    const power = v => { let e = Math.floor(Math.log10(v)), m = (v / 10 ** e).toFixed(2); if (m === '10.00') { m = '1.00'; e++ } return `${m}×10${[...String(e)].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')}` }
    const show = { n: v => unit(v * 1e9, '개'), b: v => `${v}비트`, d: v => unit(v * 1e12, '개') }
    const draw = () => {
      const v = Object.fromEntries(sliders.map(i => [i.name, list[i.name][+i.value]]))
      sliders.forEach(i => {
        const t = show[i.name](v[i.name]); i.closest('.lab-slide').querySelector('output').textContent = t; i.setAttribute('aria-valuetext', t)
        const [less, more] = i.parentElement.querySelectorAll('button'); less.setAttribute('aria-disabled', +i.value <= +i.min); more.setAttribute('aria-disabled', +i.value >= +i.max) // disabled는 초점을 잃게 한다
      })
      models.forEach(m => { m.checked = m.value === `${v.n},${v.d},${v.b}` })
      // 판정은 모두 반올림하기 전 값으로 한다
      const size = v.n * 1e9 * v.b / 8, mem = size + cache(v.n) * 8192, gpus = Math.ceil(mem / 80e9), flop = 6 * v.n * 1e9 * v.d * 1e12, hours = flop / (400e12 * 3600), ratio = v.d * 1000 / v.n
      put('size', bytes(size)); put('mem', bytes(mem)); put('gpu', `${gpus}대`); put('flop', `${power(flop)}번`)
      put('hours', hours < 1 ? '1시간이 안 돼요' : unit(hours, '시간')); put('usd', hours * 2 < 1 ? '1달러가 안 돼요' : unit(hours * 2, '달러'))
      put('byte', `가중치 1바이트에 계산 ${unit(flop / size, '번이')} 들어 있어요.`)
      const few = ratio < 20, many = ratio > 22.4
      put('ratio', `파라미터 하나에 토큰 ${ratio < 1 ? '1개가 안 돼요' : unit(ratio, '개예요')}. ${few ? 'Chinchilla가 권한 20~22개보다 글을 덜 읽힌 편이에요.' : many ? 'Chinchilla가 권한 20~22개보다 글을 더 읽힌 편이에요.' : 'Chinchilla가 권한 20~22개와 비슷해요.'}`)
      box.querySelector('.gg-gpus').innerHTML = '<i></i>'.repeat(gpus)
      const days = hours / 1000 / 24, time = days >= 365 ? `${text(+(days / 365).toFixed(1))}년을` : days >= 1 ? `${text(+days.toFixed(1))}일을` : days * 24 >= 1 ? `${text(+(days * 24).toFixed(1))}시간을` : '한 시간이 안 되게'
      box.querySelector('.lab-say').textContent = `코드만 있으면 데이터를 구해도 GPU 1,000대로 ${time} 다시 학습해야 해요. 가중치까지 있으면 80GB GPU ${gpus}대로 바로 돌려요.`
    }
    box.addEventListener('input', e => {
      if (e.target.type === 'radio') e.target.value.split(',').forEach((x, k) => { const name = 'ndb'[k]; sliders.find(i => i.name === name).value = list[name].indexOf(+x) })
      draw()
    })
    box.addEventListener('click', e => {
      const b = e.target.closest('.gg-range button'); if (!b) return
      const i = b.parentElement.querySelector('input'); b.nextElementSibling ? i.stepDown() : i.stepUp(); draw()
    })
    draw()
  }
  document.querySelectorAll('.lab-code .cta').forEach(button => button.addEventListener('click', async () => {
    const pre = button.closest('.lab-code').querySelector('pre')
    try { await navigator.clipboard.writeText(pre.textContent.trim() + '\n'); button.textContent = '복사했어요' }
    catch { getSelection().selectAllChildren(pre); button.textContent = '골라 두었어요. 복사해 주세요' }
  }))
}
