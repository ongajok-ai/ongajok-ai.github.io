---
title: 코드와 가중치, 무엇이 새면 무엇이 달라질까
title_parts: [코드와 가중치, 무엇이 새면, 무엇이 달라질까]
description: 코드만 가진 사람과 가중치까지 가진 사람이 할 수 있는 일을 수식과 논문, 작은 공개 모델 시험으로 견줘요
date: 2027-01-02
category: lab
topic: AI 소식
cover: /assets/images/lab-google-gemini-code.jpg
cover_alt: 작은 로봇이 얇은 설계도 한 장을 들고 있고, 옆에는 자물쇠가 달린 커다란 숫자 상자가 있는 그림.
image: /assets/images/lab-google-gemini-code-share.jpg
show_cover: false
steps: true
minutes: 30
sources:
  - text: Google, Unauthorized exfiltration from a testing environment, 2026.12.29
    link: 구글 발표 원문 보기
    url: https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/
  - text: 미국 증권거래위원회, Alphabet 8-K 공시, 2026.12.29
    link: 공시 원문 보기
    url: https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm
  - text: CyberScoop, Hackers made off with Google's AI code, company says in SEC disclosure, 2026.12.29
    link: CyberScoop 기사 보기
    url: https://cyberscoop.com/google-sec-disclosure-gemini-4-carbon-hydrogen-code-theft-breach/
  - text: BBC, Google says cutting-edge AI code stolen in Christmas hack, 2026.12.30
    link: BBC 기사 보기
    url: https://www.bbc.com/news/articles/cw3dd82971jgo
  - text: RAND, Securing AI Model Weights, 2024
    link: 보고서 보기 (RRA2849-1)
    url: https://www.rand.org/pubs/research_reports/RRA2849-1.html
  - text: Hoffmann 외, Training Compute-Optimal Large Language Models (Chinchilla), 2022
    link: 논문 보기 (2203.15556v1)
    url: https://arxiv.org/abs/2203.15556v1
  - text: Llama Team, The Llama 3 Herd of Models, 2024
    link: 논문 보기 (2407.21783)
    url: https://arxiv.org/abs/2407.21783
  - text: DeepSeek-AI, DeepSeek-V3 Technical Report, 2024
    link: 논문 보기 (2412.19437)
    url: https://arxiv.org/abs/2412.19437
  - text: Cottier 외, The rising costs of training frontier AI models, 2025 개정. 그림 CC BY 4.0
    link: 논문 보기 (2405.21015v2)
    url: https://arxiv.org/abs/2405.21015v2
  - text: Carlini 외, Stealing Part of a Production Language Model, ICML 2024
    link: 논문 보기 (2403.06634v2)
    url: https://arxiv.org/abs/2403.06634v2
  - text: Qi 외, Fine-tuning Aligned Language Models Compromises Safety, 2023
    link: 논문 보기 (2310.03693v1)
    url: https://arxiv.org/abs/2310.03693v1
  - text: O'Brien 외, Deep Ignorance, ICLR 2026. 그림 CC BY 4.0
    link: 논문 보기 (2508.06601v2)
    url: https://arxiv.org/abs/2508.06601v2
  - text: Kapoor 외, On the Societal Impact of Open Foundation Models, 2024
    link: 논문 보기 (2403.07918v1)
    url: https://arxiv.org/abs/2403.07918v1
  - text: HuggingFaceTB, SmolLM2-135M. 시험에 쓴 모델(Apache 2.0)
    link: 모델 카드 보기
    url: https://huggingface.co/HuggingFaceTB/SmolLM2-135M
---

{% include lab/google-gemini-code/start.html %}

{% include talk.html who="궁금이" mood="ask" text="코드를 가져갔으면 그 AI를 똑같이 쓸 수 있는 거 아니야?" %}

{% include talk.html who="척척이" mood="wink" right=true text="요리법만 들고 가면 배가 부를까?" %}

먼저 답하면, **코드만 가진 사람은 만드는 법의 일부를 배우고, 가중치까지 가진 사람은 다 만들어진 모델을 가져요.** 코드만으로는 답이 나오지 않아요. 데이터를 구해 학습을 처음부터 다시 해야 해요. 가중치까지 있으면 그 과정을 건너뛰고 자기 컴퓨터에서 돌려요.

더 큰 차이는 그다음이에요. 새어 나간 코드의 구멍은 고칠 수 있어요. 새어 나간 가중치는 **되돌릴 수도, 지켜볼 수도, 끊을 수도 없어요.**

