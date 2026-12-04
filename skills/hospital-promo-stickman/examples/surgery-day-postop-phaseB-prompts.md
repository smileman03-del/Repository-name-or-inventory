> **이 초안은 `local-anesthesia-surgery-phaseB-prompts.md`(국소마취 수술 버전)로 대체되었습니다.** 원장님이 주신 내용으로 다시 작성했으니 새 문서를 사용하세요.

# Phase B: 수술 당일 준비·주의사항 + 수술 후 얼음찜질 Omni Flash 프롬프트 (6클립, 60초)

영상 생성에 쓰는 **프롬프트 초안**입니다. 설정은 앞서 만든 영상들과 같습니다: 16:9, 60초(6클립), Style 1 밝은 클래식, 한국어 나레이션, 여성 음성.

> 프롬프트 본문은 영상 모델용 영어이고, 나레이션만 한국어 원문을 따옴표 안에 그대로 넣었습니다. 각 클립은 단독으로 붙여 넣어 생성할 수 있습니다.

> **의료 내용은 의료진 확인 전 초안입니다.** 아래 "확인이 필요한 내용"을 먼저 봐 주세요.

## 1. 나레이션 대본 (6클립)

| 클립 | 시간 | 주제 | 한국어 나레이션 |
|---|---|---|---|
| 1 | 0:00-0:10 | 훅 · 수술 날, 무엇을 챙기고 무엇을 조심할까 | 수술 날, 병원에 오기 전에 무엇을 챙기고 무엇을 조심해야 할까요? |
| 2 | 0:10-0:20 | 챙길 것 | 신분증과 건강보험증, 복용 중인 약 목록, 검사 결과나 영상 자료, 그리고 편한 옷을 챙겨 주세요. |
| 3 | 0:20-0:30 | 주의사항 | 금식 시간은 안내받은 대로 지키고, 약은 임의로 끊지 마세요. 장신구는 빼고 오세요. |
| 4 | 0:30-0:40 | 수술 후 · 얼음찜질 | 수술 후에는 의료진 안내에 따라 얼음찜질을 해 주세요. |
| 5 | 0:40-0:50 | 손은 심장보다 높이, 발도 올려서 | 손은 심장보다 높이 올리고, 발도 올려 주세요. |
| 6 | 0:50-1:00 | 내리면 붓습니다 · 마무리 | 내려 두면 붓습니다. 궁금한 점은 김진일 원장님께 확인하세요. |

## 2. 공통 설정 요약 (검토용)

| 항목 | 내용 |
|---|---|
| 비율/길이 | 16:9, 60초, 약 10초 x 6클립, 720p 목표, 24 FPS |
| 스타일 | Style 1 Classic Minimalist 밝은 테마, 단순한 선 표정 허용 |
| 캐릭터 | 속 빈 원형 머리 검정 스틱맨 (고정 블록, 6클립 동일). 의료진은 같은 스틱맨이 서류판을 든 모습 |
| 포인트 색 | 선명한 빨강(주의·심장·붓기), 부드러운 파랑(얼음·냉기), 따뜻한 금색(체크·수평선·안심) |
| 나레이터 | 성인 여성, 표준 서울 한국어, 맑고 따뜻한 중저음 (이전 영상과 같은 고정 블록) |
| 오디오 흐름 | 클립 1에서 피아노 테마 확립, 클립 2~6은 연속 지시 문구 사용 |

### 고정 블록 (6개 프롬프트에 그대로 반복됨)

**캐릭터 블록**
```text
Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
```

**음성 블록**
```text
One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
```

## 3. 클립별 프롬프트

