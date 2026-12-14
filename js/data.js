/* ============================================================
   EDIT FILE INI SAJA untuk menambah/ubah isi portofolio.
   Tambah item baru = tambah objek baru di array yang sesuai.
   ============================================================ */
const DATA = {
  name: "Thufail Bima Putra Raditya",
  tagline: "Teknik Komputer, Universitas Diponegoro | IoT & Hardware Engineering",

  // >>> UBAH IPK DI SINI SAJA (skala 0 - 4, pakai titik, mis. 3.72) <<<
  // Bar meteran di bagian Pendidikan dan angka di ringkasan hero ikut berubah otomatis.
  gpa: 3.60,

  // Tulis {ipk} di mana pun kamu mau angka IPK muncul otomatis di teks ini.
  summary:
    "An undergraduate Computer Engineering student at Diponegoro University with an interest in hardware development (C, C++, Arduino IDE, etc.) and web development (PHP, JavaScript, Tailwind CSS, MySQL, etc.)",
  location: "Purwodadi, Jawa Tengah",
  links: [
    { label: "Email", href: "mailto:radityathufail@gmail.com" },
    { label: "GitHub", href: "https://github.com/radityaputraa-sketch" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thufail-bima-putra-raditya-5235b02a4" },
    { label: "Instagram", href: "https://instagram.com/thufailbima" },
    { label: "WhatsApp", href: "https://wa.me/6285329026710" }
    // { label: "CV (PDF)", href: "/cv.pdf" }  <- taruh file cv.pdf di folder utama, lalu aktifkan baris ini
  ],

  // Kanal untuk simulasi osiloskop di hero (freq = Hz relatif, amp = 0..1)
  channels: [
    { name: "Suara", comps: [{ f: 4, a: 0.9 }, { f: 9, a: 0.5 }, { f: 17, a: 0.3 }] },
    { name: "Arus",  comps: [{ f: 5, a: 1.0 }, { f: 15, a: 0.25 }] },
    { name: "Suhu",  comps: [{ f: 1, a: 1.0 }, { f: 2, a: 0.2 }] }
  ],

  // ref = kode komponen di papan (silkscreen). Urutan tampil sesuai urutan array.
  sections: [
    {
      ref: "U1", title: "Proyek teknis", layout: "wide",
      items: [
        {
          title: "Smart Small-Scale Rotating Machinery Diagnostic Device (Proyek Karsa Cipta lolos PIMNAS)",
          meta: "C, C++, Autodesk Fusion 360, Arduino IDE, Edge Impulse | 2024 - sekarang",
          tags: ["C", "C++", "Autodesk Fusion 360", "FFT", "Edge computing"],
          points: [
            "Mengembangkan perangkat diagnostik dini kerusakan mesin rotasi berbasis multi-sensor (suara, arus, suhu) dengan FFT dan edge computing. Proyek PKM-KC yang didanai.",
            "Mengimplementasikan akuisisi data dan pengolahan sinyal dari sensor getaran dan suara untuk analisis kondisi mesin secara real-time."
          ]
        },
        {
          title: "IoT-Based Temperature Monitoring and Smart Device Control System",
          meta: "ESP8266, DHT11, Arduino IDE",
          tags: ["ESP8266", "DHT11", "MQTT", "Arduino IDE"],
          points: [
            "Merancang sistem IoT untuk monitoring suhu dan kontrol perangkat berbasis ESP8266 dan sensor DHT11 dengan komunikasi real-time.",
            "Mengimplementasikan MQTT (publish dan subscribe) untuk komunikasi dua arah antara perangkat dan klien (smartphone, web), termasuk pengiriman data sensor dan kontrol LED."
          ]
        },
        {
          title: "Digdaya Book: Web-Based Content Migration & Management System",
          meta: "Laravel, React.js, MySQL",
          tags: ["Laravel", "React.js", "MySQL"],
          points: [
            "Membangun sistem migrasi konten otomatis dari Blogger ke aplikasi web custom, menangani 500+ artikel, halaman, dan komentar ke database relasional.",
            "Mengimplementasikan arsitektur full-stack dengan autentikasi admin, CRUD, dan pelestarian URL lama untuk kontinuitas SEO.",
            "Melakukan debugging, pengujian fungsional, dan deployment ke production."
          ]
        }
      ]
    },
    {
      ref: "J1", title: "Pendidikan",
      items: [{
        title: "Universitas Diponegoro",
        meta: "2024 - sekarang",
        showGpa: true,   // tampilkan bar meteran IPK (angkanya dari "gpa" di atas)
        points: ["Teknik Komputer (Semester 6)"]
      }]
    },
    {
      ref: "J2", title: "Organisasi dan perlombaan",
      items: [{
        title: "Koordinator Lapangan, Engineering Moslem Fair",
        meta: "Izzati Fakultas Teknik Undip | September 2025",
        points: ["Memandu peserta lomba menuju lokasi perlombaan sesuai bidang masing-masing."]
      }]
    },
    {
      ref: "U2", title: "Keahlian",
      groups: [
        { name: "Bahasa pemrograman", list: ["C", "C++", "Python", "PHP", "HTML", "CSS", "JavaScript"] },
        { name: "Perangkat", list: ["Arduino IDE", "Autodesk Fusion 360", "VS Code", "CodeBlocks", "Sublime Text 3", "Figma", "Canva", "Adobe Photoshop", "Microsoft Office"] },
        { name: "Soft skill", list: ["Analytical thinking", "Problem solving", "Team coordination"] },
        { name: "Bahasa", list: ["Indonesia (native)", "Inggris (intermediate)", "Belanda (beginner)"] }
      ]
    },
    {
      ref: "J3", title: "Sertifikat dan capaian",
      certs: [
        {
          title: "Peraih Pendanaan PKM-KC 2026",
          meta: "Kemdiktisaintek | No. 4227/DST/B2/AL.01.03/2026 | 11 November 2026",
          img: "assets/sertifikat/pkm-kc-pendanaan-2026.jpg",
          pdf: "assets/sertifikat/pkm-kc-pendanaan-2026.pdf",
          alt: "Sertifikat peraih pendanaan PKM-KC 2026 untuk Perangkat Diagnostik Cerdas Multi-Sensor"
        },
        {
          title: "Peserta PIMNAS ke-39 (PKM-KC3)",
          meta: "Universitas Diponegoro, 2 - 7 November 2026 | No. 4228/DST/B2/AL.01.03/2026",
          img: "assets/sertifikat/pimnas-39-2026.jpg",
          pdf: "assets/sertifikat/pimnas-39-2026.pdf",
          alt: "Sertifikat peserta PIMNAS ke-39 tahun 2026 bidang PKM-KC kelas PKM-KC3"
        }
      ],
      list: [
        "Pendanaan PKM-KC dan Peserta PIMNAS ke-39 (Kemdiktisaintek)",
        "Samsung Innovation Campus Batch 7",
        "iFEST Capture The Flag",
        "Data Science Certificate (Cognitive Class)"
      ]
    }
    ,{
      ref: "P1", title: "Kontak",
      contacts: [
        { label: "Telepon / WhatsApp", value: "0853-2902-6710", href: "https://wa.me/6285329026710" },
        { label: "Email", value: "radityathufail@gmail.com", href: "mailto:radityathufail@gmail.com" },
        { label: "Instagram", value: "@thufailbima", href: "https://instagram.com/thufailbima" },
        { label: "LinkedIn", value: "thufail-bima-putra-raditya", href: "https://www.linkedin.com/in/thufail-bima-putra-raditya-5235b02a4" },
        { label: "GitHub", value: "radityaputraa-sketch", href: "https://github.com/radityaputraa-sketch" }
      ]
    }
    // Pengalaman magang masih kosong di CV. Tambah blok ini kalau sudah ada:
    // { ref: "U3", title: "Pengalaman magang", items: [{ title: "Posisi, Perusahaan", meta: "Periode", points: ["..."] }] }
  ]
};
