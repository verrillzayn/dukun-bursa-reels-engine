# Full Studio preview

19 November 2026. Pengguna: "oke, coba generate sisanya bro". Ini izin melanjutkan implementasi episode, bukan persetujuan final atau izin render/export.

[Preview penuh](http://localhost:3000/BiRateReview). Original narration tetap utuh 135,38 detik, 1x, 4062 frame pada 30 fps. Satu track narasi dari waktu nol, tanpa trim, fade volume, atau penggantian audio. Hash input sama dengan inventory intake; serving copy identik. Tidak ada video yang diekspor.

## Komposisi

- Shot 01 mempertahankan opening yang sudah dibuat, lalu lembar portofolio menyerahkan fokus ke angka kebijakan. Preview sampel lama tetap tersedia.
- Shot 02–04: angka editorial beratribusi BI/Technoz, dua sisi kendali bunga, kemudian lembar keputusan 25 bps. Lembar ini grafis editorial, bukan screenshot rilis BI.
- Shot 05–07: halaman paper membuka sistem dua alarm, kamera pindah dari Rp ke gauge inflasi. Marker 3,23% berada langsung pada rentang sasaran 1,5–3,5%, tanpa animasi inflasi naik. Risiko bunga AS diberi label skenario. MSCI memakai halaman PDF asli pengguna dengan highlight terpisah dan label konsultasi 15 Oktober 2026.
- Shot 08–09: investor dan dua pilihan aset terhubung dengan percabangan nyata. Unit alokasi bergerak mengikuti ucapan, sebagian tetap di investor. Penguatan daya tarik Indonesia bersyarat, tanpa angka yield atau grafik rekaan. Aset menyerahkan fokus ke ilustrasi kontrak pembiayaan.
- Shot 10–11: jalur bank menuju rumah dan usaha, penanda biaya, tumpukan kewajiban, lalu jalur deposito masuk dan kredit keluar. Tidak menyatakan bank pasti untung/rugi.
- Shot 12–14 memakai mekanisme sampel yang sama. Dalam versi penuh, masuk melalui shutter ink, diberi grain/orbit berkontras rendah, label pedal dipisah dari batang, diagram lama hilang saat angka kredit mengambil fokus. GWM BUK 9% menjadi 8% efektif 1 November dan kanal KLM dipisah. Angka 13,21% tetap berlabel Oktober/yoy dan sebelum keputusan 18 November.
- Shot 15–17: kamera membuka beberapa faktor pasar dengan BI sebagai salah satu simpul. Rp muncul sebagai instrumen terpisah, tanpa angka spot atau panah kurs yang belum terbukti. Maskot asli menunjuk stabilitas dan tenaga pertumbuhan, kemudian keluar sementara logo asli bergerak ke tengah dan fade visual pada ekor audio.

Palet dipertahankan per bab, bukan berganti tiap shot. Grain, orbit, rail, bayangan, dan foreground berfungsi memberi kedalaman. Perjalanan kamera diselingi hold saat angka dan hubungan selesai dibangun. Tidak mengimpor kode episode lain.

## Audio dan caption

Narasi asli volume 1. Lima cue taktil lokal pada 1,8; 8,62; 18,58; 91,22; 91,82 detik, gain 0,08–0,09. Tidak menambah musik atau membuat klaim sinkron beat referensi.

Caption berasal dari JSON yang telah tervalidasi, per kata dengan highlight. Opening dan sampel menggunakan caption yang sama seperti sebelumnya. Scene baru dikelompokkan maksimal enam kata/40 karakter dan dipecah pada tanda baca, jeda, serta batas narasi utama. Warna caption mengikuti bab dan area bawah disisakan untuk pembacaan.

Wording/timestamp asli tidak diubah. Timing tetap kandidat ASR, termasuk angka interpolasi dan 146 flag review yang sudah dicatat. Verifikasi dengar penuh belum dilakukan; playback teknis bukan bukti sinkronisasi per kata.

## Pemeriksaan terarah

[Contact sheet akhir](full-preview/contact-sheet.jpg), [transisi](full-preview/transition-check.jpg), [koreksi transisi kredit terakhir](full-preview/credit-transition-final.jpg), dan [hasil terstruktur](full-preview/verification.json).

TypeScript, ESLint file implementasi serta Root, dan portability lulus. Pemeriksaan aset literal tidak menemukan file hilang. Coverage timeline mencakup frame 0–4061 tanpa gap. Original WAV dibandingkan dengan inventory dan serving copy.

Capture awal menemukan ekspor lama Mechanism dalam build Studio. Server dimulai ulang; capture pengganti dan DOM Studio menunjukkan error sudah hilang. Koreksi visual mencakup posisi indikator inflasi, judul alokasi, label pedal, ghost diagram bank, clearance caption saat kredit masuk, dan teks deposito saat keluar. Capture gagal sebelumnya telah diganti pada frame yang sama. Tidak mengulang full suite atau membuat MP4 untuk verifikasi.

Playback teknis diperiksa di transisi dokumen ke alokasi dan kredit ke rem/gas. Media clock bergerak, muted false, volume 1, playbackRate 1, metadata durasi 135,38. Tidak mengklaim telah mendengar audio melalui tool, memastikan bebas dropped frame, atau menilai seluruh frame.

## Bukti yang masih kurang

Nama seri/URL screenshot kurs dan bukti khusus spot penutupan tetap `manual_required`. Pertanyaan sudah dikirim lewat chat; implementasi independen dilanjutkan. Visual tidak memakai angka screenshot atau menyebutnya sebagai spot/JISDOR. Narasi asli dan caption tetap mengandung kalimat kurs pengguna, sehingga klaim lisan itu belum terverifikasi oleh bukti spot yang tersedia. Ini perlu dilengkapi sebelum finalisasi faktual.

Berikutnya review preview penuh. Tidak ada persetujuan final hasil atau render/export.
