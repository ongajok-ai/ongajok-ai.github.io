---
title: AI 사진 편집, 오차는 어디서 생기고 어떻게 쌓일까
title_parts: ["AI 사진 편집,", 오차는 어디서 생기고, 어떻게 쌓일까]
description: 압축하고, 다시 그리고, 되돌리고, 저장하는 한 바퀴를 수식과 논문, 직접 한 시험으로 따라가요
date: 2027-01-02
category: lab
topic: 이미지 생성
cover: /assets/images/lab-photo-edit-drift.jpg
cover_alt: 사진을 줄이고, 다시 그리고, 펴고, 저장하는 한 바퀴. 화살표마다 오차가 생기는 곳에 번호가 붙어 있다.
image: /assets/images/lab-photo-edit-drift-share.jpg
show_cover: false
steps: true
minutes: 30
sources:
  - text: Almog 외, REED-VAE, Computer Graphics Forum, 2025. 그림 CC BY 4.0
    link: 논문 보기 (2504.18989v1)
    url: https://arxiv.org/abs/2504.18989v1
  - text: Wang 외, Why Do DiT Editors Drift?, 사전 공개 논문, 2026.5. 그림 CC BY 4.0
    link: 논문 보기 (2605.08250v1)
    url: https://arxiv.org/abs/2605.08250v1
  - text: Lee 외, ForceEdit, 사전 공개 논문, 2026.12. 그림 CC BY 4.0
    link: 논문 보기 (2612.16323v2)
    url: https://arxiv.org/abs/2612.16323v2
  - text: Zhao 외, On-Policy Self-Distillation for Multi-Turn Image Editing, 사전 공개 논문, 2026.9. 그림 CC BY 4.0
    link: 논문 보기 (2609.35611v1)
    url: https://arxiv.org/abs/2609.35611v1
  - text: Black Forest Labs, FLUX.2 klein 4B, Apache 2.0. 시험에 쓴 VAE와 모양 숫자
    link: 모델과 설정 보기
    url: https://huggingface.co/black-forest-labs/FLUX.2-klein-4B/tree/e7b7dc27f91deacad38e78976d1f2b499d76a294
  - text: Hugging Face diffusers 0.44.0, FLUX.2 klein 파이프라인
    link: 공식 코드 보기
    url: https://github.com/huggingface/diffusers/blob/v0.44.0/src/diffusers/pipelines/flux2/pipeline_flux2_klein.py
  - text: 시험 사진 “피망”, Wilfredo Rodríguez, CC0
    link: 원본 보기
    url: https://commons.wikimedia.org/wiki/File:Green_bell_peppers_at_a_market_in_Maracaibo.jpg
  - text: 시험 사진 “바닷가”, DimiTalen, CC0
    link: 원본 보기
    url: https://commons.wikimedia.org/wiki/File:Beach,_Marker_Wadden,_2022.jpg
  - text: 시험 사진 “성벽”, Jebulon, CC0
    link: 원본 보기
    url: https://commons.wikimedia.org/wiki/File:Part_of_the_city_walls,_from_Alcazaba,_Almeria,_Spain.jpg
---

{% include lab/photo-edit-drift/start.html %}

{% include talk.html who="다정이" mood="ask" text="“그대로 둬”라고만 열 번 했는데, 왜 볼이 빨개졌지?" %}

{% include talk.html who="척척이" mood="wink" right=true text="나는 매번 새로 그렸거든. 어디서 틀렸는지 같이 재 보자!" %}

먼저 답하면, **오차는 줄일 때, 다시 그릴 때, 펼 때, 저장할 때 모두 생겨요. 빨리 쌓이는 것은 매번 같은 쪽으로 치우친 오차예요.** 우리 기록의 색도 헤매지 않고 거의 한쪽으로 갔어요.

어느 쪽이 더 많이 변하는지는 재는 곳에 따라 바뀌었어요. 볼과 이마의 평균색은 Nano Banana 3에 한 바퀴를 통째로 맡겼을 때, 사진 전체의 화소는 다른 모델의 공개 VAE만 되풀이했을 때 더 많이 변했어요. 얼굴 사진 한 장의 결과예요. VAE만 되풀이하는 시험은 다른 사진 세 장으로도 했는데, 네 장 모두 색이 한쪽으로 꾸준히 밀렸어요.

