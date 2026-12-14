# MyLento

Website konsultasi belajar dengan mentor untuk siswa SD, SMP, dan SMA.
Project ini masih **front-end statis** (HTML, CSS, JavaScript) tanpa database.

## Struktur

| File / Folder | Isi |
|---|---|
| `index.html`, `style.css`, `script.js` | Landing page |
| `pembayaran.html` | Form pembelian koin + QRIS |
| `desgin/` | Dashboard siswa: beranda, tentang, mentor, profil mentor, detail mentor, chat, profil, ubah profil, kontak |
| `images/`, `desgin/images/` | Gambar |

## Cara menjalankan

Taruh folder ini di `htdocs` XAMPP lalu buka `http://localhost/<nama-folder>/index.html`,
atau langsung buka `index.html` di browser.

## Alur

Landing → **Mulai Konsul** → Pembayaran (pilih koin) → Dashboard → pilih mentor → Chat.

## Catatan

- Saldo koin disimpan di `localStorage` browser (kunci `mylento-coins`), karena belum ada database.
- Harga koin diatur lewat atribut `data-price` di `pembayaran.html`.
- Form kontak, ubah profil, newsletter, dan chat hanya simulasi di sisi browser (tidak mengirim data ke server).