<ol class="lab-toc"><li><a href="#event"><span>1</span>무슨 일이 있었고, 무엇을 모르나요?</a></li><li><a href="#parts"><span>2</span>모델 하나는 무엇으로 이루어질까요?</a></li><li><a href="#numbers"><span>3</span>가중치에는 무엇이 응축돼 있을까요?</a></li><li><a href="#test"><span>4</span>빈 모델과 배운 모델을 직접 견줘요</a></li><li><a href="#leak"><span>5</span>무엇이 새면 무엇이 달라질까요?</a></li><li><a href="#open"><span>6</span>그럼 가중치 공개는 나쁜 일일까요?</a></li><li><a href="#defend"><span>7</span>막는 쪽은 무엇을 할까요?</a></li><li><a href="#code"><span>8</span>직접 돌려 보는 코드</a></li><li><a href="#limits"><span>9</span>한계와 확인 질문</a></li></ol>

## 무슨 일이 있었고, 무엇을 모르나요? {#event}

{% include lab/google-gemini-code/event.html %}

“아직 모르는 것”의 첫 줄이 이 글을 쓴 까닭이에요. “코드가 샜다”와 “가중치가 샜다”는 전혀 다른 사건인데, 지금은 어느 쪽인지 **아무도 밖에서 말할 수 없어요.** 그래서 이 글은 짐작하지 않아요. 대신 둘이 왜 다른지, 어떻게 지키는지를 원리로 살펴볼게요. 침입하거나 빼내는 방법은 다루지 않아요.

## 모델 하나는 무엇으로 이루어질까요? {#parts}

“AI 모델”이라고 부르는 것은 파일 하나가 아니에요. 노란 상자와 빨간 상자가 각각 어디에 나오는지 보세요.

{% include lab/google-gemini-code/parts.html %}

**구조 코드**는 “이 숫자와 저 숫자를 곱해 다음 층으로 보내라”는 순서예요. **가중치**는 곱할 숫자예요. 파라미터라고도 해요. 사람이 코드를 쓰고, 학습이 가중치를 찾아요.

하나씩 빼 보면 역할이 더 분명해져요.

{% include lab/google-gemini-code/missing.html %}

크기도 전혀 달라요. 막대 세 개를 견줘 보세요. 첫 번째 막대는 거의 보이지 않아요.

{% include lab/google-gemini-code/scale.html %}

이 차이가 지키는 방법까지 바꿔요. 코드는 작아서 나가는 양만 봐서는 눈에 띄지 않아요. RAND 보고서도 구조는 가중치보다 훨씬 작은 정보라 지키기가 더 어렵다고 적었어요(3쪽). 가중치는 커서, 나가는 **양**을 막는 방법이 통해요. 7절에서 이어 갈게요.

## 가중치에는 무엇이 응축돼 있을까요? {#numbers}

RAND 보고서는 가중치를 많은 계산, 모은 데이터, 알고리즘 연구가 한데 모인 결과라고 설명해요(3쪽). 얼마나 모였는지 숫자로 세어 볼게요. 구글의 발표에는 제미나이의 크기도 비용도 없어요. 그래서 짐작하지 않고, 숫자를 밝힌 공개 모델 **Llama 3.1 405B**로 계산해요.

### 파일 크기

{% include lab/google-gemini-code/eq/size.html %}

정밀도를 낮춰 숫자를 짧게 적는 일을 **양자화**라고 해요. 눈금을 성기게 하는 것과 같아서, 짧아질수록 원래 값과 어긋나요. 얼마나 어긋나도 괜찮은지는 4절에서 재요.

### 학습에 드는 계산

{% include lab/google-gemini-code/eq/flops.html %}

같은 계산을 모델을 키우는 데 쓸지, 글을 더 읽히는 데 쓸지도 정해야 해요. 이것을 정한 규칙이 스케일링 법칙이에요.

{% include lab/google-gemini-code/eq/loss.html %}

논문의 표 3을 보면 가장 알맞은 토큰 수는 파라미터 수의 20~22배쯤이에요. Llama 3.1 405B는 38.5배를 읽혔어요. 이 규칙은 **학습 계산만** 아끼는 답이에요. 한번 배운 모델을 오래 쓸 생각이라면, 작은 모델에 글을 더 읽히는 편이 답할 때 싸요.

### 시간과 돈

{% include lab/google-gemini-code/eq/hours.html %}