### 클립 1 (0:00-0:10) · 훅 · 수술 날, 무엇을 챙기고 무엇을 조심할까

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol and swelling, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** Clean empty white canvas with a simple black line wall calendar icon (a blank grid, no numbers) at the center-right; the stick figure is entering from the far left edge.
**Timed beats:**
- [0–3s] The stick figure walks in from the left in a smooth lateral tracking shot while a warm gold circle is drawn around one square of the blank calendar icon.
- [3–7s] The figure stops and tilts its head with a puzzled simple line expression; above its head a simple black line bag icon and a vivid red exclamation mark pop up side by side, bouncing lightly.
- [7–10s] The bag icon and the red exclamation mark slide to the center and settle as the two column headers of a large blank two-column card, the bag on the left and the exclamation mark on the right, with the calendar sliding out of frame.
**Dialogue (Korean, audio-only):** "수술 날, 병원에 오기 전에 무엇을 챙기고 무엇을 조심해야 할까요?" Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** a quiet, thoughtful, gentle acoustic piano with subtle soft ambient synth establishes the musical theme for the whole video, calm and reassuring, with synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: Light footsteps, a soft pen-drawing sound on the gold circle, two gentle pops as the icons appear.
**Final frame (inherited by next clip):** A large two-column card with a bag icon heading the left column and a red exclamation mark heading the right column is centered on the white canvas, with the stick figure at its left edge.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

### 클립 2 (0:10-0:20) · 챙길 것

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol and swelling, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** A large two-column card with a bag icon heading the left column and a red exclamation mark heading the right column, centered on the white canvas; the stick figure stands at its left edge.
**Timed beats:**
- [0–3s] The left column opens and an ID card icon and a health insurance card icon (a card with a gold cross) pop in one after another, each receiving a warm gold checkmark.
- [3–7s] The stick figure picks up a medicine list sheet icon with a small pill drawn on it and a test-results icon (a sheet with a simple bone image) and places them into a simple black line bag, then a folded loose, comfortable shirt icon joins; each item receives a gold checkmark.
- [7–10s] All five icons slide into a tidy vertical column inside the left column of the card, each with its gold checkmark staying visible, while the camera pans slowly toward the right column.
**Dialogue (Korean, audio-only):** "신분증과 건강보험증, 복용 중인 약 목록, 검사 결과나 영상 자료, 그리고 편한 옷을 챙겨 주세요." Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** Voiceover seamlessly continues the identical quiet, thoughtful piano and subtle soft ambient synth from clip 1, maintaining identical tempo, instrumentation, and optimistic narrative momentum. Synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: Paper rustle, soft zipper sounds, a bright tick sound on each gold checkmark.
**Final frame (inherited by next clip):** The left column of the card holds five icons in a tidy column with gold checkmarks, and the camera is centered on the empty right column headed by the red exclamation mark.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

### 클립 3 (0:20-0:30) · 주의사항

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol and swelling, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** The camera is centered on the empty right column of the card headed by the red exclamation mark, with the filled left column at the left edge and the stick figure beside it.
**Timed beats:**
- [0–3s] A simple clock icon and an icon of food and a water cup appear in the right column; a vivid red slash crosses the food and cup while the clock hands sweep around, then the slash turns into a warm gold checkmark next to a folded guide paper icon.
- [3–7s] The stick figure holds a capsule pill icon; a second identical stick figure holding a black line clipboard (the medical staff) raises one open hand in a calm stop gesture, then nods as the first figure keeps the pill and receives a gold checkmark.
- [7–10s] A ring icon, a necklace icon and an earring icon are set down at the bottom of the column, each marked with a small vivid red cross; the right column is now filled and the frame slowly pulls back to show both columns.
**Dialogue (Korean, audio-only):** "금식 시간은 안내받은 대로 지키고, 약은 임의로 끊지 마세요. 장신구는 빼고 오세요." Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** Voiceover seamlessly continues the identical quiet, thoughtful piano and subtle soft ambient synth from clip 1, maintaining identical tempo, instrumentation, and optimistic narrative momentum. Synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: Clock ticking, a short stop-tap as the hand halts, a bright tick on the gold checkmark, soft clinks as the jewelry icons are set down.
**Final frame (inherited by next clip):** Both columns of the card are filled with icons and checkmarks, the camera has pulled back, and the card is centered with clean white space around it.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

