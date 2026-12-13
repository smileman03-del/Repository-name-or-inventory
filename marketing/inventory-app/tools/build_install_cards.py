"""설치 안내 카드 생성. 사용: python3 build_install_cards.py <raw 폴더(install_shots.js 결과)> <제품 폴더> <출력 폴더>
- 구글 시트·Apps Script·GitHub 화면은 실제 캡처가 아니라 '안내용 그림'이다(카드에 표시).
- 앱 화면, 코드 줄, API 응답, 시트 구성은 실제 파일·실제 동작에서 가져온다."""
import sys, os, re, json
from PIL import Image, ImageDraw, ImageFont, ImageFilter
RAW, PRODUCT, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
KO='/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'; MONO='/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'
INK=(20,33,31); INK2=(70,82,79); INK3=(100,112,108); PINE=(14,74,70); PINE2=(10,57,53); PAPER=(242,240,234); MINT=(211,232,226); MINT2=(230,242,238)
WHITE=(255,255,255); LINE=(217,213,202); RED=(194,57,43); REDBG=(251,232,228); AMBER=(133,80,10); AMBERBG=(251,239,216); GREEN=(31,106,62); GREENBG=(224,240,230); CODEBG=(24,36,34)
def K(sz): return ImageFont.truetype(KO,sz)
def M(sz): return ImageFont.truetype(MONO,sz)
def tw(d,t,f): return d.textlength(t,font=f)
def wrap(d,text,f,maxw):
    out=[]
    for para in text.split('\n'):
        cur=''
        for w in para.split(' '):
            tr=(cur+' '+w) if cur else w
            if tw(d,tr,f)<=maxw: cur=tr; continue
            if cur: out.append(cur); cur=''
            if tw(d,w,f)<=maxw: cur=w; continue
            for ch in w:
                if tw(d,cur+ch,f)>maxw and cur: out.append(cur); cur=ch
                else: cur+=ch
        out.append(cur)
    return out
def bold(d,xy,t,f,fill,w=1): d.text(xy,t,font=f,fill=fill,stroke_width=w,stroke_fill=fill)
def canvas(W,H,bg=PAPER):
    im=Image.new('RGB',(W,H),bg); d=ImageDraw.Draw(im)
    for y in range(31,H,32): d.line((0,y,W,y),fill=tuple(max(0,c-8) for c in bg),width=1)
    return im
def save(im,name): im.save(os.path.join(OUT,name),optimize=True); print(name,im.size)
def para(d,x,y,text,f,fill,maxw,lh):
    for ln in wrap(d,text,f,maxw): d.text((x,y),ln,font=f,fill=fill); y+=lh
    return y
def card_head(im,n,title,sub):
    d=ImageDraw.Draw(im); d.ellipse((72,72,180,180),fill=PINE); f=K(66); w=tw(d,str(n),f); bold(d,(126-w/2,86),str(n),f,WHITE,2)
    y=70
    for ln in title.split('\n'): bold(d,(210,y),ln,K(58),INK,2); y+=76
    y=max(y,196)+6; y=para(d,72,y+10,sub,K(34),INK2,936,48); return y+16
def note(im,text,schematic=True):
    d=ImageDraw.Draw(im); t='※ 안내용 그림입니다. 실제 화면은 구글·GitHub 업데이트에 따라 조금 다를 수 있어요.' if schematic else text
    d.text((72,im.height-58),t,font=K(25),fill=INK3)
