# Dentologist — image prompts

Generate each image, save it with the exact file name shown, and drop it into the folder shown
(replacing the placeholder). Next.js automatically serves smaller, compressed versions to phones
and laptops, so you only need to upload one high-quality file per slot.

**Export:** JPG, quality ~80. Keep each file under ~400 KB (how-it-works desktop under ~600 KB).
If a file is bigger, compress it free at https://squoosh.app before adding it.

**Style suffix used in every prompt (keeps all images consistent with the brand):**
premium editorial healthcare photography, bright airy modern dental practice, soft diffused daylight,
clean white and pearl-grey surfaces, subtle accent lighting in cyan, blue and violet (#19C3F0, #3B5BFA, #7B2FF0),
shallow depth of field, 35mm lens, realistic, high-end, no text, no words, no logos, no watermarks,
no real brand names or app interfaces.

---

## 1. Dental SEO
- **File:** `public/images/services/dental-seo.jpg`
- **Size:** 1600 × 1200 px (4:3 landscape) · Midjourney: `--ar 4:3`
- **Shown:** ~400 px wide on laptops (3 per row), full width on phones (same crop on both)
- **Keep clear:** top-left and top-right corners (small badges sit there); keep the main subject in the centre 70%.

```
A sleek modern laptop open on a white desk at the reception of a bright, upscale dental practice. The screen shows an abstract, simplified local map with a single glowing violet location pin rising above smaller grey pins, and a few soft blank result cards below it. Softly blurred dental chair, plants and large windows in the background. Premium editorial healthcare photography, bright airy modern dental practice, soft diffused daylight, clean white and pearl-grey surfaces, subtle accent lighting in cyan, blue and violet, shallow depth of field, 35mm lens, realistic, high-end, no text, no words, no logos, no watermarks, no real brand names or app interfaces. Landscape 4:3, 1600x1200.
```

## 2. Google Ads & PPC
- **File:** `public/images/services/google-ads-for-dentists.jpg`
- **Size:** 1600 × 1200 px (4:3 landscape) · `--ar 4:3`
- **Keep clear:** top corners; subject centred.

```
Close-up of a person's hand holding a modern smartphone on a sunny city street, the phone screen showing an abstract advertisement card with a simple white tooth icon, a soft gradient image area and a glowing pill-shaped button (no readable words). Warm city bokeh behind, a faint cyan-to-violet light trail flowing from the phone toward a softly blurred modern dental clinic storefront. Premium editorial photography, soft daylight, subtle accent lighting in cyan, blue and violet, shallow depth of field, 35mm lens, realistic, high-end, no text, no words, no logos, no watermarks, no real brand names or app interfaces. Landscape 4:3, 1600x1200.
```

## 3. Dental Websites
- **File:** `public/images/services/dental-website-design.jpg`
- **Size:** 1600 × 1200 px (4:3 landscape) · `--ar 4:3`
- **Keep clear:** top corners; devices centred.

```
A modern laptop and a smartphone placed side by side on a pearl-white desk, both displaying the same elegant, minimal dental practice website: a large hero photo of a smiling patient, soft lavender accent shapes and a rounded "book" button shape, with clean blank text lines (no readable words). Soft daylight from a window, a small plant and a ceramic cup nearby. Premium product photography, clean white and pearl-grey surfaces, subtle accent lighting in cyan, blue and violet, shallow depth of field, realistic, high-end, no text, no words, no logos, no watermarks, no real brand names or app interfaces. Landscape 4:3, 1600x1200.
```

## 4. Reviews & Reputation
- **File:** `public/images/services/reputation-management.jpg`
- **Size:** 1600 × 1200 px (4:3 landscape) · `--ar 4:3`
- **Keep clear:** top corners; person centred.

```
A happy adult patient standing at the front desk of a bright modern dental practice, smiling while looking down at their smartphone, five softly glowing golden stars floating just above the phone. A friendly dental receptionist is softly blurred in the background. Warm, genuine, relaxed atmosphere. Premium editorial healthcare photography, bright airy modern dental practice, soft diffused daylight, clean white surfaces, subtle accent lighting in cyan, blue and violet, shallow depth of field, 35mm lens, realistic, high-end, no text, no words, no logos, no watermarks, no real brand names or app interfaces. Landscape 4:3, 1600x1200.
```

## 5. AI Patient Chat
- **File:** `public/images/services/ai-patient-chat.jpg`
- **Size:** 1600 × 1200 px (4:3 landscape) · `--ar 4:3`
- **Keep clear:** top corners; phone centred.

```
A smartphone resting on a wooden nightstand in a calm, softly lit bedroom at night, its screen glowing with an abstract chat conversation made of rounded lavender and cyan message bubbles, ending in a small calendar card with a checkmark (no readable words). A warm bedside lamp, soft blanket texture, peaceful late-evening mood, gentle violet glow from the screen. Premium editorial photography, shallow depth of field, 35mm lens, realistic, high-end, no text, no words, no logos, no watermarks, no real brand names or app interfaces. Landscape 4:3, 1600x1200.
```

## 6. Social & Content
- **File:** `public/images/services/social-media-for-dentists.jpg`
- **Size:** 1600 × 1200 px (4:3 landscape) · `--ar 4:3`
- **Keep clear:** top corners; people centred.

```
A friendly dentist and a dental assistant in a bright, modern treatment room, smiling and filming a short vertical video on a smartphone mounted on a small tripod with a soft ring light. Relaxed, authentic, behind-the-scenes moment; dental chair and clean equipment softly blurred behind them. Premium editorial healthcare photography, bright airy modern dental practice, soft diffused daylight, clean white surfaces, subtle accent lighting in cyan, blue and violet, shallow depth of field, 35mm lens, realistic, high-end, no text, no words, no logos, no watermarks, no real brand names or app interfaces. Landscape 4:3, 1600x1200.
```

---

## 7. Hero (top of the homepage)
- **File:** `public/images/hero.jpg`
- **Size:** 1600 × 1600 px (1:1 square) · `--ar 1:1`
- **Shown:** ~560 px on laptops (right of the headline), full width on phones (below the headline)
- **Keep clear:** top-right corner (review card) and lower-left area (booking card); keep the face in the upper-centre.

```
Portrait of a confident, friendly dentist in their late 30s wearing a modern navy scrub top, standing in a bright, minimal, upscale dental practice, holding a tablet and smiling warmly at the camera, framed from mid-torso up, positioned slightly right of centre. Softly blurred treatment room with large windows behind. Soft lavender rim light on one side. Premium editorial healthcare portrait photography, bright airy modern dental practice, soft diffused daylight, clean white and pearl-grey surfaces, subtle accent lighting in cyan, blue and violet, shallow depth of field, 50mm lens, realistic, high-end, no text, no words, no logos, no watermarks. Square 1:1, 1600x1600.
```

---

## 8. How it works (laptop version)
- **File:** `public/images/how-it-works-desktop.jpg`
- **Size:** 2400 × 1200 px (2:1 wide) · `--ar 2:1`
- **Shown:** full content width on laptops and tablets (≥768 px wide)
- **Keep clear:** bottom-left quarter (a glass info card sits there).

```
Wide cinematic interior of an ultra-modern, minimalist dental treatment room: a sleek white dental chair, floor-to-ceiling windows with soft daylight, light oak and white surfaces, a few green plants, calm and welcoming. Gentle cyan-to-violet ambient light washing across the ceiling and walls. Empty, peaceful, spacious composition with the chair on the right third and open space on the left. Premium architectural interior photography, bright airy, soft shadows, realistic, high-end, no people, no text, no words, no logos, no watermarks. Wide 2:1, 2400x1200.
```

## 9. How it works (phone version)
- **File:** `public/images/how-it-works-mobile.jpg`
- **Size:** 1080 × 1350 px (4:5 portrait) · `--ar 4:5`
- **Shown:** on phones (under 768 px wide)
- **Keep clear:** bottom third (the info card covers it on phones).

```
Vertical interior of an ultra-modern, minimalist dental treatment room: a sleek white dental chair in the upper-middle of the frame, a tall window with soft daylight, light oak and white surfaces, a green plant, calm and welcoming. Gentle cyan-to-violet ambient light on the ceiling and walls. Clean, uncluttered floor area in the lower third. Premium architectural interior photography, bright airy, soft shadows, realistic, high-end, no people, no text, no words, no logos, no watermarks. Portrait 4:5, 1080x1350.
```
