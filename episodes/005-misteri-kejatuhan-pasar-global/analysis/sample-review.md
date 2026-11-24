# Studio sample review: adegan 07–11

Composition: `GlobalSelloffSample`, 1080×1920, 30 fps, 3818 frame. Studio URL: http://localhost:3000/GlobalSelloffSample. Mulai frame 1426, sekitar 00:47,53. Adegan berakhir sekitar 01:22,92. Audio final tetap penuh 127,24 detik dan 1x. Bagian sebelum/sesudah sample memakai slate review, bukan episode lengkap.

## Yang diimplementasikan

- Satu world camera menelusuri total saham, tawaran pembeli, penilaian ulang dan pertukaran.
- 99 petak tetap dan satu petak terpisah membentuk 100 unit. Satu unit mewakili 1 juta saham. Tidak ada saham hilang saat kapitalisasi turun.
- Rp100 miliar menjadi Rp90 miliar pada harga Rp900. Selisih Rp10 miliar diberi label nilai pasar.
- Satu petak berpindah ke pembeli. Pembayaran Rp900 juta bergerak berlawanan menuju penjual. Komposisi akhir memperbesar kedua pihak dan harga kesepakatan.
- Logo asli, paper/ink/olive, grain halus, bayangan kontak netral dan caption per kata. Musik/SFX belum ditambahkan.

## Pemeriksaan

TypeScript, lint file perubahan dan pemeriksaan portability lulus. Studio memuat komposisi dan seluruh gambar. Capture mewakili tujuan kamera, tawaran, nilai baru, transfer dan final hold, di [sample-preview](sample-preview/).

Independent critic pertama menolak final hold yang terlalu kecil. Perbaikan memperbesar group, menggeser kedua pelaku ke dalam bersama unit milik pembeli, dan membesarkan label. Pemeriksaan ulang frame 2285, 2310, 2350, 2425 dan 2485 lulus tanpa blocker material. Penilaian terbatas pada source dan frame Studio, bukan persetujuan pengguna atau sertifikasi playback MP4.

## Batas verifikasi audio

Browser agent melaporkan PIPELINE_ERROR_READ untuk WAV. Permintaan HTTP range lewat Python berhasil 206 dengan byte yang benar; ffprobe mengenali PCM s16le mono 44.1 kHz dan durasi 127,24 detik. Permintaan media/fetch dari browser agent justru menerima 204 kosong, sehingga belum dapat membuktikan sinkronisasi dengar pada sesi verifikasi ini. Tidak mengubah atau mentranskode input sebagai workaround. Timing nama/angka masih kandidat ASR, perlu review mendengar dari Studio pengguna. Jangan mengklaim playback audio lolos.

## Batas gate dan izin

Research/reference gate menghasilkan BUILD AUTHORIZED. Durasi 12 detik dalam gate hanya mencatat mekanisme representatif karena tool membatasi 2–15 detik; rentang scene tetap mengikuti VO sekitar 35,4 detik. Tidak ada MP4 dibuat. Gate candidate/MP4 delivery tidak dijalankan karena user mengizinkan sample Studio, bukan render/export. Instruksi produksi pengguna menentukan batas ini.

Menunggu review visual pengguna. Kelanjutan seluruh episode dan ekspor belum diizinkan.

## Dark revision following user feedback

User explicitly likes camera movement. Changed only the palette/material colors and original logo variant: charcoal background, paper text, readable olive/red, dark stock units and dark caption plates. Long explanation scenes stay dark; light is reserved for short interludes. Four representative Studio frames in [dark-revision](dark-revision/) checked for contrast. TypeScript and targeted lint pass. Camera, timings, positions and original audio unchanged. No new audio listening audit or MP4 export. Await user review of color revision. Compact feedback is saved in [production-memory](production-memory.json).

## Hierarchy, texture and depth revision

Studied supplied 20.83-second reference and editing transcript; [observations and adoption](reference-depth/findings.md). Removed central texture seam and diagram enclosure, unnecessary labels and unexplained connectors. Full-frame monochrome fibers/grain now cross prior header/footer boundaries. Added restrained cropped mascot/math depth layers without changing hero camera keys. Valuation is the primary reading target; count and unit price are quieter operands. Essential scale and participant labels stay. Caption highlight is olive.

TypeScript, targeted lint, portability and representative captures pass. Independent critic found scale/price crowding; after spacing correction, frames 1635 and 1970 pass with no remaining material blocker. Studio playback was started across camera travel and returned Pause state; existing audio PIPELINE_ERROR_READ persists in automation browser, so no listening/sync claim. No MP4 exported. User satisfaction remains pending.

## Payment arrow placement

User flagged arrow position beneath participant labels. Lowered path and moving marker from y1600 to y1660; amount block from y1690 to y1750 to retain spacing. Camera and timings unchanged. Editor diagnostics clear; frames2220 and2425 captured for targeted review. User review pending.
