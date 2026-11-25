# Akuisisi aset episode 7

Diperbarui 24 November 2026. Scope pengguna: audit kebutuhan visual, pakai ulang episode 6, akuisisi aset yang tersedia, dan daftar aset tambahan. Berhenti untuk review aset. Belum ada izin implementasi atau ekspor. Audio asli tetap 127,60 detik, 1x.

## Inventaris visual dan pemakaian

| Elemen | Kelas | Keputusan / lokasi | Fungsi |
|---|---|---|---|
| Rupiah Rp20rb, Rp50rb, Rp100rb | Ilustrasi konseptual pengguna | `reuse_ready`, salinan biasa di [reuse/rupiah](reuse/rupiah/) dari episode 6 | Risiko rupiah, hasil bunga, dana domestik. Jangan dipakai sebagai dolar. |
| Objek saham blok bertumpuk | Ilustrasi native | `reuse_ready` di [MarketObject episode 6](../../006-global-selloff-part-2/implementation/MarketObject.tsx), cabang shares. Belum disalin karena tahap ini belum implementasi. | Transfer saham pembeli/penjual dan net sell; hilangkan konteks khusus AI pada pemakaian baru. |
| Beban utang bertanda dolar | Ilustrasi Icons8 pengguna | `reuse_optional`, [icons8-debt-750.png](reuse/icons8-debt-750.png) | Risiko pembiayaan saja. Bukan ikon cash, Treasury, atau aset aman. Lisensi premium dilaporkan pengguna pada provenance episode 6. |
| Logo, mascot pointing/open, grain | Identitas brand | `reuse_ready`, [brand lokal](../../../public/brand/) | Penutup Wangsit dan identitas. Sheets hanya referensi pose. |
| Paper001 dan Paper003 | Tekstur CC0 ambientCG | `reuse_ready`, [tekstur dan metadata](reuse/textures/) dari episode 5 | Permukaan surat obligasi dan bukti editorial, bukan latar polos berulang. |
| Emas, Bitcoin, chip AI, data center, The Fed | Ilustrasi episode 6 | `not_needed` | Tidak dibutuhkan narasi ini. Gedung The Fed tidak mewakili US Treasury. |
| Sertifikat obligasi pemerintah | Ilustrasi konseptual baru | `manual_requested`, paket 1 di bawah | Objek dominan pembanding Treasury vs SBN dan harga vs yield. |
| Dolar AS | Ilustrasi konseptual baru | `manual_requested`, paket 2 | Risiko konversi IDR ke USD. |
| Dana pasar uang | Ilustrasi konseptual baru | `manual_requested`, paket 3 | Pilihan penempatan dana, dibedakan dari cash dan obligasi langsung. |
| Investor / pemilik portofolio | Ilustrasi konseptual baru | `optional_request`, paket 4 | Pelaku transaksi dan keputusan menunggu. Bisa diganti siluet native sederhana. |
| Harga/yield, cabang dana, panah konversi | Diagram konseptual | `native_planned` | Dibuat native saat implementasi; tidak perlu beli ikon. Panah harus menjelaskan hubungan, bukan menampilkan arus dana terukur. |
| Kalender 18 vs 20 November, penanda US/ID, monitor risiko | Elemen native | `native_planned` | Tanggal, identitas mata uang/negara dan indikator kualitatif. Tanpa grafik pasar atau nilai indikator rekaan. |

## Paket ilustrasi yang diminta ke pengguna

Cari satu keluarga visual 3D/material yang cocok dengan elemen Icons8 episode 6. SVG jika tersedia; alternatif PNG transparan minimal 1000 px sisi panjang. Jangan flatten dengan background, jangan sertakan angka pasar. Kirim file asli beserta tautan halaman aset agar provenance tercatat. Ini ilustrasi, bukan replika dokumen resmi.

1. **Obligasi / government bond / bond certificate**, satu master netral cukup. Idealnya lembar dokumen dengan tanda pengesahan, ruang untuk label US TREASURY atau SBN yang ditambah native. Alternatif dua versi sekeluarga, US dan Indonesia. Jangan gunakan ikon saham sebagai obligasi atau gedung Fed sebagai Treasury.
2. **Uang dolar / dollar banknotes / dollar cash stack**, satu lembar dan/atau tumpukan kecil. Harus mudah dibedakan dari rupiah yang sudah ada. Simbol $ generik boleh sebagai alternatif jika uang kertas tidak tersedia.
3. **Dana pasar uang / money market fund / investment fund**, wadah dana atau folder portofolio berisi uang dan surat utang. Jangan hanya piggy bank atau celengan karena mudah terbaca sebagai tabungan bank yang dijamin.
4. **Investor / portfolio owner**, opsional, satu karakter netral dengan portofolio. Tidak perlu kostum atau mascot baru.

Tiga paket pertama prioritas. Jika aset premium tidak dapat diambil agent, pengguna menyediakan berkas dengan lisensinya. Native illustration tetap alternatif yang sah setelah review pilihan visual; belum dibuat pada tahap ini.

## Bukti autentik

| Bukti | Status sekarang | Batas |
|---|---|---|
| IMF Global Markets Monitor 20 Nov | `acquired_reuse`, PDF dan halaman 1 disalin dari episode 5 | Snapshot 07:54, bukan penutupan AS. |
| BI-Rate 18 Nov | `acquired_reuse_text`, arsip teks BI episode 4 disalin dan isi keputusan diperiksa | 6,00%, kenaikan 25 bps. Capture visual asli belum tersedia; teks bukan screenshot. |
| IHSG dan SBN 20 Nov | `acquired_reviewed`, [Kemenko PDF](sources/originals/kemenko-2026-11-20.pdf), teks dua halaman dan PNG halaman 1 | IHSG -0,92%; SBN 10Y 7,75%, +4,20 bps; laporan 16.00 WIB. Halaman 1 sudah diperiksa visual. |
| ICI MMF | `acquired_browser_text_reviewed`, [arsip teks browser](sources/derivatives/ici-browser-text.txt) | Rilis 19 Nov, pekan sampai 18 Nov, total US$7.976,44 miliar, perubahan -US$3,58 miliar. Tidak mencakup Jumat 20 Nov. Capture visual belum tersedia. |
| Net sell saham | `acquired_secondary_text_reviewed`, [arsip detik](sources/originals/detik-net-sell.html) | Artikel 21 Nov mengutip BEI Jumat 20 Nov Rp947,41 miliar. Tetap gunakan pembulatan VO; berbeda dari Rp855,03 miliar pada sumber lain. Foto artikel tidak diperoleh lisensi stoknya. |
| JISDOR 20 Nov Rp18.278/USD | `manual_required` | Direct HTTP gagal, browser ERR_CONNECTION_RESET. Minta screenshot/tabel resmi BI bertanggal 20 Nov. Kurs Rp18.268 dalam Kemenko adalah kurs pasar dan tidak menggantikan JISDOR. |

## Akuisisi dan pemeriksaan

Semua salinan ada di episode ini, provenance dan SHA-256 di [provenance.json](provenance.json). Ilustrasi rupiah, beban utang, mascot serta halaman Kemenko diperiksa visual. Objek saham diperiksa dari kode asli. Tidak ada sumber input diubah. Tidak ada implementasi/MP4 dibuat.

Lihat [contact sheet reuse](../analysis/reuse-contact-sheet.jpg). Berikutnya review paket ilustrasi di chat, terima file baru, lalu perbarui rencana aset sebelum storyboard dikunci.
