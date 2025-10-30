# Proyek Chatbot AI (Next.js & Gemini)

Ini adalah aplikasi chatbot sederhana yang dibangun menggunakan Next.js (App Router), Tailwind CSS, dan didukung oleh Google Gemini API.

## Fitur

* Antarmuka obrolan yang bersih dan responsif.
* Integrasi backend dengan Google Gemini API.
* Penanganan state *loading* saat AI sedang merespons.
* Penanganan kunci API yang aman menggunakan Next.js API Routes.

## Teknologi yang Digunakan

* **Next.js** (App Router)
* **React**
* **Tailwind CSS**
* **TypeScript**
* **Google Gemini API** (`@google/genai`)

## Persiapan dan Instalasi

Untuk menjalankan proyek ini di komputer lokal Anda, ikuti langkah-langkah berikut:

### 1. Kloning Repositori
```bash
git clone https://github.com/NAMA-ANDA/NAMA-REPO-ANDA.git
cd NAMA-REPO-ANDA
```

### 2. Instalasi Dependensi

Instal semua paket yang dibutuhkan oleh proyek.
```bash
npm install
```

### 3. Atur Kunci API (Penting)

Anda harus memiliki kunci API dari Google AI Studio.

1. Buat file baru di root folder proyek bernama `.env.local`
2. Tambahkan kunci API Anda ke dalam file tersebut:
```
GEMINI_API_KEY="AIzaSy...KUNCI_API_ANDA"
```

### 4. Jalankan Server Pengembangan

Setelah instalasi dan pengaturan `.env.local` selesai, jalankan server:
```bash
npm run dev
```

Buka http://localhost:3000 di browser Anda untuk melihat hasilnya.

## Struktur Proyek

* `app/page.tsx`: Komponen utama UI (frontend React).
* `app/api/chat/route.ts`: Endpoint API (backend) yang aman untuk memanggil Gemini API.
* `.env.local`: Menyimpan kunci API (dijaga kerahasiaannya).