# BeamFlex 📐

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

BeamFlex adalah kalkulator berbasis web yang dirancang untuk membantu mahasiswa teknik dan para insinyur menganalisis lendutan (defleksi) dan tegangan pada balok secara cepat dan visual.

**[➡️ Lihat Live Demo](belom ada)**

![Screenshot Aplikasi BeamFlex](https://i.imgur.com/vHqQzI7.png) _(ganti link ini dengan screenshot terbaru jika perlu)_

---

## ✨ Fitur Utama

- **Perhitungan Instan:** Menghitung lendutan dan tegangan maksimum secara _real-time_.
- **Input Interaktif:** Ubah panjang balok, besar beban, dan tipe tumpuan dengan mudah.
- **Visualisasi Grafik:** Menampilkan kurva lendutan balok menggunakan Chart.js untuk pemahaman yang lebih intuitif.
- **Satuan yang Mudah Dibaca:** Hasil disajikan dalam satuan rekayasa yang umum (mm untuk lendutan dan MPa untuk tegangan).
- **Antarmuka Modern:** Dibangun dengan UI yang bersih dan responsif menggunakan Tailwind CSS.

---

## 🛠️ Teknologi yang Digunakan

- **Frontend:** [React.js](https://reactjs.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Grafik & Visualisasi:** [Chart.js](https://www.chartjs.org/) dengan [react-chartjs-2](https://react-chartjs-2.js.org/)

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

Untuk menjalankan proyek ini di komputer Anda, ikuti langkah-langkah berikut:

1.  **Clone repository ini:**

    ```bash
    git clone [https://github.com/NAMA_USER_ANDA/NAMA_REPO_ANDA.git](https://github.com/NAMA_USER_ANDA/NAMA_REPO_ANDA.git)
    ```

2.  **Masuk ke direktori proyek:**

    ```bash
    cd nama-direktori-proyek
    ```

3.  **Install semua dependensi:**

    ```bash
    npm install
    ```

4.  **Jalankan development server:**
    ```bash
    npm run dev
    ```
    Aplikasi akan tersedia di `http://localhost:5173` (atau port lain yang ditampilkan di terminal).

---

## 🗺️ Rencana Pengembangan (Roadmap)

BeamFlex masih dalam tahap pengembangan. Berikut adalah beberapa fitur yang direncanakan untuk masa depan:

- [ ] **Menambah Tipe Tumpuan:** Dukungan untuk balok jepit (Fixed Support) dan kantilever (Cantilever).
- [ ] **Menambah Jenis Beban:** Dukungan untuk beban merata (Uniformly Distributed Load) dan beban terpusat di posisi mana pun.
- [ ] **Input Material & Penampang:**
  - Memilih material (Baja, Aluminium, dll.) untuk menentukan Modulus Young (E).
  - Memasukkan dimensi penampang (Persegi, I-beam, dll.) untuk menghitung Momen Inersia (I).
- [ ] **Analisis Lanjutan:** Menambahkan indikator keamanan (misalnya, jika tegangan melebihi batas leleh material).

---

Terima kasih telah melihat proyek ini!
