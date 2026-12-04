# Phase B: 국소마취 수술 — 내원 전 준비·주의사항 + 수술 후 관리 Omni Flash 프롬프트 (6클립, 60초)

**영상 제목: 국소마취 수술** (후반 편집 글자, 아래 7번 참고)

원장님이 주신 내용으로 작성한 프롬프트입니다. 설정은 앞서 만든 영상들과 같습니다: 16:9, 60초(6클립), Style 1 밝은 클래식, 한국어 나레이션, 여성 음성.

> 프롬프트 본문은 영상 모델용 영어이고, 나레이션만 한국어 원문을 따옴표 안에 그대로 넣었습니다. 각 클립은 단독으로 붙여 넣어 생성할 수 있습니다.

## 1. 나레이션 대본 (6클립)

| 클립 | 시간 | 주제 | 한국어 나레이션 |
|---|---|---|---|
| 1 | 0:00-0:10 | 훅 · 금식이 필요 없는 국소마취 수술 | 국소마취 수술은 금식이 필요 없지만, 알아 둘 것이 있습니다. |
| 2 | 0:10-0:20 | 챙길 것 ① 금속 없는 편한 옷, 팔 수술은 상의 | 금속이 들어가지 않은 편한 옷을 입고 오세요. 팔 수술은 팔이 잘 올라가는 상의를 입어 주세요. |
| 3 | 0:20-0:30 | 챙길 것 ② 다리 수술은 하의 · 주의사항 | 다리 수술은 무릎 위까지 올라가는 하의를 입으세요. 약은 임의로 끊지 말고, 장신구는 빼고 오세요. |
| 4 | 0:30-0:40 | 수술 후 · 수건을 대고 얼음찜질 | 수술 후에는 수술 부위에 수건을 대고 얼음찜질을 해 주세요. 시간과 횟수는 정해져 있지 않고, 너무 차갑지 않게만 해 주세요. |
| 5 | 0:40-0:50 | 손은 심장보다 높이, 발도 누워서 심장보다 높이 | 손은 심장보다 높이, 발도 누워서 심장보다 높이 올려 주세요. |
| 6 | 0:50-1:00 | 내리면 붓고 통증 · 마무리 | 내리면 붓고 통증이 생깁니다. 궁금한 점은 김진일 원장님께 확인하세요. |

## 2. 원장님 지시 반영표

| 원장님 지시 | 반영 위치 |
|---|---|
| 챙길 것: 금속이 들어가지 않은 편한 옷 | 클립 2 |
| 팔 수술은 팔이 잘 올라가는 상의 / 다리 수술은 무릎 위까지 바지가 잘 올라가는 하의 | 클립 2 / 클립 3 |
| 국소마취 수술이라 금식이 필요 없음 | 클립 1 |
| 약은 임의로 끊지 말 것, 목걸이·반지·귀걸이 등 장신구는 빼고 오기 | 클립 3 |
| 수술 부위에 수건을 대고 얼음찜질, 시간·횟수는 정해져 있지 않고 너무 차갑지 않게만 | 클립 4 |
| 손은 심장보다 높이, 발도 누워서 심장보다 높이 | 클립 5 |
| 내리면 붓고 통증이 생김 | 클립 6 |
| 제목 "국소마취 수술" | 문서 제목, 후반 편집 글자 |

## 3. 공통 설정 요약 (검토용)

| 항목 | 내용 |
|---|---|
| 비율/길이 | 16:9, 60초, 약 10초 x 6클립, 720p 목표, 24 FPS |
| 스타일 | Style 1 Classic Minimalist 밝은 테마, 단순한 선 표정 허용 |
| 캐릭터 | 속 빈 원형 머리 검정 스틱맨 (고정 블록, 6클립 동일). 의료진은 같은 스틱맨이 서류판을 든 모습 |
| 포인트 색 | 선명한 빨강(주의·심장·붓기·통증), 부드러운 파랑(얼음·냉기), 따뜻한 금색(체크·수평선·안심) |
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

## 4. 클립별 프롬프트

