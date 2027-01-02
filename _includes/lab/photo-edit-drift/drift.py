# /// script
# requires-python = ">=3.12"
# dependencies = ["diffusers==0.44.0", "torch", "accelerate", "numpy", "pillow"]
# ///
"""사진 한 장을 (가) VAE에 넣었다 빼기만, (나) JPEG로 저장만 열 번 하고 색 차이를 잰다.
쓰는 법: uv run drift.py 사진.jpg            (VAE 168MB를 처음 한 번 내려받는다)
        uv run drift.py 사진.jpg --only jpeg (모델 없이)"""
import argparse, csv, pathlib, time
from io import BytesIO
import numpy as np
from PIL import Image, ImageFilter

REPO, REV = "black-forest-labs/FLUX.2-klein-4B", "e7b7dc27f91deacad38e78976d1f2b499d76a294"  # Apache 2.0
SPOTS = [(390, 520, 450, 560), (580, 520, 630, 560), (440, 300, 530, 330)]  # 재는 자리 x0, y0, x1, y1 (1024 기준)

# ---- 재는 자 ----
def lab(im):
    """sRGB 사진 (H, W, 3) -> CIE Lab (H, W, 3)"""
    x = np.asarray(im, float) / 255
    x = np.where(x > .04045, ((x + .055) / 1.055) ** 2.4, x / 12.92)            # 화면 값 -> 빛의 양
    m = np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]])
    x = np.einsum("...c,rc->...r", x, m) / np.array([.9505, 1, 1.089])          # 빛의 양 -> XYZ
    f = np.where(x > .008856, np.cbrt(x), 7.787 * x + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)

def read(im):
    s = im.width / 1024
    cut = lambda a: [a[int(y0*s):int(y1*s), int(x0*s):int(x1*s)] for x0, y0, x1, y1 in SPOTS]
    L, g = lab(im), im.convert("L")
    fine = np.asarray(g, float) - np.asarray(g.filter(ImageFilter.GaussianBlur(3 * s)), float)  # 잔무늬만 남긴다
    return dict(mean=np.mean([c.reshape(-1, 3).mean(0) for c in cut(L)], 0), fine=np.mean([c.std() for c in cut(fine)]), lab=L)

def compare(a, b):
    """a: 처음, b: 나중. 색 차이 = 자리 평균색의 거리, 사진 전체 = 화소마다 잰 거리의 평균"""
    d = b["mean"] - a["mean"]
    return [np.linalg.norm(d), *d, b["fine"] / a["fine"] if a["fine"] else float("nan"), np.linalg.norm(b["lab"] - a["lab"], axis=-1).mean()]

# ---- 한 바퀴 ----
def jpeg_trip(quality):
    def trip(im):
        b = BytesIO(); im.save(b, "JPEG", quality=quality, subsampling="4:2:0")
        return Image.open(b).convert("RGB")
    return trip

def vae_trip(path, threads):
    import torch
    from diffusers import AutoencoderKLFlux2
    torch.set_num_threads(threads)
    kw = {} if path else dict(subfolder="vae", revision=REV)
    vae = AutoencoderKLFlux2.from_pretrained(path or REPO, torch_dtype=torch.float32, **kw).eval()
    @torch.no_grad()
    def trip(im):
        x = torch.from_numpy(np.array(im)).permute(2, 0, 1)[None].float() / 127.5 - 1   # (1, 3, H, W), -1~1
        z = vae.encode(x).latent_dist.mode()                                             # (1, 32, H/8, W/8)
        y = vae.decode(z).sample                                                         # (1, 3, H, W)
        trip.shape = tuple(z.shape)
        y = ((y / 2 + .5).clamp(0, 1) * 255).round().byte()                              # 8비트 사진으로
        return Image.fromarray(y[0].permute(1, 2, 0).numpy())
    return trip

def start(path, side):
    im = Image.open(path).convert("RGB"); n = min(im.size); x, y = (im.width - n) // 2, (im.height - n) // 2
    im = im.crop((x, y, x + n, y + n))
    return im if n == side else im.resize((side, side), Image.Resampling.LANCZOS)

if __name__ == "__main__":
    p = argparse.ArgumentParser(); p.add_argument("photo"); p.add_argument("--only", choices=["vae", "jpeg"])
    p.add_argument("--side", type=int, default=1024); p.add_argument("--times", type=int, default=10)
    p.add_argument("--vae", help="내려받아 둔 VAE 폴더"); p.add_argument("--threads", type=int, default=4); p.add_argument("--out", default="out")
    a = p.parse_args(); a.side % 16 and p.error("--side는 16의 배수로 적어 주세요"); im0 = start(a.photo, a.side); r0 = read(im0)
    out = pathlib.Path(a.out) / pathlib.Path(a.photo).stem; out.mkdir(parents=True, exist_ok=True); im0.save(out / "start.png")
    runs = {}
    if a.only != "vae": runs |= {f"jpeg{q}": jpeg_trip(q) for q in (100, 90, 75)}
    if a.only != "jpeg": runs["vae"] = vae_trip(a.vae, a.threads)
    for name, trip in runs.items():
        im, rows = im0, [[0, 0, 0, 0, 0, 1, 0]]
        for k in range(1, a.times + 1):
            t = time.time(); im = trip(im); im.save(out / f"{name}-{k:02d}.png"); rows.append([k, *compare(r0, read(im))])
            print(f"{out.name} {name:7} {k:2}  색 차이 {rows[-1][1]:5.2f}  L {rows[-1][2]:+.2f} a {rows[-1][3]:+.2f} b {rows[-1][4]:+.2f}  잔무늬 {rows[-1][5]:.2f}배  사진 전체 {rows[-1][6]:.2f}  ({time.time()-t:.0f}초)", flush=True)
        with open(out / f"{name}.csv", "w", newline="") as f:
            w = csv.writer(f); w.writerow(["k", "de", "dL", "da", "db", "fine", "all_de"]); w.writerows([[r[0], *(round(float(v), 4) for v in r[1:])] for r in rows])