<ol class="lab-toc"><li><a href="#loop"><span>1</span>한 바퀴에서 무슨 일이 일어날까요?</a></li><li><a href="#pile"><span>2</span>오차는 어떻게 쌓일까요?</a></li><li><a href="#record"><span>3</span>우리 기록은 어느 쪽일까요?</a></li><li><a href="#test"><span>4</span>한 부분씩 떼어 시험해요</a></li><li><a href="#papers"><span>5</span>논문 네 편은 무엇을 찾았을까요?</a></li><li><a href="#answer"><span>6</span>그래서 어디서 생기고, 어떻게 쌓일까요?</a></li><li><a href="#code"><span>7</span>직접 돌려 보는 코드</a></li><li><a href="#limits"><span>8</span>한계와 확인 질문</a></li></ol>

## 한 바퀴에서 무슨 일이 일어날까요? {#loop}

사진 편집 AI에게 사진을 한 번 맡기는 일을 **한 바퀴**라고 부를게요. 안이 공개된 모델 FLUX.2 klein 4B를 예로 따라가요. 왼쪽 위의 고칠 사진에서 출발해, 숫자의 모양이 어떻게 바뀌는지 보세요. 빨간 표시 네 개가 오차가 생길 수 있는 곳이에요.

{% include lab/photo-edit-drift/loop.html %}

낯선 이름은 세 개예요.

- **잠재 표현**(latent)은 사진을 작게 압축한 숫자 묶음이에요. 사람이 보는 그림은 아니지만 세로와 가로의 자리는 남아 있어요.
- **VAE**는 사진을 잠재 표현으로 줄이는 인코더와, 도로 사진으로 펴는 디코더의 한 쌍이에요.
- **DiT**는 잠재 표현에서 잡음을 걷어 그림을 만드는 트랜스포머예요. LLM의 트랜스포머와 뼈대가 같고, 단어 토큰 대신 그림 조각 토큰을 봐요.

### 압축했다가 펴기

DiT가 화소를 하나하나 다루면 토큰이 너무 많아져요. 그래서 VAE로 먼저 줄여요. 그 대가로, 아무것도 고치지 않고 줄였다 펴기만 해도 사진이 조금 달라져요.

{% include lab/photo-edit-drift/eq/round.html %}

### 잡음에서 다시 그리기

DiT는 고칠 사진 위에 덧칠하지 않아요. 잡음에서 시작해 새 그림을 만들고, 고칠 사진은 옆에 두고 봐요. 공식 코드를 보면 잡음 토큰 4,096개 뒤에 고칠 사진의 토큰 4,096개를 그대로 이어 붙여요. 오른쪽으로 갈수록 잡음이 걷히는 모습을 보세요.

{% include lab/photo-edit-drift/noise.html %}

배울 때는 반대로 해요. 깨끗한 정답에 잡음을 섞어 놓고, 어느 쪽으로 가야 하는지를 맞혀요. 이런 학습 방법을 **flow matching**이라고 해요.

{% include lab/photo-edit-drift/eq/train.html %}

{% include lab/photo-edit-drift/eq/sample.html %}

두 식을 함께 보면 중요한 점이 드러나요. **고칠 사진을 그대로 옮겨 적는 길이 따로 없어요.** “그대로 둬”라고 부탁해도 모든 토큰을 잡음에서 새로 만들어요. 방향을 조금 틀리면 그만큼 사진에 남아요.

LLM을 안다면 낯익은 문제예요. LLM은 정답 문장을 보며 배우지만, 쓸 때는 자기가 방금 쓴 말을 이어 봐요. 한 번 어긋나면 배운 적 없는 입력을 받게 되죠. 이것을 **노출 편향**(exposure bias)이라고 해요. 사진 편집도 깨끗한 사진으로 배우고, 쓸 때는 자기가 그린 사진을 다시 받아요. 토큰 하나 대신 사진 한 장이 되먹여지는 셈이에요.

### 오차가 생기는 네 곳

1. **줄일 때.** 숫자의 개수가 6분의 1이 돼요. 못 담은 것은 사라져요.
2. **다시 그릴 때.** 방향을 조금씩 틀려요. 부탁하지 않은 곳도 함께 새로 그려요.
3. **펼 때.** 디코더가 빈 곳을 그럴듯하게 채워요. 이어서 0~255의 정수로 반올림해요.
4. **저장할 때.** JPEG는 눈에 덜 띄는 잔무늬와 색 정보를 덜어 내요.