### 클립 1 (0:00-0:10) · 훅 · 금식이 필요 없는 국소마취 수술

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow, clothing or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol, swelling and pain sparks, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** Clean empty white canvas; the stick figure is entering from the far left edge.
**Timed beats:**
- [0–3s] The stick figure walks in from the left in a smooth lateral tracking shot with a relaxed smile, and a small soft blue circle appears on one forearm to mark a small, localized area.
- [3–7s] The figure raises that arm cheerfully to show it is awake and comfortable; an icon of food and a water cup pops in beside it with a warm gold checkmark, and a simple clock icon pops in with a vivid red slash across it, both bouncing lightly.
- [7–10s] The food icon and the slashed clock slide out to the right as a simple loose, comfortable shirt icon glides in from the right and settles at the center-right of the frame.
**Dialogue (Korean, audio-only):** "국소마취 수술은 금식이 필요 없지만, 알아 둘 것이 있습니다." Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** a quiet, thoughtful, gentle acoustic piano with subtle soft ambient synth establishes the musical theme for the whole video, calm and reassuring, with synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: Light footsteps, a soft pop as the blue circle appears, two gentle pops and a bright tick sound on the gold checkmark.
**Final frame (inherited by next clip):** A simple loose, comfortable shirt icon sits at the center-right of the white canvas, with the stick figure standing at the left.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no needles or syringes, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

### 클립 2 (0:10-0:20) · 챙길 것 ① 금속 없는 편한 옷, 팔 수술은 상의

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow, clothing or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol, swelling and pain sparks, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** A simple loose, comfortable shirt icon at the center-right of the white canvas, with the stick figure standing at the left.
**Timed beats:**
- [0–3s] A row of small metal items drawn as simple icons, a zipper pull, a belt buckle and a round metal button, pops in below the shirt icon; each receives a vivid red cross and then slides out of frame.
- [3–7s] The shirt icon receives a warm gold checkmark and the stick figure puts on a loose top drawn as a simple line shirt with plain, metal-free edges.
- [7–10s] The figure raises one arm easily high above its head with a gold upward arrow beside it, then lowers it; the camera pans slowly to the right toward empty space.
**Dialogue (Korean, audio-only):** "금속이 들어가지 않은 편한 옷을 입고 오세요. 팔 수술은 팔이 잘 올라가는 상의를 입어 주세요." Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** Voiceover seamlessly continues the identical quiet, thoughtful piano and subtle soft ambient synth from clip 1, maintaining identical tempo, instrumentation, and optimistic narrative momentum. Synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: Small clinking sounds as the metal icons pop in, a short wipe as they leave, a bright tick on the gold checkmark, a soft whoosh as the arm rises.
**Final frame (inherited by next clip):** The camera has panned right to a mostly empty white area, with the stick figure at the left edge wearing the loose top and its arm lowered.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no needles or syringes, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

### 클립 3 (0:20-0:30) · 챙길 것 ② 다리 수술은 하의 · 주의사항

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow, clothing or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol, swelling and pain sparks, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** The camera rests on a mostly empty white area with the stick figure at the left edge wearing a loose top, its arm lowered.
**Timed beats:**
- [0–3s] A simple loose trouser icon appears at the center; the stick figure pulls the trouser leg up past the knee, with a thin warm gold horizontal line at knee height and a gold checkmark.
- [3–7s] The stick figure holds a capsule pill icon; a second identical stick figure holding a black line clipboard (the medical staff) raises one open hand in a calm stop gesture, then nods as the first figure keeps the pill and receives a gold checkmark.
- [7–10s] A ring icon, a necklace icon and an earring icon are set down at the bottom of the frame, each marked with a small vivid red cross, and the frame slowly settles.
**Dialogue (Korean, audio-only):** "다리 수술은 무릎 위까지 올라가는 하의를 입으세요. 약은 임의로 끊지 말고, 장신구는 빼고 오세요." Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** Voiceover seamlessly continues the identical quiet, thoughtful piano and subtle soft ambient synth from clip 1, maintaining identical tempo, instrumentation, and optimistic narrative momentum. Synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: A soft fabric rustle as the trouser leg rises, a short stop-tap, a bright tick on each gold checkmark, soft clinks as the jewelry icons are set down.
**Final frame (inherited by next clip):** Three jewelry icons with small red crosses rest at the bottom of the white canvas, with the two stick figures standing calmly above them.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no needles or syringes, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