def window(im,x,y,w,h,title='',dark=False,r=26):
    d=ImageDraw.Draw(im); sh=Image.new('RGBA',(w+120,h+120),(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((60,70,60+w,70+h),r,fill=(10,30,28,90)); sh=sh.filter(ImageFilter.GaussianBlur(18)); im.paste(sh,(x-60,y-60),sh)
    d=ImageDraw.Draw(im); d.rounded_rectangle((x,y,x+w,y+h),r,fill=CODEBG if dark else WHITE,outline=(52,66,62) if dark else LINE,width=2)
    bar=(34,48,45) if dark else (246,244,238); d.rounded_rectangle((x,y,x+w,y+64),r,fill=bar); d.rectangle((x,y+40,x+w,y+64),fill=bar)
    for i,c in enumerate([(236,106,94),(244,191,79),(97,197,84)]): d.ellipse((x+26+i*34,y+22,x+44+i*34,y+40),fill=c)
    if title: d.text((x+140,y+16),title,font=K(28),fill=(190,206,202) if dark else INK2)
def mtext(d,x,y,text,size,fill):
    """영문·숫자는 고정폭, 한글은 한글 글꼴로 글자별로 그린다(고정폭 글꼴에는 한글이 없어 네모로 깨짐). 끝 x 반환"""
    for ch in text:
        f=M(size) if ord(ch)<128 else K(size-2); d.text((x,y),ch,font=f,fill=fill); x+=d.textlength(ch,font=f)
    return x
def mwidth(d,text,size): return sum(d.textlength(ch,font=M(size) if ord(ch)<128 else K(size-2)) for ch in text)
def trunc(d,text,size,maxw):
    if mwidth(d,text,size)<=maxw: return text
    while text and mwidth(d,text+'…',size)>maxw: text=text[:-1]
    return text+'…'
def code_line(d,x,y,text,col,size=30): return mtext(d,x,y,text,size,col)
def chev(d,x,y,col=INK3,s=11):
    d.line((x,y-s,x+s,y,x,y+s),fill=col,width=4,joint='curve')
def tri_down(d,cx,cy,col=INK3,s=14): d.polygon([(cx-s,cy-s//2),(cx+s,cy-s//2),(cx,cy+s)],fill=col)
def check(d,cx,cy,col=WHITE,s=9): d.line((cx-s,cy,cx-s//3,cy+s*2//3,cx+s,cy-s*2//3),fill=col,width=4,joint='curve')
def pill(d,x,y,text,f,fill,fg,padx=24,h=54,r=27,outline=None):
    w=tw(d,text,f)+2*padx; d.rounded_rectangle((x,y,x+w,y+h),r,fill=fill,outline=outline,width=2 if outline else 0); d.text((x+padx,y+(h-f.size)//2-2),text,font=f,fill=fg); return w
def breadcrumb(d,x,y,items,hi=-1):
    f=K(32)
    for i,t in enumerate(items):
        w=pill(d,x,y,t,f,PINE if i==hi else WHITE,WHITE if i==hi else INK,outline=None if i==hi else LINE); x+=w+10
        if i<len(items)-1: chev(d,x+8,y+27); x+=30
    return x
def callout(im,x,y,w,text,kind='tip',h=None):
    d=ImageDraw.Draw(im); bg,fg,tag={'tip':(MINT2,PINE2,'TIP'),'must':(REDBG,(158,42,30),'꼭 확인'),'warn':(AMBERBG,AMBER,'참고')}[kind]; f=K(31)
    lines=wrap(d,text,f,w-48-130); hh=h or max(96,len(lines)*44+40)
    d.rounded_rectangle((x,y,x+w,y+hh),22,fill=bg); pw=pill(d,x+20,y+(hh-44)//2,tag,K(26),fg,WHITE,padx=16,h=44,r=22); yy=y+(hh-len(lines)*44)//2+2
    for ln in lines: d.text((x+20+pw+22,yy),ln,font=f,fill=fg); yy+=44
    return y+hh
def phone(path,w):
    im=Image.open(os.path.join(RAW,path)).convert('RGBA'); h=int(im.height*w/im.width); scr=im.resize((w,h),Image.LANCZOS)
    r=int(w*0.115); m=Image.new('L',(w,h),0); ImageDraw.Draw(m).rounded_rectangle((0,0,w-1,h-1),r,fill=255); b=max(8,int(w*0.028)); W,H=w+2*b,h+2*b
    fr=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(fr); d.rounded_rectangle((0,0,W-1,H-1),r+b,fill=(16,28,26,255)); d.rounded_rectangle((2,2,W-3,H-3),r+b-2,outline=(66,84,80,255),width=3); fr.paste(scr,(b,b),m)
    pad=60; sh=Image.new('RGBA',(W+2*pad,H+2*pad),(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((pad,pad+24,pad+W,pad+24+H),r+b,fill=(10,30,28,110)); sh=sh.filter(ImageFilter.GaussianBlur(24)); sh.alpha_composite(fr,(pad,pad)); return sh
def paste(im,l,x,y): im.paste(l,(x,y),l)
def srcline(rx):
    for ln in open(os.path.join(PRODUCT,'index.html'),encoding='utf-8').read().split('\n'):
        if re.match(rx,ln): return ln.strip()
    raise SystemExit('코드 줄을 찾지 못함: '+rx)
W,H=1080,1350
# ---- 00 개요 ----
im=canvas(W,H); d=ImageDraw.Draw(im); bold(d,(72,90),'설치는',K(96),INK,2); bold(d,(72,202),'7단계, 약 25분',K(96),PINE,2); d.text((72,334),'단계별 설명서가 함께 들어 있어요 (소요 시간은 예상치)',font=K(34),fill=INK2)
rows=[('구글 시트 만들고 Apps Script 열기','sheets.new'),('Code.gs 붙여넣고 실행','loadSampleData'),('시트 탭 4개 자동 생성 확인','품목 마스터 · 실사 기록 · 물품 청구서 · 입고 기록'),('웹 앱으로 배포하고 연결 테스트','URL?action=getAll'),('index.html에 주소 넣기','SCRIPT_URL_HERE → 내 주소'),('GitHub Pages로 인터넷에 올리기','index.html 하나만 올리면 돼요'),('폰에서 열어 "연결됨" 확인','홈 화면에 추가하면 앱처럼 써요')]
y=412
for i,(t,sub) in enumerate(rows,1):
    d.rounded_rectangle((72,y,W-72,y+98),24,fill=WHITE,outline=LINE,width=2); d.ellipse((96,y+15,164,y+83),fill=PINE); f=K(40); w=tw(d,str(i),f); bold(d,(130-w/2,y+23),str(i),f,WHITE,1)
    bold(d,(190,y+10),t,K(34),INK,1); mtext(d,190,y+56,sub,25,INK3); y+=110
d.rounded_rectangle((72,y+6,W-72,y+128),22,fill=MINT); d.text((104,y+22),'필요한 것: 구글 계정 · GitHub 계정(무료) · 스마트폰 또는 PC',font=K(30),fill=PINE2); d.text((104,y+72),'별도 서버·프로그램 구매는 필요 없어요',font=K(30),fill=PINE2); save(im,'00_설치_개요.png')
# ---- 01 구글 시트 + Apps Script ----
im=canvas(W,H); y=card_head(im,1,'구글 시트를 만들고\nApps Script 열기','브라우저 주소창에 sheets.new 를 입력해 새 구글 시트를 만들어요.'); d=ImageDraw.Draw(im)
d.rounded_rectangle((72,y+6,W-72,y+92),43,fill=WHITE,outline=LINE,width=2); mtext(d,116,y+28,'sheets.new',36,INK); pill(d,W-72-170,y+18,'Enter',K(30),PINE,WHITE,h=62,r=31); y+=118
tri_down(d,W//2,y+14); y+=44
WX,WW=72,W-144; window(im,WX,y,WW,500,'새 구글 시트'); d=ImageDraw.Draw(im); mx=WX+22; my=y+92; hx=None
for t in ['파일','편집','보기','삽입','서식','데이터','도구','확장 프로그램','도움말']:
    f=K(26); wd=tw(d,t,f)+22
    if t=='확장 프로그램': d.rounded_rectangle((mx-2,my-8,mx+wd,my+42),14,fill=PINE); d.text((mx+11,my),t,font=f,fill=WHITE); hx=mx
    else: d.text((mx+11,my),t,font=f,fill=INK2)
    mx+=wd+2
px=min(hx-10,WX+WW-24-420); py=my+56; d.rounded_rectangle((px,py,px+420,py+250),18,fill=WHITE,outline=LINE,width=2)
for i,txt in enumerate([None,'Apps Script',None,None]):
    yy=py+20+i*58
    if txt: d.rounded_rectangle((px+12,yy-6,px+408,yy+46),12,fill=MINT); mtext(d,px+36,yy+2,txt,32,PINE2)
    else: d.rounded_rectangle((px+36,yy+8,px+36+(240 if i%2 else 170),yy+28),9,fill=(232,229,220))
d.text((WX+30,y+430),'위쪽 메뉴에서  확장 프로그램 → Apps Script',font=K(30),fill=INK2)
callout(im,72,y+540,W-144,'다음 화면에서 기존 코드를 모두 지우고, 제공된 Code.gs 내용을 붙여넣어요.','tip'); note(im,''); save(im,'01_구글시트_AppsScript.png')
# ---- 02 코드 붙여넣기 + 실행 ----
im=canvas(W,H); y=card_head(im,2,'Code.gs 붙여넣고\n함수 실행하기','기존 코드를 모두 지우고 붙여넣은 뒤 Ctrl+S 로 저장해요.'); d=ImageDraw.Draw(im)
src=open(os.path.join(PRODUCT,'Code.gs'),encoding='utf-8').read().split('\n')[:9]
window(im,72,y,W-144,420,'Code.gs',dark=True); d=ImageDraw.Draw(im)
for i,ln in enumerate(src): d.text((104,y+86+i*36),f'{i+1:>2}',font=M(24),fill=(110,128,124)); mtext(d,150,y+82+i*36,trunc(d,ln,26,W-144-110),26,(176,224,214) if i in (0,1) else (200,214,210))
y+=466; d.text((72,y),'함수를 고르고 ▶ 실행',font=K(36),fill=INK); y+=62
d.rounded_rectangle((72,y,600,y+82),16,fill=WHITE,outline=LINE,width=2); mtext(d,100,y+22,'loadSampleData',33,INK); tri_down(d,560,y+40); pill(d,630,y+7,'▶ 실행',K(34),PINE,WHITE,padx=34,h=68,r=34); y+=100
d.text((72,y),'loadSampleData : 예제 15개로 체험   |   setupSheets : 빈 상태로 시작',font=K(27),fill=INK3); y+=58
d.text((72,y),'처음 실행하면 나오는 권한 승인 창',font=K(33),fill=INK); y+=54; x=72
for i,t in enumerate(['고급','안전하지 않음(이동)','허용']):
    x+=pill(d,x,y,t,K(31),AMBERBG,AMBER,h=58,r=29)+14
    if i<2: chev(d,x-2,y+29); x+=26
callout(im,72,y+86,W-144,'내 구글 계정으로 만든 코드라서 이 승인은 처음 한 번만 필요해요.','warn'); note(im,''); save(im,'02_코드_붙여넣기_실행.png')
# ---- 03 탭 자동 생성 ----
im=canvas(W,H); y=card_head(im,3,'시트에 탭 4개가\n자동으로 생겨요','탭 이름은 바꾸지 마세요. 직접 만들 필요도 없어요.'); d=ImageDraw.Draw(im)
x=72
for i,t in enumerate(['품목 마스터','실사 기록','물품 청구서','입고 기록']): x+=pill(d,x,y,t,K(30),PINE if i==0 else WHITE,WHITE if i==0 else INK,padx=22,h=58,r=29,outline=None if i==0 else LINE)+10
y+=92; data=json.loads(open(os.path.join(RAW,'getall.json'),encoding='utf-8').read())['data']['items'][:7]
cols=[('대분류(부서)',170),('품목명',300),('적정',90),('현재',90),('번호',80),('상태(자동)',206)]; x0=72; tot=sum(c[1] for c in cols)
d.rounded_rectangle((x0,y,x0+tot,y+68),14,fill=PINE); cx=x0
for t,wc in cols: d.text((cx+14,y+17),t,font=K(26),fill=WHITE); cx+=wc
yy=y+68
for r in data:
    low=r['stock']<r['par']; d.rectangle((x0,yy,x0+tot,yy+72),fill=WHITE if r['id']%2 else (250,249,245)); d.line((x0,yy+72,x0+tot,yy+72),fill=LINE,width=1)
    vals=[r['dept'],r['name'],str(r['par']),str(r['stock']),str(r['id'])]; cx=x0
    for (t,wc),v in zip(cols[:5],vals):
        d.text((cx+14,yy+20),trunc(d,v,25,wc-24) if t=='품목명' else v,font=K(25),fill=INK); cx+=wc
    cc=RED if low else GREEN; d.ellipse((cx+14,yy+20,cx+46,yy+52),fill=cc)
    if low: d.line((cx+23,yy+29,cx+37,yy+43),fill=WHITE,width=4); d.line((cx+37,yy+29,cx+23,yy+43),fill=WHITE,width=4)
    else: check(d,cx+30,yy+35,WHITE,8)
    d.text((cx+56,yy+20),'재고부족' if low else '안정',font=K(26),fill=cc); yy+=72
d.rounded_rectangle((x0,y,x0+tot,yy),14,outline=LINE,width=2); y=yy+22
y=para(d,72,y,'A~G열은 직접 입력하고, 품목번호와 상태는 자동으로 채워져요. (위 표는 예제 데이터 예시이며 일부 열만 보여 줍니다)',K(28),INK3,936,40)
callout(im,72,y+16,W-144,'시트를 새로고침(F5)하면 위쪽에 재고관리 메뉴가 나타나요. 예제 지우기·청구서 생성 등이 들어 있어요.','tip'); note(im,''); save(im,'03_시트_탭_자동생성.png')
# ---- 04 웹 앱 배포 + 연결 테스트 ----
im=canvas(W,H); y=card_head(im,4,'웹 앱으로 배포하고\n연결 테스트','배포 후 나오는 웹 앱 URL을 복사해 메모장에 저장해 두세요.'); d=ImageDraw.Draw(im)
breadcrumb(d,72,y,['배포','새 배포','톱니바퀴','웹 앱']); y+=80
window(im,72,y,W-144,290,'웹 앱 설정'); d=ImageDraw.Draw(im)
for i,(k,v,must) in enumerate([('유형','웹 앱',False),('실행 사용자','나',False),('액세스 권한','모든 사용자',True)]):
    yy=y+88+i*66; d.text((108,yy+10),k,font=K(30),fill=INK2); d.rounded_rectangle((350,yy,720,yy+54),14,fill=MINT2 if not must else REDBG,outline=LINE if not must else RED,width=2); d.text((372,yy+9),v,font=K(30),fill=INK)
    if must: pill(d,744,yy+1,'반드시!',K(28),RED,WHITE,padx=20,h=52,r=26)
y+=336; d.text((72,y),'연결 테스트: 주소창에 이렇게 열어 보세요',font=K(33),fill=INK); y+=56
d.rounded_rectangle((72,y,W-72,y+80),40,fill=WHITE,outline=LINE,width=2); mtext(d,112,y+20,'복사한URL?action=getAll',32,INK); y+=102
window(im,72,y,W-144,238,'응답',dark=True); d=ImageDraw.Draw(im); js=open(os.path.join(RAW,'getall.json'),encoding='utf-8').read()[:210]+' …'; yy=y+84; i=0
while i<len(js) and yy<y+222:
    j=i
    while j<len(js) and mwidth(d,js[i:j+1],24)<W-144-64: j+=1
    mtext(d,104,yy,js[i:j],24,(176,224,214)); yy+=38; i=j
y+=262; callout(im,72,y,W-144,'위처럼 품목 데이터(JSON)가 보이면 성공이에요.','tip',h=84); note(im,'※ 응답은 실제 동작 결과(예제 데이터)이고, 설정 그림은 안내용입니다.',False); save(im,'04_웹앱_배포_연결테스트.png')
# ---- 05 앱에 주소 넣기 ----
im=canvas(W,H); y=card_head(im,5,'앱(index.html)에\n주소 넣기','index.html 을 메모장으로 열어 SCRIPT_URL_HERE 를 복사한 주소로 바꿔요.'); d=ImageDraw.Draw(im)
l_url=srcline(r'const SCRIPT_URL = ')
pill(d,72,y-6,'바꾸기 전',K(27),REDBG,(158,42,30),h=44,r=22); y+=48; window(im,72,y,W-144,118,'index.html',dark=True); d=ImageDraw.Draw(im); lw=mwidth(d,l_url,30); d.rounded_rectangle((100,y+74,110+lw+10,y+110),8,fill=(88,40,36)); mtext(d,108,y+76,l_url,30,(255,200,190)); y+=134
tri_down(d,W//2,y+8,s=12); y+=34; pill(d,72,y,'바꾼 후',K(27),GREENBG,GREEN,h=44,r=22); y+=54
window(im,72,y,W-144,118,'index.html',dark=True); d=ImageDraw.Draw(im); mtext(d,108,y+78,'const SCRIPT_URL = "https://script.google.com/…/exec";',27,(176,236,200)); y+=140
y=callout(im,72,y,W-144,'메모장의 "모두 바꾸기"를 써도 정상 동작해요. 따옴표는 지우지 마세요.','tip',h=84)+22
d.text((72,y),'선택 설정 (같은 파일 위쪽)',font=K(32),fill=INK); y+=50
window(im,72,y,W-144,176,'index.html',dark=True); d=ImageDraw.Draw(im); mtext(d,104,y+80,srcline(r'const ORG_NAME = '),28,(200,214,210)); mtext(d,104,y+122,srcline(r'const AUDIT_INTERVAL_DAYS = '),28,(200,214,210))
y+=196; d.text((72,y),'ORG_NAME : 청구서에 찍힐 병원 이름  |  AUDIT_INTERVAL_DAYS : 실사 주기(일)',font=K(25),fill=INK3); note(im,'※ 코드 줄은 실제 index.html 에서 가져온 내용입니다.',False); save(im,'05_앱에_주소_넣기.png')
# ---- 06 GitHub Pages ----
im=canvas(W,H); y=card_head(im,6,'GitHub Pages로\n인터넷에 올리기','내 GitHub 계정에 내 저장소를 만들어요 (무료).'); d=ImageDraw.Draw(im)
steps=[('A','GitHub 계정 만들기',['github.com','Sign up']),('B','저장소 만들기',['New repository','Public 선택','Create repository']),('C','index.html 올리기',['uploading an existing file','index.html','Commit changes']),('D','Pages 켜기',['Settings','Pages','Deploy from a branch','main · / (root)','Save']),('E','주소 확인 (1~2분 뒤)',['Your site is live at …'])]
def chip_rows(items,x0=184,xmax=W-96):
    x=x0; row=0; pos=[]
    for i,it in enumerate(items):
        wpx=mwidth(d,it,25)+34
        if x+wpx>xmax and x>x0: x=x0; row+=1
        pos.append((x,row,wpx)); x+=wpx+8+(24 if i<len(items)-1 else 0)
    return pos,row+1
for k,t,items in steps:
    pos,nrows=chip_rows(items); hh=66+nrows*54
    d.rounded_rectangle((72,y,W-72,y+hh),24,fill=WHITE,outline=LINE,width=2); d.ellipse((96,y+16,158,y+78),fill=PINE); f=K(36); w=tw(d,k,f); bold(d,(127-w/2,y+23),k,f,WHITE,1); bold(d,(184,y+16),t,K(33),INK,1)
    for i,(it,(x,row,wpx)) in enumerate(zip(items,pos)):
        yy=y+62+row*54; amber=(it=='index.html'); d.rounded_rectangle((x,yy,x+wpx,yy+46),23,fill=AMBERBG if amber else MINT2); mtext(d,x+17,yy+8,it,25,AMBER if amber else PINE2)
        if i<len(items)-1 and pos[i+1][1]==row: chev(d,x+wpx+14,yy+23,s=9)
    y+=hh+10
d.rounded_rectangle((72,y,W-72,y+92),22,fill=MINT); d.text((104,y+10),'완성 주소 모양',font=K(25),fill=INK3); mtext(d,104,y+46,'https://내깃허브아이디.github.io/inventory-app/',28,PINE2); y+=108
callout(im,72,y,W-144,'올리는 파일은 index.html 하나면 충분해요. 파일 이름이 다르면 404 가 나와요.','must',h=84); note(im,''); save(im,'06_GitHub_Pages_올리기.png')
# ---- 07 폰에서 확인 (실제 앱 화면) ----
im=canvas(W,H); y=card_head(im,7,'폰에서 열어\n"연결됨" 확인','주소를 넣기 전과 넣은 뒤, 앱 화면이 이렇게 달라져요.'); d=ImageDraw.Draw(im)
a=phone('app_not_configured.png',326); b=phone('app_connected.png',326)
pill(d,72,y,'주소를 넣기 전',K(27),REDBG,(158,42,30),h=44,r=22); t2='넣은 뒤 · 연결됨'; pill(d,W-72-tw(d,t2,K(27))-48,y,t2,K(27),GREENBG,GREEN,h=44,r=22); ytop=y+34
paste(im,a,50,ytop); paste(im,b,W-b.width-50,ytop)
callout(im,72,H-196,W-144,'홈 화면에 추가: 안드로이드(크롬) 점 3개 → 홈 화면에 추가 / 아이폰(사파리) 공유 → 홈 화면에 추가','tip',h=100); note(im,'※ 앱 화면은 실제 화면입니다(가상 예제 데이터).',False); save(im,'07_폰에서_연결됨_확인.png')
# ---- 08 막혔을 때 ----
im=canvas(W,H); y=card_head(im,8,'막혔을 때\n확인할 4가지','가장 흔한 문제와 해결 방법이에요. 자세한 내용은 설명서의 문제 해결 표를 보세요.'); d=ImageDraw.Draw(im)
rows=[('"연결 안 됨"','index.html 에 주소를 아직 안 넣었어요 → 5단계'),('"연결 실패"','액세스 권한이 "모든 사용자"인지, 주소가 맞는지 확인 → 4단계'),('코드를 고쳤는데 그대로','같은 배포를 수정만 하면 반영되지 않아요 → 배포 > 새 배포'),('GitHub 주소가 404','2~3분 기다리기 · 파일 이름이 index.html 인지 · 저장소가 Public 인지')]
yy=y
for t,sub in rows:
    d.rounded_rectangle((72,yy,640,yy+172),22,fill=WHITE,outline=LINE,width=2); bold(d,(100,yy+14),t,K(32),RED,1); para(d,100,yy+64,sub,K(27),INK2,512,38); yy+=186
p=phone('app_failed.png',300); paste(im,p,W-p.width-30,y+4)
callout(im,72,H-196,W-144,'설치가 끝난 뒤에는 설명서의 "설치 후 점검표"로 한 번 더 확인해 보세요.','tip',h=96); note(im,'※ 오른쪽은 실제 "연결 실패" 화면입니다(가상 예제 데이터).',False); save(im,'08_문제_해결.png')