## 오차는 어떻게 쌓일까요? {#pile}

한 번의 오차가 작아도 열 번 뒤는 두 갈래로 달라져요. 매번 같은 쪽으로 밀리는 오차는 **치우친 오차**, 매번 아무 쪽으로나 튀는 오차는 **무작위 오차**라고 부를게요. 먼저 가장 단순한 모형이에요.

{% include lab/photo-edit-drift/eq/sum.html %}

아래 그림에서는 두 선이 만나는 네 번째를 보세요. 그 앞뒤로 누가 더 큰지가 바뀌어요.

{% include lab/photo-edit-drift/model.html %}

이 모형에는 가정이 네 개 있어요. 앞의 오차는 줄지도 커지지도 않고 그대로 남아요. 치우침은 매번 같아요. 무작위 오차의 크기도 늘 비슷해요. 그리고 무작위 오차끼리는 서로 상관이 없어요. 실제 모델이 이것을 지킬 까닭은 없으니, 재어 봐야 해요.

## 우리 기록은 어느 쪽일까요? {#record}

쉬운 글을 쓸 때 Nano Banana 3에 “그대로 다시 줘”를 열 번 이어서 부탁한 기록이 있어요. 두 볼과 이마, 세 자리의 평균색이 처음에서 얼마나 멀어졌는지 재요.

{% include lab/photo-edit-drift/eq/color.html %}

열 번의 값을 모두 그렸어요. 빨간 점이 곧은 선과 휜 점선 가운데 어느 쪽에 가까운지 보세요.

{% include lab/photo-edit-drift/growth.html %}

점들은 **휜 점선에 더 가까워요.** 점과 선의 차이(RMSE)는 제곱근 쪽이 0.14, 비례 쪽이 0.23이에요. 그러면 무작위 오차일까요? 여기서 멈추면 틀려요. 거리만 재면 **어느 쪽으로 갔는지**가 사라지거든요.

이번에는 색이 옮겨 간 길을 그려요. 무작위라면 가는 길처럼 헤매야 해요.

{% include lab/photo-edit-drift/path.html %}

우리 기록은 빨강 쪽으로 거의 곧게 갔어요. 이것을 숫자로 만드는 방법이 걸음끼리의 코사인이에요.

{% include lab/photo-edit-drift/eq/cos.html %}

우연히 이렇게 곧게 갈 수도 있을까요? 걸음의 길이는 그대로 두고 방향만 무작위로 바꾼 길을 20만 번 만들어 봤어요. 곧은 정도(처음에서 끝까지의 거리 ÷ 걸은 길이)는 평균 0.33이었고, 우리 기록은 **0.94**예요. 20만 번 가운데 우리 기록만큼 곧은 길은 한 번도 없었어요. 걸음마다 방향이 완전히 무작위라는 설명은 이 기록과 맞지 않아요.

그럼 왜 곡선이 누웠을까요? 뒤로 갈수록 걸음이 대체로 짧았어요. 앞 다섯 걸음은 더해서 1.70만큼, 뒤 다섯 걸음은 0.98만큼 갔어요. 치우친 모형에 “멀리 가면 조금 되돌아온다”를 더하면 이런 모양이 나와요.

{% include lab/photo-edit-drift/eq/brake.html %}

이 모형과 점의 차이는 0.08로 셋 가운데 가장 작아요. 다만 맞추는 숫자를 하나 더 썼으니 더 잘 맞는 것이 당연하기도 해요. **사진 한 장을 한 번 이어 간 기록이라 증명은 아니에요.** 말할 수 있는 것은 여기까지예요. 한쪽으로 치우친 오차가 있었던 것으로 보이고, 뒤 다섯 걸음은 앞 다섯 걸음보다 평균으로 짧았어요. 마지막 걸음은 다시 커졌으니, 정말로 되돌아오는 힘이 있는지는 알 수 없어요.

## 한 부분씩 떼어 시험해요 {#test}

우리 기록에는 줄이기, 다시 그리기, 펴기, 저장하기가 모두 섞여 있어요. 그래서 같은 처음 사진으로 **떼어 낼 수 있는 두 부분만** 따로 열 번씩 되풀이했어요. 우리 기록은 **AI 한 바퀴**라고 부를게요.

