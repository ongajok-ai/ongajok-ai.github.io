# /// script
# requires-python = ">=3.10"
# dependencies = ["torch", "transformers", "safetensors", "pyarrow", "numpy"]
# ///
"""코드만 있는 모델과 가중치까지 있는 모델을 견준다.

uv run weights.py 모델폴더 글.parquet     (512토큰 이상인 글.txt도 된다)
모델폴더: HuggingFaceTB/SmolLM2-135M의 파일을 받아 둔 곳
"""
import json, math, pathlib, sys
import numpy as np
import torch
from transformers import AutoConfig, AutoModelForCausalLM, AutoTokenizer

GROUP = 64  # 눈금 하나를 나눠 쓰는 숫자의 개수


def squeeze(w, bits):
    """64개씩 묶어 눈금을 정하고 b비트 정수로 반올림한다.
    돌려주는 것: 다시 편 가중치, 비트와 눈금을 더한 바이트 수(파일은 안 쓴다)"""
    flat = w.float().reshape(-1)
    pad = -flat.numel() % GROUP
    g = torch.nn.functional.pad(flat, (0, pad)).reshape(-1, GROUP)
    top = 2 ** (bits - 1) - 1  # 4비트면 -7~7
    step = (g.abs().amax(1, keepdim=True) / top).half().float()
    step = step.clamp(min=1e-7)  # 0으로 나누지 않게
    q = (g / step).round().clamp(-top, top)
    code = (q + top).to(torch.uint8).reshape(-1)[: flat.numel()]
    # 정수에서 쓰는 비트만 남겨 빈틈없이 붙인다
    raw = np.unpackbits(code.numpy()[:, None], axis=1)[:, 8 - bits:]
    size = np.packbits(raw.reshape(-1)).nbytes + step.numel() * 2
    back = (q * step).reshape(-1)[: flat.numel()].reshape(w.shape)
    return back, size


@torch.no_grad()
def loss_of(model, ids):
    """다음 토큰을 맞히는 손실(nats). 낮을수록 잘 맞힌다."""
    each = []
    for row in ids.split(4):
        out = model(row).logits[:, :-1].float()
        each.append(torch.nn.functional.cross_entropy(
            out.transpose(1, 2), row[:, 1:], reduction="none").mean(1))
    return torch.cat(each)


@torch.no_grad()
def write(model, tok, text, n=24):
    ids = tok(text, return_tensors="pt").input_ids
    out = model.generate(ids, attention_mask=torch.ones_like(ids),
                         max_new_tokens=n, do_sample=False, pad_token_id=0)
    return tok.decode(out[0, ids.shape[1]:])


def read(path):
    if path.endswith(".parquet"):
        import pyarrow.parquet as pq
        return "".join(pq.read_table(path)["text"].to_pylist())
    return pathlib.Path(path).read_text()


def main(folder, path, rows=64, width=512):
    torch.set_num_threads(4)
    torch.manual_seed(0)
    tok = AutoTokenizer.from_pretrained(folder)
    cut = tok(read(path)[:2_000_000]).input_ids
    rows = min(rows, len(cut) // width)
    if rows == 0:
        sys.exit(f"글이 너무 짧아요. {len(cut)}토큰인데 {width}토큰은 있어야 해요.")
    ids = torch.tensor(cut[: rows * width]).reshape(rows, width)
    say = "The capital of France is"

    config = AutoConfig.from_pretrained(folder)
    blank = AutoModelForCausalLM.from_config(config).float().eval()
    real = AutoModelForCausalLM.from_pretrained(
        folder, dtype=torch.float32).eval()
    n = sum(p.numel() for p in real.parameters())
    print(f"파라미터 {n:,}개, 글 {rows * (width - 1):,}토큰")
    print(f"찍기      손실 {math.log(config.vocab_size):.2f}")
    for name, m in (("코드만", blank), ("가중치까지", real)):
        print(f"{name}  손실 {loss_of(m, ids).mean():.2f}"
              f"  {write(m, tok, say)!r}")

    keep = {k: p.detach().clone() for k, p in real.named_parameters()}
    for bits in (8, 6, 5, 4, 3, 2):
        size = 0
        for k, p in real.named_parameters():
            if p.dim() == 2:  # 행렬만 줄이고 정규화 숫자는 16비트로 둔다
                back, s = squeeze(keep[k], bits)
                p.data.copy_(back)
                size += s
            else:
                size += p.numel() * 2
        print(f"{bits}비트  {size / 1e6:6.1f}MB"
              f"  손실 {loss_of(real, ids).mean():.2f}"
              f"  {write(real, tok, say, 12)!r}")


if __name__ == "__main__":
    # 확인: 8비트로 줄였다 편 값은 눈금 반 칸보다 많이 틀리지 않는다
    t = torch.randn(3, 100)
    b, s = squeeze(t, 8)
    assert (t - b).abs().max() <= t.abs().max() / 127 * 0.51
    assert s == 300 + 5 * 2 and squeeze(t, 4)[1] == 150 + 5 * 2
    main(*sys.argv[1:3])
