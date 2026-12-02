# 파크골프 안전코치 블로그

글 보관함과 발행 기록입니다. (병원 앱 파일과 분리하기 위해 이 폴더에 보관)

## 폴더
- `posts/` : 글 초안·완성본 (`날짜_제목.md`)
- 각 글 상단 `status` : draft → reviewed → published

## 발행 전 체크리스트 (사람이 직접)
- [ ] 운영자 경험 문장 추가
- [ ] 의학·보험 내용 확인 (특정 보험 상품명 없음, 상담 권장 문구 있음)
- [ ] C타입이면 쿠팡 링크 교체 + 대가성 표시 문구
- [ ] 글자수 1,200~1,800자
- [ ] 태그 10개

## 발행 흐름
초안 → 검수 → Uplika로 네이버 발행 → 카드뉴스(Canva) → 릴스/틱톡

## 카드뉴스 만들기 (Canva 없이, 1080x1350 PNG 5장)
1. `tools/cards.json` 에 글별 카드 문구 작성
2. `cd parkgolf-blog/tools && node make_cards.js` (Playwright 필요)
3. 결과: `cards/<글키>/card1.png ~ card5.png` → 인스타 업로드용

## Canva 편집용 템플릿 (PPTX)
- `python3 tools/make_template.py [글키]` → `templates/<글키>.pptx` (글자 편집 가능, 1080x1350)
- Canva: 홈 → 만들기 → 파일 가져오기(Import file) → PPTX 선택 → 글자 클릭해 수정
