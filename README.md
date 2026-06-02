# Prototype Media Video Interaktif Berbasis Web

Video sudah memakai link Anda:

https://youtu.be/AMTD-kuhesM

Video ID:

```text
AMTD-kuhesM
```

## Cara uji cepat

1. Ekstrak ZIP.
2. Buka folder hasil ekstrak.
3. Buka `index.html`.
4. Putar video.
5. Video akan berhenti otomatis di detik 5, 12, dan 20.
6. Jawab pertanyaan.
7. Klik `Lanjutkan Video`.

Jika saat dibuka lokal player tidak stabil, upload ke GitHub Pages.

## Upload ke GitHub Pages

1. Buat repository baru di GitHub.
2. Upload file:
   - `index.html`
   - `style.css`
   - `app.js`
   - `README.md`
3. Masuk ke `Settings`.
4. Pilih `Pages`.
5. Source: `Deploy from a branch`.
6. Branch: `main`.
7. Folder: `/root`.
8. Klik `Save`.
9. Tunggu link aktif.

## Mengubah waktu pertanyaan

Buka `app.js`, cari bagian `checkpoints`.

Contoh:

```js
time: 5
```

Artinya pertanyaan muncul pada detik ke-5.

Konversi waktu:
- 00:30 = 30
- 01:00 = 60
- 01:30 = 90
- 02:15 = 135

## Mengganti soal

Masih di `app.js`, ubah bagian:

```js
question: "...",
options: [...],
answer: 1,
feedbackCorrect: "...",
feedbackWrong: "..."
```

Catatan `answer` dimulai dari angka 0:
- A = 0
- B = 1
- C = 2
- D = 3