- **VAE만.** 공개된 FLUX.2 klein 4B의 VAE로 줄였다 펴고, 8비트 사진으로 만들어 다시 넣어요. DiT는 쓰지 않아요.
- **JPEG만.** 품질 100, 색 정보 4:2:0으로 저장하고 다시 열어요. 우리 기록의 파일에서 읽은 설정과 비슷하게 맞췄어요.

손잡이를 밀어 세 갈래를 견주어 보세요. 먼저 볼의 결을, 다음에는 “사진 전체”로 바꿔 머리카락과 옷의 색을 보세요.

{% include lab/photo-edit-drift/play.html %}

### 볼과 이마에서는 AI 한 바퀴가 가장 많이 변했어요

세 점의 줄이 얼마나 벌어지는지 보세요.

{% include lab/photo-edit-drift/three.html %}

열 번 뒤의 색 차이는 AI 한 바퀴 2.51, VAE만 1.44, JPEG만 0.02예요. VAE의 걸음은 우리 기록보다 더 한결같아요. 잇따른 걸음의 코사인이 평균 0.99이고, 크기도 제곱근(RMSE 0.12)보다 횟수에 비례하는 선(0.07)에 가까워요. 같은 신경망이 같은 계산을 되풀이하며 비슷한 쪽으로 밀었다는 뜻이에요. 잡음을 새로 뽑지 않아도 오차는 이렇게 쌓여요.

### 사진 전체를 재면 순서가 뒤집혀요

여기서 예상과 다른 결과가 나왔어요. 가운데 칸의 순서를 보세요.

{% include lab/photo-edit-drift/measure.html %}

세 자리의 평균색만 재면 VAE는 얌전해 보여요. 그런데 화소마다 재면 VAE가 가장 많이 변했어요. 사진을 보면 검은 머리는 갈색으로 뜨고, 회색 옷은 푸르게 변하고, 목에는 벌레 먹은 듯한 잔무늬가 생겼어요. **어디를 어떻게 재느냐에 따라 순서가 바뀌어요.** 다음 절의 논문들이 서로 어긋나 보이는 까닭도 여기에 닿아 있어요.

### 다른 사진에서는 VAE가 더 크게 밀었어요

얼굴 사진만의 일일까요? 피망, 바닷가, 성벽 사진으로 VAE와 JPEG를 똑같이 열 번씩 되풀이했어요. 처음과 열 번 뒤의 색을 견준 다음, 표에서 VAE의 “세 자리” 칸을 보세요.

{% include lab/photo-edit-drift/photos.html %}

얼굴 사진이 오히려 **가장 적게 변한 사진**이었어요. 같은 좌표에서 잰 색 차이가 얼굴은 1.44, 나머지는 5.52~7.20이에요. 얼굴 한 장만 보고 “VAE는 색을 조금만 바꾼다”고 했다면 틀릴 뻔했어요.

쌓이는 모양은 네 장이 같아요. 잇따른 걸음의 코사인은 네 장 모두 평균 0.99쯤이고, 색 차이는 제곱근보다 횟수에 비례하는 선에 가까워요. 네 장 모두 빨강 쪽으로 밀렸지만, 밝기는 갈렸어요. 얼굴과 피망은 밝아지고 바닷가와 성벽은 어두워졌어요. 같은 VAE라도 **얼마나, 어느 쪽으로 미는지는 사진에 따라 달라요.**

JPEG만 되풀이한 쪽은 네 장 모두 작았어요. 세 자리에서는 0.31을 넘지 않았어요.

### 이 시험이 말해 주지 않는 것

변한 방향도 달라요. VAE는 피부와 머리를 밝게 했고, Nano Banana 3은 둘 다 어둡게 했어요. 그래도 “그러니 Nano Banana 3의 VAE는 잘못이 없다”라고는 말할 수 없어요. 그 모델이 안에서 무엇을 쓰는지, 어떻게 저장하는지는 공개되지 않았어요. 우리가 시험한 것은 **다른 모델의 VAE**예요.

JPEG는 품질에 따라서도 달랐어요. 품질 75로 낮추면 첫 번째에 0.09만큼 변한 뒤 거의 멈췄어요. 같은 설정으로 다시 저장하면 이미 덜어 낸 것을 또 덜어 낼 일이 적기 때문으로 보여요. 사진을 자르거나 크기를 바꿔 가며 저장하면 다를 수 있어요.

## 논문 네 편은 무엇을 찾았을까요? {#papers}