### 클립 4 (0:30-0:40) · 수술 후 · 수건을 대고 얼음찜질

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow, clothing or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol, swelling and pain sparks, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** The white canvas with the jewelry icons fading away, a simple black line bed appears at the center-left, and the stick figure walks toward it.
**Timed beats:**
- [0–3s] The stick figure sits on the edge of the bed with one hand and one foot wrapped in simple white bandage shapes drawn with a few black lines (no wounds shown).
- [3–7s] The figure lays a folded towel icon (a soft rectangle with a few fold lines) on the bandaged hand and places a soft blue ice pack icon (a rounded pack with small ice cubes and a snowflake) on top of the towel; the same is done on the bandaged foot, and soft blue cold ripple lines spread gently.
- [7–10s] A simple clock icon and a repeat-arrow icon appear, each with a loose, soft gold wavy line underneath to show there is no fixed schedule, and then a simple thermometer icon with a moderate soft blue level receives a warm gold checkmark.
**Dialogue (Korean, audio-only):** "수술 후에는 수술 부위에 수건을 대고 얼음찜질을 해 주세요. 시간과 횟수는 정해져 있지 않고, 너무 차갑지 않게만 해 주세요." Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** Voiceover seamlessly continues the identical quiet, thoughtful piano and subtle soft ambient synth from clip 1, maintaining identical tempo, instrumentation, and optimistic narrative momentum. Synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: A soft fabric pat as the towel is laid down, a gentle crystalline chime on the ice pack, a bright tick on the checkmark.
**Final frame (inherited by next clip):** The stick figure sits on the bed with a towel and soft blue ice pack on the bandaged hand and foot, with the thermometer and its gold checkmark beside it.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no needles or syringes, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

### 클립 5 (0:40-0:50) · 손은 심장보다 높이, 발도 누워서 심장보다 높이

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow, clothing or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol, swelling and pain sparks, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** The stick figure sits on the bed with a towel and soft blue ice pack on the bandaged hand and foot; the clock, arrow and thermometer icons have slid out of frame.
**Timed beats:**
- [0–3s] A small vivid red heart symbol pulses at the figure's chest and a thin warm gold horizontal level line extends across the frame at the height of the heart.
- [3–7s] The figure raises the bandaged hand with its towel and ice pack and rests it on a stack of simple black line pillows so that the hand sits clearly above the gold level line, while a gold upward arrow and a checkmark appear beside it.
- [7–10s] The figure lies back on the bed and lifts the bandaged foot onto a second stack of pillows so that the foot also sits above the gold level line, with another gold upward arrow and checkmark.
**Dialogue (Korean, audio-only):** "손은 심장보다 높이, 발도 누워서 심장보다 높이 올려 주세요." Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** Voiceover seamlessly continues the identical quiet, thoughtful piano and subtle soft ambient synth from clip 1, maintaining identical tempo, instrumentation, and optimistic narrative momentum. Synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: Soft pillow thuds, a rising chime as each gold arrow appears, a bright tick on each checkmark.
**Final frame (inherited by next clip):** The stick figure lies on the bed with the bandaged hand and the bandaged foot both resting on pillow stacks above the gold level line and the small red heart, calm and still.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no needles or syringes, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

### 클립 6 (0:50-1:00) · 내리면 붓고 통증 · 마무리

