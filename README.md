# Dashboard Produksi Listrik Indonesia
  Dashboard visualisasi data produksi listrik Indonesia dan perbandingan produksi listrik negara-negara Asia Tenggara periode 2000–2024.

## Tujuan
  Dashboard ini dibuat untuk menyajikan informasi mengenai perkembangan produksi listrik Indonesia, komposisi sumber energi yang digunakan dalam pembangkitan listrik, serta perbandingan produksi listrik Indonesia dengan negara-negara di kawasan Asia Tenggara.

- Tujuan pembuatan dashboard ini adalah:
- Mengetahui perkembangan produksi listrik Indonesia dari tahun 2000 hingga 2024.
- Mengidentifikasi kontribusi setiap sumber energi terhadap total produksi listrik Indonesia.
- Membandingkan jumlah produksi listrik Indonesia dengan negara-negara Asia Tenggara.
- Menyajikan data dalam bentuk visualisasi yang informatif, interaktif, dan mudah dipahami.

## Dataset
  Dataset yang digunakan dalam dashboard ini berasal dari Our World in Data – Energy Data.
Sumber dataset:
https://github.com/owid/energy-data

Lisensi: Creative Commons Attribution 4.0 International (CC BY 4.0).
Tanggal akses: 28 Desember 2026.
Deskripsi dataset:
  Dataset merupakan kumpulan data energi terbuka yang menggabungkan informasi dari berbagai sumber, termasuk Energy Institute dan Ember.

Data yang digunakan dalam dashboard mencakup:
1. Produksi listrik Indonesia berdasarkan sumber energi selama periode 2000–2024.
2. Total produksi listrik Indonesia tahun 2024.
3. Persentase kontribusi sumber energi terhadap produksi listrik Indonesia tahun 2024.
4. Perbandingan total produksi listrik 10 negara Asia Tenggara tahun 2024, dengan Timor-Leste tidak disertakan.

Satuan pengukuran: Terawatt-hour (TWh).
Pengolahan data:
  Data disaring berdasarkan negara, tahun, dan sumber energi sesuai kebutuhan visualisasi. Data produksi listrik dari energi surya dan angin digabungkan menjadi satu kategori. Hasil pengolahan disimpan dalam folder data/ dan digunakan dalam file data.js.
  Tahun 2024 digunakan sebagai tahun terakhir pengamatan untuk perbandingan karena merupakan tahun terakhir data Indonesia yang digunakan dalam pengolahan dataset ini.
  
## Visualisasi
Dashboard ini menggunakan tiga jenis visualisasi utama dari library Chart.js, yaitu:
A. Line Chart – Tren Produksi Listrik Indonesia (2000–2024)
  Line Chart digunakan untuk memperlihatkan perkembangan total produksi listrik Indonesia dibandingkan dengan produksi listrik yang berasal dari batu bara selama periode 2000–2024.
Grafik ini menampilkan dua garis utama:
- Total produksi listrik Indonesia.
- Produksi listrik yang berasal dari batu bara.
  Visualisasi ini membantu mengidentifikasi perubahan produksi listrik dari tahun ke tahun serta memperlihatkan peningkatan kontribusi batu bara dalam produksi listrik Indonesia.

B. Pie Chart – Bauran Sumber Listrik Indonesia (2024)
  Pie Chart digunakan untuk menunjukkan persentase kontribusi masing-masing sumber energi terhadap total produksi listrik Indonesia tahun 2024.
Kategori sumber energi yang ditampilkan meliputi:
- Batu bara.
- Gas alam.
- Air.
- Bioenergi.
- Panas bumi dan energi terbarukan lainnya.
- Minyak.
- Surya dan angin.
  Berdasarkan data yang divisualisasikan, batu bara menjadi sumber energi dengan kontribusi terbesar, yaitu sekitar 61,5%, diikuti gas alam sekitar 18,5%.
  Visualisasi ini memberikan gambaran mengenai komposisi sumber energi yang digunakan dalam produksi listrik Indonesia.

C. Bar Chart – Perbandingan Produksi Listrik Negara Asia Tenggara (2024)
  Bar Chart digunakan untuk membandingkan total produksi listrik 10 negara Asia Tenggara pada tahun 2024.
Negara yang ditampilkan meliputi:

- Indonesia.
- Vietnam.
- Thailand.
- Malaysia.
- Filipina.
- Singapura.
- Laos.
- Myanmar.
- Kamboja.
- Brunei Darussalam.
  Indonesia diberikan warna biru untuk membedakannya dari negara lain yang ditampilkan dengan warna abu-abu.
  Berdasarkan visualisasi, Indonesia menempati posisi pertama dalam total produksi listrik dibandingkan negara-negara yang dianalisis.
  Perlu diperhatikan bahwa perbandingan ini menggunakan total produksi listrik, bukan produksi listrik per kapita.

4. Ringkasan Indikator Dashboard

  Selain ketiga grafik utama, dashboard menampilkan tiga kartu indikator yang memberikan informasi ringkas mengenai kondisi produksi listrik Indonesia tahun 2024.
Indikator tersebut meliputi:

- Total Produksi Listrik: 371,5 TWh.
- Porsi Batu Bara: 61,5%.
- Porsi Energi Terbarukan: 18,1%.

  Ketiga indikator tersebut membantu pengguna memahami informasi utama tanpa harus membaca seluruh grafik.
  
## Teknologi
Pengembangan dashboard menggunakan teknologi berikut:
- HTML5: Membuat struktur dan elemen halaman dashboard.
- CSS3: Mengatur desain, warna, tata letak, dan responsivitas tampilan.
- JavaScript: Mengolah data dan mengatur interaksi visualisasi.
- Chart.js 4.4.1: Membuat Line Chart, Pie Chart, dan Bar Chart.
  Dashboard dirancang dengan tata letak responsif (responsive design) sehingga dapat diakses melalui browser desktop maupun smartphone.
  
## Menjalankan secara lokal
Pengembangan dashboard menggunakan teknologi berikut:
1. HTML5: Membuat struktur dan elemen halaman dashboard.
2. CSS3: Mengatur desain, warna, tata letak, dan responsivitas tampilan.
3. JavaScript: Mengolah data dan mengatur interaksi visualisasi.
4. Chart.js 4.4.1: Membuat Line Chart, Pie Chart, dan Bar Chart.

Dashboard dirancang dengan tata letak responsif (responsive design) sehingga dapat diakses melalui browser desktop maupun smartphone.

## Link
- **Repository GitHub:** https://github.com/ImeldaFajar/dashboard-listrik-indonesia
- **Deployment Vercel:** https://dashboard-listrik-indonesia-theta.vercel.app/