여러 번 고치면 사진이 무너진다는 점은 네 편이 모두 같아요. 까닭을 어디서 찾는지가 달라요. 첫 편은 학술지에 실렸고, 나머지 세 편은 아직 심사를 거쳤는지 확인하지 못한 사전 공개 논문이에요.

### REED-VAE: 줄였다 펴기만 해도 망가져요

이 논문은 DiT를 빼고 **VAE 왕복만** 되풀이했어요. 윗줄의 호랑이가 몇 번째부터 달라 보이는지 찾아보세요.

{% include lab/photo-edit-drift/paper.html img="paper-reed-fig2.webp" w="1400" h="521" alt="같은 호랑이 사진을 0번부터 25번까지 VAE에 왕복시킨 두 줄. 윗줄은 점점 얼룩덜룩해지고 아랫줄은 비슷하게 남는다." who="Almog 외" id="2504.18989" title="REED-VAE" n="그림 2(3쪽)" change="논문 쪽에서 그림만 잘라 크기를 줄였어요." look="윗줄 Vanilla-VAE: 원래 VAE(Stable Diffusion 2.1). 10번부터 색 얼룩이 보이고 25번에는 줄무늬가 깨져요. | 아랫줄 REED-VAE: 새로 가르친 VAE. | 아래 숫자 Num. Encode/Decode Iterations: 줄였다 편 횟수." %}

논문은 VAE가 잃는 것이 쌓인다고 봐요. 그래서 인코더는 그대로 두고, **여러 번 왕복해도 버티는 디코더**를 새로 가르쳤어요. 왕복 횟수는 네 번에서 시작해 차츰 늘려요.

{% include lab/photo-edit-drift/eq/reed.html %}

더 새로운 VAE라면 괜찮을까요? 부록의 표에서 5번 칸과 25번 칸을 견주어 보세요. 시작은 작아도 모두 커져요.

{% include lab/photo-edit-drift/reed-table.html %}

한계도 있어요. 논문은 30번이 넘어가면 REED-VAE도 나빠진다고 적었어요(9쪽).

### Why Do DiT Editors Drift?: 색을 끌고 가는 것은 DiT예요

이 논문은 FLUX.2와 SD3에 “그대로 둬”를 열 번 부탁하고, 한 바퀴를 둘로 나눴어요.

{% include lab/photo-edit-drift/eq/split.html %}

그리고 사진을 **저주파**와 **고주파**로 갈라 봤어요. 저주파는 하늘의 색이나 전체 밝기처럼 천천히 변하는 것, 고주파는 머리카락이나 글자 테두리처럼 촘촘히 변하는 것이에요. 아랫줄, 열 번 뒤의 하늘색을 견주어 보세요.

{% include lab/photo-edit-drift/paper.html img="paper-lfa-fig5.webp" w="1280" h="436" alt="노을 사진의 저주파와 고주파를 첫 번째와 열 번째로 견준 그림. VAE와 DiT를 함께 쓴 것, VAE만, DiT만의 세 묶음이다." who="Wang 외" id="2605.08250" title="Why Do DiT Editors Drift?" n="그림 5" change="크기만 줄였어요." look="Original: 처음 사진. | 묶음마다 윗줄은 1번, 아랫줄은 10번 뒤. 왼쪽 칸은 저주파, 오른쪽 칸은 고주파예요. | VAE+DiT는 한 바퀴 전체, VAE Only는 왕복만, DiT Only는 다시 그리기만 한 결과예요." %}

논문의 결론은 **저주파 어긋남은 DiT가 끌고 가고, VAE는 비교적 안정적**이라는 것이에요. 그런데 우리 눈에는 가운데 VAE Only의 하늘도 자홍색으로 변해 보여요. “VAE는 색을 안 바꾼다”로 읽으면 안 돼요.

다음 그래프는 두 몫을 주파수마다 견줘요. 왼쪽 Flux의 선이 0 아래로 내려가는 곳을 찾아보세요.

{% include lab/photo-edit-drift/paper.html img="paper-lfa-fig2.webp" w="1280" h="592" alt="가로는 주파수, 세로는 DiT와 VAE의 상대 차이를 그린 그래프 두 개. Flux는 저주파에서만 0보다 크고, SD3는 모든 곳에서 0보다 크다." who="Wang 외" id="2605.08250" title="Why Do DiT Editors Drift?" n="그림 2(2쪽)" change="크기만 줄였어요." look="가로 Frequency Radius: 오른쪽일수록 촘촘한 무늬(고주파). | 세로 Relative Difference: 0보다 크면 DiT 몫이, 작으면 VAE 몫이 커요. | 왼쪽 Flux는 저주파에서만 DiT가 크고, 오른쪽 SD3는 어디서나 DiT가 커요. 두 그래프는 세로 눈금이 크게 달라요." %}

