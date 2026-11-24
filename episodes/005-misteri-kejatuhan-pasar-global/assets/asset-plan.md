# Rencana aset dan akuisisi

Status: siap review arah dan kelengkapan bukti. Belum storyboard final.

| Aset | Klasifikasi | Status | Penggunaan |
|---|---|---|---|
| Logo gelap/putih, maskot open/pointing | brand asset | ready, aset asli proyek | Identitas pembuka dan pengarah fokus Wangsit; jangan redraw/recolor |
| Grain proyek | brand asset | ready | Tekstur halus; kekuatan mengikuti keterbacaan |
| IMF GMM 20 November, halaman 1 | authentic evidence | acquired | Bukti Treasury; crop paragraf dengan tanggal, highlight terpisah setelah izin implementasi |
| Nasdaq 20 November close | authentic evidence | manual_required visual | Angka besar tanpa chart harga rekaan; butuh capture sumber jika memakai insert |
| Emas -2,81% | uncertain | manual_required context | Kunci waktu/feed sebelum angka final |
| IHSG 20 November | authentic evidence | secondary supported, manual_required primary | BEI 403; dapat gunakan artikel pendukung yang jelas sebagai fallback setelah diperoleh |
| Bitcoin intraday <US$59.000 | authentic evidence | manual_required visual | Label "sempat", bukan close |
| Hampir US$9T sejak Agustus | authentic evidence | supported, manual_required visual | Periode harus menempel pada angka utama |
| Bid Rp1.000 menjadi Rp900 | conceptual illustration | ready to author after review | Tidak memakai UI broker, ticker, emiten atau order historis palsu |
| 100 petak saham, satu petak transaksi | conceptual illustration | ready to author after review | Setiap petak = 1 juta saham; total 100 juta; skala dan jumlah tetap |
| Pembeli, penjual, perpindahan Rp900 juta | conceptual illustration | ready to author after review | Arah uang berlawanan dengan saham, kedua pihak tetap hadir |
| Harga obligasi vs yield | conceptual illustration + evidence | ready to plan | Dua arah berlawanan, label eksplisit; tidak menambah data time series |
| Teaser Fed, AI, leverage | conceptual illustration | ready to plan | Tiga pemicu sebagai teaser; tidak menambah klaim penyebab terverifikasi di part 1 |

## Provenance aset lokal

- `source/imf-gmm-2026-11-20.pdf`: unduhan asli IMF, URL dan batas isi di [audit](../analysis/source-audit.md). Tidak dimodifikasi.
- `derived/imf-gmm-page-1.png`: raster halaman 1 via Poppler, maksimum sisi 1400 px, untuk inspeksi. Sumber terpisah dari turunan.
- Brand tetap dirujuk dari `../../../public/brand/`; sumber proyek, tidak perlu diduplikasi ke episode untuk perencanaan.
- Caption kandidat dan raw ASR merupakan hasil analisis VO, bukan sumber fakta pasar.

## Prioritas pekerjaan setelah review

1. Kunci konteks emas dan bukti sumber yang dibutuhkan untuk insert.
2. Storyboard dengan membaca satu penawaran lalu mengungkap penilaian seluruh saham. Ini scene uji yang diusulkan, bukan pembuka generik.
3. Preflight kamera/referensi, lalu minta implementasi scene uji sesuai tahap produksi.
4. Caption nama/angka diperiksa terhadap audio; 138 flag tidak boleh dianggap sudah lolos sinkronisasi.

Tidak membutuhkan footage bursa, foto emas, logo Nasdaq/Bitcoin, screenshot terminal atau gambar AI baru untuk menjelaskan mekanisme. Jika nanti ditambahkan, harus ada kebutuhan cerita dan provenance sendiri.
