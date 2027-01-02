# /// script
# dependencies = ["numpy"]
# ///
"""싼 모델의 확신으로 넘길지 정하고, 고른 적 없는 자료로 잰다.
자료: AutoMix 공식 저장소(Apache-2.0)가 잇는 automix_data.zip
      https://github.com/automix-llm/automix
사용: uv run cascade.py automix_data.zip coqa
"""
import io, json, sys, zipfile
import numpy as np

SMALL, LARGE, CHECK = 0.02, 0.59, 0.02  # 100만 토큰어치 값(달러). 검사는 싼 모델 한 번 값
BUDGET = LARGE / 2                      # 늘 비싼 모델을 쓸 때의 절반까지
CUTS = np.arange(10) / 8                # 확신은 0, 1/8, ..., 1. 확신 < 문턱이면 넘긴다


def load(path, task):
    rows = {"train": [], "val": []}
    with zipfile.ZipFile(path) as z, z.open("automix_release_with_decision.jsonl") as f:
        for line in io.TextIOWrapper(f, "utf-8"):
            d = json.loads(line)
            if d["dataset"] == task:
                rows[d["split"]].append((d["p_ver_13b"], d["llama13b_f1"], d["llama70b_f1"]))
    return [np.array(rows[k]).T for k in ("train", "val")]  # 고르는 자료, 재는 자료


def cascade(p, small, large, cut):
    up = p < cut                                    # 넘길 요청
    cost = SMALL + CHECK + up.mean() * LARGE        # 글의 비용 식
    return cost, np.where(up, large, small).mean()  # 넘긴 것은 비싼 모델의 답


def mix(cost, small, large):
    """같은 돈으로 아무 요청이나 비싼 모델에 바로 보낼 때의 점수. 비용이 LARGE를 넘으면 늘 비싼 모델의 점수"""
    share = np.clip((cost - SMALL) / (LARGE - SMALL), 0, 1)
    return small.mean() + share * (large.mean() - small.mean())


def pick(p, small, large):
    """예산 안에서 점수가 가장 높은 문턱"""
    tried = [(score, -cost, cut) for cut in CUTS
             for cost, score in [cascade(p, small, large, cut)] if cost <= BUDGET]
    return max(tried)[2]


def check():
    p, s, l = np.array([[.1, .9, .2, .8], [0, 1, 0, 1], [1, 1, 1, 1]], float)
    cost, score = cascade(p, s, l, .5)              # 틀린 둘만 정확히 넘긴다
    assert score == 1 and np.isclose(cost, .04 + .5 * .59)
    assert np.isclose(mix(SMALL, s, l), .5) and np.isclose(mix(LARGE, s, l), 1)


if __name__ == "__main__":
    check()
    choose, test = load(sys.argv[1], sys.argv[2])
    cut = pick(*choose)
    for name, data in (("고른 자료", choose), ("재는 자료", test)):
        cost, score = cascade(*data, cut)
        print(f"{name} {data.shape[1]:>5}개 | 문턱 {cut:.3f} | 넘김 {(data[0] < cut).mean():.1%}"
              f" | {cost:.3f}달러 | 점수 {score:.3f} | 같은 돈 무작위 {mix(cost, *data[1:]):.3f}")
    print(f"늘 싼 모델 {test[1].mean():.3f} · 늘 비싼 모델 {test[2].mean():.3f}")