```text
**Output specification:** Approximately ten seconds, 16:9 aspect ratio, 720p target, 24 FPS, synchronized audio.
**Visual style:** Style 1 Classic Minimalist, light theme. Environment: a flat, uniform, digitally pure-white canvas with no shading, gradients, textures, shadows or 3D depth. Any bed, pillow, clothing or furniture is drawn only as simple black line shapes on the white canvas.
**Character lock:** Use minimalist two-dimensional black line animation. Show the same consistent stick figure with a hollow circular head, occasional simple line expressions, no detailed facial features, no hair, no clothing, no filled body, stable proportions, connected line limbs, and uniform medium line weight. Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering the right arm replaces that arm's previous line, never leaving a resting arm beneath an active arm. The figure stays black; accent colors affect only props and graphic effects.
**Palette and accent roles:** black line art on pure white, with at most three saturated accent colors used only on props and graphic effects: vivid red for caution marks, the heart symbol, swelling and pain sparks, soft blue for ice packs and cold effects, warm gold for checkmarks, level lines and reassurance.
**Composition:** 16:9 left-center-right staging with lateral tracking, horizontal match cuts and deliberate clean negative space, with the lower third and a central area kept empty for later overlays.
**Style language:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.
**First frame (inherited):** The stick figure lies on the bed with the bandaged hand and the bandaged foot both resting on pillow stacks above the gold level line and the small red heart.
**Timed beats:**
- [0–3s] The frame splits into a left half and a right half showing the same scene; in the left half the stick figure slowly lowers the bandaged foot off the pillow so it hangs below the gold level line, while in the right half the foot stays raised.
- [3–7s] In the left half a soft vivid red swelling halo grows around the lowered foot with a few small jagged red pain spark lines, while in the right half the raised foot stays calm and receives a warm gold checkmark.
- [7–10s] The figure in the left half lifts the foot back onto the pillows and the red halo and sparks shrink away; the split closes and the scene settles into a clean, empty, digitally pure-white frame with generous negative space in the center, held calmly for the final moment.
**Dialogue (Korean, audio-only):** "내리면 붓고 통증이 생깁니다. 궁금한 점은 김진일 원장님께 확인하세요." Audio voiceover only, strictly no speech bubbles, no dialogue boxes. Speak the quoted Korean line exactly once, without adding, omitting, paraphrasing, repeating, reordering, captioning, subtitling or visually transcribing any word.
**Narrator voice lock:** One off-screen adult female narrator throughout, speaking Korean. Standard Seoul Korean accent, clear warm mid-low voice, medium-low pitch, gentle forward resonance, no raspiness or breathiness. Calm conversational delivery, restrained pitch variation, steady speaking pace, and close, dry studio sound. Keep the same vocal timbre, register, accent, pace, and recording quality throughout. Emotional progression belongs to the visuals and music; do not change the narrator's voice or switch to character dialogue.
**Audio:** Voiceover seamlessly continues the identical quiet, thoughtful piano and subtle soft ambient synth from clip 1, maintaining identical tempo, instrumentation, and optimistic narrative momentum. Synchronized crisp SFX on physical actions. The narrator stays voice-first in the mix. Clip-specific SFX: A soft thump as the foot is lowered, a gentle swelling puff sound on the red halo, a bright tick on the checkmark, a warm resolving glow.
**Final frame (inherited by next clip):** A clean, empty, pure-white canvas with generous central negative space, held still for the post-production information card, with the piano resolving on a final soft chord.
**Negative constraints:** no photorealism, no 3D humanoid rendering, no pupils, realistic eyes or lips, no hair, no extra limbs, no malformed anatomy, no disconnected lines, no changing proportions, no changing line weight, no filled head, no body silhouette, no separate hand or foot shapes, no inverted theme polarity, no unexplained colors, no unintended characters, no irrelevant spectacle, no visible words, letters, numbers, captions, subtitles, interface copy, logos or watermarks (all signs, calendars, charts and screens are icon-only), no speech bubbles, no dialogue boxes, no gore, no blood, no visible wounds, no needles or syringes, no surgical incision imagery, no abstract liquid or shape morphing, no altered, repeated or added dialogue.
```

## 5. 이어붙이기 가이드 (Stitching)