### 클립 4 (0:30-0:40) · 수술 후 · 얼음찜질

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol and swelling, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** The two-column card shrinks and slides to the upper right corner as a small icon-only summary, leaving the white canvas with a simple black line bed at the center-left.
**Timed beats:**
- [0–3s] The stick figure sits on the edge of the bed with one hand and one foot wrapped in simple white bandage shapes drawn with a few black lines (no wounds shown).
- [3–7s] The figure places a soft blue ice pack icon (a rounded pack with small ice cubes and a snowflake) on the bandaged hand, then a second ice pack on the bandaged foot, and soft blue cold ripple lines spread around each pack.
- [7–10s] A warm gold checkmark appears above the figure and the camera pushes slowly in toward the hand with the blue ice pack.
**Dialogue (Korean, audio-only):** "수술 후에는 의료진 안내에 따라 얼음찜질을 해 주세요." Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** Voiceover seamlessly continues the identical quiet, thoughtful piano and subtle soft ambient synth from clip 1, maintaining identical tempo, instrumentation, and optimistic narrative momentum. Synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: A soft thud as the ice pack is placed, a gentle crystalline chime on the cold ripples, a bright tick sound on the checkmark.
**Final frame (inherited by next clip):** A close framing on the bandaged hand with the soft blue ice pack and the stick figure's upper body beside it, with the camera still moving gently inward.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

### 클립 5 (0:40-0:50) · 손은 심장보다 높이, 발도 올려서

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol and swelling, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** A close framing on the bandaged hand with the soft blue ice pack and the stick figure's upper body beside it; the camera now begins to pull back to the full bed scene.
**Timed beats:**
- [0–3s] The camera pulls back to show the stick figure seated on the bed; a small vivid red heart symbol pulses at the figure's chest and a thin warm gold horizontal level line extends across the frame at the height of the heart.
- [3–7s] The figure raises the bandaged hand with the ice pack and rests it on a stack of simple black line pillows so that the hand sits clearly above the gold level line, while a gold upward arrow and a checkmark appear beside it.
- [7–10s] The figure lies back on the bed and lifts the bandaged foot onto a second stack of pillows so that the foot also sits above the gold level line, with another gold upward arrow and checkmark.
**Dialogue (Korean, audio-only):** "손은 심장보다 높이 올리고, 발도 올려 주세요." Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** Voiceover seamlessly continues the identical quiet, thoughtful piano and subtle soft ambient synth from clip 1, maintaining identical tempo, instrumentation, and optimistic narrative momentum. Synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: Soft pillow thuds, a rising chime as each gold arrow appears, a bright tick on each checkmark.
**Final frame (inherited by next clip):** The stick figure lies on the bed with the bandaged hand and the bandaged foot both resting on pillow stacks above the gold level line and the small red heart, calm and still.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

### 클립 6 (0:50-1:00) · 내리면 붓습니다 · 마무리

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol and swelling, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** The stick figure lies on the bed with the bandaged hand and the bandaged foot both resting on pillow stacks above the gold level line and the small red heart.
**Timed beats:**
- [0–3s] The frame splits into a left half and a right half showing the same scene; in the left half the stick figure slowly lowers the bandaged foot off the pillow so it hangs below the gold level line, while in the right half the foot stays raised.
- [3–7s] In the left half a soft vivid red swelling halo grows around the lowered foot with a few small red puff lines, while in the right half the raised foot stays calm and receives a warm gold checkmark.
- [7–10s] The figure in the left half lifts the foot back onto the pillows and the red swelling halo shrinks away; the split closes and the scene settles into a clean, empty, digitally pure-white frame with generous negative space in the center, held calmly for the final moment.
**Dialogue (Korean, audio-only):** "내려 두면 붓습니다. 궁금한 점은 김진일 원장님께 확인하세요." Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** Voiceover seamlessly continues the identical quiet, thoughtful piano and subtle soft ambient synth from clip 1, maintaining identical tempo, instrumentation, and optimistic narrative momentum. Synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: A soft thump as the foot is lowered, a gentle swelling puff sound on the red halo, a bright tick on the checkmark, a warm resolving glow.
**Final frame (inherited by next clip):** A clean, empty, pure-white canvas with generous central negative space, held still for the post-production information card, with the piano resolving on a final soft chord.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

## 4. 이어붙이기 가이드 (Stitching)

| 컷 | 앞 클립 마지막 상태 | 다음 클립 첫 상태 / 연결 |
|---|---|---|
| 1→2 | 가운데 놓인 2열 카드(가방/느낌표) | 같은 카드의 왼쪽 열이 열리며 시작 |
| 2→3 | 왼쪽 열이 채워지고 오른쪽 빈 열로 카메라 이동 | 같은 오른쪽 열에서 시계·금식 아이콘 등장 |
| 3→4 | 양쪽 열이 모두 채워진 카드 | 카드가 오른쪽 위 작은 요약으로 줄고 침대 장면 시작 |
| 4→5 | 붕대 감은 손의 파란 얼음팩 클로즈업 | 같은 클로즈업에서 줌아웃하며 침대 전체 장면 |
| 5→6 | 손·발이 심장 높이 위 베개에 올라간 모습 | 같은 모습으로 시작해 화면이 둘로 나뉨 |

