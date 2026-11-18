# Reverse engineering — Video 02

**Input:** `9155ec81841c2e4acc20a249038e3e32_720w.mp4` · **Duration:** 17.87s · **Canvas:** 720 × 1280 · **FPS:** 25 · **Audio:** AAC

## Core finding

Kinetic typography dengan kombinasi latar **hitam ↔ krem**, aksen **merah**, objek hero komposit (3D-look/raster), ilustrasi, dan screenshot. Ada **12 beat naratif**, tetapi **tidak semuanya hard cut**. Terdapat sekitar **7 perubahan visual besar** yang terbaca kuat dari selisih frame.

## Beat map (approximate)

| # | Time | Visual & on-screen message | Editing / transition |
|---|---|---|---|
| 1 | 0.00–1.48s | **Ideas & content** — Bohlam transparan metalik di kiri; grid tipis, barcode, kupu-kupu biru; kata muncul bertahap. | Word-by-word build; scale/position kecil; bayangan objek lembut. |
| 2 | 1.48–3.20s | **Growth still stuck** — Figur jas polkadot hitam-putih dengan kepala lingkaran putih; pertanyaan merah dan teks glow bawah. | Fade-to-dark; teks reveal bertingkat; glow/blur pada frasa akhir. |
| 3 | 3.20–4.88s | **Content vs audience** — Latar hitam kosong; frasa pendek putih; content dan audience merah menyala. | Typographic swap dan emphasis glow per frasa; negative space dominan. |
| 4 | 4.88–5.96s | **Just noise** — Clown emoji dekat pusat, beberapa wajah clown terpotong di tepi; busur abu-abu besar. | Hard bright switch; simbol bergerak; kata noise dibesarkan merah. |
| 5 | 5.96–7.48s | **Audience as value** — Koper uang terbuka melayang di latar hitam; kata audience merah di atas. | Cut kontras; object entrance/scale; typography following object. |
| 6 | 7.48–9.68s | **Value board** — Kartu abu-abu ditusuk pin merah, checklist negatif, busur besar di belakang. | Graphic panel reveal dan daftar muncul satu per satu; shadow kartu/pin. |
| 7 | 9.68–11.48s | **Instagram ≠ effort** — Wordmark Instagram gaya script gradien ungu–oranye; reward dicetak merah. | Wipe/overlay lingkaran pink, perakitan kalimat; highlight kata reward. |
| 8 | 11.48–12.80s | **Strategy wins** — Teks minimalis di tengah; strategy merah ukuran dominan. | Kata strategy muncul besar; layout memanfaatkan ruang kosong. |
| 9 | 12.80–14.16s | **Profile proof** — Cuplikan layar profil media sosial mengambang di atas hitam; sudut melengkung dan glow lembut. | Circular masking/zoom-in; screenshot scale dan settle. |
| 10 | 14.16–15.56s | **Working hard** — Ilustrasi/objek keyboard perspektif dari sudut kanan bawah, teks merah besar. | Cut bright; masuknya keyboard, build teks kata per kata. |
| 11 | 15.56–16.36s | **But not smart** — Emoji berkacamata dan telunjuk di depan kata smart merah, busur abu-abu sebagai latar. | Quick punchline replacement; emoji pop/scale. |
| 12 | 16.36–17.87s | **DM call to action** — Teks putih kecil terpusat di atas hitam; DM dan fix merah dengan glow lokal. | Cut-to-dark; kinetic word highlight/punch-in. |

## Hook (first 2 seconds)

- **0–1.48s:** Bohlam besar langsung mengkomunikasikan "ide". Word build menambahkan "ideas" dan "content".
- **~1.48s:** Kontras hitam mengubah suasana dan memperkenalkan masalah growth.
- **~2.0s:** Sosok anonim dan teks pertanyaan sudah cukup untuk membangun open loop.

## Nine design principles (concise)

### Typography
**Typeface:** Sans-serif modern bold untuk body; script gradien hanya pada Instagram. **Kinetic text:** Reveal per kata, scale dan blur; kata penting dibuat merah dan lebih besar. **Readability:** Teks pendek dengan kontras tinggi serta ruang kosong luas.

### Color & Contrast
**Palette:** Latar hitam/krem bergantian; merah sebagai aksen semantik, abu-abu dan pink sebagai pendukung. **Contrast:** Perpindahan gelap–terang dipakai sebagai reset perhatian.

### Visual Hierarchy
**Emphasis:** Kata growth, audience, noise, strategy, smart, DM lebih dominan. **Focal point:** Satu objek hero + satu pesan utama per komposisi.

### Composition & Layout
**Framing:** 9:16; teks cenderung pusat/kanan, objek hero ditarik ke sisi lain. **Whitespace:** Layout sengaja minimal; objek pinggir boleh terpotong untuk kedalaman.

### Asset Types
**3D/raster:** Bohlam, koper uang, pin, keyboard: tampak 3D atau foto/komposit; sumber tidak dapat dipastikan. **Illustration:** Emoji badut/sunglasses dan figur halftone lebih menyerupai aset ilustratif. **Vector-like:** Grid, garis busur, barcode, panel dan ikon sangat bersih, kemungkinan grafis terkomposisi. **Screenshot:** Profil Instagram merupakan citra UI raster pada video.

