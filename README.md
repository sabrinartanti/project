
# **Filance: Aplikasi Manajemen Bisnis untuk Freelancer**

## **Deskripsi**

Filance adalah aplikasi web *full-stack* yang dirancang khusus untuk membantu para *freelancer* mengelola seluruh aspek bisnis mereka dalam satu platform terintegrasi. Aplikasi ini bertujuan untuk mengatasi masalah umum yang dihadapi *freelancer*, seperti kesulitan melacak progres proyek, mengelola arus kas, dan menganalisis performa bisnis yang sering kali dilakukan secara manual menggunakan berbagai alat terpisah. Dengan Filance, pengguna dapat mengelola proyek, mencatat keuangan, dan mendapatkan wawasan bisnis cerdas melalui dukungan Kecerdasan Buatan (AI) untuk meningkatkan produktivitas dan profitabilitas.

-----

## **Teknologi yang Digunakan**

Arsitektur aplikasi ini dibangun menggunakan teknologi modern yang handal dan skalabel.

  * **Frontend:**
      * HTML5 & CSS3
      * **TailwindCSS**: Untuk styling antarmuka yang cepat dan konsisten.
      * **JavaScript (ES6+)**: Untuk logika interaktivitas di sisi klien.
  * **Backend:**
      * **Node.js**: Sebagai lingkungan eksekusi JavaScript di sisi server.
      * **Express.js**: Sebagai *framework* untuk membangun REST API yang terstruktur.
  * **Database:**
      * **MongoDB**: Database NoSQL yang fleksibel untuk menyimpan data pengguna, proyek, dan transaksi.
      * **Mongoose**: Sebagai ODM (*Object Data Modeling*) untuk berinteraksi dengan MongoDB secara lebih mudah.
  * **Otentikasi:**
      * **JSON Web Tokens (JWT)**: Untuk manajemen sesi yang aman setelah pengguna login.
      * **Bcrypt.js**: Untuk hashing (enkripsi) kata sandi pengguna.
  * **Integrasi AI:**
      * **Replicate API**: Sebagai jembatan untuk mengakses model AI **`ibm-granite/granite-3.3-8b-instruct`**.

-----

## **Fitur-Fitur Utama**

  * **Otentikasi Pengguna**: Sistem pendaftaran dan login yang aman untuk melindungi data setiap *freelancer*.
  * **Dashboard Terpusat**: Halaman utama yang menyajikan ringkasan bisnis, termasuk briefing harian dari AI, status proyek kritis, dan progres target keuangan.
  * **Manajemen Proyek**: Fitur CRUD (*Create, Read, Update, Delete*) penuh untuk mengelola proyek dari tahap proposal, aktif, hingga selesai, lengkap dengan pelacakan progres.
  * **Manajemen Keuangan**: Pencatatan transaksi pemasukan dan pengeluaran untuk memantau kesehatan finansial bisnis.
  * **Laporan Performa**: Menghasilkan laporan keuangan dan produktivitas secara otomatis untuk analisis bisnis mendalam.
  * **Asisten AI**: Berbagai fitur cerdas yang terintegrasi untuk membantu pengguna dalam pengambilan keputusan dan efisiensi kerja.

-----

## **Instruksi Pemasangan (Setup Instructions)**

Untuk menjalankan proyek ini secara lokal, ikuti langkah-langkah berikut:

### **Prasyarat**

  * **Node.js** (v18 atau lebih baru)
  * **MongoDB Atlas** (atau instalasi MongoDB lokal)
  * Akun **Replicate** untuk mendapatkan API token.

### **1. Backend Setup**

1.  **Clone repositori** dan masuk ke direktori backend:
    ```bash
    git clone [URL_REPOSITORI_ANDA]
    cd [NAMA_FOLDER_ANDA]/filance-backend
    ```
2.  **Install dependensi** yang dibutuhkan:
    ```bash
    npm install
    ```
3.  **Buat file `.env`** di dalam folder `filance-backend` dan isi dengan konfigurasi berikut. Ganti nilai placeholder dengan kredensial Anda.
    ```env
    # Ganti dengan URL koneksi MongoDB Atlas Anda
    MONGO_URI=mongodb+srv://...

    # Ganti dengan API Token dari website Replicate
    REPLICATE_API_TOKEN=r8_...

    # Port untuk server berjalan
    PORT=5000
    ```
4.  **Jalankan server** backend. Biarkan terminal ini tetap terbuka.
    ```bash
    node server.js
    ```
    Anda akan melihat pesan `Server is running on port 5000` dan `MongoDB Connected...`.

### **2. Frontend Setup**

1.  **Install Ekstensi `Live Server`** di Visual Studio Code.
2.  Buka folder proyek frontend Anda di VS Code.
3.  **Klik kanan** pada file `login.html` atau `signup.html`.
4.  Pilih **"Open with Live Server"**.
5.  Browser akan otomatis terbuka dengan alamat seperti `http://127.0.0.1:5500` dan aplikasi siap digunakan.

-----

## **Penjelasan Dukungan AI**

Dukungan AI pada Filance secara spesifik memanfaatkan model **`ibm-granite/granite-3.3-8b-instruct`**. Model ini merupakan model *instruct-tuned* yang sangat baik dalam memahami dan mengeksekusi perintah berbasis teks, sehingga ideal untuk tugas-tugas generatif dan analitis yang dibutuhkan oleh aplikasi.

Berikut adalah implementasinya pada setiap fitur:

  * **Generator Deskripsi Proyek AI**

      * **Cara Kerja:** Backend mengirimkan instruksi ke model Granite, contohnya: *"Buatkan deskripsi singkat untuk proyek berjudul 'Aplikasi E-commerce' untuk klien 'Toko Sejahtera'"*.
      * **Dampak:** Model Granite menghasilkan draf deskripsi yang profesional dan relevan, mengurangi waktu yang dihabiskan pengguna untuk tugas administratif.

  * **Analisis Risiko Proyek AI**

      * **Cara Kerja:** Data seperti progres, tenggat waktu, dan deskripsi proyek dikirim ke model Granite dengan perintah untuk bertindak sebagai analis risiko dan mengidentifikasi potensi masalah.
      * **Dampak:** Pengguna mendapatkan peringatan dini terhadap risiko seperti potensi keterlambatan atau penambahan lingkup kerja, sehingga dapat mengambil tindakan pencegahan.

  * **Laporan Naratif AI**

      * **Cara Kerja:** Angka-angka dari laporan keuangan (misalnya, total pendapatan $5000, pengeluaran $2000) dikirim ke model Granite dengan instruksi untuk mengubah data tersebut menjadi sebuah cerita atau narasi analisis bisnis.
      * **Dampak:** Menerjemahkan data statistik yang mentah menjadi wawasan yang mudah dicerna, membantu *freelancer* memahami kondisi bisnisnya dan membuat keputusan strategis.