- 각 클립 끝 0.3~0.5초를 다듬어 이음새를 확인하고, 이음새마다 0.2초 안팎의 짧은 오디오 크로스페이드를 권장합니다.
- 요청한 전환이 실제 마지막 프레임에 반영됐는지는 생성된 영상으로 직접 확인해야 합니다.
- 클립 6의 화면 분할은 모델이 어색하게 만들 수 있습니다. 어긋나면 '왼쪽 장면'과 '오른쪽 장면'을 두 개의 짧은 컷으로 나누는 방법이 있습니다.

## 5. 음성·음악 연속성 메모

1. 6개 프롬프트의 음성 블록이 글자 하나까지 같은지 검증했고, 충돌하는 음성 지시는 없습니다.
2. 클립 1의 피아노 테마를 클립 2~6이 같은 템포와 악기로 이어받도록 지시했습니다.
3. 생성 후 **직접 들어서** 화자의 음색, 음높이, 속도가 같은지 확인하세요. 한국어 음성은 이 모델에서 검증된 적이 없습니다.
4. 이전 영상들과 같은 음성이 나오는지도 비교해 보세요.

## 6. 나레이션 길이 점검

| 클립 | 한글 음절 수 | 판단 |
|---|---|---|
| 1 | 26 | 적정 |
| 2 | 37 | 적정 |
| 3 | 33 | 적정 |
| 4 | 22 | 적정 |
| 5 | 18 | 적정 |
| 6 | 25 | 적정 |

한국어 차분한 속도 기준 10초에 45~55음절이 한계입니다.

## 7. 후반 편집용 글자 (생성 영상에는 넣지 않음)

| 클립 | 글자 | 위치 |
|---|---|---|
| 2 | 챙길 것 | 카드 왼쪽 열 위 |
| 3 | 주의사항 | 카드 오른쪽 열 위 |
| 4 | 얼음찜질 | 하단 중앙 |
| 5 | 손·발 심장보다 높이 | 하단 중앙 |
| 6 | 병원 안내 카드 | 중앙, 5초 (천안본정형외과 / 충남 천안시 서북구 불당대로 272 (쌍용동 220-42) / 전화 041-575-6000 / 진료시간) |

하단 소형 자막: 일반 안내이며 개인 상태에 따라 다를 수 있습니다. 정확한 안내는 김진일 원장님께 확인하세요.

## 8. 확인이 필요한 내용 (의료진 확인 전 초안)

원장님이 주신 내용은 "손은 심장보다 높이, 발도 올려 주고, 내리면 붓는다"입니다. 나머지는 제가 일반적인 안내로 채웠으니 병원 기준과 맞는지 봐 주세요.

| 내용 | 출처 | 확인할 점 |
|---|---|---|
| 손은 심장보다 높이, 발도 올리기, 내리면 붓는다 | **원장님 제공** | 그대로 사용 |
| 수술 후 얼음찜질 | **원장님 제공**(주제) | 얼음찜질 시간·횟수·수건 사이에 대기 등 방법은 영상에 넣지 않았습니다. 병원 기준을 알려주시면 추가합니다 |
| 챙길 것: 신분증, 건강보험증, 복용 약 목록, 검사 결과·영상 자료, 편한 옷 | 홈페이지 입원 절차·이전 안내문 초안 | 수술 종류별로 다르면 알려주세요 |
| 주의사항: 금식 시간 지키기, 약 임의로 끊지 않기, 장신구 빼기 | 이전 안내문 초안 | 금식 시간 같은 구체 수치는 영상에 넣지 않았습니다 |
| 마무리 문구 "김진일 원장님께 확인하세요" | 원장님 요청 | 그대로 사용 |

- 수술 전 준비 영상(기존)의 준비물과 이번 영상의 챙길 것이 서로 다릅니다. 하나로 정리할지 알려주세요.
- 사전심의 대상인지 확인해 주세요.
