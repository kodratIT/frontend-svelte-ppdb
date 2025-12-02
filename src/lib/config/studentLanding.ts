// Content configuration for student landing page

export const studentLandingContent = {
    hero: {
        badge: 'Tahun Ajaran 2025/2026',
        headline: 'PPDB Online SMAN 01 Z',
        subheadline:
            'Daftar sekolah impian Anda secara online. Proses mudah, cepat, dan transparan dari rumah.',
        primaryCTA: {
            text: 'Mulai Pendaftaran',
            href: '/auth/register'
        },
        secondaryCTA: {
            text: 'Panduan Pendaftaran',
            href: '#flow'
        },
        stats: [
            { value: '1500+', label: 'Siswa Terdaftar' },
            { value: '95%', label: 'Tingkat Kelulusan' },
            { value: '24/7', label: 'Akses Online' },
            { value: '100%', label: 'Proses Digital' }
        ]
    },

    benefits: [
        {
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
            title: 'Pendaftaran 24/7',
            description: 'Daftar kapan saja, dari mana saja tanpa perlu datang ke sekolah'
        },
        {
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
            title: 'Tracking Real-Time',
            description: 'Pantau status pendaftaran Anda secara real-time setiap saat'
        },
        {
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>`,
            title: 'Pembayaran Digital',
            description: 'Bayar dengan mudah via QRIS, Virtual Account, atau Transfer Bank'
        },
        {
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>`,
            title: 'Upload Dokumen',
            description: 'Upload semua berkas persyaratan secara online, aman dan terenkripsi'
        },
        {
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>`,
            title: 'Notifikasi Otomatis',
            description: 'Dapatkan notifikasi penting via WhatsApp dan Email'
        },
        {
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`,
            title: 'Data Tersimpan Aman',
            description: 'Semua data Anda tersimpan aman dengan enkripsi tingkat tinggi'
        }
    ],

    flow: [
        {
            number: 1,
            title: 'Buat Akun',
            description: 'Daftar dengan email atau nomor HP Anda'
        },
        {
            number: 2,
            title: 'Pilih Jalur Masuk',
            description: 'Zonasi, Prestasi, Afirmasi, atau Perpindahan Tugas Orang Tua'
        },
        {
            number: 3,
            title: 'Isi Formulir',
            description: 'Lengkapi data diri dan data orang tua'
        },
        {
            number: 4,
            title: 'Upload Dokumen',
            description: 'Upload KK, Ijazah, Akta, dan dokumen pendukung'
        },
        {
            number: 5,
            title: 'Bayar Biaya',
            description: 'Bayar biaya pendaftaran secara online'
        },
        {
            number: 6,
            title: 'Tunggu Hasil',
            description: 'Pantau pengumuman seleksi secara real-time'
        }
    ],

    requirements: [
        {
            title: 'Kartu Keluarga (KK)',
            description: 'Scan/foto KK yang masih berlaku'
        },
        {
            title: 'Akta Kelahiran',
            description: 'Scan/foto Akta Kelahiran calon siswa'
        },
        {
            title: 'Ijazah/SKHUN SMP',
            description: 'Scan/foto Ijazah atau SKHUN dari SMP/MTs'
        },
        {
            title: 'Pas Foto',
            description: 'Pas foto terbaru ukuran 3x4 (background merah)'
        },
        {
            title: 'Rapor Semester 1-5',
            description: 'Scan/foto rapor semester 1-5 (untuk jalur akademik/prestasi)'
        },
        {
            title: 'Sertifikat Prestasi',
            description: 'Sertifikat prestasi (jika mendaftar jalur prestasi) - Optional'
        }
    ],

    schedule: [
        {
            phase: 'Pendaftaran Online',
            date: '1 - 30 Juni 2025',
            description: 'Periode pendaftaran dan upload dokumen'
        },
        {
            phase: 'Verifikasi Dokumen',
            date: '1 - 3 Juli 2025',
            description: 'Verifikasi berkas oleh panitia sekolah'
        },
        {
            phase: 'Proses Seleksi',
            date: '4 - 7 Juli 2025',
            description: 'Seleksi berdasarkan jalur masuk'
        },
        {
            phase: 'Pengumuman Hasil',
            date: '10 Juli 2025',
            description: 'Pengumuman hasil seleksi PPDB'
        },
        {
            phase: 'Daftar Ulang',
            date: '11 - 15 Juli 2025',
            description: 'Daftar ulang bagi yang diterima'
        }
    ],

    registrationPaths: [
        {
            path: 'Jalur Zonasi',
            quota: '60%',
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
            description: 'Untuk calon siswa yang berdomisili sesuai dengan zona/radius sekolah',
            requirements: [
                'Kartu Keluarga (KK) sesuai zonasi',
                'Surat Keterangan Domisili',
                'Bukti kepemilikan rumah/kontrak'
            ],
            selectionMethod: 'Berdasarkan jarak tempat tinggal terdekat ke sekolah',
            fee: 'GRATIS'
        },
        {
            path: 'Jalur Prestasi',
            quota: '25%',
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>`,
            description: 'Untuk calon siswa yang memiliki prestasi akademik atau non-akademik',
            requirements: [
                'Rapor Semester 1-5 (rata-rata min. 80)',
                'Sertifikat prestasi tingkat Kabupaten/Kota atau lebih tinggi',
                'Surat keterangan dari sekolah asal'
            ],
            selectionMethod: 'Berdasarkan nilai rapor dan poin prestasi',
            fee: 'Rp 100.000'
        },
        {
            path: 'Jalur Afirmasi',
            quota: '10%',
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`,
            description: 'Untuk calon siswa dari keluarga kurang mampu yang dibuktikan dengan dokumen resmi',
            requirements: [
                'Kartu Indonesia Pintar (KIP) atau',
                'Kartu Keluarga Sejahtera (KKS) atau',
                'Surat Keterangan Tidak Mampu (SKTM) dari Kelurahan'
            ],
            selectionMethod: 'Berdasarkan verifikasi dokumen dan jarak tempat tinggal',
            fee: 'GRATIS'
        },
        {
            path: 'Jalur Perpindahan Tugas Orang Tua',
            quota: '5%',
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>`,
            description: 'Untuk calon siswa yang orang tuanya mengalami perpindahan tugas',
            requirements: [
                'Surat tugas/mutasi dari instansi/perusahaan orang tua',
                'Kartu Keluarga baru sesuai domisili tugas',
                'Surat keterangan dari sekolah asal'
            ],
            selectionMethod: 'Berdasarkan verifikasi dokumen perpindahan tugas',
            fee: 'Rp 100.000'
        }
    ],

    selectionCriteria: {
        zonasi: [
            { criterion: 'Jarak Tempat Tinggal', weight: '70%' },
            { criterion: 'Usia Calon Siswa', weight: '20%' },
            { criterion: 'Waktu Pendaftaran', weight: '10%' }
        ],
        prestasi: [
            { criterion: 'Nilai Rapor (Rata-rata Semester 1-5)', weight: '50%' },
            { criterion: 'Prestasi Akademik', weight: '30%' },
            { criterion: 'Prestasi Non-Akademik (Olahraga/Seni)', weight: '20%' }
        ],
        afirmasi: [
            { criterion: 'Verifikasi Dokumen KIP/KKS/SKTM', weight: '60%' },
            { criterion: 'Jarak Tempat Tinggal', weight: '30%' },
            { criterion: 'Waktu Pendaftaran', weight: '10%' }
        ],
        perpindahan: [
            { criterion: 'Verifikasi Surat Tugas/Mutasi', weight: '70%' },
            { criterion: 'Nilai Rapor', weight: '20%' },
            { criterion: 'Waktu Pendaftaran', weight: '10%' }
        ]
    },

    fees: {
        registration: [
            { item: 'Jalur Zonasi', amount: 'GRATIS', note: 'Tidak dipungut biaya' },
            { item: 'Jalur Afirmasi', amount: 'GRATIS', note: 'Tidak dipungut biaya' },
            { item: 'Jalur Prestasi', amount: 'Rp 100.000', note: 'Biaya administrasi' },
            { item: 'Jalur Perpindahan', amount: 'Rp 100.000', note: 'Biaya administrasi' }
        ],
        school: [
            { item: 'SPP (per bulan)', amount: 'Rp 0', note: 'Sekolah Negeri' },
            {
                item: 'Biaya Pengembangan Sekolah',
                amount: 'Rp 500.000',
                note: 'Sekali bayar saat daftar ulang'
            },
            { item: 'Seragam Sekolah (3 stel)', amount: '±Rp 750.000', note: 'Estimasi' },
            { item: 'Buku Pelajaran', amount: '±Rp 500.000', note: 'Estimasi per tahun' },
            { item: 'Kegiatan OSIS/Ekskul', amount: 'Rp 200.000', note: 'Per tahun (opsional)' }
        ]
    },

    schoolProfile: {
        accreditation: 'A',
        estYear: '1985',
        facilities: [
            {
                name: 'Laboratorium',
                detail: 'Lab Komputer, Fisika, Kimia, Biologi',
                icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`
            },
            {
                name: 'Perpustakaan',
                detail: '10.000+ koleksi buku & e-library',
                icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`
            },
            {
                name: 'Fasilitas Olahraga',
                detail: 'Lapangan basket, voli, futsal',
                icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
            },
            {
                name: 'Kantin & Masjid',
                detail: 'Kantin sehat & masjid berkapasitas 500 jamaah',
                icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`
            }
        ],
        achievements: [
            'Juara 1 Olimpiade Sains Nasional Matematika 2024',
            'Juara 2 Lomba Basket Tingkat Provinsi 2024',
            'Sekolah Adiwiyata Tingkat Nasional',
            'Akreditasi A dari BAN-S/M'
        ],
        teachers: {
            total: 45,
            s1: '80% lulusan S1',
            s2: '20% lulusan S2'
        }
    },

    faq: [
        {
            question: 'Apakah ada biaya pendaftaran?',
            answer:
                'Untuk jalur Zonasi dan Afirmasi GRATIS. Jalur Prestasi dan Perpindahan Tugas Orang Tua dikenakan biaya administrasi sebesar Rp 100.000.'
        },
        {
            question: 'Bagaimana jika saya kesulitan saat pendaftaran online?',
            answer:
                'Anda bisa menghubungi help desk kami via WhatsApp di 087869588263 atau email ke kodratcoc@gmail.com. Tim kami siap membantu Anda.'
        },
        {
            question: 'Apakah saya bisa mendaftar lebih dari 1 sekolah?',
            answer:
                'Ya, Anda bisa mendaftar maksimal 3 sekolah pilihan dalam sistem PPDB online. Urutkan sesuai prioritas Anda.'
        },
        {
            question: 'Kapan pengumuman hasil seleksi?',
            answer: 'Pengumuman hasil seleksi akan diumumkan pada tanggal 10 Juli 2025 pukul 14.00 WIB.'
        },
        {
            question: 'Apa yang harus dilakukan setelah diterima?',
            answer:
                'Setelah diterima, Anda wajib melakukan daftar ulang pada tanggal 11-15 Juli 2025 dengan membawa berkas asli dan mengisi formulir daftar ulang.'
        }
    ]
};
