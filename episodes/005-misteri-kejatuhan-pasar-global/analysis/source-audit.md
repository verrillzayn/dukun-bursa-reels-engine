# Audit sumber

Diperiksa 22 November 2026. Status `supported` berarti isi sumber yang dibaca mendukung klaim, bukan semua aset bukti siap dipakai.

| Klaim | Hasil | Sumber dan batas |
|---|---|---|
| Nasdaq turun 5,28% pada penutupan 20 November | supported, visual manual_required | [Yahoo historical](https://finance.yahoo.com/quote/%5EIXIC/history/) memuat 22.617,73 vs 23.879,20 sebelumnya. [Monex market close](https://www.monex.com.mx/portal/download/reportes/AlCierre%2020261120%20ing.pdf) mendukung persentase pada hasil pencarian; unduhan lokal 403, belum diperiksa sebagai PDF |
| Emas spot USD turun 2,81% | context_required | [FX Leaders](https://www.fxleaders.com/news/2026/11/20/gold-price-forecast-xau-usd-breaks-below-3600-worst-week-since-march/) menampilkan angka tersebut pada chart harian dalam artikel sesi Asia. Belum menetapkan close tertentu. Jangan memberi label penutupan resmi. [Reuters tersindikasi](https://au.investing.com/news/economy-news/the-snowballing-selloff-in-global-markets-4787059) memakai snapshot sekitar -1%, bukan -2,81%. Perbedaan waktu/feed harus dinyatakan, bukan diganti diam-diam |
| IHSG turun 0,92%, 5.146,33 | supported secondary, visual manual_required | [BCA Sekuritas/IQPlus](https://www.bcasekuritas.co.id/latest-news/news/ihsg-sesi-ii-ditutup-melemah-47-poin-di-level-5146) memuat -0,921% pada 5.146,326. [BEI yang disuplai](https://www.idx.co.id/Media/qedkgyt4/ds_261120.pdf) tidak dapat diakses, 403. Detail breadth/volume antarartikel berbeda sehingga tidak diambil |
| Bitcoin sempat di bawah US$59.000 | supported, visual manual_required | [CoinDesk](https://www.coindesk.com/markets/2026/11/20/bitcoin-plunges-below-usd59-000-as-rush-to-cash-puts-new-bear-market-lows-back-in-play), 20 November 13:13 EST. Bukti intraday, bukan close |
| Hampir US$9T berkurang sejak puncak Agustus | supported, visual manual_required | Reuters, Marc Jones dan Alun John, melalui [Investing](https://au.investing.com/news/economy-news/the-snowballing-selloff-in-global-markets-4787059), dateline London 20 November; halaman tanggal 21 November 02:12. Bukan satu hari dan bukan cash keluar. Reuters URL langsung gagal dibuka; unduhan mirror ditolak challenge |
| Treasury menguat ketika pasar panik | supported, acquired | [IMF 20 November](https://www.imfconnect.org/content/dam/imf/News%20and%20Generic%20Content/GMM/archive/GMM%20November%2020,%202026.pdf), halaman 1, menyebut yield 10Y turun dan government bonds menguat. Snapshot pagi 07:54, bukan penutupan AS. [PDF lokal](../assets/source/imf-gmm-2026-11-20.pdf), [turunan halaman 1](../assets/derived/imf-gmm-page-1.png) sudah diperiksa visual |
| Semua investor kini memegang cash | tidak didukung dan tidak diklaim | Pertahankan kalimat bersyarat dalam narasi. Tidak membuat diagram arus total. ICI mingguan belum digunakan sebagai bukti kejadian Jumat |

## Bukti yang belum tersedia

- `manual_required`: PDF riset pengguna `Kenapa_Saham_Emas_Crypto_Turun_Bersamaan_Deep_Dive.pdf` tidak ada dalam tiga input. Tidak diperlukan untuk hitungan ilustratif, tetapi bisa memuat konteks angka emas.
- `manual_required`: capture/artikel asli lokal untuk Nasdaq, Bitcoin, US$9T dan BEI jika ingin insert sumber. Temuan teks web cukup untuk audit awal, bukan alasan membuat screenshot berita palsu.
- `manual_required`: asal/feed dan waktu angka emas -2,81%. Sampai jelas, beat tersebut belum siap menjadi visual angka final.

## Catatan editorial

Tanggal grafis tetap Jumat, 20 November 2026 agar frasa audio "Jumat kemarin" tidak mengaburkan peristiwa. Tidak merubah input atau VO. Penggunaan sumber sebagai crop editorial perlu menyisakan identitas dan konteks tanggal; akses publik bukan lisensi bebas untuk footage/gambar pihak ketiga.