| 컷 | 앞 클립 마지막 상태 | 다음 클립 첫 상태 / 연결 |
|---|---|---|
| 1→2 | 화면 중앙 오른쪽의 편한 셔츠 아이콘 | 같은 셔츠 아이콘 아래로 금속 아이콘이 나타나며 시작 |
| 2→3 | 카메라가 오른쪽 빈 공간으로 이동 | 같은 빈 공간에 하의 아이콘이 나타남 |
| 3→4 | 아래쪽에 장신구 아이콘 3개와 두 스틱맨 | 장신구가 사라지고 침대가 나타나며 침대로 걸어감 |
| 4→5 | 침대에 앉아 손·발에 수건과 얼음팩 | 같은 모습에서 심장 기호와 금색 수평선이 나타남 |
| 5→6 | 손·발이 심장 높이 위 베개에 올라간 모습 | 같은 모습으로 시작해 화면이 둘로 나뉨 |

- 각 클립 끝 0.3~0.5초를 다듬어 이음새를 확인하고, 이음새마다 0.2초 안팎의 짧은 오디오 크로스페이드를 권장합니다.
- 요청한 전환이 실제 마지막 프레임에 반영됐는지는 생성된 영상으로 직접 확인해야 합니다.
- 클립 6의 화면 분할은 모델이 어색하게 만들 수 있습니다. 어긋나면 '왼쪽 장면'과 '오른쪽 장면'을 두 개의 짧은 컷으로 나누는 방법이 있습니다.
- 클립 1의 팔 위 파란 원은 "국소" 부위를 나타내는 표시입니다. 주사기나 바늘은 그리지 않도록 부정 조건에 넣었습니다.

## 6. 음성·음악 연속성 메모

1. 6개 프롬프트의 음성 블록이 글자 하나까지 같은지 검증했고, 충돌하는 음성 지시는 없습니다.
2. 클립 1의 피아노 테마를 클립 2~6이 같은 템포와 악기로 이어받도록 지시했습니다.
3. 생성 후 **직접 들어서** 화자의 음색, 음높이, 속도가 같은지 확인하세요. 한국어 음성은 이 모델에서 검증된 적이 없습니다.
4. 이전 영상들과 같은 음성이 나오는지도 비교해 보세요.

## 7. 나레이션 길이 점검

| 클립 | 한글 음절 수 | 판단 |
|---|---|---|
| 1 | 24 | 적정 |
| 2 | 37 | 적정 |
| 3 | 39 | 적정 |
| 4 | 49 | 적정 |
| 5 | 24 | 적정 |
| 6 | 29 | 적정 |

한국어 차분한 속도 기준 10초에 45~55음절이 한계입니다. 말이 잘리면 속도를 올리지 말고 문장을 줄여 다시 확인받으세요.

## 8. 후반 편집용 글자 (생성 영상에는 넣지 않음)

| 클립 | 글자 | 위치 |
|---|---|---|
| 1 | **국소마취 수술** (제목) | 상단 중앙, 큰 글씨 |
| 1 | 금식 필요 없음 | 음식 아이콘 옆 |
| 2 | 금속 없는 편한 옷 | 하단 중앙 |
| 4 | 수건 + 얼음찜질 | 하단 중앙 |
| 5 | 손·발 심장보다 높이 | 하단 중앙 |
| 6 | 병원 안내 카드 | 중앙, 5초 (천안본정형외과 / 충남 천안시 서북구 불당대로 272 (쌍용동 220-42) / 전화 041-575-6000 / 진료시간) |

하단 소형 자막: 일반 안내이며 개인 상태에 따라 다를 수 있습니다. 정확한 안내는 김진일 원장님께 확인하세요.

## 9. 확인이 필요한 내용

- 이 영상은 **국소마취 수술 전용**입니다. 기존 「수술 전 준비 안내」 영상은 금식을 안내하므로 내용이 서로 다릅니다. 같은 채널에 올리면 헷갈릴 수 있어 기존 영상 제목에 마취 종류를 구분해 넣는 것을 권장합니다.
- 클립 6의 "통증이 생깁니다"는 원장님 표현을 그대로 썼습니다. 환자가 불안해하지 않도록 "수술 후 관리" 안내임이 드러나게 마무리 문구는 차분하게 유지했습니다.
- 사전심의 대상인지 확인해 주세요.