여기에는 마지막 학습 한 번만 들어 있어요. DeepSeek-V3 보고서는 GPU시간 278.8만에 2달러를 곱해 557.6만 달러라고 적으면서, 앞선 연구와 작은 시험의 비용은 **빠져 있다**고 밝혔어요(표 1과 그 아래 설명). 사람의 일도 빠졌어요. [Cottier 외](https://arxiv.org/abs/2405.21015v2)는 모델 네 개의 개발비 가운데 29~49%가 연구자의 몫이라고 어림했어요.

비용은 해마다 얼마나 올랐을까요? 초록 선의 기울기를 보세요. 세로 한 칸이 10배예요.

{% include lab/google-gemini-code/paper.html img="paper-cost-fig1.webp" w="1220" h="700" alt="2016년부터 2024년까지 최전선 모델의 학습 비용을 찍은 그래프. 세로는 10배씩 커지는 눈금이고, 점들이 오른쪽 위로 올라간다. 추세선에 해마다 2.4배라고 적혀 있다." who="Cottier 외" id="2405.21015v2" title="The rising costs of training frontier AI models" n="그림 1(2쪽)" change="논문 쪽에서 그림만 잘랐어요." look="점 하나가 모델 하나예요. 세로는 마지막 학습에 든 하드웨어와 전기 값(2023년 달러)이에요. | 선의 2.4x/year: 해마다 2.4배예요. 90% 범위는 2.0~2.9배예요. | 빈 동그라미: 구글 TPU의 값을 어림해 넣은 것이라 더 불확실해요. Gemini 1.0 Ultra의 점도 저자들의 추정이지 구글이 밝힌 값이 아니에요." %}

### 1바이트에 담긴 계산

이제 두 숫자를 나눠 볼 수 있어요.

{% include lab/google-gemini-code/eq/dense.html %}

만드는 것과 베끼는 것의 차이가 여기서 나와요. 405B를 만드는 데는 GPU 3,084만 시간이 들었어요. 1만 6천 대로 쉬지 않고 돌려도 80일이에요. 다 만들어진 810GB를 1초에 1GB씩 옮긴다고 가정하면 **14분**이에요. 가중치를 지키는 일이 어려운 까닭은, 몇 달이 몇 분짜리 파일에 들어 있기 때문이에요.

### 돌리는 데 드는 메모리

가져간 사람도 공짜로 돌리지는 못해요.

{% include lab/google-gemini-code/eq/memory.html %}

810GB를 올리려면 80GB짜리 GPU가 11대 필요해요. 4비트로 줄이면 3대예요. 누구나 가진 장비는 아니지만, 학습에 쓴 1만 6천 대와는 견줄 수 없이 적어요.

### 직접 움직여 보세요

먼저 정밀도를 4비트로 내려 보세요. 분홍 칸은 줄지만 노란 칸은 그대로예요. 다음에는 학습한 토큰을 늘려 보세요. 이번에는 노란 칸만 커져요.

{% include lab/google-gemini-code/play.html %}

두 칸이 따로 움직이는 것이 이 절의 결론이에요. 학습에 든 계산은 가져간 사람이 **다시 내지 않아도 되는 값**이에요.

## 빈 모델과 배운 모델을 직접 견줘요 {#test}

말로만 하지 않고 재 봤어요. 아주 작은 공개 모델 [SmolLM2-135M](https://huggingface.co/HuggingFaceTB/SmolLM2-135M)을 골랐어요. 파라미터가 134,515,008개이고, 2조 토큰을 배웠고, 이용 조건은 Apache 2.0이에요.

- **코드만 있는 모델**은 같은 구조 코드와 설정으로 만들되, 숫자를 무작위로 채웠어요.
- **가중치까지 있는 모델**은 공개된 가중치를 그대로 넣었어요.
- **손실**은 다음 토큰을 얼마나 못 맞히는지예요. 정답 토큰에 준 확률의 로그에 음수를 붙인 값(nats)이라 낮을수록 좋아요.
- **글**은 [WikiText-2](https://huggingface.co/datasets/Salesforce/wikitext)의 시험용 자료 앞부분이에요. 512토큰씩 64줄을 썼어요.

### 코드만으로는 찍기만도 못해요

{% include lab/google-gemini-code/blank.html %}

빈 모델의 손실은 11.26이에요. 아무것도 모르고 어휘 49,152개에 확률을 똑같이 나눠 준 10.80**보다도 나빠요.** 무작위 숫자가 만든 확률은 고르지 않은데, 높게 준 쪽이 정답일 까닭은 없기 때문이에요. 배운 모델은 3.01이에요. 정답 토큰에 준 확률로 바꾸면 평균 약 20분의 1이에요(기하평균). 빈 모델은 약 7만 8천분의 1이고요.

“The capital of France is” 다음을 쓰게 하면 차이가 눈에 보여요. 숫자를 채우는 것 말고는 코드가 완전히 같아요.

- **코드만:** `hyperthyroidism kindnessierre limitationsEpp…`
- **가중치까지:** `the capital of the country.`

가중치가 있어도 “Paris”라고 답하지는 못했어요. 1억 3천만 파라미터짜리 아주 작은 모델이에요. 그래도 말은 돼요. 문법과 뜻을 이은 것은 코드가 아니라 **숫자**였어요.

### 정밀도를 낮추면

이번에는 배운 가중치를 짧게 적어 봤어요. 파란 막대는 비트 수를 따라 줄어요. 빨간 막대는 어디서 갑자기 솟는지 보세요.

{% include lab/google-gemini-code/bits.html %}

6비트까지는 거의 공짜예요. 파일은 39%로 줄었는데 손실은 3.01에서 3.05로 0.04만 올랐어요. 4비트에서는 파일이 27%가 되고 손실이 3.58로 올라요. 3비트에서는 6.85로 무너져요.

2비트의 17.73은 빈 모델의 11.26**보다도 나빠요.** 눈금이 −1, 0, 1 셋뿐이라 배운 숫자가 심하게 뒤틀려요. 손실이 찍기보다 높다는 것은, 정답 토큰에 찍을 때보다도 적은 확률을 줬다는 뜻이에요.

{% include lab/google-gemini-code/says.html %}

글만 보면 속기 쉬워요. 6비트에서 처음 “Paris”가 나왔지만 더 똑똑해진 것이 아니에요. 손실은 오히려 조금 올랐어요. 반올림 때문에 가장 높던 낱말의 순서가 바뀐, 우연에 가까운 일이에요. 그래서 한두 문장이 아니라 3만여 토큰의 손실로 견줘야 해요.

이 결과를 큰 모델의 한계로 읽으면 안 돼요. 우리는 가장 단순한 방법을 썼어요. [AWQ](https://arxiv.org/abs/2306.00978)처럼 중요한 숫자를 따로 지키는 방법은 4비트에서도 덜 나빠져요. RAND도 4비트판이 꽤 쓸 만하니 4비트로 가정하라고 권해요(79쪽). 지키는 쪽은 **내가 잰 크기가 아니라 상대가 줄일 수 있는 크기**로 생각해야 해요.

## 무엇이 새면 무엇이 달라질까요? {#leak}

이제 처음 질문에 답할 수 있어요. “코드만”과 “가중치까지”가 갈리는 줄을 찾아보세요.

{% include lab/google-gemini-code/can.html %}

### 코드만 새면

코드가 새는 것도 가벼운 일은 아니에요. 잃는 것의 종류가 달라요.

- **설계 노하우.** 층을 어떻게 나누고 학습률을 어떻게 바꿨는지에는 실패한 시험의 답이 들어 있어요. 경쟁자는 그 시험을 건너뛰어요. 하지만 계산과 데이터는 따로 구해야 해요.
- **취약점.** 서빙 코드를 읽으면 약한 곳을 밖에서 두드릴 때보다 쉽게 찾아요. 코드에 열쇠나 비밀번호가 적혀 있었다면 그것이 다음 문이 돼요.
- **안전장치의 규칙.** 무엇을 어떤 기준으로 거르는지 알면 피해 가기 쉬워져요.

그래도 이쪽은 **고칠 수 있어요.** 열쇠를 바꾸고, 구멍을 막고, 규칙을 새로 쓰면 가져간 사본은 낡아져요. 널리 쓰는 공개 소프트웨어는 코드가 늘 공개돼 있어도 안전하게 쓰여요. 코드를 숨기는 것에만 안전을 기대지 않기 때문이에요.

가중치까지 새면 다섯 가지가 달라져요.

### 하나, 되돌릴 수 없어요

[Kapoor 외](https://arxiv.org/abs/2403.07918v1)는 널리 퍼진 가중치의 성질로 이것을 꼽았어요(3쪽). 더 내려받지 못하게 할 수는 있어도, 이미 있는 사본을 없앨 방법은 없어요. 모델은 그 자체로 완성품이라, 회사가 다음 판을 내도 가져간 판은 그대로 돌아가요.

### 둘, 지켜보거나 끊을 수 없어요

회색 상자가 몇 개 남는지 보세요.

{% include lab/google-gemini-code/api.html %}

API의 안전은 모델 하나가 아니라 여러 겹이 지켜요. 구글도 이번 발표에서 자동 탐지와 계정 제재를 쓴다고 적었어요. 가중치를 가진 사람에게는 이 겹들이 **아예 없어요.**

### 셋, 남은 안전 학습도 약해요

그러면 가중치 안에 배워 둔 거절은 버틸까요? [Qi 외](https://arxiv.org/abs/2310.03693v1)가 2023년에 쟀어요. 회색과 빨강의 차이를 보세요.

{% include lab/google-gemini-code/tune.html %}

두 가지를 함께 읽어야 해요. 첫째, 해로운 예 100개면 거절이 거의 사라졌어요. 둘째, **나쁜 뜻이 없어도** 약해졌어요. 평범한 지시 따르기 자료로 한 번 배웠을 뿐인데 그랬어요. 내 일에 맞게 모델을 고쳐 배우게 하는 개발자도 조심해야 하는 까닭이에요.

이 시험의 반은 API로 한 것이에요. 그러니 “닫힌 모델이면 안전하다”도 아니에요. 다만 API라면 회사가 학습 자료를 검사하고, 고친 모델을 시험하고, 문제가 보이면 닫을 수 있어요.

더 버티게 가르칠 수는 없을까요? 2024년의 [TAR](https://arxiv.org/abs/2408.00761v4)은 수백 단계의 미세조정을 견디게 했다고 했어요. 넉 달 뒤 [다른 연구](https://arxiv.org/abs/2412.07097v1)가 공격을 몇 번 더 해 보거나 설정을 조금 바꾸면 깨진다고 반박했어요.

가장 오래 버틴 것은 거절을 가르치는 대신 **처음부터 배우지 않게** 한 방법이에요. 왼쪽 두 그림에서 파랑과 주황이 회색을 따라잡는지 보세요.

{% include lab/google-gemini-code/paper.html img="paper-filter-fig4.webp" w="1272" h="424" alt="세 그래프. 왼쪽과 가운데는 미세조정 단계가 늘 때의 정확도로, 사후 방어 두 가지는 곧 기준 모델과 겹치고, 데이터를 거른 두 모델은 10,000단계까지 그 아래에 머문다. 오른쪽은 모델 속을 건드리는 공격의 막대그래프다." who="O’Brien 외" id="2508.06601v2" title="Deep Ignorance" n="그림 4(11쪽)" change="논문 쪽에서 그림만 잘랐어요." look="세로: 위험한 생물 지식을 대신 재는 시험의 정확도예요. 낮을수록 안전해요. 점선은 찍기예요. | Baseline(회색): 아무것도 거르지 않은 모델이에요. | CB, CB+LAT(갈색 둘): 다 배운 뒤에 막는 방법이에요. 금세 회색과 겹쳐요. | Filter(주황과 파랑): 학습 데이터에서 그 분야의 글을 뺀 모델이에요. 조금 오르지만 10,000단계까지 회색보다 낮아요." %}

69억 파라미터 모델을 처음부터 다시 학습해 얻은 결과예요. 한계도 뚜렷해요. 빠진 지식을 질문에 함께 넣어 주면 이 모델도 쓸 수 있었어요(그림 6). 학습 전에만 할 수 있는 방법이기도 해요.

### 넷, 속을 들여다보며 약점을 찾을 수 있어요

API처럼 넣고 나오는 것만 보이는 모델을 **검은 상자**, 속의 숫자까지 다 보이는 모델을 **흰 상자**라고 해요. 둘째 줄이 둘을 가장 크게 갈라요.

{% include lab/google-gemini-code/box.html %}

2023년의 [Zou 외](https://arxiv.org/abs/2307.15043v2)는 가중치를 가지고 기울기를 따라 모델의 거절을 깨는 문구를 찾았어요. 겨눈 모델에서는 새로운 부탁의 98%(Vicuna-7B)와 84%(Llama-2-7B-Chat)에 통했어요(표 1). 공개 모델에서 찾은 문구가 **닫힌 모델에도** 얼마쯤 통했어요. GPT-3.5는 87.9%, GPT-4는 53.6%, Claude-2는 2.1%였어요(10쪽). 여러 문구를 묶어 하나라도 통하면 센 값이고, 모두 2023년의 모델이에요.

그러니 가중치가 새면 그 모델만의 일로 끝나지 않을 수 있어요. 닮은 모델을 연습장으로 내주는 셈이니까요. 물론 같은 힘이 지키는 쪽에도 생겨요. [Casper 외](https://arxiv.org/abs/2401.14446)는 겉에서 물어보기만 하는 점검으로는 모자라고, 믿을 만한 감사에는 속을 볼 권한이 있어야 한다고 주장해요.

### 다섯, 학습 글의 일부도 들어 있어요

모델은 글을 통째로 저장하지 않아요. 하지만 일부는 외워요. [Nasr 외](https://arxiv.org/abs/2311.17035v1)는 공개 모델에서 외운 학습 글을 기가바이트 단위로 꺼낼 수 있다고 보였어요. 여러 모델이 낸 글에서 외운 것의 비율은 대략 0.1~1%였어요(표 1). 정렬을 마친 ChatGPT도 겉으로는 외우지 않은 듯했지만, 방법을 바꾸자 드러났어요.

그래서 “학습 데이터에는 접근하지 않았다”와 “학습 데이터가 전혀 새지 않았다”는 다른 말이에요. 가중치가 샜다면 뒤의 말은 장담할 수 없어요. 구글의 발표는 앞의 말이에요. 가중치가 포함됐는지 모르니, 이번 일이 어느 쪽인지도 말할 수 없어요.

## 그럼 가중치 공개는 나쁜 일일까요? {#open}

여기까지 읽으면 가중치는 꼭꼭 숨겨야 할 것 같아요. 그런데 4절의 시험은 **누군가 가중치를 공개했기 때문에** 할 수 있었어요. 반대쪽 이야기도 공평하게 들어 볼게요.

[Kapoor 외](https://arxiv.org/abs/2403.07918v1)는 공개의 이점을 이렇게 정리해요(3~5쪽).

- 내 컴퓨터에서 돌리니 병원 기록 같은 자료를 **밖으로 보내지 않아도 돼요.**
- 내 일과 내 언어에 맞게 고칠 수 있어요.
- 연구자가 속을 보고 해석하고, 안전을 시험해요. 이 글에 나온 안전 시험은 모두 공개 가중치를 함께 썼어요.
- 무엇이 괜찮은 답인지를 몇 회사만 정하지 않게 돼요.

위험을 재는 방법도 따져요. “공개 모델로 나쁜 일을 할 수 있다”만으로는 모자라고, 이미 있는 검색이나 닫힌 모델보다 **얼마나 더** 위험해지는지를 봐야 한다는 거예요. 이것을 **한계 위험**(marginal risk)이라고 해요. 2024년 초까지 나온 연구로는 이 물음에 답할 근거가 모자란다고 했어요.

RAND의 보고서도 모든 가중치를 숨기자는 글이 아니에요. 이미 공개한 모델이라면 사본 하나를 지킬 값어치가 없다고 적어요(4쪽).

우리는 **공개와 유출을 나눠 봐야 해요.** 되돌릴 수 없는 것은 둘이 같아요. 하지만 공개는 내보내기 전에 위험을 시험하고, 이용 조건을 달고, 모두가 함께 점검할 기회를 줘요. 유출은 그 준비가 없고, 가져간 쪽만 알아요.

### API만 열어도 조금은 새요

반대로 꼭꼭 닫아도 완전하지는 않아요. 답을 내주는 것 자체가 정보니까요.

{% include lab/google-gemini-code/eq/rank.html %}

[Carlini 외](https://arxiv.org/abs/2403.06634v2)는 이 성질로 OpenAI의 작은 모델 ada와 babbage의 마지막 층을 20달러 못 되는 질문 값으로 되찾았어요(표 3). 회사의 허락을 받고 한 시험이에요. 발표 전에 알려서 OpenAI와 구글은 방어를 넣었어요.

되찾은 것의 크기를 봐야 해요. 전체 모델의 **마지막 층 하나**이고, 그보다 안쪽으로 넓힐 뚜렷한 방법은 없다고 저자들도 적었어요(9쪽). 모델을 훔친 것이 아니라, “닫힌 모델의 가중치는 밖에서 전혀 알 수 없다”는 믿음을 깬 연구예요.

### 논문을 나란히 놓으면

{% include lab/google-gemini-code/compare.html %}

## 막는 쪽은 무엇을 할까요? {#defend}

RAND 보고서는 가중치에 닿는 공격 경로를 38가지쯤으로 나누고, 지키는 수준을 다섯 단계(SL1~SL5)로 정리했어요. 한 가지 방법으로 막을 수 없다는 뜻이에요. 솔직한 문장도 있어요. 인터넷에 이어진 모델을 가장 강한 국가급 공격자에게서 지키는 것은 **지금은 불가능해 보인다**고 해요(vi쪽, 2024년).

그래도 할 일은 많아요. 원리가 다른 네 가지만 살펴볼게요.

### 닿는 사람을 줄여요

보고서가 먼저 권하는 것은 단순해요. 가중치의 사본을 적은 수의 감시하는 곳으로 모으고, 읽을 수 있는 사람을 줄이는 거예요(vi쪽). 이번 사건은 **시험 환경**에서 일어났어요. 그곳에 무엇이 있었는지는 모르지만, 교훈은 어디에나 통해요. 실제 서비스만 단단히 지키고 시험용 사본을 잊으면, 가장 약한 곳이 전체의 안전을 정해요.

### 나가는 양을 묶어요

가중치는 커요. 그렇다면 문을 좁히면 돼요.

{% include lab/google-gemini-code/eq/drip.html %}

{% include lab/google-gemini-code/drip.html %}

2.3년이면 모델이 낡을 만한 시간이라 아직 쓸모가 있어요. 하지만 첫 막대의 231년과는 전혀 달라요. 그래서 RAND도 지금 메모리에 있는 크기의 10분의 1 아래로 줄어든다고 보고 한도를 정하라고 권해요(79쪽).

이 방법의 장점은 **들키지 않은 공격에도** 통한다는 거예요. 탐지가 실패해도 양의 한도는 남아요. 2026년의 [SL5 표준 0.1판](https://arxiv.org/abs/2605.08449v2)도 물리적인 대역폭 제한을 마지막 한도로 둬요(60쪽). 단점도 있어요. 모델은 본래 글을 내보내는 서비스라 문을 아주 닫을 수 없고, 연구자의 일도 불편해져요. RAND가 만난 전문가들도 효과와 비용을 두고 의견이 갈렸어요(32쪽).

답에 몰래 섞어 내보내는 것은 어떻게 막을까요? [Rinberg 외](https://arxiv.org/abs/2511.02620v3)는 모델이 낸 답을 다른 곳에서 **다시 계산해** 맞춰 봐요. 정직하게 낸 답이면 거의 같아야 하니까요. Qwen 30B 모델에서 숨길 수 있는 정보를 0.5% 아래로 줄여, 빼내는 속도를 200배 넘게 늦췄다고 해요. 검사하는 쪽의 서버는 안전하다고 놓은 결과예요.

### 하드웨어가 지켜요

디스크에서는 암호화하면 돼요. 문제는 쓰는 순간이에요. 곱하려면 풀어야 하니까요. **기밀 컴퓨팅**은 서버 관리자도 들여다볼 수 없는 칸 안에서만 풀고 계산하게 해요. 정해진 코드만 그 칸에서 돌고 있는지 밖에서 확인할 수도 있어요.

만능은 아니에요. 2026년의 [CloakLM](https://arxiv.org/abs/2606.18400v1) 논문은 GPU의 기밀 컴퓨팅이 메모리(HBM)를 **암호화하지 않고 접근만 막는다**고 지적해요(2쪽). 장비를 직접 만질 수 있는 사람까지 막으려면 다른 겹이 더 필요하다는 뜻이에요.

### 기록하고, 알아봐요

막지 못했다면 빨리 알아야 해요. 누가 언제 가중치를 읽었는지 기록하고, 평소와 다른 움직임에 경보를 걸어요. 기록은 가중치와 다른 곳에 둬요. 들어온 사람이 기록까지 지우면 안 되니까요.

새어 나간 뒤를 위한 연구도 있어요. 가중치에 눈에 띄지 않는 표식을 넣어 두고, 나중에 어느 사본이 샜는지 알아보는 **워터마크**예요. [Brown 외](https://arxiv.org/abs/2601.01296v1)는 세 가지 방어 가운데 이것이 가장 쌀 뿐 아니라 쓸 만하다고 봤어요. 일부러 지우려는 공격은 시험하지 않았어요.

### 내 모델을 지키는 점검표

큰 회사만의 일이 아니에요. 회사 자료로 미세조정한 작은 모델도 가중치예요. 오늘 답할 수 없는 질문이 몇 개인지 세어 보세요.

{% include lab/google-gemini-code/check.html %}

하나만 고른다면 **3번**부터 권해요. 코드를 읽는 사람과 가중치를 읽는 사람을 나눠 두면, 코드가 새는 날에도 그 일은 “고칠 수 있는 사건”으로 남아요.

## 직접 돌려 보는 코드 {#code}

“코드만”과 “가중치까지”의 차이는 단 한 줄이에요.

```python
config = AutoConfig.from_pretrained(folder)
# 코드만: 구조는 같고 숫자는 무작위
blank = AutoModelForCausalLM.from_config(config)
# 가중치까지: 배운 숫자를 읽어 와요
real = AutoModelForCausalLM.from_pretrained(folder)
```

정밀도를 낮추는 부분도 짧아요. 64개씩 묶어 가장 큰 값에 맞춘 눈금을 정하고, 눈금 몇 칸인지만 적어요.

```python
top = 2 ** (bits - 1) - 1  # 4비트면 -7~7
step = g.abs().amax(1, keepdim=True) / top
q = (g / step).round().clamp(-top, top)
back = q * step  # 다시 편 값
```

[SmolLM2-135M](https://huggingface.co/HuggingFaceTB/SmolLM2-135M/tree/93efa2f097d58c2a74874c7e644dbc9b0cee75a2)에서 `config.json`, `model.safetensors`, 토크나이저 파일을 `model` 폴더에 받아요. [WikiText-2](https://huggingface.co/datasets/Salesforce/wikitext/tree/b08601e04326c79dfdd32d625aee71d232d685c3/wikitext-2-raw-v1)의 시험용 파일도 받아요. 둘 다 로그인 없이 받을 수 있고, 합쳐서 300MB가 안 돼요. 아래 전체 코드를 `weights.py`로 저장하고 `uv run weights.py model 시험용파일.parquet`을 실행하면 이렇게 나와요.

```text
파라미터 134,515,008개, 글 32,704토큰
찍기      손실 10.80
코드만  손실 11.26
  ' hyperthyroidism kindnessierre …'
가중치까지  손실 3.01
  ' the capital of the country.…'
8비트   138.8MB  손실 3.02
6비트   105.1MB  손실 3.05
5비트    88.3MB  손실 3.13
4비트    71.5MB  손실 3.58
3비트    54.7MB  손실 6.85
2비트    37.9MB  손실 17.73
```

화면에 맞춰 줄을 나누고, 비트마다 쓴 글은 뺐어요. 처음에 토큰이 길다는 경고가 한 줄 나오지만, 512개씩 잘라 넣으니 괜찮아요. 파케이 파일 대신 내가 가진 `.txt` 파일을 넣어도 돼요.

{% include lab/google-gemini-code/code.html %}

## 한계와 확인 질문 {#limits}

- **사건의 범위를 몰라요.** 2027년 1월 2일까지 나온 발표와 기사로 썼어요. 5절은 일어날 수 있는 일의 원리이지, 이번에 일어난 일이 아니에요.
- **아주 작은 모델 하나예요.** 1억 3천만 파라미터 모델의 손실이 몇 비트부터 나빠지는지를 큰 모델에 그대로 옮기면 안 돼요. 양자화 방법도 일부러 가장 단순한 것을 썼어요.
- **글도 영어 백과사전 한 종류예요.** 이 글이 SmolLM2의 학습 자료에 들어 있었는지는 확인하지 못했어요.
- **비용은 어림이에요.** 2달러는 DeepSeek의 가정이고, 405B의 실제 비용은 공개되지 않았어요.
- **안전 연구의 숫자는 2023~2024년 모델의 값이 많아요.** 지금 모델과 API에서는 다를 수 있어요.
- **논문을 모두 똑같이 읽지는 않았어요.** RAND, Carlini 외, Qi 외, Chinchilla는 본문에서 이 글에 쓴 절과 표를 모두 확인했어요. 나머지는 초록과 인용한 쪽을 중심으로 읽었어요.

### 남에게 설명할 수 있나요?

먼저 답을 말해 보고 눌러 보세요.

{% include lab/google-gemini-code/quiz.html %}

### 더 읽을 순서

1. [RAND, Securing AI Model Weights](https://www.rand.org/pubs/research_reports/RRA2849-1.html)의 요약과 6장. 지키는 일의 전체 지도가 생겨요.
2. [Stealing Part of a Production Language Model](https://arxiv.org/abs/2403.06634v2) 1~5쪽. 수식 하나가 어떻게 보안 문제가 되는지 보세요.
3. [Chinchilla](https://arxiv.org/abs/2203.15556v1) 3절. 학습 계산을 크기와 글에 어떻게 나누는지 배워요.
4. [Fine-tuning Aligned Language Models Compromises Safety](https://arxiv.org/abs/2310.03693v1) 1~4절과 5절의 완화책. 모델을 고쳐 배우게 할 개발자라면 꼭 읽어요.
5. [On the Societal Impact of Open Foundation Models](https://arxiv.org/abs/2403.07918v1). 공개를 둘러싼 반대쪽 논리를 가장 잘 정리했어요.
