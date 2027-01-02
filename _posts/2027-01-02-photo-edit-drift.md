---
title: AI 사진 편집, 왜 고칠수록 얼굴이 달라질까?
title_parts: ["AI 사진 편집,", 왜 고칠수록, "얼굴이 달라질까?"]
description: 열 번 고쳐 본 시험과, 처음 사진으로 돌아가 한 번에 부탁하는 법
date: 2027-01-02
category: trends
topic: AI 활용
cover: /assets/images/photo-edit-drift.jpg
image: /assets/images/photo-edit-drift-share.jpg
minutes: 8
video: "7UUsFIn1V88"
sources:
  - text: Zhao 외(KAUST·Krea AI), On-Policy Self-Distillation for Multi-Turn Image Editing, 사전 공개 논문, 2026.9
    link: “아무것도 바꾸지 마” 실험 보기
    url: https://arxiv.org/abs/2609.35611
  - text: Lee 외, ForceEdit, 사전 공개 논문, 2026.12
    link: 오차가 쌓이는 까닭 보기
    url: https://arxiv.org/abs/2612.16323
  - text: Almog 외, REED-VAE, 2025.4
    link: 그림을 바꾸고 되돌리는 과정을 본 연구
    url: https://arxiv.org/abs/2504.18989
  - text: Wang 외, Why Do DiT Editors Drift?, 사전 공개 논문, 2026.5
    link: 그리는 부분을 더 크게 본 연구
    url: https://arxiv.org/abs/2605.08250
  - text: Qwen, Qwen-Image-3.5 발표, 2026.12.30
    link: 회사 발표 보기
    url: https://qwen.ai/blog?id=qwen-image-3.5
  - text: OpenAI, 이미지 부탁 문장 안내
    link: 바꿀 것과 지킬 것을 적는 법 보기
    url: https://developers.openai.com/cookbook/examples/multimodal/image-gen-models-prompting-guide
  - text: OpenAI, 이미지 만들기 안내
    link: 여러 번 고칠 때의 설명 보기
    url: https://developers.openai.com/api/docs/guides/image-generation
  - text: 구글, Gemini 이미지 만들기 안내
    link: 한 곳만 바꾸는 문장 틀 보기
    url: https://ai.google.dev/gemini-api/docs/image-generation
---

{% include photo-edit/start.html %}

{% include talk.html who="다정이" mood="ask" text="옷 바꾸고, 배경 바꾸고, 안경 씌웠더니 얼굴이 얼룩덜룩해졌어!" %}

{% include talk.html who="척척이" mood="wink" right=true text="나는 시킨 것만 바꿨는데? …아마도?" %}

먼저 답하면, **고칠 때마다 사진을 통째로 새로 그리는 AI가 많아서예요.** 한 번은 티가 안 나도, 고친 사진을 또 고치면 작은 실수가 쌓여요. 얼굴이 이상해졌다면 거기서 이어 가지 말고, **처음 사진으로 돌아가 바꿀 것을 한 번에 적어 보세요.**

## 옷만 바꿔 달라고 했는데

우리는 옷만 오려 내고 새 옷을 붙이는 모습을 떠올려요. 그런데 많은 사진 편집 AI는 사진을 보고, 빈 종이에 처음부터 다시 그려요.

{% include photo-edit/redraw.html %}

그래서 부탁하지 않은 얼굴과 벽도 새로 그린 것이에요. 아주 잘 따라 그리지만, 완전히 똑같지는 않아요.

## 실수는 왜 쌓일까요?

고친 사진을 다시 넣으면 AI에게는 그 사진이 새 원본이에요. 복사한 종이를 또 복사하는 것과 비슷해요.

{% include photo-edit/stack.html %}

KAUST와 Krea AI 연구진이 실제로 이런 실험을 했어요. 인형과 빵이 놓인 사진을 주고 “아무것도 바꾸지 마”라고만 열 번 시켰더니, 실험한 두 모델(Qwen Image Edit, OmniGen2) 모두 색이 번지고 무늬가 생겼어요. 이 두 모델의 결과이니, 지금 나온 모든 AI가 그렇다는 뜻은 아니에요.

## 요즘 AI로 직접 해 봤어요

{% include talk.html who="궁금이" mood="ask" text="요즘 나온 AI도 그래?" %}

AI로 만든 가상의 인물 사진을 Nano Banana 3에 주고 “아무것도 바꾸지 말고 그대로 다시 줘”를 열 번 했어요. 나온 사진을 다음번에 다시 넣었고요.

{% include photo-edit/cheek.html %}

논문 속 그림보다 훨씬 나았어요. 열 번 뒤에도 눈, 코, 입, 점이 거의 그대로라 **같은 사람으로 보여요.** 그런데 볼을 크게 보면 조금씩 붉어지고 가는 줄무늬가 생겨요. 색 차이는 열 번 동안 한 번도 줄지 않고 커졌어요.

