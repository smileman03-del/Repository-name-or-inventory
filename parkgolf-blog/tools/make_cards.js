// 카드뉴스 PNG 생성: node make_cards.js  (결과: ../cards/<글키>/card1.png ...)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'cards.json'), 'utf8'));
const photoUri = 'data:image/png;base64,' +
  fs.readFileSync(path.join(__dirname, '..', 'assets', 'coach.png')).toString('base64');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');

const html = (c, i, n) => `<!doctype html><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;font-family:"Noto Sans KR","WenQuanYi Zen Hei","Malgun Gothic",sans-serif;
 background:${c.last ? 'linear-gradient(160deg,#1f4e8c,#2f7bd1)' : 'linear-gradient(160deg,#eaf3ff,#ffffff)'};
 color:${c.last ? '#fff' : '#12335f'};display:flex;flex-direction:column;justify-content:center;padding:110px;position:relative}
.tag{align-self:flex-start;font-size:44px;font-weight:700;padding:14px 34px;border-radius:50px;
 background:${c.last ? 'rgba(255,255,255,.2)' : '#1f6fd0'};color:#fff;margin-bottom:70px}
h1{font-size:${i === 0 ? 100 : 92}px;line-height:1.35;font-weight:900;margin-bottom:60px;word-break:keep-all}
p{font-size:52px;line-height:1.5;opacity:.9;word-break:keep-all}
.brand{position:absolute;left:110px;bottom:80px;font-size:38px;font-weight:700;opacity:.75}
.num{position:absolute;right:110px;bottom:80px;font-size:38px;opacity:.6}
.coach{position:absolute;right:110px;top:110px;width:210px;height:210px;border-radius:50%;object-fit:cover;
 border:10px solid ${c.last ? 'rgba(255,255,255,.85)' : '#fff'};box-shadow:0 8px 30px rgba(18,51,95,.25)}
.coachname{position:absolute;right:110px;top:345px;width:210px;text-align:center;font-size:30px;font-weight:700;opacity:.85}
</style><body>${c.photo ? `<img class="coach" src="${photoUri}"><div class="coachname">안전코치</div>` : ''}<div class="tag">${esc(c.tag)}</div><h1>${esc(c.title)}</h1><p>${esc(c.sub)}</p>
<div class="brand">파크골프 안전코치</div><div class="num">${i + 1} / ${n}</div></body>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const [key, cards] of Object.entries(data)) {
    const dir = path.join(__dirname, '..', 'cards', key);
    fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < cards.length; i++) {
      await page.setContent(html(cards[i], i, cards.length));
      await page.screenshot({ path: path.join(dir, `card${i + 1}.png`) });
    }
    console.log(key, cards.length, '장 생성');
  }
  await browser.close();
})();