논문의 그림 설명은 두 모델 모두 고주파에서 VAE 몫이 더 크다고 적었어요. 그런데 그림 속 SD3의 선은 내내 0보다 위에 있어요. 까닭은 본문에서 찾지 못했으니, 이 글에서는 Flux 쪽만 근거로 삼을게요.

고치는 법은 VAE-LFA예요. 모델을 다시 가르치지 않고, 바퀴마다 저주파의 평균과 퍼진 정도를 앞선 바퀴들에 맞춰요.

{% include lab/photo-edit-drift/eq/lfa.html %}

대신 사진 전체의 색을 바꿔 달라는 부탁은 약해질 수 있다고 스스로 적었어요(9쪽).

### ForceEdit: 까닭은 둘이고, 색에는 방향이 있어요

이 논문은 까닭을 둘로 나눠요. 하나는 **바퀴마다 더해지는 오차**예요. VAE와 8비트 사진을 거치며 잃는 것, 그리고 모델이 늘 같은 쪽으로 색을 칠하는 버릇이 들어가요. 다른 하나는 처음 사진에 매달리면 지운 것이 되돌아오는 **기억의 충돌**이에요.

우리가 3절에서 본 방향 이야기가 여기 있어요. 왼쪽에서는 주황 선(원래 모델)이 처음에 어느 기준선과 나란한지, 오른쪽에서는 주황 막대가 0의 위인지 아래인지 보세요.

{% include lab/photo-edit-drift/paper.html img="paper-force-fig3.webp" w="1200" h="720" alt="왼쪽은 횟수에 따른 색 이동의 크기, 오른쪽은 잇따른 색 이동의 코사인. 원래 모델은 네 모델 모두 코사인이 0보다 크다." who="Lee 외" id="2612.16323" title="ForceEdit" n="그림 3(4쪽)" change="크기만 줄였어요." look="왼쪽 Color shift: 처음에서 옮겨 간 색. 가로 Turn E는 횟수예요. ∝E는 횟수에 비례, ∝√E는 제곱근에 비례하는 기준선이에요. | 두 축 모두 눈금 한 칸이 몇 배를 뜻하는 로그 눈금이에요. | 오른쪽: 잇따른 색 이동의 코사인. same direction은 같은 쪽, reverses는 되돌아감이에요. | Vanilla는 원래 모델, DSF only와 PAB only는 두 방법을 하나씩만 쓴 것, ForceEdit은 둘 다 쓴 것이에요." %}

원래 모델은 네 모델 모두 코사인이 0보다 커요. 매번 비슷한 쪽으로 민다는 뜻이에요. 크기는 처음에 횟수에 비례하듯 커지다가 수십 번 뒤에는 평평해져요. 치우침의 방향은 모델마다 달라요. 논문의 klein 4B는 어둡고 차가운 쪽, SenseNova는 어둡고 노란 쪽이에요.

첫 번째 처방은 그 버릇을 재서 빼는 것이에요.

{% include lab/photo-edit-drift/eq/debias.html %}

두 번째 처방은 기준 사진이에요. 세 줄에서 모자와 가방이 어떻게 되는지 견주어 보세요.

{% include lab/photo-edit-drift/anchor.html %}

{% include lab/photo-edit-drift/eq/anchor.html %}

저장 방법도 견주었어요. 위쪽 세 막대를 보세요. 사진으로 펴지 않고 잠재 표현째 넘기면 덜 변하지만, 여전히 많이 변해요.

{% include lab/photo-edit-drift/codec.html %}

JPEG가 PNG보다 꼭 나쁜 것도 아니었어요. 손실 압축이 늘 더 큰 색 차이를 만든다고 짐작하면 틀릴 수 있어요.

### On-Policy Self-Distillation: 자기가 낸 흠집으로 배워요

이 논문은 1절의 노출 편향을 정면으로 봐요. 두 모델에 “아무것도 바꾸지 마”를 열 번 부탁한 그림이에요. 2번과 4번 사이를 보세요.

