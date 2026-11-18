# Klasifikasi dan akuisisi aset

Tanggal: 18 November 2026. Sumber asli di source, hasil turunan di derived. Rincian URL, respons dan hash PDF ada di [acquisition-log.json](source/acquisition-log.json). Aset diunduh untuk riset dan kutipan edukatif; lisensi penggunaan ulang penuh belum dipastikan. Gunakan kutipan seperlunya dengan atribusi saat produksi.

| ID | Kategori | Aset dan fungsi | Status |
|---|---|---|---|
| E01 | Authentic evidence | BI M2 September 2026, definisi Indonesia dan komponen M1/M2 | acquired, PDF diberikan pengguna; judul September 2026 dan Tabel 1 halaman 1 sesuai outline. Angka September bersifat sementara |
| E02 | Authentic evidence | BoE Money creation in the modern economy, 14 Maret 2014 | acquired, HTML dan PDF 14 halaman, identitas dan penjelasan kredit menciptakan deposit terkonfirmasi lewat teks |
| E03 | Authentic evidence | ECB What are monetary aggregates, konteks M3 euro | acquired via agent-browser, DOM HTML dan teks tersimpan; definisi M3 euro terkonfirmasi |
| E04 | Authentic evidence | BIS Bulletin 67, 26 Januari 2023, hubungan uang dan inflasi menurut rezim | acquired, halaman resmi dan PDF 9 halaman. Key takeaways tidak mendukung hubungan mekanis universal |
| B01 | Brand asset | Logo gelap dan putih | acquired, salinan regular dari public/brand ke source/brand |
| B02 | Brand asset | Maskot open dan pointing | acquired, salinan asli dengan proporsi tetap |
| B03 | Brand asset | Dark grain sebagai opsi tekstur | acquired, belum menjadi keputusan treatment |
| C01 | Conceptual illustration | Chart saham generik berlabel ilustrasi, jalur air dan katup | planned_native, dibuat saat implementasi disetujui, tanpa tick/tanggal seolah data nyata |
| C02 | Conceptual illustration | Uang publik, cadangan BI, rekening, deposito, valas dan instrumen bersyarat | planned_native, simbol generik, tanpa membuat banknote atau UI bank palsu |
| C03 | Conceptual illustration | Neraca bank +Rp100 juta di kedua sisi dan rekening peminjam | planned_native, contoh narasi, tampilkan kewajiban peminjam bila sudutnya berpindah ke nasabah |
| C04 | Conceptual illustration | Penarikan uang, aset likuid, pembatas modal/risiko | planned_native, tanpa menyebut bank nyata atau krisis historis |
| C05 | Conceptual illustration | Bisnis, investor, penjual/pembeli saham, barang produksi dan dana tersimpan | planned_native, memisahkan perpindahan uang dari penciptaan simpanan |
| U01 | Uncertain | KONTEN 67_compressed.pdf, referensi kreatif yang disebut outline | manual_required, berkas tidak tersedia; isi dan hak penggunaan belum diperiksa |

Tidak perlu akuisisi foto bursa, logo bank komersial, berita bank run atau data historis IHSG. Narasi konseptual dapat dijelaskan tanpa menambah klaim faktual tersebut. Aset konseptual belum digambar karena pekerjaan berhenti sebelum implementasi.

## Provenance dan turunan

- Source BoE: https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy . PDF diperoleh dari link pada halaman resmi.
- Source BIS: URL pendek PDF mengarah ke HTML resmi. Berkas disimpan dengan ekstensi HTML; PDF asli kemudian diperoleh dari link halaman tersebut.
- Source BI: https://www.bi.go.id/id/publikasi/laporan/Documents/M2-September-2026.pdf . PDF lokal M2-September-2026.pdf diberikan pengguna dan diperiksa; pengambilan langsung URL tetap gagal.
- Source ECB: https://data.ecb.europa.eu/methodology/what-are-monetary-aggregates . HTML body hasil render browser tersimpan, bukan respons HTTP asli.
- Brand: salinan identik dari folder public/brand dalam workspace. Character/expression/pose sheets tetap referensi identitas, tidak dipakai sebagai cutout.
- Derived: PNG halaman pertama BoE dan BIS, raster 72 dpi dari PDF utuh, tanpa retouch. Kandidat preview saja, bukan crop final siap layar. Teks ekstraksi berada di analysis untuk pemeriksaan isi.

## Kebutuhan bantuan pengguna

BI sudah diterima dari pengguna dan diperiksa. ECB sudah berhasil diakuisisi lewat agent-browser. PDF kreatif KONTEN 67 opsional untuk menelaah referensi aslinya. Ketidaktersediaan ini tidak menghalangi diskusi arah visual, dan kebutuhan sumber utama sudah terpenuhi.

## Pembaruan browser

Agent-browser berhasil membuka ECB pada 18 November 2026. Tabel dan teks M3 telah diperiksa. BI PDF dan homepage sama-sama ERR_CONNECTION_RESET. Status percobaan lama dipertahankan dalam log sebagai riwayat, bukan status terkini ECB.

## BI diterima dari pengguna

PDF 10 halaman diterima pada 18 November 2026. Tabel 1 halaman 1 mencakup M1, uang kuasi dan surat berharga selain saham, dengan uang elektronik sebagai bagian giro rupiah. Angka September ditandai sementara. Angka M0 adjusted pada ringkasan tidak boleh diberi label M0 biasa. PDF utuh dipertahankan; ekstraksi teks di analysis.

## Keputusan aset setelah audit lanjutan

Pengguna menyediakan delapan ilustrasi uang kertas dan koin Rp1.000, memilihnya sebagai pengganti foto autentik, lalu mengizinkan langsung implementasi. C02 diperinci menjadi ilustrasi pengguna untuk tunai serta native untuk rekening/instrumen. Tidak ada kebutuhan aset wajib tertunda. KONTEN 67 tetap opsional dan tidak dipakai. Watermark dan artwork dipertahankan. Lihat [audit per scene](scene-02-16-audit.md) dan [provenance](source/currency-provenance.json).
