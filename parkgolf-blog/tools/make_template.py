"""Canva에 가져와서 글자를 바로 고칠 수 있는 카드뉴스 PPTX 템플릿 생성.
사용: python3 make_template.py [cards.json의 글키]  -> ../templates/<글키>.pptx
크기 1080x1350px(인스타 4:5). 글자는 모두 편집 가능한 텍스트 상자."""
import json
import sys
from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Emu, Pt

PX = 9525  # 1px = 9525 EMU
FONT = "Noto Sans KR"
here = Path(__file__).parent
key = sys.argv[1] if len(sys.argv) > 1 else "2026-12-02_winter-fall-wrist"
cards = json.loads((here / "cards.json").read_text(encoding="utf-8"))[key]


def rgb(h):
    return RGBColor.from_string(h.lstrip("#").upper())


def px(v):
    return Emu(int(v * PX))


def textbox(slide, x, y, w, h, text, size, color, bold=False, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP):
    tb = slide.shapes.add_textbox(px(x), px(y), px(w), px(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    for i, line in enumerate(text.split("\n")):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        r = p.add_run()
        r.text = line
        r.font.name = FONT
        r.font.size = Pt(size)
        r.font.bold = bold
        r.font.color.rgb = rgb(color)
    return tb


prs = Presentation()
prs.slide_width, prs.slide_height = px(1080), px(1350)
blank = prs.slide_layouts[6]

for i, c in enumerate(cards):
    s = prs.slides.add_slide(blank)
    last = c.get("last", False)
    bg = s.background.fill
    bg.solid()
    bg.fore_color.rgb = rgb("#2563B0" if last else "#EEF5FF")
    fg = "#FFFFFF" if last else "#12335F"

    pill = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, px(110), px(330), px(520), px(88))
    pill.adjustments[0] = 0.5
    pill.fill.solid()
    pill.fill.fore_color.rgb = rgb("#4F86C6" if last else "#1F6FD0")
    pill.line.fill.background()
    pill.shadow.inherit = False
    tf = pill.text_frame
    tf.margin_left = tf.margin_right = px(30)
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    r = p.add_run()
    r.text = c["tag"]
    r.font.name, r.font.size, r.font.bold = FONT, Pt(33), True
    r.font.color.rgb = rgb("#FFFFFF")

    # pt = px x 0.75 (PNG 카드와 같은 시각 크기)
    textbox(s, 110, 470, 860, 420, c["title"], 75 if i == 0 else 69, fg, bold=True)
    textbox(s, 110, 930, 860, 150, c["sub"], 39, fg)
    textbox(s, 110, 1230, 500, 50, "파크골프 안전코치", 28, fg)
    textbox(s, 670, 1230, 300, 50, f"{i + 1} / {len(cards)}", 28, fg, align=PP_ALIGN.RIGHT)

out = here.parent / "templates"
out.mkdir(exist_ok=True)
path = out / f"{key}.pptx"
prs.save(path)
print("저장:", path)
