---
title: AI는 어떻게 이렇게 말을 잘할까?
title_parts: [AI는 어떻게, 이렇게, 말을 잘할까?]
description: AI가 답을 쓰는 방법과, 그래서 달라지는 두 가지 습관
date: 2026-12-31
category: parents
topic: AI 원리
cover: /assets/images/next-word-parents.jpg
image: /assets/images/next-word-parents-share.jpg
video: "m7tesZiLhS0"
minutes: 3
sources:
  - text: Brown et al., Language Models are Few-Shot Learners, 2020
    link: 많은 글로 하는 연습을 다룬 논문
    url: https://arxiv.org/abs/2005.14165
  - text: Ouyang et al., Training language models to follow instructions with human feedback, 2022
    link: 사람이 답을 가려 다듬는 과정을 다룬 논문
    url: https://arxiv.org/abs/2203.02155
  - text: What is LLM?
    link: 더 깊이 읽기
    url: https://excelsiorcjh.github.io/llm/What-is-LLM/
---

{% include talk.html who="다정이" mood="ask" text="AI가 휴가 신청 메일을 나보다 잘 써! 안에 사람이 앉아 있는 거 아니야?" %}

{% include talk.html who="든든이" right=true text="그렇게 생각하기 쉬운데, AI는 다음에 올 말을 맞히고 있어." %}

챗GPT 같은 AI가 하는 일은 뜻밖에 단순해요. **앞에 나온 말을 보고, 다음에 올 말을 맞히는 것**이에요.

## 우리도 매일 하는 일이에요

빈칸을 채워 보세요.

- 늦어서 죄송합니다. 차가 너무 ( )
- 찻집에 왔어요. 차가 너무 ( )

첫 번째는 "막혔어요", 두 번째는 "향긋해요"가 떠오르죠? 똑같이 "차가 너무"인데 다른 말이 나왔어요. 앞에 나온 말이 달라졌기 때문이에요.

## AI는 이렇게 답을 써요

AI는 다음에 올 만한 말마다 점수를 매겨요. "늦어서 죄송합니다. 차가 너무" 다음이라면 "막혔어요"는 높고 "향긋해요"는 아주 낮겠죠. 그중 하나를 골라 붙이고, 지금까지 쓴 글을 보면서 또 다음 말을 골라요.

화면에 답이 조금씩 나타나는 건 정말로 한 조각씩 만들고 있어서예요. 똑같이 물어도 답이 달라지는 건, 점수가 높은 말들 가운데서 그때그때 고르기 때문이고요.

## 어디서 배웠을까요?

책이나 인터넷 글처럼 엄청나게 많은 글로 다음 말 맞히기를 연습했어요. 틀리면 조금 고치고, 또 맞혀 보면서요. 그다음에는 사람들이 좋은 답과 아쉬운 답을 가려 줘서, 묻는 말에 잘 대답하도록 다듬었어요.

## 그래서 이렇게 쓰세요

**상황을 자세히 말해요.** "저녁 메뉴 추천해 줘"라고만 하면 누구에게나 맞는 답이 나와요. "초등학생 둘이랑 먹을 거야. 두부랑 달걀이 있고, 안 맵게, 20분 안에"라고 하면 우리 집에 맞는 답에 가까워져요.

**중요한 건 한 번 더 확인해요.** 자연스러운 말이 꼭 맞는 말은 아니에요. 확인한 게 아니라 그럴듯하게 이어 쓴 답일 수 있거든요. 자료를 찾아보고 답하는 AI도 잘못 옮길 수 있으니, 시간·돈·건강처럼 중요한 건 원래 자료에서 다시 보세요.

{% include questions.html list="오늘 AI에게 물을 일에 어떤 상황을 덧붙이면 좋을까? | AI의 답 가운데 꼭 다시 확인할 것은 무엇일까?" %}

참고로, 이런 AI를 거대언어모델(LLM)이라고 부르고, 글을 만드는 한 조각은 토큰이라고 해요. 이름은 몰라도 괜찮아요.
