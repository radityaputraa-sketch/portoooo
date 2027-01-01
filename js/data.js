const L = (en, id) => ({ en: en, id: id });

const DATA = {
  name: "Thufail Bima Putra Raditya",
  tagline: L(
    "IoT & Hardware Engineering",
    "IoT & Hardware Engineering"
  ),

  gpa: 3.56,
  credits: { done: 109, total: 146 },

  summary: L(
    "An undergraduate Computer Engineering student at Diponegoro University with an interest in hardware development (C, C++, Arduino IDE, etc.), web development (PHP, JavaScript, Tailwind CSS, MySQL, etc.), and anything about Program Kreativitas Mahasiswa (Proposal Writing, Public Speaking, etc.)",
    "Mahasiswa S1 Teknik Komputer Universitas Diponegoro dengan minat pada pengembangan perangkat keras (C, C++, Arduino IDE, dll.), pengembangan web (PHP, JavaScript, Tailwind CSS, MySQL, dll.), serta segala hal yang berkaitan dengan Program Kreativitas Mahasiswa (Penulisan Proposal, Public Speaking, dll.)"
  ),
  location: "Purwodadi, Jawa Tengah",
  links: [
    { label: "Email", href: "mailto:radityathufail@gmail.com" },
    { label: "GitHub", href: "https://github.com/radityaputraa-sketch" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thufail-bima-putra-raditya-5235b02a4" },
    { label: "Instagram", href: "https://instagram.com/thufailbima" },
    { label: "WhatsApp", href: "https://wa.me/6285329026710" }
  ],

  sections: [
    {
      title: L("Technical Project", "Proyek Teknis"), layout: "wide",
      items: [
        {
          title: L(
            "Program Kreativitas Mahasiswa Karsa Cipta 2026 - Funded Proposal and Qualified for PIMNAS 39 (Software and Firmware Engineer)",
            "Program Kreativitas Mahasiswa Karsa Cipta 2026 - Proposal Didanai dan Lolos PIMNAS 39 (Software dan Firmware Engineer)"
          ),
          meta: L("January - November 2026", "Januari - November 2026"),
          tags: ["ESP32-S3", "VSCode", "C", "C++", "Autodesk Fusion 360", "Arduino IDE", "Edge Impulse"],
          points: [
            L(
              "Developing an early diagnostic tool for rotating machinery faults based on multi-sensor data (sound, current, temperature) using FFT and edge computing.",
              "Mengembangkan perangkat diagnostik dini kerusakan mesin rotasi berbasis data multi-sensor (suara, arus, suhu) menggunakan FFT dan edge computing."
            ),
            L(
              "Implementing data acquisition and signal processing from vibration and sound sensors for real-time machine condition analysis.",
              "Mengimplementasikan akuisisi data dan pengolahan sinyal dari sensor getaran dan suara untuk analisis kondisi mesin secara real-time."
            ),
            L(
              "Serving as one of the two presenters of the team who showcased the project to judges and reviewers during PKP2 and PIMNAS.",
              "Berperan sebagai salah satu dari dua presenter tim yang mempresentasikan hasil karya kepada juri dan reviewer saat PKP2 dan PIMNAS"
            )
          ],
                    imgs: [
            { src: "assets/gambarvibris.jpg", caption: L("Prototype of the diagnostic device", "Prototipe perangkat diagnostik") },
            { src: "assets/gambarproto.jpg", caption: L("Physical appearance of the prototype", "Tampilan fisik prototipe") }
          ]
        },
        {
          title: L(
            "IoT-Based Temperature Monitoring and Smart Device Control System",
            "Sistem Monitoring Suhu dan Kontrol Perangkat Pintar Berbasis IoT"
          ),
          meta: L("May 2026", "Mei 2026"),
          tags: ["ESP8266", "DHT11", "MQTT", "Arduino IDE", "Wokwi"],
          points: [
            L(
              "Designing an IoT system for temperature monitoring and device control, based on the ESP8266 and DHT11 sensor, featuring real-time communication.",
              "Merancang sistem IoT untuk monitoring suhu dan kontrol perangkat berbasis ESP8266 dan sensor DHT11 dengan komunikasi real-time."
            ),
            L(
              "Implementing MQTT (publish and subscribe) for two-way communication between devices and clients (smartphones, web), including the transmission of sensor data and LED control.",
              "Mengimplementasikan MQTT (publish dan subscribe) untuk komunikasi dua arah antara perangkat dan klien (smartphone, web), termasuk pengiriman data sensor dan kontrol LED."
            )
          ],
          img: "assets/buktimqtt.png"
        },
        {
          title: L(
            "Digdaya Book: Web-Based Content Migration & Management System",
            "Digdaya Book: Sistem Migrasi dan Manajemen Konten Berbasis Web"
          ),
          meta: L("July - August 2026", "Juli - Agustus 2026"),
          tags: ["Laravel", "React.js", "MySQL", "Tailwind CSS", "Vite", "JavaScript", "Tiptap"],
          points: [
            L(
              "Built an automated content migration system from Blogger to a custom web application, handling 500+ articles, pages, and comments into a relational database.",
              "Membangun sistem migrasi konten otomatis dari Blogger ke aplikasi web kustom, memindahkan 500+ artikel, halaman, dan komentar ke database relasional."
            ),
            L(
              "Implementing a full-stack architecture with admin authentication, CRUD functionality, and the preservation of legacy URLs to ensure SEO continuity.",
              "Mengimplementasikan arsitektur full-stack dengan autentikasi admin, fitur CRUD, serta pelestarian URL lama untuk menjaga kontinuitas SEO."
            ),
            L(
              "Performing debugging, functional testing, and deployment to production.",
              "Melakukan debugging, pengujian fungsional, dan deployment ke production."
            )
          ],
          img: "assets/buktimagang.jpg"
        }
      ]
    },
    {
      title: L("Education", "Pendidikan"),
      items: [{
        title: L("Diponegoro University", "Universitas Diponegoro"),
        meta: L("2024 - Current", "2024 - Sekarang"),
        showGpa: true,
        points: [L("Computer Engineering (6th Semester)", "Teknik Komputer (Semester 6)")]
      },
             {
        title: L("Al-Abidin Bilingual Boarding High School Surakarta (Mathematics and Natural Sciences)", "SMA ABBS Surakarta (Matematika dan IPA)"),
        meta: L("2021 - 2024", "2021 - 2024"),
        points: [L("Being one of the eligible students entitled to participate in the academic transcript selection (expert in mathematics, physics, and computer science)", "Menjadi salah satu siswa eligible yang berhak mengikuti SNBP (ahli dalam ranah matematika, fisika, dan informatika)")]
      }]
    },
    {
      title: L("Experience", "Pengalaman"),
      items: [
        {
          title: L("Field Coordinator, Engineering Moslem Fair", "Koordinator Lapangan, Engineering Moslem Fair"),
          meta: L("Izzati Fakultas Teknik Undip | September 2025", "Izzati Fakultas Teknik Undip | September 2025"),
          points: [L(
            "Guiding competition participants to their respective event locations.",
            "Memandu peserta lomba menuju lokasi perlombaan masing-masing."
          )]
        },
        {
          title: L("Secretary, Digital Creative Class", "Sekretaris, Digital Creative Class"),
          meta: L(
            "Computer Engineering External Independent Activity | April - May 2025",
            "Kegiatan Mandiri Eksternal Teknik Komputer | April - Mei 2025"
          ),
          points: [
            L(
              "Manage committee documentation (letters, rundowns, proposals) in a systematic and organized manner.",
              "Mengelola dokumentasi kepanitiaan (surat, rundown, proposal) secara sistematis dan terorganisasi."
            ),
            L(
              "Responsible for managing the administration and documentation following the Digital Creative Class (80 participants) in a structured and well-documented manner.",
              "Bertanggung jawab atas administrasi dan dokumentasi pelaksanaan Digital Creative Class (80 peserta) secara terstruktur dan terdokumentasi dengan baik."
            )
          ]
        }
      ]
    },
    {
      title: L("Skill", "Keahlian"),
      groups: [
        { name: L("Programming Language", "Bahasa Pemrograman"), list: ["C", "C++", "Rust", "Python", "PHP", "HTML", "CSS", "JavaScript"] },
        {
          name: L("Language", "Bahasa"),
          list: [
            L("Indonesian (native)", "Bahasa Indonesia (penutur asli)"),
            L("English (intermediate)", "Bahasa Inggris (menengah)"),
            L("Nederlands (beginner)", "Bahasa Belanda (pemula)")
          ]
        },
        { name: "Software", list: ["Arduino IDE", "Autodesk Fusion 360", "Wireshark", "VSCode", "CodeBlocks", "Sublime Text 3", "Figma", "Canva", "Adobe Photoshop", "Microsoft Excel"] },
        {
          name: "Soft Skill",
          list: [
            L("Analytical Thinking", "Berpikir Analitis"),
            "Public Speaking",
            L("Problem Solving", "Pemecahan Masalah"),
            L("Team Coordination", "Koordinasi Tim"),
            L("Proposal Writing", "Penulisan Proposal")
          ]
        }
      ]
    },
    {
      title: L("Certificate and Achievement", "Sertifikat dan Pencapaian"),
      certs: [
        {
          title: L("2024 Campus life Orientation Certificate", "Sertifikat Pendikar 2024"),
          meta: "Universitas Diponegoro | No. 72/UN7.A/HK/VIII/2024 | 19 Agustus 2024",
          img: "assets/sertifikat/sertifpendikar.jpg",
          pdf: "assets/sertifikat/sertifpendikar.pdf",
          alt: L(
            "Campus Life Orientation Certificate",
            "Sertifikat Pendikar"
          )
        },
        {
          title: L("2024 Pre-Basic Level Student Management Skills Training Certificate", "Sertifikat LKMMPD 2024"),
          meta: "Universitas Diponegoro | No. 051/SK/LKMMPD/PSDM/HIMASKOM/II/2025 | 3, 9, dan 10 November 2024",
          img: "assets/sertifikat/sertiflkmmpd.jpg",
          pdf: "assets/sertifikat/sertiflkmmpd.pdf",
          alt: L(
            "Pre-Basic Level Student Management Skills Training Certificate",
            "Sertifikat LKMMPD"
          )
        },
        {
          title: L("PKM-KC 2026 Funds Awardee", "Peraih Pendanaan PKM-KC 2026"),
          meta: "Kemdiktisaintek | No. 4227/DST/B2/AL.01.03/2026 | 11 November 2026",
          img: "assets/sertifikat/pkm-kc-pendanaan-2026.jpg",
          pdf: "assets/sertifikat/pkm-kc-pendanaan-2026.pdf",
          alt: L(
            "Certificate of PKM-KC 2026 funding awardee for the Multi-Sensor Smart Diagnostic Device",
            "Sertifikat peraih pendanaan PKM-KC 2026 untuk Perangkat Diagnostik Cerdas Multi-Sensor"
          )
        },
        {
          title: L("PIMNAS 39 Finalist (PKM-KC3 Class)", "Finalis PIMNAS 39 (Kelas PKM-KC3)"),
          meta: L(
            "Diponegoro University, 2 - 7 November 2026 | No. 4228/DST/B2/AL.01.03/2026",
            "Universitas Diponegoro, 2 - 7 November 2026 | No. 4228/DST/B2/AL.01.03/2026"
          ),
          img: "assets/sertifikat/pimnas-39-2026.jpg",
          pdf: "assets/sertifikat/pimnas-39-2026.pdf",
          alt: L(
            "Participant certificate for PIMNAS 39 2026, PKM-KC field, PKM-KC3 class",
            "Sertifikat peserta PIMNAS ke-39 tahun 2026 bidang PKM-KC kelas PKM-KC3"
          )
        },
        {
          title: L("Samsung Innovation Campus Batch 7 Certificate", "Sertifikat Samsung Innovation Campus Batch 7"),
          meta: L(
            "Jakarta, 21 October 2025 | No. 1052/SEIN-CC-SIC7/CP/Mahasiswa/2025-2026",
            "Jakarta, 21 Oktober 2025 | No. 1052/SEIN-CC-SIC7/CP/Mahasiswa/2025-2026"
          ),
          img: "assets/sertifikat/sertif-sic-batch7-2025.jpg",
          pdf: "assets/sertifikat/sertif-sic-batch7-2025.pdf",
          alt: L(
            "Participant certificate for Samsung Innovation Campus Batch 7",
            "Sertifikat Peserta Samsung Innovation Campus Batch 7"
          )
        },
        {
          title: L("iFEST Atma Jaya University CTF Certificate", "Sertifikat CTF iFEST Universitas Atma Jaya"),
          meta: L(
            "Yogyakarta, 24 May 2025 | No. 607.78/SF-FTI/2025",
            "Yogyakarta, 24 Mei 2025 | No. 607.78/SF-FTI/2025"
          ),
          img: "assets/sertifikat/sertifikatctf.jpg",
          pdf: "assets/sertifikat/sertifikatctf.pdf",
          alt: L(
            "Participant certificate for the iFEST 2025 CTF competition",
            "Sertifikat Peserta Lomba CTF iFEST 2025"
          )
        },
        {
          title: L("IBM Data Science 101 Certificate", "Sertifikat IBM Data Science 101"),
          meta: L("1 February 2025 | No. DS0101EN", "1 Februari 2025 | No. DS0101EN"),
          img: "assets/sertifikat/sertifikatilmudata.jpg",
          pdf: "assets/sertifikat/sertifikatilmudata.pdf",
          alt: L("Data Science 101 learning certificate", "Sertifikat Pembelajaran Data Science 101")
        },
        {
          title: L("Web Development Internship Certificate", "Sertifikat Magang Pengembangan Web"),
          meta: L(
            "Semarang, 20 July - 20 August 2026 | No. 134/SERT/SMT/VIII/2026",
            "Semarang, 20 Juli - 20 Agustus 2026 | No. 134/SERT/SMT/VIII/2026"
          ),
          img: "assets/sertifikat/sertifikatkp.jpg",
          pdf: "assets/sertifikat/sertifikatkp.pdf",
          alt: L("Web development internship certificate", "Sertifikat Magang Pengembangan Web")
        }
      ]
    },
    {
      title: L("Contact Me", "Kontak"),
      contacts: [
        { icon: "whatsapp", label: "WhatsApp", value: "0853-2902-6710", href: "https://wa.me/6285329026710" },
        { icon: "email", label: "Email", value: "radityathufail@gmail.com", href: "mailto:radityathufail@gmail.com" },
        { icon: "instagram", label: "Instagram", value: "@thufailbima", href: "https://instagram.com/thufailbima" },
        { icon: "linkedin", label: "LinkedIn", value: "thufail-bima-putra-raditya", href: "https://www.linkedin.com/in/thufail-bima-putra-raditya-5235b02a4" },
        { icon: "github", label: "GitHub", value: "radityaputraa-sketch", href: "https://github.com/radityaputraa-sketch" }
      ]
    }
  ]
};
