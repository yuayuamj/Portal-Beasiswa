"use strict";

const scholarshipData = {
  "updatedOn": "2026-12-14",
  "scholarships": [
    {
      "title": "Beasiswa Bina Inspiratif 2026",
      "organization": "Dompet Dhuafa Jawa Barat",
      "category": "Dalam Negeri",
      "opensOn": "2026-11-25",
      "closesOn": "2026-12-15",
      "description": "Bantuan UKT hingga Rp8 juta untuk mahasiswa aktif berstatus yatim di Bandung Raya.",
      "requirements": [
        "Sedang kuliah di jenjang D4 atau S1 semester 1–4, berdomisili di Bandung Raya, dan punya IPK minimal 3,00.",
        "Beragama Islam dan berstatus yatim karena ayah telah meninggal dunia.",
        "Siapkan surat keterangan mahasiswa aktif, KHS, tagihan UKT, dan dokumen lain pada pengumuman.",
        "Bersedia mengikuti pembinaan dan pemantauan program."
      ],
      "website": "https://beasiswa.unisba.ac.id/beasiswa/beasiswa-bina-inspiratif"
    },
    {
      "title": "Beasiswa Riset ETH Zürich 2027",
      "organization": "ETH Zürich · Departemen Ilmu Komputer",
      "category": "Luar Negeri",
      "opensOn": "2026-11-01",
      "closesOn": "2026-12-16",
      "closesAt": "2026-12-16T13:00:00+01:00",
      "description": "Pendanaan riset musim panas di Swiss untuk mahasiswa aktif S1 atau S2, termasuk biaya hidup, perjalanan, dan visa.",
      "requirements": [
        "Terdaftar di program S1 atau S2 ilmu komputer atau bidang terkait.",
        "Telah menyelesaikan dua tahun studi saat program dimulai dan diperkirakan lulus pada 2028 atau setelahnya.",
        "Mampu mengikuti kegiatan riset dalam bahasa Inggris selama Juli dan Agustus 2027.",
        "Siapkan CV dan surat motivasi berbahasa Inggris serta transkrip resmi sesuai panduan."
      ],
      "website": "https://inf.ethz.ch/studies/summer-research-fellowship/how-to-apply.html",
      "source": "https://inf.ethz.ch/studies/summer-research-fellowship.html"
    },
    {
      "title": "Beasiswa Riset UTRIP 2027",
      "organization": "The University of Tokyo · School of Science",
      "category": "Luar Negeri",
      "opensOn": "2026-11-12",
      "closesAt": "2026-12-25T17:00:00+09:00",
      "description": "Program riset musim panas di Jepang dengan bantuan biaya bagi mahasiswa S1 bidang sains alam atau bidang terkait.",
      "requirements": [
        "Terdaftar di program S1 atau tingkat setara di universitas di luar Jepang.",
        "Telah menyelesaikan sedikitnya satu tahun kuliah saat mendaftar dan masih memiliki masa studi setelah program berakhir.",
        "Siapkan transkrip, pernyataan motivasi, dan rekomendasi sesuai panduan."
      ],
      "website": "https://www.s.u-tokyo.ac.jp/en/utrip/apply-now/index.html",
      "source": "https://www.s.u-tokyo.ac.jp/en/utrip/financial-support/"
    },
    {
      "title": "Vienna BioCenter Summer School 2027",
      "organization": "Vienna BioCenter",
      "category": "Luar Negeri",
      "opensOn": "2026-11-17",
      "closesAt": "2027-01-11T23:00:00+01:00",
      "description": "Program riset berpendanaan di Austria untuk mahasiswa bidang ilmu hayat, dengan uang saku dan akomodasi.",
      "requirements": [
        "Mahasiswa S1 atau S2 tahap awal yang masih kuliah saat program dimulai.",
        "Telah menyelesaikan sedikitnya dua tahun studi universitas sebelum akhir Juni 2027.",
        "Penuhi ketentuan pengalaman riset dan kemampuan bahasa Inggris pada panduan.",
        "Bersedia mengikuti seluruh program pada 1 Juli hingga 31 Agustus 2027."
      ],
      "website": "https://training.vbc.ac.at/how-to-apply/",
      "source": "https://training.vbc.ac.at/summer-school/"
    },
    {
      "title": "Max Planck Astronomy Summer Internship 2027",
      "organization": "Max Planck Institute for Astronomy",
      "category": "Luar Negeri",
      "opensOn": "2026-12-04",
      "closesAt": "2027-01-14T11:59:00+01:00",
      "description": "Magang riset astronomi berpendanaan di Heidelberg, Jerman, untuk mahasiswa S1 dan S2.",
      "requirements": [
        "Untuk pelamar S1 dari luar Uni Eropa, selesaikan minimal empat semester sebelum magang dan tetap terdaftar sampai program selesai.",
        "Pilih proyek sesuai minat dan latar akademik.",
        "Siapkan transkrip, pernyataan minat riset, dan surat rekomendasi sesuai pengumuman."
      ],
      "website": "https://www.mpia.de/en/careers/internships/summer"
    },
    {
      "title": "CERN Summer Student Programme 2027",
      "organization": "CERN",
      "category": "Luar Negeri",
      "closesAt": "2027-01-21T23:59:00+01:00",
      "description": "Program musim panas berpendanaan di Jenewa untuk mahasiswa aktif bidang fisika, teknik, atau komputasi.",
      "requirements": [
        "Sedang menempuh S1 atau S2 dan telah menyelesaikan minimal enam semester kuliah penuh waktu saat program dimulai.",
        "Tetap terdaftar sebagai mahasiswa penuh waktu selama program dan mampu berkomunikasi dalam bahasa Inggris.",
        "Belum pernah mengikuti program musim panas CERN dan tidak pernah bekerja di CERN lebih dari tiga bulan."
      ],
      "website": "https://careers.cern/jobs/cern-summer-student-programme-2026-member-and-non-member-state/"
    },
    {
      "title": "Kyoto University Amgen Scholars 2027",
      "organization": "Kyoto University · Amgen Foundation",
      "category": "Luar Negeri",
      "opensOn": "2026-11-01",
      "closesAt": "2027-02-01T15:00:00+09:00",
      "description": "Beasiswa riset musim panas di Jepang yang mencakup tunjangan, perjalanan, dan akomodasi.",
      "requirements": [
        "Mahasiswa S1 bidang terkait sains di perguruan tinggi di Asia.",
        "Penuhi ketentuan masa studi, bahasa, dan dokumen rekomendasi pada panduan.",
        "Bersedia mengikuti program pada 4 Juni hingga 5 Agustus 2027."
      ],
      "website": "https://www.kyoto-u.ac.jp/en/news/2026-11-02"
    },
    {
      "title": "KAUST Visiting Student Research Program",
      "organization": "King Abdullah University of Science and Technology",
      "category": "Luar Negeri",
      "rolling": true,
      "description": "Program riset STEM berpendanaan di Arab Saudi untuk mahasiswa aktif, dengan uang saku, tempat tinggal, dan tiket pulang-pergi.",
      "requirements": [
        "Mahasiswa S1 tahun ketiga atau keempat, atau mahasiswa S2, di bidang STEM.",
        "IPK minimal 3,50 dari skala 4,00 atau setara.",
        "Pilih proyek riset dan siapkan transkrip, CV, serta dokumen pendukung sesuai panduan."
      ],
      "website": "https://admissions.kaust.edu.sa/study/internships",
      "source": "https://ipomedia.kaust.edu.sa/VSRP/191202_VSRP%20Digital%20Brochure.pdf"
    }
  ]
};
