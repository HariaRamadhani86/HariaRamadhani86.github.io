export type ProjectCategory = 'Enterprise Web' | 'CPS' | 'Mobile/Cloud';

export type FilterCategory = 'Semua' | ProjectCategory;

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  fit?: 'cover' | 'contain';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  organization: string;
  year: string;
  role: string;
  category: ProjectCategory;
  summary: string;
  problem: string;
  solution: string[];
  impactNote: string;
  stack: string[];
  featured?: boolean;
  coverFit?: 'cover' | 'contain';
  screenshots: ProjectScreenshot[];
}

export interface ExperienceMeta {
  label: string;
  value: string;
}

export interface ExperienceItem {
  index: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  highlights: string[];
  meta?: ExperienceMeta[];
}

export interface HighlightFact {
  value: string;
  label: string;
  detail: string;
}

export const PROFILE = {
  name: 'Haria Ramadhani',
  shortName: 'Dani',
  role: 'Full-Stack Software Developer',
  headline: 'Membangun sistem web, operasional lapangan, dan CPS untuk industri.',
  bio: 'Lulusan S1 Teknik Informatika Universitas Lampung (IPK 3.81/4.00) dan alumni Bangkit Academy (Cloud Computing). Berpengalaman mengembangkan aplikasi produksi di PT Great Giant Pineapple serta riset Cyber-Physical System untuk publikasi 8th IEEE ICOSNIKOM 2026.',
  photo: {
    src: '/images/foto-profil.jpg',
    alt: 'Potret Haria Ramadhani mengenakan kemeja putih dan selempang kelulusan Teknik Informatika Universitas Lampung',
    width: 1763,
    height: 2204,
  },
  email: 'hariaramadhani1@gmail.com',
  github: 'https://github.com/HariaRamadhani86',
  linkedin: 'https://linkedin.com/in/haria-ramadhani/',
  location: 'Lampung, Indonesia',
  cv: {
    url: '/cv-haria-ramadhani.pdf',
    downloadName: 'CV_Haria_Ramadhani.pdf',
  },
} as const;

export const TRACK_RECORD: HighlightFact[] = [
  {
    value: 'GGF / QCPP',
    label: 'Pengalaman Industri',
    detail: 'Pengembangan dan QA sistem internal di PT Great Giant Pineapple (2025 hingga 2026).',
  },
  {
    value: 'IEEE 2026',
    label: 'Publikasi Ilmiah',
    detail: 'Paper SI MBEK dalam proses publikasi (Under Review) pada 8th IEEE ICOSNIKOM.',
  },
  {
    value: '3.81 / 4.00',
    label: 'IPK Sarjana',
    detail: 'S1 Teknik Informatika, Universitas Lampung.',
  },
  {
    value: 'Bangkit',
    label: 'Cloud Computing',
    detail: 'Perancangan arsitektur GCP pada proyek capstone deteksi citra padi RiceUp.',
  },
];