### Motion & Animation
**Object motion:** Pop-in, scale, mild rotation/slide dan reveal dengan easing. **Text motion:** Word-by-word sequencing serta blur-to-sharp/glow untuk aksen.

### Transitions & Cuts
**Scene changes:** Sekitar tujuh perpindahan visual sangat kuat; sisanya perubahan tipografi/layout. **Transitions:** Hard contrast cut dan circular wipe/overlay pink pada bagian Instagram.

### Audio & Rhythm
**Audio:** Terdapat track AAC; puncak energi suara dekat transisi ~4.88s, ~7.48s, ~12.76s. **Caution:** Puncak energi bisa berasal dari narasi/SFX; belum dapat dianggap beat musik.

### Narrative Pacing
**Structure:** Problem: ide+konten tapi growth stuck → diagnosis audience → strategy → CTA DM. **Speed:** 12 beat naratif dalam 17.87 detik; rata-rata sekitar 1.49 dtk per beat. **Hook:** Frame awal langsung menunjukkan bohlam ide dan teks; konflik diperjelas sebelum 3 dtk.

## Asset evidence by scene

*Jenis objek di bawah adalah klasifikasi visual, bukan identifikasi format file sumber.*

**0.00–1.48s — Ideas & content:** Bohlam besar → render 3D atau raster foto/komposit (sedang); Kupu-kupu biru → ilustrasi/raster kecil (rendah); Barcode + grid → grafis vektor-like (sedang).
**1.48–3.20s — Growth still stuck:** Figur anonim berjas → ilustrasi raster / kolase halftone (sedang); Lingkaran kepala → bentuk vektor-like (tinggi).
**3.20–4.88s — Content vs audience:** Teks putih-merah → tipografi vektor-like / raster final (tinggi).
**4.88–5.96s — Just noise:** Wajah badut → emoji 3D-look / raster (sedang); Busur abu-abu → grafis vektor-like (tinggi).
**5.96–7.48s — Audience as value:** Koper berisi uang → render 3D atau raster komposit (sedang); Wireframe grid halus → grafis vektor-like (sedang).
**7.48–9.68s — Value board:** Kartu Value → bentuk vektor-like / komposit (tinggi); Pin merah → render 3D / raster (sedang); Ikon bullet → ikon vektor-like (tinggi).
**9.68–11.48s — Instagram ≠ effort:** Wordmark Instagram → tipografi script bergradien (tinggi); Circle pink → grafis vektor-like (tinggi).
**11.48–12.80s — Strategy wins:** Tipografi slogan → tipografi vektor-like (tinggi).
**12.80–14.16s — Profile proof:** Tampilan profil Instagram → screenshot raster (tinggi).
**14.16–15.56s — Working hard:** Keyboard → render 3D atau foto raster (sedang); Pita kecil → bentuk raster/vektor (sedang).
**15.56–16.36s — But not smart:** Emoji berkacamata → emoji raster / ilustrasi 3D-look (sedang); Busur abu-abu → grafis vektor-like (tinggi).
**16.36–17.87s — DM call to action:** Tipografi CTA → tipografi vektor-like (tinggi).

## Audio and transitions

Audio RMS dari WAV mono 16kHz memperlihatkan lonjakan dekat **4.88s, 7.48s, dan 12.76s**; masing-masing berdekatan dengan perubahan visual kuat. Ini **tidak cukup untuk menyimpulkan cut-on-music-beat** karena sumber energi suara dapat berupa voice-over atau SFX.

**Boundary interpretasi naratif (detik):** 1.48, 3.20, 4.88, 5.96, 7.48, 9.68, 11.48, 12.80, 14.16, 15.56, 16.36.

**Perubahan visual yang paling kuat:** 1.48 · 4.88 · 5.96 · 7.48 · 12.80 · 14.16 · 16.36.

## Remake plan — Remotion / After Effects

1. Gunakan komposisi 720×1280 @25fps. Pecah menjadi 12 blok berdasar rentang waktu di atas.
2. Siapkan 2 template master: krem (objek realistis + teks merah) dan hitam (tipografi glow + komposit 3D).
3. Buat komponen `AnimatedPhrase` untuk text reveal, per-word scale/opacity/blur dan key-word merah.
4. Siapkan layer objek terpisah (bohlam, figur, clown, koper uang, kartu value, logo Instagram, screenshot, keyboard, emoji).
5. Kontraskan hard swap dan circular wipe; gunakan keyframe object scale/position supaya perpindahan bukan sekadar slideshow.
6. Sinkronisasi ulang manual dengan voice-over serta SFX; jangan menganggap seluruh puncak audio sebagai beat musik.

## Methods & limitations

Ini **analisis lokal setara**, bukan eksekusi script GitHub original. FFmpeg, OpenCV dan SciPy digunakan untuk metadata, pengukuran perubahan visual dan energi audio; isi visual disimpulkan dari peninjauan frame. GitHub script tidak dapat diunduh ke sandbox karena DNS tidak tersedia. Detail jenis sumber (foto/PNG/SVG/model 3D), font exact, kamera nyata vs transform digital, dan transkripsi suara tidak dapat dipastikan hanya dari video MP4.
