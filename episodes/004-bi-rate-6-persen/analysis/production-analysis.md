# Analisis produksi episode 004

## Cerita dan batas durasi

Investor ritel perlu memahami mengapa kebijakan yang bertujuan menjaga rupiah bisa meningkatkan beban pembiayaan, serta mengapa BI tetap memberi dukungan likuiditas. Ketegangan utama adalah stabilitas kurs dan daya tahan ekonomi. Penurunan IHSG pada hari yang sama adalah konteks pasar, bukan pembuktian sebab tunggal.

Audio final 135,38 detik, 4062 frame pada 30 fps, utuh pada 1x. Istilah "hari ini" di narasi mengacu pada 18 November 2026. Tampilkan tanggal tersebut pada konteks berita, bukan tanggal produksi. Input tidak diubah.

## Hasil pemeriksaan sumber

Rilis BI 18 November 2026 mendukung kenaikan 25 bps ke 6%, DF 5,25%, LF 6,75%, sasaran inflasi 2,5±1%, inflasi Oktober 3,23% yoy, kredit Oktober 13,21% yoy, serta kelanjutan kebijakan makroprudensial longgar dan KLM. Inflasi Oktober lebih rendah dari September 3,28%, sehingga visual tidak boleh mengarang tren inflasi naik.

Rilis BI menyebut prakiraan kenaikan FFR sebagai risiko, bukan keputusan Fed yang sudah terjadi. Dukungan likuiditas tidak berarti bank otomatis menyalurkan seluruh dana ke kredit.

Berita Technoz IHSG yang terbaca mengonfirmasi penutupan 5.247,87 dan penurunan 1,07% pada 18 November. Angka tersebut berasal dari berita sekunder, bukan data BEI yang diperoleh langsung. Tidak membuat grafik intraday atau deret historis dari dua angka tersebut.

Halaman Technoz yang tersimpan baru mendukung bagian artikel yang terbaca. Keberadaan tautan di outline dan daftar berita terkait bukan bukti isi artikel lengkap.

Pembaruan akuisisi 19 November: pelonggaran cadangan wajib terverifikasi melalui rilis BI RDG 20–21 Oktober 2026. GWM rata-rata BUK turun dari 9% menjadi 8% efektif 1 November, lalu 7% efektif 1 Desember. Tahap Desember belum berlaku pada tanggal narasi 18 November. Penyesuaian KLM menjadi 5% juga baru efektif 1 Desember; jangan menganggap seluruh paket sudah berlaku. Halaman kedua Technoz latar menyebut penurunan GWM, biaya lindung nilai, dan KLM sebagai dukungan terhadap likuiditas. Lihat [catatan bukti GWM](gwm-evidence.md).

Pengguna memasok PDF MSCI dan screenshot kurs. PDF MSCI bertanggal 15 Oktober 2026 menyatakan konsultasi usulan perpindahan Emerging Market ke Standalone, bukan hasil final. Halaman pertama sudah diekstrak dan diperiksa visual. Screenshot kurs menunjukkan 18 November Rp18.252 dan 17 November Rp18.264, tetapi crop tidak menampilkan nama seri, URL, atau institusi. Jangan menyebutnya kurs spot penutupan atau JISDOR tanpa provenance tambahan. Angka tersebut mendukung kisaran 18.200-an secara visual, sementara klaim spot ditutup menguat masih perlu sumber dengan jenis kuotasi yang jelas.

## Arah visual untuk review

Gunakan dunia mekanis editorial dengan kedalaman: angka kebijakan sebagai kendali utama, lembar obligasi sebagai tujuan alokasi, rumah/usaha sebagai penerima kredit, dan jalur dana yang terlihat tersambung. Objek pendukung, bayangan, tekstur, serta foreground membingkai hubungan sebab bersyarat. Caption membawa ucapan lengkap; judul visual cukup membawa ide atau angka utama.

Pembuka mempertemukan 6% dengan IHSG merah sebagai dua kejadian pada tanggal yang sama. Jangan hubungkan keduanya dengan panah sebab pasti. Penjelasan investor membandingkan dua tujuan alokasi memakai lembar aset dan aliran dana kondisional, tanpa mengarang yield obligasi AS/Indonesia.

Bagian efek samping mengikuti jalur bank ke rumah dan usaha. Perubahan biaya kredit bertahap, bukan KPR otomatis naik 25 bps. Bab "rem dan gas" memperlihatkan dua kendali berbeda yang bekerja pada sistem sama: bunga untuk stabilitas, likuiditas untuk mendukung kredit. Pedal adalah ilustrasi konseptual, bukan tampilan instrumen BI yang asli.

Palet awal ink, paper, accent dan olive sesuai brand. Georgia untuk display, Arial untuk pendukung/caption. Pergantian terang/gelap mengikuti perubahan bab, bukan setiap cut. Logo dan maskot memakai aset tetap.

## Referensi yang dipilih

- [video-001](../../../research/video-breakdowns/ref-001/breakdown.md): studi lokal mencatat resolve fokus dan lapisan pendukung pada pembuka. Diadopsi sebagai arah fokus pada angka kebijakan, tanpa ghost lettering besar.
- [video-002](../../../research/video-breakdowns/ref-002/breakdown.md): studi lokal untuk perpindahan foreground dan penyerahan fokus. Cocok untuk mengikuti lembar aset menjadi jalur kredit. Angka optical flow bukan keyframe asli.
- [video-003](../../../research/video-breakdowns/ref-003/breakdown.md): studi lokal mencatat hierarki kata dan perubahan skala. Pakai untuk penekanan singkat, bukan menyalin tempo musik atau palet sumber.

Ini pemilihan berdasarkan breakdown yang sudah tersedia, bukan klaim studi playback baru. Detail timing/kamera ditentukan setelah storyboard dan persetujuan implementasi.

## Caption dan verifikasi

ASR lokal model base selesai. Eksekusi awal gagal pada validasi tipe confidence. Alignment diulang dari asr-raw.json yang sama melalui JSON, tanpa menjalankan ASR kedua kali atau mengubah engine. Hasil 258 kata, cocok dengan transkrip, interval valid. Ada 146 flag review, mencakup mismatch interpolasi dan confidence rendah. Sinkronisasi dengar belum terverifikasi. Angka, nama BI/MSCI, dan ujung kalimat perlu review sebelum implementasi.

## Status review

Analisis dan klasifikasi aset tersedia. Ekstraksi teks BI Oktober dan halaman kedua Technoz melengkapi bukti GWM. PDF MSCI dari pengguna tersedia; provenance screenshot kurs masih perlu dilengkapi. Bukti visual artikel belum ditangkap. Tidak ada storyboard, scene, atau izin render. Berikutnya review arah visual dan lanjut storyboard setelah arahan pengguna.
