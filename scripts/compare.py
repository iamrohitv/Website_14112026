from PIL import Image
import os

full = Image.open("shots/full.png").convert("RGB")
W, H = full.size  # 1440 x 6919

crops = [
    ("01_hero", 0),
    ("02_statement", 250),
    ("03_feature", 420),
    ("04_testimonials", 530),
    ("05_stats", 650),
    ("06_onboarding", 760),
    ("07_usage", 950),
    ("08_compare", 1060),
    ("09_faq", 1170),
    ("10_cta", 1290),
    ("11_footer", 1440),
]

os.makedirs("shots/compare", exist_ok=True)
for name, off in crops:
    ref = Image.open(f".ref/{name}.png").convert("RGB")
    rw, rh = ref.size
    top = round(off * 1440 / 333)
    height = round(rh * 1440 / 1332)
    top = max(0, min(H - height, top))
    mine = full.crop((0, top, 1440, top + height)).resize((rw, rh), Image.LANCZOS)
    combined = Image.new("RGB", (rw * 2 + 24, rh), (40, 40, 40))
    combined.paste(ref, (0, 0))
    combined.paste(mine, (rw + 24, 0))
    combined.save(f"shots/compare/{name}.png")
    print(name, "css top", top, "height", height)