export const FILTER_CATEGORIES: FilterCategory[] = [
  'Semua',
  'Enterprise Web',
  'CPS',
  'Mobile/Cloud',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sgis-ggf',
    index: '01',
    title: 'SGIS GGF (e_satpam)',
    subtitle: 'Security Guard Information System',
    organization: 'PT Great Giant Pineapple (MagangHub Kemnaker)',
    year: '2026',
    role: 'Full-Stack Developer & QA Intern',
    category: 'Enterprise Web',
    featured: true,
    summary:
      'Platform komando keamanan terpadu untuk presensi geofence, mutasi 3-shift digital, patroli GIS, dan manajemen insiden di 86 pos jaga.',
    problem:
      'Pencatatan mutasi jaga, buku tamu, log kunci, dan inspeksi kendaraan sebelumnya masih mengandalkan buku kertas yang terpisah di tiap pos, sehingga pemantauan kepatuhan shift dan respons sinyal darurat sulit diaudit secara real-time.',
    solution: [
      'Merancang dashboard Security Operations Center (SOC) dengan indikator personel bertugas, status 86 pos jaga, sinyal SOS aktif, dan antrean logistik gerbang.',
      'Mengintegrasikan peta patroli GIS interaktif (75 titik GPS nyata terpetakan) untuk membedakan status pos aktif, handover, rute patroli, dan titik SOS.',
      'Menyediakan tabel serah terima 3-shift dengan pencarian cepat, filter wilayah, ekspor CSV, serta dukungan verifikasi presensi radius geofence dan sinkronisasi offline-first.',
    ],
    impactNote:
      'Menggantikan alur buku mutasi kertas menjadi jejak audit digital terpusat di lingkungan operasional PT Great Giant Pineapple.',
    stack: ['TypeScript', 'React', 'NestJS', 'Prisma', 'PostgreSQL', 'Expo / React Native'],
    screenshots: [
      {
        src: '/images/sgis/01-landing-portal.jpeg',
        alt: 'Halaman portal utama Security Guard Information System SGIS GGF',
        caption: 'Portal masuk SGIS GGF dengan ringkasan modul presensi geofence, mutasi 3-shift, dan radar GIS.',
        width: 1366,
        height: 642,
      },
      {
        src: '/images/sgis/02-dashboard-soc.jpeg',
        alt: 'Dashboard SOC SGIS GGF menampilkan personel bertugas, status 86 pos, sinyal SOS, dan logistik kendaraan',
        caption: 'Dashboard SOC terpusat: pantauan personel bertugas, 86 pos aktif, sinyal SOS yang butuh BAP, serta antrean gerbang.',
        width: 1366,
        height: 639,
      },
      {
        src: '/images/sgis/03-analitik-insiden.jpeg',
        alt: 'Grafik distribusi kategori laporan kejadian dan antrean aktif gerbang pada SGIS GGF',
        caption: 'Distribusi kategori laporan kejadian dengan filter tren serta ringkasan antrean kendaraan, tamu, dan kunci.',
        width: 1366,
        height: 636,
      },
      {
        src: '/images/sgis/04-peta-patroli-gis.jpeg',
        alt: 'Peta patroli GIS langsung menampilkan 75 titik GPS aktif dan penanda sinyal darurat SOS',
        caption: 'Peta patroli GIS langsung: 75 titik koordinat GPS aktif lengkap dengan penanda SOS dan linimasa pos.',
        width: 1366,
        height: 639,
      },
      {
        src: '/images/sgis/05-serah-terima-pos.jpeg',
        alt: 'Tabel status serah terima dan aktivitas pos jaga dengan pencarian, filter wilayah, dan ekspor CSV',
        caption: 'Monitoring serah terima 3-shift untuk 86 pos jaga dengan filter status atensi dan ekspor CSV.',
        width: 1366,
        height: 636,
      },
    ],
  },
  {
    id: 'qcpp-inventory-control',
    index: '02',
    title: 'QCPP Inventory Control',
    subtitle: 'Manajemen Stok & Approval Workflow Berjenjang',
    organization: 'PT Great Giant Pineapple (MagangHub Kemnaker)',
    year: '2026',
    role: 'Full-Stack Developer & QA Intern',
    category: 'Enterprise Web',
    summary:
      'Modul kontrol persediaan, peminjaman kuota antar Plantation Group (PG), dan persetujuan berjenjang Staff, KaSie, hingga KaBag.',
    problem:
      'Permintaan barang habis pakai, alat pelindung diri, dan alat kerja lintas PG 1, PG 2, PG 3, serta Std & Eval membutuhkan pencatatan kuota dan persetujuan berjenjang agar stok gudang pusat tidak habis tanpa peringatan.',
    solution: [
      'Membangun dashboard ringkasan transaksi dengan antrean pending approval terpisah untuk Staff, KaSie, dan KaBag.',
      'Menyediakan fitur tambah stok umum, peminjaman kuota antar-PG, pengambilan jatah kuota, dan panel peringatan stok rendah secara otomatis.',
      'Menyajikan grafik sisa stok 15 barang terbanyak di gudang pusat, ringkasan status approval (Approved, Pending, Rejected), dan jadwal distribusi tahunan per PG.',
    ],
    impactNote:
      'Pada tangkapan layar sistem terpantau 362 transaksi dan 110 jenis barang dengan visibilitas kuota per PG.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Blade'],
    screenshots: [
      {
        src: '/images/osi-qcpp-inventory-control/01-ringkasan-stok.png',
        alt: 'Halaman utama Inventory Control QCPP menampilkan 362 transaksi, antrean approval, stok tersedia, dan peringatan stok rendah',
        caption: 'Ringkasan Inventory Control: filter periode/PG, antrean approval Staff-KaSie-KaBag, dan peringatan stok rendah.',
        width: 1366,
        height: 768,
      },
      {
        src: '/images/osi-qcpp-inventory-control/02-kuota-approval.png',
        alt: 'Detail kuota per Plantation Group, grafik distribusi kategori barang, dan diagram status approval transaksi',
        caption: 'Detail alokasi kuota per PG (PG 1, PG 2, PG 3, Std & Eval) serta ringkasan rasio status approval.',
        width: 1366,
        height: 768,
      },
      {
        src: '/images/osi-qcpp-inventory-control/03-sisa-stok-gudang.png',
        alt: 'Grafik batang horizontal 15 barang dengan sisa stok terbanyak di gudang pusat QCPP',
        caption: 'Visualisasi Top 15 sisa stok barang di gudang pusat dengan filter kategori dan urutan stok.',
        width: 1366,
        height: 768,
      },
      {
        src: '/images/osi-qcpp-inventory-control/04-jadwal-distribusi.png',
        alt: 'Jadwal distribusi barang QCPP tahun 2026 per bulan dan per PG serta riwayat mutasi persediaan',
        caption: 'Jadwal distribusi barang tahunan lintas PG beserta akses riwayat pengambilan dan penambahan barang.',
        width: 1366,
        height: 768,
      },
    ],
  },
  {
    id: 'qcpp-subsoiler',
    index: '03',
    title: 'QCPP Subsoiler Monitoring',
    subtitle: 'Dashboard Analitik Kualitas Pengolahan Lahan',
    organization: 'PT Great Giant Pineapple (Kerja Praktik)',
    year: '2025',
    role: 'Web Developer (Kerja Praktik)',
    category: 'Enterprise Web',
    summary:
      'Sistem monitoring kualitas kedalaman dan kerataan aplikasi subsoiler dengan evaluasi ambang standar 90% per PG dan wilayah.',
    problem:
      'Data pengamatan kualitas subsoiler dari aplikasi lapangan perlu dikonsolidasikan dan dibandingkan terhadap standar perusahaan (STD 90%) agar lokasi yang belum memenuhi standar cepat ditindaklanjuti.',
    solution: [
      'Menghubungkan data input dari aplikasi mobile melalui REST API ke backend Laravel dan basis data MySQL.',
      'Membangun dashboard Summary Subsoiler Quality dengan filter rentang tanggal, PG, wilayah, dan lokasi untuk memantau rata-rata kedalaman dan kerataan aplikasi.',
      'Menyediakan Conformance Report serta tabel pengamatan lengkap (No SPK, nama pengamat, status reworking) dengan ekspor Copy, CSV, Excel, PDF, dan cetak.',
    ],
    impactNote:
      'Membantu tim QCPP memantau capaian lokasi memenuhi standar 90% secara terukur per wilayah dan PG.',
    stack: ['Laravel', 'PHP', 'MySQL', 'REST API', 'Dashboard Analytics'],
    screenshots: [
      {
        src: '/images/osi-qcpp-subsoiler/01-arsitektur-sistem.jpeg',
        alt: 'Diagram arsitektur sistem Subsoiler QCPP dari aplikasi mobile melalui REST API ke Laravel, database, dan dashboard web',
        caption: 'Arsitektur alur data dari aplikasi mobile lapangan ke REST API, backend Laravel, basis data, dan dashboard web QCPP.',
        width: 3072,
        height: 1324,
        fit: 'contain',
      },
      {
        src: '/images/osi-qcpp-subsoiler/02-summary-quality.jpeg',
        alt: 'Dashboard Summary Subsoiler Quality menampilkan batas STD 90 persen dan grafik kedalaman serta kerataan aplikasi per PG',
        caption: 'Summary Subsoiler Quality: perbandingan performa terhadap garis batas STD 90% per PG dan wilayah.',
        width: 2688,
        height: 1512,
      },
      {
        src: '/images/osi-qcpp-subsoiler/03-detail-pencapaian.jpeg',
        alt: 'Grafik konformans per wilayah dan tabel detail persentase kedalaman, kerataan aplikasi, dan status On STD',
        caption: 'Rincian capaian lokasi (contoh periode total PG 91,67%) lengkap dengan persentase kedalaman dan kerataan.',
        width: 2688,
        height: 1512,
      },
      {
        src: '/images/osi-qcpp-subsoiler/04-conformance-report.jpeg',
        alt: 'Halaman Conformance Report menampilkan persentase lokasi sesuai standar per wilayah dan daftar lokasi di bawah standar',
        caption: 'Conformance Report untuk menyorot wilayah di atas dan di bawah ambang standar kualitas.',
        width: 3264,
        height: 1216,
      },
      {
        src: '/images/osi-qcpp-subsoiler/05-tabel-pengamatan.jpeg',
        alt: 'Tabel Pengamatan Subsoiler dengan filter tanggal, aksi edit dan hapus, serta tombol ekspor CSV, Excel, PDF, dan Print',
        caption: 'Manajemen data pengamatan per No SPK dengan filter tanggal dan ekspor multi-format.',
        width: 2654,
        height: 1472,
      },
    ],
  },
  {
    id: 'si-mbek',
    index: '04',
    title: 'SI MBEK',
    subtitle: 'Smart Livestock Monitoring & Automated Feeding',
    organization: 'Tugas Akhir / Skripsi (8th IEEE ICOSNIKOM 2026)',
    year: '2026',
    role: 'System Architect & Full-Stack CPS Developer',
    category: 'CPS',
    summary:
      'Cyber-Physical System (CPS) berbasis Mappi32 (ESP32), LoRa, dan MQTT untuk pemantauan kandang, pakan otomatis terjadwal, dan notifikasi anomali Telegram.',
    problem:
      'Pemantauan suhu, kelembaban, dan ketersediaan pakan kambing secara manual berisiko terlambat mendeteksi kondisi kandang tidak normal serta tidak konsisten pada jadwal pemberian pakan.',
    solution: [
      'Merancang komunikasi jarak jauh dua arah antara node sensor Mappi32 (A) dan gateway LoRa-Wi-Fi Mappi32 (B) menuju broker Mosquitto MQTT.',
      'Membangun backend dan web dashboard SI MBEK berbasis Laravel dan MySQL untuk memantau suhu, kelembaban, dan level pakan serta mengatur mode otomatis terjadwal maupun kontrol manual.',
      'Mengintegrasikan deteksi anomali kondisi kandang yang otomatis mengirim peringatan ke Bot Telegram admin beserta riwayat pemberian pakan yang dapat diekspor ke Excel dan PDF.',
    ],
    impactNote:
      'Sedang dalam proses publikasi (Under Review) pada 8th IEEE ICOSNIKOM 2026 dan diuji pada domain monitoring aktif.',
    stack: ['ESP32 (Mappi32)', 'LoRa', 'MQTT (Mosquitto)', 'Laravel', 'MySQL', 'Telegram Bot'],
    screenshots: [
      {
        src: '/images/si-mbek/01-arsitektur-cps-lora-mqtt.jpeg',
        alt: 'Diagram arsitektur Cyber-Physical System SI MBEK menghubungkan Mappi32 LoRa, Gateway Wi-Fi, Mosquitto MQTT, Laravel, dan MySQL',
        caption: 'Arsitektur end-to-end Cyber-Physical System dari node Mappi32 melalui LoRa dan MQTT ke web dashboard SI MBEK.',
        width: 827,
        height: 605,
        fit: 'contain',
      },
      {
        src: '/images/si-mbek/02-alur-notifikasi-telegram.jpeg',
        alt: 'Diagram aktivitas alur pemeriksaan anomali data sensor dan pengiriman notifikasi ke Bot Telegram admin',
        caption: 'Alur evaluasi anomali data sensor dari gateway hingga pengiriman pesan otomatis ke Bot Telegram admin.',
        width: 795,
        height: 780,
        fit: 'contain',
      },
      {
        src: '/images/si-mbek/03-dashboard-monitoring.jpeg',
        alt: 'Tampilan web dashboard SI MBEK menampilkan suhu kandang 29,3 derajat Celsius, kelembaban 72 persen, level pakan 95 persen, kontrol otomatis dan manual',
        caption: 'Dashboard live ramanfarm.id/monitoring: metrik kandang, jadwal pakan otomatis (07:00 & 16:00 WIB), kontrol manual, dan ekspor riwayat.',
        width: 787,
        height: 515,
      },
    ],
  },
  {
    id: 'riceup',
    index: '05',
    title: 'RiceUp',
    subtitle: 'Arsitektur Cloud Deteksi Citra Daun Padi',
    organization: 'Bangkit Academy (Cloud Computing Track)',
    year: '2024',
    role: 'Cloud Computing Cohort',
    category: 'Mobile/Cloud',
    summary:
      'Proyek capstone aplikasi mobile untuk klasifikasi citra padi normal dan anomali penyakit dengan backend terkelola di Google Cloud Platform.',
    problem:
      'Petani membutuhkan alat bantu praktis dari ponsel untuk mengidentifikasi gejala penyakit daun padi sedini mungkin tanpa harus bergantung pada perangkat komputasi berat di sisi klien.',
    solution: [
      'Menyusun arsitektur backend REST API pada Cloud Run yang terhubung ke Firebase Authentication, Firestore, dan Memorystore.',
      'Merancang pipeline penyimpanan aset citra dan model ML pada Cloud Storage, pemrosesan asinkron dengan Pub/Sub dan Cloud Functions, serta integrasi VM Compute Engine.',
      'Menyiapkan alur build dan deployment kontainer berbasis Cloud Source Repositories, Cloud Build, Artifact Registry, dan pengendalian akses Cloud IAM.',
    ],
    impactNote:
      'Menghubungkan alur inferensi model pembelajaran mesin dengan aplikasi mobile dalam arsitektur cloud modular.',
    stack: ['Google Cloud Platform', 'Cloud Run', 'Firestore', 'Cloud Storage', 'Pub/Sub', 'Cloud Build'],
    screenshots: [
      {
        src: '/images/riceup/01-arsitektur-gcp.png',
        alt: 'Diagram arsitektur Google Cloud Platform aplikasi RiceUp meliputi Firebase, Cloud Run, Firestore, Memorystore, Cloud Storage, Pub/Sub, dan Cloud Build',
        caption: 'Arsitektur GCP untuk RiceUp: REST API di Cloud Run, penyimpanan ML, Pub/Sub ke Cloud Functions, dan CI/CD Artifact Registry.',
        width: 1181,
        height: 875,
        fit: 'contain',
      },
      {
        src: '/images/riceup/02-splash-logo.jpg',
        alt: 'Tampilan layar pembuka aplikasi mobile RiceUp dengan logo daun dan huruf R',
        caption: 'Identitas visual dan layar splash aplikasi mobile RiceUp.',
        width: 294,
        height: 634,
        fit: 'contain',
      },
      {
        src: '/images/riceup/03-mockup-mobile.png',
        alt: 'Pratinjau antarmuka aplikasi mobile RiceUp untuk pemindaian kamera, analisis galeri, dan hasil diagnosis penyakit padi',
        caption: 'Alur antarmuka pemindaian kamera, pemilihan galeri, dan tampilan hasil diagnosis daun padi.',
        width: 1000,
        height: 666,
        fit: 'contain',
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01',
    period: '2026',
    role: 'Digitalization System Software Development & QA Intern',
    organization: 'PT Great Giant Pineapple (GGF)',
    location: 'MagangHub Kemnaker',
    type: 'Magang Industri',
    highlights: [
      'Mengembangkan dan menguji SGIS GGF (e_satpam), sistem keamanan terpadu untuk 86 pos jaga dengan dashboard SOC, peta patroli GIS, dan alur serah terima 3-shift.',
      'Membangun modul QCPP Inventory Control menggunakan Laravel dan MySQL dengan mekanisme peminjaman kuota antar-PG serta approval berjenjang Staff, KaSie, dan KaBag.',
    ],
  },
  {
    index: '02',
    period: '2025',
    role: 'Web Developer (Kerja Praktik)',
    organization: 'PT Great Giant Pineapple (QCPP)',
    location: 'Lampung Tengah',
    type: 'Kerja Praktik',
    highlights: [
      'Merancang sistem monitoring kualitas lahan Subsoiler QCPP yang menerima data aplikasi mobile melalui REST API ke backend Laravel dan MySQL.',
      'Menyajikan grafik analitik pencapaian terhadap standar STD 90%, laporan conformance per wilayah, dan ekspor laporan multi-format (CSV, Excel, PDF).',
    ],
  },
  {
    index: '03',
    period: '2024',
    role: 'Cloud Computing Cohort',
    organization: 'Bangkit Academy led by Google, Tokopedia, Gojek & Traveloka - Dicoding Indonesia',
    location: 'Daring',
    type: 'Studi Independen (Batch 2)',
    highlights: [
      'Menyelesaikan program Bangkit 2024 Batch 2 jalur Cloud Computing sebagai Full Graduate dengan kehadiran 100%, total 906 jam (setara 20 SKS), dan nilai akhir rata-rata 85,80 / 100 (Grade A).',
      'Merancang arsitektur backend GCP (Cloud Run, Firestore, Cloud Storage, Pub/Sub, Cloud Build) bersama tim capstone C242-PS263 untuk proyek RiceUp.',
    ],
    meta: [
      { label: 'Durasi', value: '906 jam (20 SKS)' },
      { label: 'Nilai Akhir', value: '85,80 / 100 (Grade A)' },
      { label: 'Status', value: 'Full Graduate, hadir 100%' },
      { label: 'Capstone Team', value: 'C242-PS263 (RiceUp)' },
    ],
  },
  {
    index: '04',
    period: '2022 - 2026',
    role: 'S1 Teknik Informatika',
    organization: 'Universitas Lampung',
    location: 'Bandar Lampung',
    type: 'IPK 3.81 / 4.00',
    highlights: [
      'Menyelesaikan tugas akhir Cyber-Physical System SI MBEK berbasis Mappi32 (ESP32), LoRa, MQTT, dan Laravel yang menghasilkan publikasi 8th IEEE ICOSNIKOM 2026.',
    ],
  },
];

export const PUBLICATION = {
  venue: '8th IEEE ICOSNIKOM',
  year: '2026',
  status: 'Dalam proses publikasi / Under Review',
  title:
    'Integration of Embedded and Information Systems through LoRa and MQTT Gateway for Remote Livestock Environment Monitoring',
  authors: 'Titin Yulianti, Haria Ramadhani, Muhamad Komarudin, Gigih Forda Nama',
  summary:
    'Penelitian ini mengimplementasikan komunikasi hibrida LoRa-MQTT menggunakan Mappi32 Node dan Gateway untuk pemantauan lingkungan kandang secara jarak jauh. Pengujian mencatat latensi MQTT rata-rata 37,9 hingga 135,3 ms, end-to-end delay 90,2 ms pada mode otomatis dan 112,6 ms pada mode manual, throughput 334 bps, serta Packet Delivery Ratio (PDR) 100%.',
  keywords: ['Cyber-Physical System', 'Mappi32 (ESP32)', 'LoRa', 'MQTT', 'PDR 100%', 'Throughput 334 bps'],
} as const;