{% include lab/photo-edit-drift/paper.html img="paper-opsd-fig1.webp" w="1280" h="501" alt="나무 곰과 사자상, 크루아상 사진을 두 모델이 열 번 되풀이한 결과. 윗줄은 네 번째부터 색 점으로 뒤덮이고, 아랫줄은 천천히 얼룩이 는다." who="Zhao 외" id="2609.35611" title="On-Policy Self-Distillation for Multi-Turn Image Editing" n="그림 1(1쪽)" change="크기만 줄였어요." look="Turn은 횟수, 맨 아래 문장은 “아무것도 바꾸지 마”라는 부탁이에요. | 윗줄 Qwen Image Edit은 4번에 이미 무너져요. | 아랫줄 OmniGen2는 배경의 점이 조금씩 늘어요." %}

배울 때는 깨끗한 사진만 보았는데, 쓸 때는 흠집 난 사진을 받아요. 배운 적 없는 입력이라 흠집이 더 커질 수 있어요. 그래서 쓸 때와 같은 조건을 만들어 다시 가르쳐요. 사람이 만든 정답은 없어도 돼요. 같은 모델이 깨끗한 사진을 보고 낸 답이 선생이에요.

{% include lab/photo-edit-drift/student.html %}

{% include lab/photo-edit-drift/eq/opsd.html %}

열 번의 부탁을 모두 잘 해낸 비율은 모델에 따라 0.03~0.15에서 0.38~0.52로 올랐고, 사진이 무너진 비율은 0.25~0.61에서 0.04 이하로 내려갔어요(7쪽 표 1). 다만 이 논문은 VAE와 DiT의 몫을 따로 재지는 않았어요.

### 서로 어긋나 보이는 까닭

“VAE 탓”과 “DiT 탓”이 부딪히는 것처럼 보여요. 표에서는 가운데 두 칸, 무엇을 되풀이했고 무엇을 쟀는지를 먼저 보세요.

{% include lab/photo-edit-drift/compare.html %}

되풀이한 것도, 모델도, 잰 자도 달라요. 사진 전체의 화소를 재면 잔무늬의 손상이 크게 잡히고, 넓은 곳의 평균색을 재면 색 버릇이 크게 잡혀요. 그래서 한쪽이 틀렸다기보다 **다른 오차를 보았다**고 읽는 편이 맞아요. 이것은 네 편을 견준 우리의 해석이에요.

같은 처방의 점수도 엇갈려요. VAE-LFA는 자기 논문에서 눈에 띄는 차이(LPIPS, 작을수록 좋음)를 0.36에서 0.17로 줄였어요. FLUX.2로 실제 사진을 “그대로 둬” 열 번 한 점수예요(7쪽 표 1). 그런데 ForceEdit의 시험(6쪽 표 2, klein 9B로 진짜 편집 열다섯 번)에서는 화소 점수는 좋아지고 LPIPS는 0.028에서 0.043으로 나빠졌어요. 부탁의 종류와 모델이 달라서, 어느 한 숫자를 그대로 옮겨 쓰면 안 돼요.

## 그래서 어디서 생기고, 어떻게 쌓일까요? {#answer}

이제 처음 질문에 답할 수 있어요.

**어디서 생길까요?** 네 곳 모두예요. 다만 맡는 몫이 달라요.

- **다시 그리기**는 모델의 색 버릇을 더해요. 논문 두 편이 넓은 곳의 색이 밀리는 까닭으로 꼽았어요.
- **VAE**는 잔무늬를 바꿔요. 우리 시험에서는 사진 네 장 모두 색도 꾸준히 밀었어요. “VAE는 잔무늬, DiT는 색”으로 딱 나뉘지는 않아요.
- **저장**은 우리 시험에서 가장 작았어요. 같은 자리, 같은 설정으로 되풀이한 JPEG에 한한 이야기예요.

**어떻게 쌓일까요?** 치우친 오차는 횟수에 비례하듯 쌓이고, 무작위 오차는 제곱근처럼 천천히 쌓여요. 하지만 곡선의 모양만으로는 둘을 가를 수 없어요. 걸음이 짧아지면 치우친 오차도 누운 곡선을 그려요. **방향까지 재야 해요.**

