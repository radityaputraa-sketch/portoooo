const DATA = {
  name: "Thufail Bima Putra Raditya",
  tagline: "IoT, Hardware, and PKM Enthusiast",

  gpa: 3.61,

  summary:
    "An undergraduate Computer Engineering student at Diponegoro University with an interest in hardware development (C, C++, Arduino IDE, etc.), web development (PHP, JavaScript, Tailwind CSS, MySQL, etc.), and all about Program Kreativitas Mahasiswa (PKM) (Proposal Writing, Public Speaking, etc.)",
  location: "Purwodadi, Central Java",
  links: [
    { label: "Email", href: "mailto:radityathufail@gmail.com" },
    { label: "GitHub", href: "https://github.com/radityaputraa-sketch" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thufail-bima-putra-raditya-5235b02a4" },
    { label: "Instagram", href: "https://instagram.com/thufailbima" },
    { label: "WhatsApp", href: "https://wa.me/6285329026710" }
  ],

  channels: [
    { name: "Suara", comps: [{ f: 4, a: 0.9 }, { f: 9, a: 0.5 }, { f: 17, a: 0.3 }] },
    { name: "Arus",  comps: [{ f: 5, a: 1.0 }, { f: 15, a: 0.25 }] },
    { name: "Suhu",  comps: [{ f: 1, a: 1.0 }, { f: 2, a: 0.2 }] }
  ],

  sections: [
    {
      title: "Technical Project", layout: "wide",
      items: [
        {
          title: "Program Kreativitas Mahasiswa Karsa Cipta 2026 - Funded Proposal and Qualified for PIMNAS 39 (Software & Firmware Engineer)",
          meta: "January - November 2026",
          img: "assets/gambarvibris.jpg",
          tags: ["ESP32-S3", "VSCode", "C", "C++", "Autodesk Fusion 360", "Arduino IDE", "Edge Impulse"],
          points: [
            "Developing an early diagnostic tool for rotating machinery faults based on multi-sensor data (sound, current, temperature) using FFT and edge computing.",
            "Implementing data acquisition and signal processing from vibration and sound sensors for real-time machine condition analysis.",
            "Served as one of the two presenters of the team for PKP2 and PIMNAS, presenting the project results in front of reviewers, judges, and audiences."
          ]
        },
        {
          title: "IoT-Based Temperature Monitoring and Smart Device Control System",
          meta: "May 2026",
          img: "assets/buktimqtt.png",
          tags: ["ESP8266", "DHT11", "MQTT", "Arduino IDE", "Wokwi"],
          points: [
            "Designing an IoT system for temperature monitoring and device control, based on the ESP8266 and DHT11 sensor, featuring real-time communication.",
            "Implementing MQTT (publish and subscribe) for two-way communication between devices and clients (smartphones, web), including the transmission of sensor data and LED control."
          ]
        },
        {
          title: "Digdaya Book: Web-Based Content Migration & Management System",
          meta: "July - August 2026",
          img: "assets/buktimagang.jpg",
          tags: ["Laravel", "React.js", "MySQL", "Tailwind CSS", "Vite", "JavaScript", "Tiptap"],
          points: [
            "Built an automated content migration system from Blogger to a custom web application, handling 500+ articles, pages, and comments into a relational database.",
            "Implementing a full-stack architecture with admin authentication, CRUD functionality, and the preservation of legacy URLs to ensure SEO continuity.",
            "Performing debugging, functional testing, and deployment to production."
          ]
        }
      ]
    },
    {
      title: "Education",
      items: [{
        title: "Diponegoro University",
        meta: "2024 - Current",
        showGpa: true,   
        points: ["Computer Engineering (6th Semester)"]
      }]
    },
    {
      title: "Experience",
      items: [
        {
        title: "Field Coordinator, Engineering Moslem Fair",
        meta: "Izzati Fakultas Teknik Undip | September 2025",
        points: ["Guiding competition participants to their respective event locations."]
      },
      {
        title: "Secretary, Digital Creative Class",
        meta: "Computer Engineering External Independent Activity | April - May 2025",
        points: ["Manage committee documentation (letters, rundowns, proposals) in a systematic and organized manner.", "Responsible for managing the administration and documentation following the Digital Creative Class (80 participants) in a structured and well-documented manner."]
    }
  ]
},
    {
      title: "Skill",
      groups: [
        { name: "Programming Language", list: ["C", "C++", "Python", "PHP", "HTML", "CSS", "JavaScript"] },
        { name: "Language", list: ["Bahasa Indonesia (native)", "English (intermediate)", "Nederlands (beginner)"] },
        { name: "Software", list: ["Arduino IDE", "Autodesk Fusion 360", "Wireshark", "VSCode", "CodeBlocks", "Sublime Text 3", "Figma", "MATLAB", "Adobe Photoshop", "Microsoft Excel"] },
        { name: "Soft Skill", list: ["Analytical Thinking", "Public Speaking", "Problem Solving", "Team Coordination", "Proposal Writing"] },
      ]
    },
    {
      title: "Certificate and Achievement",
      certs: [
        {
          title: "PKM-KC 2026 Funds Awardee",
          meta: "Kemdiktisaintek | No. 4227/DST/B2/AL.01.03/2026 | 11 November 2026",
          img: "assets/sertifikat/pkm-kc-pendanaan-2026.jpg",
          pdf: "assets/sertifikat/pkm-kc-pendanaan-2026.pdf",
          alt: "Sertifikat peraih pendanaan PKM-KC 2026 untuk Perangkat Diagnostik Cerdas Multi-Sensor"
        },
        {
          title: "PIMNAS 39 Finalist (PKM-KC3 Class)",
          meta: "Universitas Diponegoro, 2 - 7 November 2026 | No. 4228/DST/B2/AL.01.03/2026",
          img: "assets/sertifikat/pimnas-39-2026.jpg",
          pdf: "assets/sertifikat/pimnas-39-2026.pdf",
          alt: "Sertifikat peserta PIMNAS ke-39 tahun 2026 bidang PKM-KC kelas PKM-KC3"
        },
        {
          title: "Samsung Innovation Campus Batch 7 Certificate",
          meta: "Jakarta, 21 Oktober 2025 | No. 1052/SEIN-CC-SIC7/CP/Mahasiswa/2025-2026",
          img: "assets/sertifikat/sertif-sic-batch7-2025.jpg",
          pdf: "assets/sertifikat/sertif-sic-batch7-2025.pdf",
          alt: "Sertifikat Peserta Samsung Innovation Campus Batch 7"
        },
        {
          title: "iFEST Atma Jaya University CTF Certificate",
          meta: "Yogyakarta, 24 Mei 2025 | No. 607.78/SF-FTI/2025",
          img: "assets/sertifikat/sertifikatctf.jpg",
          pdf: "assets/sertifikat/sertifikatctf.pdf",
          alt: "Sertifikat Peserta Lomba CTF iFEST 2025"
        },
        {
          title: "IBM Data Science 101 Certificate",
          meta: "1 Februari 2025 | No. DS0101EN",
          img: "assets/sertifikat/sertifikatilmudata.jpg",
          pdf: "assets/sertifikat/sertifikatilmudata.pdf",
          alt: "Sertifikat Pembelajaran Data Science 101"
        },
        {
          title: "Web Development Internship Certificate",
          meta: "Semarang, 20 Juli - 20 Agustus 2026 | No. 134/SERT/SMT/VIII/2026",
          img: "assets/sertifikat/sertifikatkp.jpg",
          pdf: "assets/sertifikat/sertifikatkp.pdf",
          alt: "Sertifikat Magang Pengembangan Web"
        }
      ],
    }
    ,{
      title: "Contact Me",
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
