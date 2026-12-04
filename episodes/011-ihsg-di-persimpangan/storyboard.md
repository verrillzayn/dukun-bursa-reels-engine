# Episode 11: IHSG di persimpangan

Pra-produksi disetujui pengguna dengan "Oke, gue setuju, bro. Lanjut." Implementasi penuh dan review Studio diotorisasi, termasuk background sesuai arahan lanjutan. Ekspor belum diotorisasi.

## Dasar produksi

Original audio 174,36 detik pada 1x. Format 1080 x 1920, 30 fps, 5231 frame. Target 130 detik di brief tidak sesuai audio. Seluruh 324 kata dipertahankan. Waktu di bawah kandidat ASR, belum diperiksa melalui pendengaran. [Caption review](analysis/caption-review.json) memuat 183 flag; satu interval kata data berdurasi nol dialokasikan pada gap ASR sebelumnya sebagai kandidat, dengan perubahan tercatat. Raw ASR utuh. Jangan menyebut sinkronisasi lulus sebelum pemeriksaan audio.

Konteks publikasi 30 November 2026 sebelum penutupan BEI; data pasar Jumat 27 November. Tahun depan berarti 2027. [Intake](analysis/intake-notes.md), [aset](assets/asset-plan.md), dan [provenance](assets/provenance.json) merekam asal dan keterbatasan. PDF riset tidak tersedia; IDNFinancials tertahan Cloudflare. Tidak ada insert artikel/PDF autentik yang dapat digunakan. Pakai angka editorial dan diagram berdasarkan materi final, tanpa meniru halaman berita.

## Bahasa visual dan referensi

Ruang editorial pasar gelap, angka besar, kertas bertepi fisik dan bayangan kontak. Basis dark olive #101710 dari redesign episode 9, paper #F2F0E8, green #A5CA58, olive #83AD39; merah #CF625C untuk risiko. Impact untuk angka/hook, Arial Bold untuk ticker/caption, Georgia untuk pertanyaan dan Wangsit. Ketiga font terpasang lokal, tidak ada font unduhan.

Observed: [static 004](../../research/visual-references/dukun-bursa-reels/frames/ref-004.jpg) dilihat langsung. Foreground besar menyilang dokumen miring, crop dan blur memisahkan kedalaman. Adopted: DSSA/ARB dekat lensa membuka IHSG di belakang; kalender kemudian menyapu ruang menuju MSCI. Tidak memakai rantai atau mengklaim easing dari gambar diam.

Observed: [static 006](../../research/visual-references/dukun-bursa-reels/frames/ref-006.jpg) dilihat langsung. Uang diagonal dominan memiliki bayangan dan tipe sekunder. Adopted: ilustrasi rupiah bertumpang tindih dengan bidang kurs, bukan ikon kecil di samping judul. Raster 545 x 250 membatasi pembesaran; gunakan sekitar 550px lebar, hindari zoom ekstrem. [Candidate sheet](assets/derived/candidate-sheet.jpg) sudah dilihat, Fed readable dinilai pada paper. Maskot dan logo mempertahankan geometri asli.

Studi video ref-002 dibaca untuk pengalihan perhatian antarobjek; playback referensi belum ditonton ulang. Ini hipotesis gerak untuk diuji di Studio. Memori episode 7 sampai 9 mengarahkan untuk menghindari template website, easing seragam, reveal lalu hold panjang, dan geometri dekoratif sebagai pengganti material depth. Approval episode terdahulu tidak berlaku pada episode ini.

## Arahan background pengguna

Pengguna: "Bro, untuk background utamanya itu kan dark. Yang bagian dark itu, bisa nggak lo ikutin yang di episode 9 yang redesign? Bahkan, kalau bisa, tekstur kertasnya lebih diperlihatkan lagi."

Arahan ini berlaku untuk background utama episode 11. Sudah diperiksa [Surface episode 9](../009-misteri-kejatuhan-rupiah-part-1/implementation/RedesignArt.tsx) dan [overview redesign](../009-misteri-kejatuhan-rupiah-part-1/analysis/redesign/redesign-overview.jpg). Basis aktual #101710, Paper003 soft-light dengan grayscale/brightness/contrast, Paper001 screen, bg-1 lighten, dan vignette diagonal. Aset [bg-1](assets/source/brand/bg-1.jpg) disalin lokal dengan provenance.

Adopted: pertahankan dark olive dan pencahayaan material episode 9 redesign. Tingkatkan keterbacaan serat dan lipatan kertas pada area kosong dengan campuran Paper003/Paper001 yang lebih jelas; kurangi penekanan vignette jika menelan detail. Tekstur harus terasa sebagai permukaan kertas, tanpa noise digital kasar. Pastikan angka, caption dan kualifikasi tetap dominan; kekuatan blend ditentukan dari frame aktual saat implementasi, bukan dianggap selesai dari angka opacity. Tidak menyalin susunan objek atau code runtime episode 9. Arahan background sudah diminta eksplisit dan tidak perlu persetujuan ulang tersendiri. Approval implementasi penuh diberikan pada balasan berikutnya, "Oke, gue setuju, bro. Lanjut."

