# Studi layering dan hierarki

Referensi pengguna: [video asli](../../../../temp/ref-temp/5635c11bf633694e59c65a4246e17d8e_720w.mp4), 720×1280, 20,83 detik. Sumber tidak dimodifikasi. Analisis 15 fps, OpenCV LK/RANSAC dan sheet sampel di folder ini. OCR dan transkripsi dilewati karena kebutuhan studi adalah visual, bukan isi narasi. Tidak membuat video perbandingan atau ekspor.

## Observed

Sheet dan detail sampel menunjukkan satu kata besar sebagai fokus, frasa kecil pendukung, potongan figur besar di bagian bawah, jam terpotong di tepi kiri, uang di tepi kanan, serta jalur putus-putus jauh di belakang. Di sekitar 0–2,4 dan 6,5–9,5 detik, beberapa objek memenuhi frame tetapi perbedaan terang, ukuran dan overlap menjaga fokus pada kata utama. Figur/objek tidak ditempatkan dalam panel terpisah. Arah rotasi/travel berubah antarshot; detail dekat dan jauh berbeda ketajaman/kontrasnya.

## Inferred

Pemisahan kedalaman kemungkinan dibangun lewat compositing 2D, mask, perbedaan gerak dan fokus. Sampel tidak membuktikan software, kamera 3D atau keyframe aslinya. Estimasi onset 50% dekat cut versus peluang acak 54,8% tidak mendukung klaim sinkronisasi musik yang kuat. Angka tempo kandidat berclarity rendah tidak digunakan.

## Adopted untuk revisi 07–11

- Pertahankan kamera utama yang pengguna suka. Gerak layer pendukung lebih kecil, mengikuti arah perpindahan fokus yang sama.
- Pangkas label yang tidak diperlukan. Hasil valuasi menjadi fokus terbesar saat dibahas, jumlah saham dan harga menjadi operand pendukung.
- Lepas perimeter diagram dan jalur tak bermakna. Pertahankan skala satu petak karena ia menjelaskan unit saham yang berpindah.
- Maskot asli dipakai sebagai konteks brand di tepi kiri pada layer redup, tanpa mengganti siluet pembeli/penjual yang punya peran berbeda. Simbol perkalian dan sama-dengan di tepi menggemakan hitungan, bukan unit saham tambahan.
- Tekstur monokrom diterapkan ke seluruh frame dengan soft-light, termasuk di area header/footer. Gradien netral menghubungkan area aman tanpa tepi panel keras.
- Highlight kata caption memakai olive asli. Tidak menambah tulisan latar, serial, atribut gaib atau data baru.

Panduan pengguna dari [transkrip editing](../../../../temp/editing-technic/1.md): cut pada gerak, perlakuan blend mode sesuai karakter tekstur, dan ketidaksempurnaan material/overlap untuk crafted feel. Revisi ini memakai pemisahan gerak, grain monokrom dan serat procedural tetap. Tidak mengklaim teknik video sumber ditiru persis atau bahwa efek tekstur otomatis membuat komposisi berhasil.
