# Rencana aset episode 10

Asal dan hash ada di [provenance](provenance.json). Salinan lokal berupa regular files, tidak mengimpor kode episode lama.

| Fungsi | Pilihan dan lokasi | Treatment dan kesiapan |
|---|---|---|
| Wangsit, penutup | Local brand: [pointing](source/brand/mascot-pointing.png), [open](source/brand/mascot-open.png), [logo](source/brand/logo-dukun-bursa-white.png) | Pointing sudah dilihat, transparansi dan proporsi asli dipertahankan. Kandidat hero sekitar 650–780px lebar di frame 1080px, periksa tepi di Studio. Open cadangan, bukan wajib dua pose. |
| JISDOR, tekanan biaya energi | Local user artwork: [rupiah](source/currency/Rupiah_100000.png) | Dilihat, raster 545×250. Pakai sebagai foreground sedang, crop ujung disengaja, jangan sebagai foto uang faktual atau zoom ekstrem. Bayangan menjadi runtime layer, source tidak diubah. |
| Arus dana | Local conceptual artwork: [money stack](source/elements/icons8-stack-of-money.svg) | SVG lolos pemeriksaan script/external dependency. Gunakan 300–450px sebagai pendamping angka, bukan hero seluruh layar. Inspeksi raster treatment sebelum implementasi. Lisensi asli tidak terlampir ulang, asal artwork pengguna tercatat pada episode 7. |
| Identitas indeks | Local official asset: [MSCI](source/identity/msci-official-white.svg) | SVG lolos screening. Proporsi asli, putih pada gelap; bukan bukti perubahan indeks terkini. Metadata sumber akuisisi terdahulu pada episode 8. |
| Makro AS | Local user artwork: [Fed](source/elements/the-fed.png) | Konteks arsitektur, bukan foto berita terkini. Rencana crop selebar 650px di belakang pengukuran; perlu inspeksi treatment sebelum scene code. |
| Latar dan kertas | Local ambientCG [Paper001](source/textures/Paper001_1K-JPG_Color.jpg), [Paper003](source/textures/Paper003_1K-JPG_Color.jpg) | CC0 menurut provenance terdahulu; pertahankan asal episode 4. Serat dinormalisasi kontras rendah, lembar sumber boleh terang, kontak bayangan per objek. Bukan preset latar seragam. |
| Hook, penyidikan, angka pasar | Native editorial typography | Memakai data pengguna dengan label dugaan/estimasi/tanggal. Tidak ada foto tersangka, logo emiten buatan atau chart intraday rekaan. |
| Kalender, indeks ke portofolio, free float | Native kertas, teks ticker, area kepemilikan, konektor | Bentuk sederhana menjelaskan pengelompokan, perpindahan, dan hubungan. Jangan menggambar objek kompleks sebagai geometri generik. Portofolio merupakan ilustrasi konseptual. |
| JISDOR, PCE, Treasury | Native chart/data labels | Hanya enam observasi kurs dan angka snapshot yang tersedia dalam alur. Tidak interpolasi sebagai observasi pasar baru. |
| Energi | Native angka dan diagram biaya | Hero adalah US$95,44/barel; hubungan biaya lebih tepat daripada artwork barel yang tidak tersedia lokal. Tidak perlu placeholder barel karena tidak menjadi objek treatment. |
| Caption, marker dan disclaimer | Native text/masks | Highlight per kata; kualifikasi estimasi/wacana tetap terbaca. Marker sumber hanya dipakai bila ada crop autentik. |
| PDF riset yang dirujuk | manual_required bila ingin insert autentik | Tidak ada di input. Tidak diperlukan untuk visual editorial yang sudah direncanakan. Pengguna dapat memberi PDF asli bila ingin menampilkan halamannya. Tidak mengganti dengan halaman rekaan. |
| Artikel IDNFinancials, pengumuman MSCI | acquisition unavailable | URL dari alur dibuka via agent-browser, tertahan Cloudflare/Akamai. Tidak ada screenshot artikel; tidak dipakai sebagai insert. Alternatif saat ini angka editorial berdasarkan materi final pengguna. |

Tidak ada placeholder artwork wajib dalam treatment saat ini. Ketiadaan bukti sumber autentik tetap dilaporkan. Treatment money stack, Fed, texture dan logo perlu inspeksi visual sebelum scene code. Semua informasi tambahan non-VO seperti kebijakan GWM/PLM, CDIA, Nvidia, dan tabel kalender panjang dihilangkan untuk fokus dan keterbacaan.

Inspeksi tambahan intake: Fed dan Paper001 sudah dilihat. Fed sangat gelap, pilih latar paper lokal atau naikkan exposure derivative agar terbaca, bukan opacity rendah pada ink. Arial, Georgia dan Impact terkonfirmasi terpasang pada Windows.

Produksi: derivative [Fed readable](derived/fed-readable.png) dibuat dari RGB exposure 2,1x dengan alpha asli dipertahankan. [Candidate sheet](derived/candidate-sheet.jpg) sudah dilihat, Fed terbaca pada paper. Musik lokal gentle-marimba-documentary-background berdurasi171,389detik, dipakai pelan0,035 dan fade, bersama enam cue paper/money/whoosh. Narasi asli tidak diproses. Pemeriksaan perceptual mix masih terbatas.
