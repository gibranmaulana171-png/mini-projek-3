# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [Gibran Maulana]

**Kelas:** [11]

**Nama Proyek:** Web Portofolio Personal

**Link Vercel:** [Tautan Live Vercel]

---

## 🗏️ 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

- **Lingkungan Pengembangan:** ReactJS dengan Vite
- **Routing:** `react-router-dom`
- **Styling:** CSS Modules
- **Manajemen State:** `useState` & `localStorage`
- **AI Code Editor / LLM Assistant:** Kiro (Claude)

**Alasan Pemisahan Komponen:**
*Tuliskan alasan logismu mengapa kamu membagi komponen seperti Header, Footer, atau Card. Bagaimana struktur folder `src/components` milikmu?*

> Saya memisahkan komponen berdasarkan prinsip **Single Responsibility** — setiap komponen hanya bertanggung jawab atas satu bagian tampilan. Misalnya, `Header` hanya mengurus navigasi atas dan search bar, `Sidebar` hanya mengurus menu navigasi kiri, dan `WeatherCard` hanya menampilkan data cuaca utama. Pemisahan ini membuat kode lebih mudah dibaca, di-debug, dan dikembangkan tanpa mengganggu bagian lain.
>
> Struktur folder `src/components` saya:
> ```
> src/
> ├── components/
> │   ├── Sidebar.jsx + Sidebar.module.css
> │   ├── Header.jsx + Header.module.css
> │   ├── WeatherCard.jsx + WeatherCard.module.css
> │   ├── Forecast.jsx + Forecast.module.css
> │   ├── Highlights.jsx + Highlights.module.css
> │   └── WeatherMap.jsx + WeatherMap.module.css
> ├── data/
> │   ├── weatherData.js
> │   └── forecastData.js
> ├── styles/
> │   └── global.css
> ├── App.jsx + App.module.css
> └── main.jsx
> ```
> Setiap komponen memiliki file CSS Modules-nya sendiri sehingga styling benar-benar terisolasi dan tidak ada class yang bentrok antar komponen.

---

## 🗣️ 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks (misalnya saat menyambungkan LocalStorage dengan form contact).*

**Prompt 1 (Fokus pada Logika / State):**

> "Buat sebuah Mini Project Dashboard Cuaca modern menggunakan React dengan konsep UI clean, modern, dan responsive. Project ini fokus pada penggunaan CSS Modules untuk styling yang terisolasi dan rapi, serta menggunakan data statis lokal tanpa fetching API. Gunakan kombinasi warna biru langit, putih, abu soft, aksen kuning matahari, dan dark navy. Buat layout dengan Sidebar navigasi, Header dengan search bar dummy, Hero Weather Card menampilkan data Bandung 27°C Cloudy, section Forecast 7 hari, section Highlights (humidity, wind, UV index, sunrise/sunset), dan dark mode toggle."

**Prompt 2 (Fokus pada UI / Routing):**

> "Tolong lanjutkan project weather dashboard ini. Tambahkan: (1) komponen WeatherMap dengan peta SVG interaktif Indonesia yang menampilkan 6 kota dengan marker, tooltip hover, dan tab layer Temperature/Humidity/Wind/Precipitation; (2) perbaiki dark mode agar background body ikut berubah saat toggle; (3) tambahkan staggered fade-in animation saat halaman pertama load; (4) buat greeting dinamis berdasarkan jam (Good Morning/Afternoon/Evening/Night); (5) pastikan semua komponen punya light mode override dengan [data-theme='light'] di CSS Modules."

**Hasil Evaluasi Prompt:**
*Apakah AI langsung memberikan kode yang benar? Atau kamu harus mengoreksi prompt tersebut? Jelaskan.*

