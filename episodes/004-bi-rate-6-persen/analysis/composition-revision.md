# Revisi posisi, label dan gerak

19 November 2026. Revisi mengikuti timestamp dan lima screenshot pengguna. Timestamp dengan pecahan frame dibaca pada 30 fps, misalnya 01:20.27 menjadi frame 2427 dan 01:47.03 menjadi frame 3213. Tidak mengubah narasi atau timing caption.

[Studio](http://localhost:3000/BiRateReview), [contact sheet terbaru](composition-revision/contact-sheet.jpg).

| Titik feedback | Penyebab dan perubahan |
| --- | --- |
| 00:42.00 | Garis penghubung dua panel naik ke tengah gauge sehingga tampak sebagai marker tambahan; titik hijau di atas heading juga tidak berlabel. Penghubung dan titik tersebut dihapus. Gauge mempertahankan rentang sasaran 1,5–3,5% dan satu marker pada 3,23%, berlabel Aktual. Keterangan bawah menjadi Sasaran inflasi 2026. |
| 00:53.03 | Label INVESTOR terlalu rapat di dalam lingkaran. Font diturunkan dari 31 ke 25 px, dengan simbol dana tetap berada di bawah tulisan. |
| Label bertahan | Teks tambahan Jika imbal hasil lebih menarik, ada alasan bertahan dihapus. Informasi bersyarat tetap disampaikan melalui narasi/caption dan penguatan jalur Indonesia. |
| Label biaya pinjaman | Badge Biaya pinjaman ↑ bertahap dihapus seluruhnya, termasuk latar merah mudanya. Narasi/caption tetap menyampaikan efek biaya bertahap. |
| 01:20.27 | Kamera sebelumnya membawa heading menuju logo, memotong rumah, dan membuat stack kewajiban bertabrakan dengan komposisi. Heading kini di luar kelompok kamera. Zoom maksimum menjadi 1,03, pan dibatasi, stack turun ke ruang antara jalur dan usaha dan masuk horizontal agar tidak melintas melewati bangunan. |
| 01:35.02 | Lengkung hijau yang dilingkari dimaksudkan sebagai pelindung rupiah, tetapi tidak cukup jelas dan bertabrakan dengan area logo. Lengkung dihapus. Emblem/label Rp turun 70 px dan jalur kontrol menyambung ke sisi kiri lingkaran, sehingga tidak menimpa label di bawahnya. |
| 01:47.03 | Kelompok bangunan kredit beserta jendela dan garis dasarnya diturunkan 180 px. Angka, periode, sumber dan caption mempertahankan posisinya. |

## Bukti feedback

Screenshot asli pengguna disalin tanpa perubahan ke folder episode agar catatan tidak bergantung pada folder attachment aplikasi:

- [Inflasi](composition-revision/user-inflation.png)
- [Investor](composition-revision/user-investor.png)
- [Komposisi kredit](composition-revision/user-credit-composition.png)
- [Lengkung Rp](composition-revision/user-rupiah-arch.png)
- [Bangunan kredit](composition-revision/user-credit-buildings.png)

## Verifikasi terarah

TypeScript noEmit, ESLint dua file implementasi terkait, portability dan editor diagnostics lulus. Perubahan terakhir hanya menghapus sisa penghubung panel; hasil tipe/lint tetap relevan.

Capture Studio frame 1260, 1593, 1830, 2379, 2427, 2442, 2852, 3000 dan 3213 diperiksa. Meliputi target dan kedatangan stack/keluar scene kredit, pemisahan Rp dari logo serta pertemuannya dengan bank, dan jarak ilustrasi kredit terhadap caption. Studio sempat memakai build lama untuk Sample; server dimulai ulang dan tiga capture terkait diganti dengan versi terbaru. Capture 1260 juga diganti setelah sisa garis panel dihapus.

Playback teknis sekitar 79–81 detik menunjukkan clock media bergerak, paused false, playbackRate 1 dan tidak ada runtime error. Ini bukan verifikasi dengar per kata atau jaminan bebas dropped frame. Audio asli tetap utuh 135,38 detik pada 1x, tanpa render/export.

Materi/tekstur dan highlight MSCI dari revisi sebelumnya dipertahankan. Batas bukti kurs/spot dan timing ASR tetap tercatat pada [review penuh](full-review.md). Hasil komposisi terbaru menunggu review pengguna.