## Treatment seluruh narasi

Caption menyorot kata yang diucapkan, dengan halaman frase pendek. Posisi menyesuaikan hero, wajah, ticker dan angka. Gerak berlanjut pada frasa bermakna lewat reaksi objek, perubahan fokus dan skala, bukan mengandalkan caption atau zoom pelan.

| Kandidat waktu / anchor | Gambar, pemahaman dan aset | Aksi, framing dan handoff |
|---|---|---|
| 0-15,74 / Tersangka, ARB, IHSG, net buy | DSSA/ARB merah besar dekat lensa; IHSG +1,84% di belakang; level 5.338,46 dan 27 NOV 2026. Uang konseptual mendampingi Rp1,01 T. | ARB menghentak turun, membuka angka IHSG. Kamera mundur dan mengalihkan fokus; uang baru masuk pada net buy. Tidak ada chart intraday, foto tersangka atau identitas emiten buatan. |
| 15,74-23,86 / jangan berpesta, hari ini | Kalender kertas 30 NOV 2026 dan identitas MSCI asli. | Kalender menyapu foreground, menutup uang; mendarat dengan settle pendek lalu tanggal terbaca. Kata HARI INI mengikat konteks publikasi. Bukan screenshot pengumuman. |
| 23,86-42,46 / Bareskrim, tiga tersangka, 210%, kriteria | Tiga tanda arsip editorial di sekitar DSSA. DUGAAN dan MENURUT PENYIDIK terbaca. 210% dan 2024 dominan. | Kamera dekat DSSA lalu mundur membuka tiga tanda. Angka tumbuh sebagai tipografi penekanan, bukan seri harga. Frasa kriteria MSCI mengubah fokus terakhir. Tidak menggambarkan orang tertentu sebagai pelaku. |
| 42,46-50,83 / keuntungan dan kerugian | Dua lembar besar, Rp10 T dugaan keuntungan dan Rp16 T estimasi kerugian. | Geser diagonal dari lembar pertama ke kedua, pertahankan pembanding pertama di tepi. Label melekat pada angka; tidak menjumlahkan keduanya atau memasukkan denda Rp1,5 T yang tidak diucapkan. |
| 50,83-66,30 / kenapa positif, harapan, lima emiten | KENAPA membuka ruang negatif; HARAPAN berubah ke lima ticker AKKU BAJA FIRE KING KPIG di batas SUSPENSI. | Lembar angka berpisah, pertanyaan berhenti singkat; ticker tertahan satu per satu. Bidang saham publik menunjukkan free float tanpa angka hipotetis. Label administratif dan ketidaksesuaian laporan memisahkannya dari perkara pidana. |
| 66,30-74,76 / penutupan hari ini | Kalender yang sama, PENUTUPAN 30 NOV, lalu komposisi baru 1 DES. | Dekati penanda penutupan; lembar berbalik setelah konteks tanggal jelas. Tidak memakai hitung mundur palsu. Kalender membuka dua wilayah indeks pada shot berikut. |
| 74,76-85,18 / BRPT, BRMS, tujuh saham | Wilayah Global Standard dan Small Cap, ticker native. | BRPT keluar Standard. BRMS melintas dan menetap di Small Cap. AVIA CTRA MTEL EMTK JSMR RAJA WIFI keluar Small Cap dalam dua kelompok agar terbaca. Kamera mengikuti BRMS lalu memperlihatkan perubahan keseluruhan. |
| 85,18-99,02 / portofolio, estimasi Ajaib | Dunia indeks berlanjut ke kepemilikan dana pelacak. Rp700 M BRPT + Rp280 M BRMS menjadi Rp980 M. | Perubahan indeks memicu perpindahan kepemilikan setelahnya, bukan bersamaan tanpa sebab. Kamera mengikuti objek antarwilayah. Jalur masuk Small Cap tetap ada untuk BRMS. ESTIMASI AJAIB dan POTENSI OUTFLOW melekat, bukan arus keluar aktual. Tidak memakai AUM contoh tambahan. |
| 99,02-108 / berbeda, Juni tahun depan | Dua waktu terpisah: rebalancing 30 NOV 2026 dan konsultasi status negara, paling lambat 30 JUN 2027. | Pullback dari dunia portofolio membuka jalur konsultasi. Penanda BELUM KEPUTUSAN FINAL tetap terbaca. Tidak menyiratkan downgrade telah diputuskan atau perkara DSSA membatalkan konsultasi. |
| 108-118,14 / rupiah, JISDOR | Ilustrasi rupiah medium di foreground, 18.375 per USD, 27 NOV. Grafik enam observasi 20-27 Nov dari brief. | Ujung kalender menutup lalu mengungkap uang. Fokus berpindah ke angka dan titik akhir. Nilai 18.278/18.223/18.204/18.303/18.390/18.375 dibuka mengikuti tanggal. Tidak dicampur spot 18.330 atau angka pasar rekaan. |
| 118,14-126,06 / PCE, yield | PCE 3,8% yoy vs target 2%; UST 10Y 4,94% pada wilayah terpisah. Fed readable di bidang paper. | Kamera melewati tepi uang ke perbandingan PCE yang memakai skala sama, lalu fokus ke yield. Fed memberi konteks dengan bayangan dan overlap. Tidak menyamakan yield dengan inflasi. |
| 126,06-133,44 / Jumat pekan ini | Kalender 4 DES, NFP 20.30 WIB, setelah BEI tutup. | Tanggal masuk tegas dan terkunci; hubungan ke ekspektasi Fed berupa pertanyaan, bukan keputusan atau probabilitas. Kalender menjadi foreground keluar menuju energi. |
| 133,44-147,44 / Brent, subsidi, wacana | US$95,44/barel dan potongan rupiah mendorong diagram biaya impor energi. | Angka besar dan uang mendekat lalu kamera membuka konsekuensi subsidi/APBN dan daya beli/inflasi. Diagram native karena hubungan biaya adalah hero; tidak perlu barel generik. WACANA 2027, BELUM KEPUTUSAN jelas. Tidak ada harga BBM atau subsidi rekaan. |
| 147,44-160,42 / Wangsit, kepercayaan | Georgia WANGSIT dan maskot pointing asli. Angka hari hijau dan arsip kasus kembali sebagai objek sekunder. | Cut tegas, maskot settle pendek; objek lama mengecil saat REFORMASI dan KEPERCAYAAN mendapat ruang. Tidak memberi tanda lulus atau klaim krisis selesai. |
| 160,42-174,36 / sebelum euforia, lihat dulu | Tiga unsur yang sudah dikenali: MSCI, arus asing, rupiah; logo asli dan disclaimer. | Unsur kembali mengikuti frasa, terhubung lewat perjalanan kamera dan objek, bukan tiga kartu dashboard. Tanpa status lulus/gagal. VO kandidat selesai 172,12; sisa audio 2,24 detik untuk logo dan edukasi, bukan rekomendasi transaksi. |