> Untuk Prompt 1, AI langsung menghasilkan struktur project yang lengkap dan bisa di-build tanpa error. Hasilnya sudah mencakup semua komponen yang diminta dengan CSS Modules yang terisolasi. Namun saya perlu melanjutkan dengan Prompt 2 karena beberapa fitur seperti WeatherMap dan light mode yang benar-benar fungsional belum ada di iterasi pertama.
>
> Untuk Prompt 2, AI berhasil menambahkan semua fitur yang diminta sekaligus. Satu hal yang perlu saya perhatikan adalah bahwa dark/light mode membutuhkan `data-theme` attribute yang di-set di `document.documentElement` agar CSS custom properties bisa cascade ke seluruh halaman — AI menjelaskan dan mengimplementasikan hal ini dengan benar.

---

## 🛠 3. Log Problem Solving

*Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang kamu temui selama satu pekan ini.*

- **Deskripsi Error / Bug:**

    > Saat pertama kali mencoba membuat project dengan `npm create vite@latest`, perintah tersebut terus menampilkan prompt interaktif *"Install with npm and start now? Yes / No"* dan tidak bisa dilanjutkan secara otomatis. Command timeout terus-menerus dan project tidak pernah terbuat.

- **Langkah Investigasi:**

    > Saya mencoba beberapa pendekatan: pertama dengan flag `--yes`, lalu dengan `npx --yes`, lalu dengan menginstall `create-vite` secara global. Semua tetap memunculkan prompt interaktif yang sama. Saya kemudian menyadari bahwa shell `cmd` di Windows tidak bisa mengirim input ke proses interaktif melalui cara biasa.

- **Kolaborasi dengan AI:**

    > Saya menginstruksikan AI untuk tidak bergantung pada `create-vite` dan sebagai gantinya membuat seluruh struktur project secara manual — mulai dari `package.json`, `vite.config.js`, `index.html`, hingga semua file source. AI kemudian membuat semua file satu per satu menggunakan file writing tools, lalu menjalankan `npm install` untuk menginstall dependencies.

- **Solusi Akhir:**

    > Solusinya adalah **bypass tool interaktif** dan membuat project dari nol secara manual. Dengan mendefinisikan `package.json` sendiri (berisi dependencies React dan Vite), membuat `vite.config.js` dengan plugin React, dan menyusun seluruh struktur folder `src/`, project bisa di-build dengan `npm run build` dan menghasilkan output yang bersih tanpa satu pun error. Pelajaran pentingnya: ketika sebuah tool CLI tidak bisa digunakan secara non-interaktif, kita bisa selalu membuat file konfigurasinya secara manual karena pada dasarnya `create-vite` hanya membuat file-file tersebut untuk kita.

---

## 🎯 4. Refleksi Pribadi

*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*

> Pengalaman mengerjakan Weather Dashboard ini mengajarkan saya bahwa **AI adalah alat yang sangat powerful, tapi tetap butuh arsitek manusia di baliknya**.
>
> AI bisa menulis ratusan baris CSS Modules yang rapi, membuat komponen React yang terstruktur, dan bahkan men-debug error build — semua dalam hitungan detik. Tapi AI tidak tahu *apa yang saya inginkan* sampai saya menjelaskannya dengan jelas. Ketika saya hanya bilang "buat dashboard cuaca", hasilnya bagus tapi belum sempurna. Ketika saya menambahkan detail spesifik — warna apa, layout seperti apa, fitur apa saja, data seperti apa — hasilnya jauh lebih mendekati visi saya.
>
> Peran saya sebagai manusia dalam proses ini adalah:
> 1. **Menentukan visi** — AI tidak punya selera estetika sendiri, saya yang memutuskan "glassmorphism ringan" dan "aksen kuning matahari"
> 2. **Mengevaluasi output** — Saya yang menilai apakah hasilnya sudah sesuai atau perlu iterasi
> 3. **Memecahkan masalah non-teknis** — Seperti saat `create-vite` tidak bisa dijalankan, saya yang memutuskan strategi alternatif
> 4. **Menjaga konsistensi** — Memastikan semua komponen punya gaya yang seragam dan tidak ada yang "out of place"
>
> AI adalah asisten yang sangat cepat dan tidak pernah lelah, tapi tanpa arahan yang jelas dari manusia, ia hanya akan menghasilkan sesuatu yang generik. **Kualitas output AI berbanding lurus dengan kualitas instruksi yang diberikan manusia** — inilah inti dari Vibecoding.