## 그래서 처음 사진으로 돌아가요

{% include talk.html who="든든이" right=true text="얼굴이 달라졌으면, 거기서 이어서 고치지 마." %}

똑같이 세 가지를 바꿔도 길이 두 갈래예요.

{% include photo-edit/paths.html %}

정말 그런지도 시험했어요. 셔츠, 벽, 안경, 재킷처럼 열 가지를 하나씩 이어서 고친 사진과, 처음 사진에 마지막 모습을 한 번에 적어 고친 사진이에요.

{% include photo-edit/three.html %}

숫자로 재어도 비슷해요.

{% include photo-edit/result.html %}

한 번에 고친 세 장은 처음 피부색에 더 가까웠고, 가는 줄무늬도 보이지 않았어요.

## 부탁 문장, 이렇게 적어요

구글과 OpenAI의 안내에는 비슷한 말이 나와요. 바꿀 것만 콕 집고, 그대로 둘 것도 적으라는 거예요. OpenAI는 한 번에 하나만 부탁하고, 지킬 것을 매번 다시 적으라고 해요.

1. **바꿀 것은 하나만 적어요.** 어디가 달라졌는지 바로 알 수 있어요.
2. **그대로 둘 것도 적어요.** 얼굴, 머리 모양, 자세, 배경, 빛.
3. **고칠 때마다 다시 적어요.**
4. **얼굴이 달라지면 처음 사진으로 돌아가요.** 지금까지 바꾼 것을 한 번에 모두 적어요.

네 번째는 논문과 안내, 우리 시험을 바탕으로 한 온가족 AI의 제안이에요. 아래에서 골라 내 문장을 만들어 보세요.

{% include photo-edit/ask.html %}

## 안 적은 것은 되돌아와요

처음 사진으로 돌아갈 때 가장 빠뜨리기 쉬운 점이에요.

{% include photo-edit/omit.html %}

ForceEdit 논문도 이 점을 짚어요. 매번 처음 사진을 기준으로 삼으면 어긋남은 멈추지만, 지웠던 것이 되돌아온다고 해요. 그러니 붙여 넣기 전에 이것만 확인하세요.

- 지운 물건을 적었나요?
- 바꾼 배경과 빛을 적었나요?
- 안경이나 배지처럼 나중에 더한 작은 것도 적었나요?

받은 사진은 처음 사진과 나란히 놓고 눈, 코, 입, 그리고 글자를 견주어 보세요. 한 번에 고쳐도 조금은 달라질 수 있어요.

## 백 번 고쳐도 괜찮다는 AI도 나왔어요

12월 30일에 나온 Qwen-Image-3.5는 백 번 넘게 고쳐도 나머지는 그대로 지킨다고 발표했어요. 모나리자의 옷을 500번 갈아입힌 예시도 보여 줘요.

다만 이것은 **회사가 직접 고른 예시와 회사의 주장**이에요. 다른 곳에서 시험한 결과는 아직 찾지 못했어요. 새 AI가 궁금하다면 내 사진으로 “그대로 다시 줘”를 몇 번 해 보고, 처음과 견주어 보세요.

## 이 시험으로 알 수 없는 것

- 사진 한 장으로 했고, 이어서 고치기는 모델마다 한 번씩만 했어요. 다른 사진에서는 다를 수 있어요.
- Nano Banana 3의 결과는 매번 JPEG라는 압축 사진으로 저장됐어요. 그때 생긴 흠집도 섞여 있어요.
- 우리는 바로 앞 사진 한 장만 넣었어요. 앱에서 대화하며 고치면 앞 사진들을 함께 볼 수도 있어 결과가 다를 수 있어요.
- 예전 모델인 Gemini 2.5 Flash Image로 이어서 고쳤을 때는 열 번 뒤 색 차이가 13.7이었어요. 그런데 “빛을 밝게” 부탁한 순간 크게 뛰었으니, 모두 쌓인 실수라고 할 수는 없어요.

**정확히 어디서 어긋나는지는 연구마다 이야기가 조금 달라요.** AI는 사진을 자기만의 압축된 모양으로 바꿔서 고친 뒤, 다시 사진으로 되돌려요. 2025년 REED-VAE 연구는 이렇게 바꾸고 되돌리는 과정이 되풀이되는 점에 주목했어요. 2026년에 나온 다른 연구는 그 과정은 비교적 안정적이고, 그림을 그리는 부분에서 더 크게 어긋난다고 보았어요.

{% include talk.html who="척척이" mood="happy" right=true text="이번엔 진짜 옷만 바꿨어! …같이 확인해 볼래?" %}

{% include questions.html list="요즘 고친 사진의 처음 사진을 아직 가지고 있나요? | 그 사진에서 꼭 그대로여야 하는 것은? | 처음 사진과 나란히 놓으면 무엇이 달라 보이나요?" %}
