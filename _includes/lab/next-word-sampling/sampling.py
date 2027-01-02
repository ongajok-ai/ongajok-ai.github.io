# /// script
# requires-python = ">=3.12"
# dependencies = ["torch>=2.6", "transformers>=5.0"]
# ///
"""다음 토큰의 점수를 보고, 온도·top-k·top-p·min-p로 골라 본다.
uv run sampling.py "늦어서 죄송합니다. 차가 너무" --t 0.7 --p 0.9
"""
import argparse
from collections import Counter

import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

MODEL = "Qwen/Qwen3-1.7B-Base"  # Apache 2.0
REV = "ea980cb0a6c2ae4b936e82123acc929f1cec04c1"


def cut(z, t=1.0, k=0, p=1.0, min_p=0.0):
    """점수 z (어휘 크기,) -> 자르고 다시 맞춘 확률 (어휘 크기,)"""
    if t == 0:  # 그리디: 1등 하나에게 모두 준다(동점이면 그중 하나)
        return torch.nn.functional.one_hot(z.argmax(), z.numel()).float()
    q = (z / t).softmax(-1)
    if k:  # k등보다 낮으면 0. k등과 동점이면 함께 남는다
        q = q * (q >= q.topk(k).values[-1])
        q = q / q.sum()
    if p < 1:  # 큰 것부터 더해 p에 닿을 때까지만 남긴다
        s, i = q.sort(descending=True)
        before = s.cumsum(-1) - s  # 나보다 앞선 것들의 합
        q = torch.zeros_like(q).scatter(0, i, s * (before < p))
        q = q / q.sum()
    if min_p:  # 1등 확률의 min_p배보다 작으면 0
        q = q * (q >= min_p * q.max())
        q = q / q.sum()
    return q


def check():
    """만든 점수 네 개로 손계산과 견준다. 확률은 0.5, 0.25, 0.15, 0.1"""
    z = torch.tensor([0.5, 0.25, 0.15, 0.1]).log()
    near = lambda a, b: torch.allclose(a, torch.tensor(b), atol=1e-4)
    assert near(cut(z, k=2), [2 / 3, 1 / 3, 0, 0])
    assert near(cut(z, p=0.8), [5 / 9, 2.5 / 9, 1.5 / 9, 0])
    assert near(cut(z, min_p=0.4), [2 / 3, 1 / 3, 0, 0])
    assert near(cut(z, t=0), [1.0, 0, 0, 0])


if __name__ == "__main__":
    a = argparse.ArgumentParser()
    a.add_argument("text")
    a.add_argument("--t", type=float, default=1.0)
    a.add_argument("--k", type=int, default=0)
    a.add_argument("--p", type=float, default=1.0)
    a.add_argument("--min-p", type=float, default=0.0)
    a.add_argument("--model", default=MODEL)
    a = a.parse_args()
    check()

    rev = REV if a.model == MODEL else None
    tok = AutoTokenizer.from_pretrained(a.model, revision=rev)
    lm = AutoModelForCausalLM.from_pretrained(a.model, revision=rev, dtype=torch.float32)
    x = tok(a.text, return_tensors="pt")  # input_ids: (1, 토큰 수)
    with torch.no_grad():
        z = lm(**x).logits[0, -1]  # 마지막 자리의 점수: (151936,)

    before, after = cut(z), cut(z, a.t, a.k, a.p, a.min_p)
    print(f"남은 후보 {(after > 0).sum()}개")
    for i in before.topk(10).indices.tolist():
        # 글자의 조각이면 �로 보인다
        print(f"{tok.decode([i])!r:12} {before[i]:7.2%} -> {after[i]:7.2%}")
    torch.manual_seed(0)
    picks = torch.multinomial(after, 100, replacement=True).tolist()
    print("100번 뽑기:", Counter(tok.decode([i]) for i in picks).most_common(8))