## Pelaksanaan setelah approval

Kedua role native motion_designer dan visual_critic lolos probe baca-saja serial pada tool event nyata. Delapan tiket disiapkan dalam [queue](tickets.json), implementasi dan kritik berjalan serial. Main Agent memiliki registrasi, audio/caption, shared background, state dan integrasi. Status berjalan serta bukti aktual ada pada [production](production.json) dan queue; storyboard bukan klaim semua adegan selesai.

Background awal terlalu terang pada frame Studio; diganti [dark paper](assets/derived/dark-paper.jpg), turunan dua tekstur lokal dengan rentang olive gelap dan detail serat/lipatan lebih terlihat. Proses dan pemeriksaan tersimpan di assets/derived/dark-paper-processing.json dan analysis/background-check/v2. Tidak mengubah input asli.

Pemeriksaan audio terarah dan Studio dicatat dengan batas verifikasi. Tidak ada ekspor otomatis.


## User-directed visual revision, 30 November 2026

See [revision direction](analysis/revision/direction.md). Hide opening IHSG until its narrated reversal. Clear net-buy plane before warning. Recompose the DSSA investigation and subsequent reform/rebalance with purposeful camera destinations and layered objects. Preserve all factual qualifiers and original narration. Shared paper receives directional light, contact shadow and layered edge; user-edited Backdrop stays unchanged. Use supplied Adobe pullback/scale relationship and motion-collage crop/occlusion mechanisms, not their actual artwork. No new generated artwork or export.


Revision completed for T01-T04 and T08. Wangsit now uses the original mascot as large foreground hero, cropped paper/type and coordinated pullback; later MSCI/flows/rupiah and closing wording/timing retained. T05-T07 keep existing composition with revised shared paper material. Current evidence: [revision review](analysis/revision/review.md). Full perceptual playback remains manual.


### T05 focus revision

Black full-frame backdrop reaches90percent before the Ajaib estimate enters. Funds and SmallCap route leave permanently in the same4.35-4.85s local envelope. Outgoing estimate/backdrop finish by14.0s before nexttitle14.05s. User Funds positioning and entrance remain unchanged. Evidence: [focus review](analysis/tickets/T05/focus-revision.md), [independent verdict](analysis/tickets/T05/focus-critic.md).
