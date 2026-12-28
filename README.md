# Dashboard Produksi Listrik Indonesia

## Tujuan
Menyajikan perkembangan produksi listrik Indonesia, sumber energi yang dipakai, dan posisinya
di Asia Tenggara dalam bentuk visual yang mudah dipahami.

## Dataset
- **Sumber:** [Our World in Data – Energy Data](https://github.com/owid/energy-data) (data terbuka, lisensi CC BY 4.0).
  OWID menggabungkan data dari Energy Institute, Ember, dan sumber lain.
- **Diakses:** 28 Desember 2026.
- **Cakupan yang dipakai:** produksi listrik Indonesia 2000–2024 per sumber energi, serta total
  produksi dan porsi energi terbarukan 10 negara Asia Tenggara tahun 2024 (Timor-Leste tidak disertakan).
- **Satuan:** terawatt-jam (TWh).
- **Pengolahan:** data disaring per negara dan tahun; surya dan angin digabung; hasilnya ada di folder `data/`
  dan disalin ke `data.js`. Tahun 2024 dipakai karena merupakan tahun terakhir data Indonesia pada saat diakses.

## Visualisasi
1. **Line Chart – tren 2000–2024.** Membandingkan total produksi listrik dengan produksi dari batu bara.
   Kedua garis cenderung naik, dan batu bara menjadi penyumbang yang makin besar.
2. **Pie Chart – bauran sumber 2024.** Menunjukkan porsi tiap sumber energi. Batu bara mendominasi
   (sekitar 61%), disusul gas alam (sekitar 19%).
3. **Bar Chart – Asia Tenggara 2024.** Membandingkan total produksi 10 negara. Indonesia berada di
   urutan pertama. Angka ini adalah total, bukan per kapita.

Tiga kartu ringkasan di atas grafik menampilkan total produksi, porsi batu bara, dan porsi energi terbarukan.

## Teknologi
HTML, CSS, JavaScript, dan [Chart.js](https://www.chartjs.org/) 4.4.1. Tata letak responsif untuk desktop dan smartphone.

## Menjalankan secara lokal
Buka `index.html` di browser (perlu internet untuk memuat Chart.js).

## Link
- **Repository GitHub:** _isi link repository_
- **Deployment Vercel:** _isi link aplikasi_

## Screenshot
| Desktop | Smartphone |
|---|---|
| ![Desktop](screenshots/desktop.png) | ![Smartphone](screenshots/mobile.png) |