그래서 고치는 법도 둘로 모여요. 치우침을 재서 빼거나, 깨끗한 기준을 곁에 두는 것이에요. 사진을 고치는 사람이 지금 쓸 수 있는 방법은 두 번째와 닮았어요. 이어서 고치지 말고 처음 사진으로 돌아가, 바꿀 것을 한 번에 적는 거예요.

## 직접 돌려 보는 코드 {#code}

색 차이를 재는 부분은 이것이 전부예요. 자리마다 평균색을 낸 뒤 거리를 재요.

```python
def compare(a, b):  # a: 처음, b: 나중
    # 밝기, 빨강, 노랑 쪽의 차이 3개
    d = b["mean"] - a["mean"]
    return np.linalg.norm(d)
```

VAE 한 바퀴도 짧아요. 주석에 적은 모양을 1절 그림과 견주어 보세요.

```python
# x: (1, 3, 1024, 1024), 값은 -1~1
z = vae.encode(x).latent_dist.mode()
# z: (1, 32, 128, 128)
y = vae.decode(z).sample
# y: (1, 3, 1024, 1024), 다시 8비트로
y = (y / 2 + .5).clamp(0, 1)
y = (y * 255).round().byte()
```

`mode()`는 확률 분포에서 가장 그럴듯한 값 하나를 쓴다는 뜻이에요. 공식 편집 코드도 이렇게 해서, 왕복할 때 무작위가 끼어들지 않아요.

아래 전체 코드를 `drift.py`로 저장하고 `uv run drift.py 사진.jpg`를 실행하면 돼요. 사진은 가운데를 정사각형으로 잘라 써요. VAE 파일(168MB)은 처음 한 번만 내려받아요. 모델 없이 JPEG만 보려면 `--only jpeg`를 붙여요. 1024×1024에서는 메모리를 많이 써요. 우리 컴퓨터에서는 512×512 한 번에도 4.4GB를 썼으니, 모자라면 `--side 512`로 줄이세요. 재는 자리는 우리 얼굴 사진에 맞춘 것이니, 다른 사진이라면 `SPOTS`를 바꾸세요.

{% include lab/photo-edit-drift/code.html %}

## 한계와 확인 질문 {#limits}

- **사진이 적어요.** 세 갈래를 모두 견준 것은 얼굴 사진 한 장뿐이에요. VAE와 JPEG는 네 장으로 했지만, AI 한 바퀴는 다른 사진으로 해 보지 않았어요.
- **Nano Banana 3의 속은 몰라요.** 공개 VAE와 JPEG 결과는 견줄 거리일 뿐, 그 모델의 원인을 밝힌 것이 아니에요.
- **DiT만 떼어 재지는 못했어요.** 우리 기록은 한 바퀴 전체예요. DiT의 몫은 논문의 결과로만 말했어요.
- **세 갈래의 차이를 그대로 빼면 안 돼요.** 모델이 다르고, 앞에서 본 것처럼 몫끼리 서로 지우기도 해요.
- **재는 자리는 셋이에요.** 얼굴에서는 두 볼과 이마의 평균색이라 눈매나 글자가 달라진 것은 잡지 못해요.
- **논문 부록은 일부만 읽었어요.** 본문은 모두 읽었고, 부록은 이 글에 쓴 표와 관련된 쪽을 중심으로 봤어요.

### 남에게 설명할 수 있나요?

먼저 답을 말해 보고 눌러 보세요.

{% include lab/photo-edit-drift/quiz.html %}

### 더 읽을 순서

1. [ForceEdit](https://arxiv.org/abs/2612.16323) 1~4쪽. 까닭을 둘로 나누는 그림과 방향을 재는 그림이 이 글과 가장 가까워요.
2. [Why Do DiT Editors Drift?](https://arxiv.org/abs/2605.08250) 3.4절. DiT만, VAE만 떼어 보는 시험의 설계를 보세요.
3. [REED-VAE](https://arxiv.org/abs/2504.18989) 3~5쪽. VAE를 더 알고 싶을 때 읽어요.
4. [On-Policy Self-Distillation](https://arxiv.org/abs/2609.35611) 3절. 학습 방법까지 궁금할 때 읽어요.
5. 바탕이 되는 세 편. 잠재 공간에서 그리는 [Latent Diffusion](https://arxiv.org/abs/2112.10752), 방향을 배우는 [Flow Matching](https://arxiv.org/abs/2210.02747), 트랜스포머로 그리는 [DiT](https://arxiv.org/abs/2212.09748).
