// ============================================================
//  Smart Absensi — Internationalization (i18n)
//  Supported languages: 'id' (Indonesian), 'en' (English)
// ============================================================

const TRANSLATIONS = {
    id: {
        // Sidebar
        appName: "Smart<span class='text-blue-600'>Absensi</span>",
        menuUtama: "Menu Utama",
        navDashboard: "Dashboard",
        navKaryawan: "Database Karyawan",
        navPendaftaran: "Form Pendaftaran",
        navPenggajian: "Laporan Penggajian",
        navAI: "AI Classification",
        navSpreadsheet: "Live Spreadsheet",
        sistem: "Sistem",
        navPengaturan: "Integrasi Google",
        modeSimulasi: "Mode Simulasi Offline",
        liveConnected: "Live Connected",

        // Header
        autoRefreshAktif: "Auto-Refresh Aktif",
        live: "Live",
        titleDashboard: "Overview Dashboard",
        titleKaryawan: "Database Karyawan",
        titlePendaftaran: "Pendaftaran Kartu Baru",
        titlePenggajian: "Laporan Penggajian",
        titleAI: "AI Database Classification",
        titleSpreadsheet: "Live Database (Sheets)",
        titlePengaturan: "Pengaturan Koneksi",

        // Dashboard stats
        totalKaryawan: "Total Karyawan",
        hadirHariIni: "Hadir Hari Ini",
        terlambat: "Terlambat",
        lembur: "Lembur",
        logAbsensiTerbaru: "Log Absensi Terbaru",
        colTanggal: "Tanggal",
        colJamMasuk: "Jam Masuk",
        colJamKeluar: "Jam Keluar",
        colNamaKaryawan: "Nama Karyawan",
        colJabatan: "Jabatan",
        colCatatan: "Catatan",

        // Status tags
        tagTelat: "Telat",
        tagLembur: "Lembur",
        tagNormal: "Normal",
        tagDiKantor: "Di Kantor",

        // Employee DB tab
        daftarPemegangKartu: "Daftar Pemegang Kartu",
        btnBaru: "Baru",
        colUIDKartu: "UID Kartu",
        colKaryawan: "Karyawan",
        colAksi: "Aksi",
        btnSlipGaji: "Slip Gaji",

        // Registration form
        registrasiKartuBaru: "Registrasi Kartu Baru",
        subtitleRegistrasi: "Daftarkan Karyawan dan ID Kartu RFID ke Database",
        infoRFID: "Saat menempelkan kartu baru ke alat, alat akan berbunyi panjang dan LCD menampilkan ID Kartu (UID). <b>Masukkan UID tersebut ke form ini.</b>",
        labelUID: "UID Kartu RFID",
        placeholderUID: "Contoh: A1B2C3D4",
        labelNamaDepan: "Nama Depan",
        placeholderNamaDepan: "Budi",
        labelNamaBelakang: "Nama Belakang",
        placeholderNamaBelakang: "Santoso",
        labelJabatan: "Jabatan",
        pilihanJabatan: "Pilih Jabatan...",
        btnSimpan: "Simpan ke Database",
        btnMemproses: "Memproses...",
        btnCobaLagi: "Coba Lagi",

        // Payroll tab
        aturanPenggajian: "Aturan Penggajian (22 Hari Kerja):",
        gajiPokok: "Gaji Pokok",
        bonusLembur: "Bonus Lembur",
        potonganBolos: "Potongan Bolos",
        perHari: "/hari",
        kalkulasiGaji: "Kalkulasi Gaji Akhir (Otomatis)",
        colKehadiran: "Kehadiran",
        colLembur: "Lembur",
        colPotongan: "Potongan",
        colEstimasiGaji: "Estimasi Gaji Bersih",
        colSlip: "Slip",
        unitHari: "hari",
        unitKali: "kali",
        xTelat: "x Telat",

        // AI tab
        aiTitle: "AI Analytics & Assistant",
        aiSubtitle: "Visualisasi pola kehadiran dan tanyakan laporan telat/lembur langsung pada Bot.",
        distribusiKinerja: "Distribusi Kinerja Karyawan",
        hrAssistantBot: "HR Assistant Bot",
        hrOnline: "Online & Siap Membantu",
        chatWelcome: "Halo Admin! Saya dapat merangkum data database otomatis. Coba ketik: <br><b class='text-purple-600'>\"siapa yang sering telat?\"</b> atau <b class='text-purple-600'>\"rekor lembur\"</b>.",
        chatPlaceholder: "Tanya sesuatu...",
        tabelKlasifikasi: "Tabel Rincian Klasifikasi",
        colKlasifikasiAI: "Klasifikasi (AI)",
        colRekomendasi: "Rekomendasi Sistem",

        // AI Classification labels
        aiBeresiko: "Beresiko",
        aiSangatProduktif: "Sangat Produktif",
        aiStabil: "Stabil",
        aiWarning: "Warning",
        recBeresiko: "Butuh pemanggilan HRD. Absensi buruk.",
        recSangatProduktif: "Kandidat teladan. Beri insentif.",
        recStabil: "Kinerja baik dan konsisten sesuai standar.",
        recWarning: "Kinerja rata-rata, monitor pola indisipliner.",
        totalHadir: "Total Hadir",

        // Spreadsheet tab
        googleSheetsLive: "Google Sheets (Live View)",
        memantauData: "Memantau langsung data mentah dari Spreadsheet.",
        btnBukaPenuh: "Buka Penuh",
        warningSpreadsheet: "Jika tabel tidak muncul: Buka Spreadsheet Anda > Klik <b>File</b> > <b>Bagikan</b> > <b>Publikasikan ke web</b> > Pilih <b>Sematkan</b>. Salin linknya ke variabel SPREADSHEET_URL.",

        // Settings tab
        koneksiDatabase: "Koneksi Database (Google)",
        subtitleKoneksi: "Hubungkan UI web ini dengan API Apps Script Anda.",
        infoURLScript: "URL harus berawalan <strong>https://script.google.com/...</strong><br/>Sistem web ini sudah <strong>TERKUNCI PERMANEN</strong> dengan URL Script Anda.",
        labelURLWebApp: "URL Google Web App",
        btnSinkronisasi: "Sinkronisasi Sekarang",

        // Modal
        modalNamaKaryawan: "Nama Karyawan",
        modalJabatan: "Jabatan",
        hadir: "Hadir",
        bolos: "Bolos",
        telat: "Telat",
        rincianSlipGaji: "Rincian Slip Gaji",
        potonganAlpa: "Potongan Alpa",
        takeHomePay: "Take Home Pay",
        riwayatLog: "Riwayat Log Absensi",
        colMasuk: "Masuk",
        colPulang: "Pulang",
        belumAdaRiwayat: "Belum ada riwayat absen",
        kartuTidakValid: "Kartu Tidak Valid",

        // Sync popup & toasts
        syncTarik: "Tarik ke bawah...",
        syncLepaskan: "Lepaskan untuk sinkron",
        syncSedang: "Mensinkronisasi...",
        syncSukses: "Sinkronisasi Sukses!",
        syncGagal: "Gagal Sinkronisasi!",
        toastLiveUpdate: "Live Update: Data absen baru masuk!",
        toastBerhasil: "Berhasil! Kartu sudah masuk ke Database.",
        toastGagalDaftar: "Gagal mendaftarkan. Cek koneksi Anda.",
        toastURLTidakValid: "URL API tidak valid! Pastikan Anda memasukkan URL asli yang valid.",
        alertURLKosong: "Anda harus memasukkan URL API Google Script yang valid di menu Pengaturan terlebih dahulu!",

        // Bot responses
        botTelat: (name, count) => `- <span class="text-orange-600 font-semibold">${name}</span>: ${count} kali<br>`,
        botTelatHeader: "Berdasarkan database, ini adalah karyawan yang pernah <b>terlambat</b>:<br>",
        botNoTelat: "Hebat! Tidak ada karyawan yang pernah terlambat sejauh ini.",
        botLemburHeader: "Berikut adalah karyawan dengan rekor <b>lembur</b> terbanyak:<br>",
        botLembur: (name, count) => `- <span class="text-purple-600 font-semibold">${name}</span>: ${count} kali<br>`,
        botNoLembur: () => `Belum ada catatan lembur yang melebihi jam ${OVERTIME_LIMIT}:00.`,
        botBolosHeader: "Karyawan yang memiliki catatan <b>tidak hadir (bolos)</b>:<br>",
        botBolos: (name, count) => `- <span class="text-red-600 font-semibold">${name}</span>: ${count} hari<br>`,
        botNoBolos: "Sempurna! Semua karyawan rajin masuk setiap hari kerja.",
        botLaporan: (name, logs, late, ot, absent) =>
            `Laporan AI untuk <b>${name}</b>:<br>• Kehadiran: ${logs} Hari<br>• Telat: ${late} Kali<br>• Lembur: ${ot} Kali<br>• Bolos: ${absent} Hari`,
        botTidakMengerti: "Maaf, saya kurang mengerti. Coba tanyakan spesifik seperti: <br><i>'Siapa yang sering telat?'</i> <br><i>'Tampilkan rekor lembur'</i> <br>Atau sebutkan nama depan karyawan (Misal: <i>'Cek Budi'</i>).",

        // Bot keywords (for matching user input)
        kwTelat: ["telat", "terlambat"],
        kwLembur: ["lembur", "overtime"],
        kwBolos: ["bolos", "alpa", "absen"],

        // Positions
        Staff: "Staff",
        Teknisi: "Teknisi",
        Admin: "Admin",
        Manager: "Manager",

        // Dark Mode
        switchLightMode: "Ganti ke Mode Terang",
        switchDarkMode: "Ganti ke Mode Gelap",
    },

    en: {
        // Sidebar
        appName: "Smart<span class='text-blue-600'>Attendance</span>",
        menuUtama: "Main Menu",
        navDashboard: "Dashboard",
        navKaryawan: "Employee Database",
        navPendaftaran: "Registration Form",
        navPenggajian: "Payroll Report",
        navAI: "AI Classification",
        navSpreadsheet: "Live Spreadsheet",
        sistem: "System",
        navPengaturan: "Google Integration",
        modeSimulasi: "Offline Simulation Mode",
        liveConnected: "Live Connected",

        // Header
        autoRefreshAktif: "Auto-Refresh Active",
        live: "Live",
        titleDashboard: "Dashboard Overview",
        titleKaryawan: "Employee Database",
        titlePendaftaran: "New Card Registration",
        titlePenggajian: "Payroll Report",
        titleAI: "AI Database Classification",
        titleSpreadsheet: "Live Database (Sheets)",
        titlePengaturan: "Connection Settings",

        // Dashboard stats
        totalKaryawan: "Total Employees",
        hadirHariIni: "Present Today",
        terlambat: "Late",
        lembur: "Overtime",
        logAbsensiTerbaru: "Recent Attendance Log",
        colTanggal: "Date",
        colJamMasuk: "Clock In",
        colJamKeluar: "Clock Out",
        colNamaKaryawan: "Employee Name",
        colJabatan: "Position",
        colCatatan: "Note",

        // Status tags
        tagTelat: "Late",
        tagLembur: "Overtime",
        tagNormal: "Normal",
        tagDiKantor: "In Office",

        // Employee DB tab
        daftarPemegangKartu: "Card Holders List",
        btnBaru: "New",
        colUIDKartu: "Card UID",
        colKaryawan: "Employee",
        colAksi: "Action",
        btnSlipGaji: "Pay Slip",

        // Registration form
        registrasiKartuBaru: "New Card Registration",
        subtitleRegistrasi: "Register Employee and RFID Card ID to Database",
        infoRFID: "When tapping a new card on the device, it will beep and the LCD will display the Card ID (UID). <b>Enter that UID into this form.</b>",
        labelUID: "RFID Card UID",
        placeholderUID: "Example: A1B2C3D4",
        labelNamaDepan: "First Name",
        placeholderNamaDepan: "John",
        labelNamaBelakang: "Last Name",
        placeholderNamaBelakang: "Doe",
        labelJabatan: "Position",
        pilihanJabatan: "Select Position...",
        btnSimpan: "Save to Database",
        btnMemproses: "Processing...",
        btnCobaLagi: "Try Again",

        // Payroll tab
        aturanPenggajian: "Payroll Rules (22 Working Days):",
        gajiPokok: "Base Salary",
        bonusLembur: "Overtime Bonus",
        potonganBolos: "Absence Deduction",
        perHari: "/day",
        kalkulasiGaji: "Final Salary Calculation (Automatic)",
        colKehadiran: "Attendance",
        colLembur: "Overtime",
        colPotongan: "Deduction",
        colEstimasiGaji: "Estimated Net Salary",
        colSlip: "Slip",
        unitHari: "days",
        unitKali: "times",
        xTelat: "x Late",

        // AI tab
        aiTitle: "AI Analytics & Assistant",
        aiSubtitle: "Visualize attendance patterns and ask the Bot for late/overtime reports.",
        distribusiKinerja: "Employee Performance Distribution",
        hrAssistantBot: "HR Assistant Bot",
        hrOnline: "Online & Ready to Help",
        chatWelcome: "Hello Admin! I can summarize database data automatically. Try typing: <br><b class='text-purple-600'>\"who is often late?\"</b> or <b class='text-purple-600'>\"overtime records\"</b>.",
        chatPlaceholder: "Ask something...",
        tabelKlasifikasi: "Classification Detail Table",
        colKlasifikasiAI: "Classification (AI)",
        colRekomendasi: "System Recommendation",

        // AI Classification labels
        aiBeresiko: "At Risk",
        aiSangatProduktif: "Highly Productive",
        aiStabil: "Stable",
        aiWarning: "Warning",
        recBeresiko: "Requires HR intervention. Poor attendance.",
        recSangatProduktif: "Top candidate. Provide incentives.",
        recStabil: "Good and consistent performance up to standard.",
        recWarning: "Average performance, monitor undisciplined patterns.",
        totalHadir: "Total Present",

        // Spreadsheet tab
        googleSheetsLive: "Google Sheets (Live View)",
        memantauData: "Monitoring raw data directly from the Spreadsheet.",
        btnBukaPenuh: "Open Full",
        warningSpreadsheet: "If the table doesn't appear: Open your Spreadsheet > Click <b>File</b> > <b>Share</b> > <b>Publish to web</b> > Select <b>Embed</b>. Copy the link to the SPREADSHEET_URL variable.",

        // Settings tab
        koneksiDatabase: "Database Connection (Google)",
        subtitleKoneksi: "Connect this web UI to your Apps Script API.",
        infoURLScript: "URL must start with <strong>https://script.google.com/...</strong><br/>This web system is already <strong>PERMANENTLY LOCKED</strong> to your Script URL.",
        labelURLWebApp: "Google Web App URL",
        btnSinkronisasi: "Sync Now",

        // Modal
        modalNamaKaryawan: "Employee Name",
        modalJabatan: "Position",
        hadir: "Present",
        bolos: "Absent",
        telat: "Late",
        rincianSlipGaji: "Pay Slip Details",
        potonganAlpa: "Absence Deduction",
        takeHomePay: "Take Home Pay",
        riwayatLog: "Attendance Log History",
        colMasuk: "Clock In",
        colPulang: "Clock Out",
        belumAdaRiwayat: "No attendance history yet",
        kartuTidakValid: "Invalid Card",

        // Sync popup & toasts
        syncTarik: "Pull down...",
        syncLepaskan: "Release to sync",
        syncSedang: "Syncing...",
        syncSukses: "Sync Successful!",
        syncGagal: "Sync Failed!",
        toastLiveUpdate: "Live Update: New attendance data received!",
        toastBerhasil: "Success! Card has been saved to the Database.",
        toastGagalDaftar: "Registration failed. Check your connection.",
        toastURLTidakValid: "Invalid API URL! Please enter a valid real URL.",
        alertURLKosong: "You must enter a valid Google Script API URL in the Settings menu first!",

        // Bot responses
        botTelat: (name, count) => `- <span class="text-orange-600 font-semibold">${name}</span>: ${count} times<br>`,
        botTelatHeader: "Based on the database, these employees have been <b>late</b>:<br>",
        botNoTelat: "Great! No employees have ever been late so far.",
        botLemburHeader: "Here are employees with the most <b>overtime</b> records:<br>",
        botLembur: (name, count) => `- <span class="text-purple-600 font-semibold">${name}</span>: ${count} times<br>`,
        botNoLembur: () => `No overtime records exceeding ${OVERTIME_LIMIT}:00 yet.`,
        botBolosHeader: "Employees with <b>absence (no-show)</b> records:<br>",
        botBolos: (name, count) => `- <span class="text-red-600 font-semibold">${name}</span>: ${count} days<br>`,
        botNoBolos: "Perfect! All employees diligently come in every working day.",
        botLaporan: (name, logs, late, ot, absent) =>
            `AI Report for <b>${name}</b>:<br>• Attendance: ${logs} Days<br>• Late: ${late} Times<br>• Overtime: ${ot} Times<br>• Absent: ${absent} Days`,
        botTidakMengerti: "Sorry, I didn't quite understand. Try asking specifically like: <br><i>'Who is often late?'</i> <br><i>'Show overtime records'</i> <br>Or mention an employee's first name (e.g. <i>'Check John'</i>).",

        // Bot keywords (for matching user input)
        kwTelat: ["late", "tardy", "terlambat"],
        kwLembur: ["overtime", "lembur"],
        kwBolos: ["absent", "absence", "absen", "skip"],

        // Positions
        Staff: "Staff",
        Teknisi: "Technician",
        Admin: "Admin",
        Manager: "Manager",

        // Dark Mode
        switchLightMode: "Switch to Light Mode",
        switchDarkMode: "Switch to Dark Mode",
    }
};

// ============================================================
// Language state & core helpers
// ============================================================
let currentLang = localStorage.getItem('smartAbsensiLang') || 'en';

function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key] !== undefined)
        ? TRANSLATIONS[currentLang][key]
        : (TRANSLATIONS['id'][key] || key);
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('smartAbsensiLang', lang);
    applyTranslations();
}

function toggleLanguage() {
    setLanguage(currentLang === 'id' ? 'en' : 'id');
}

// ============================================================
// Apply all static translations to the DOM
// ============================================================
function applyTranslations() {
    // Update <html lang> attribute
    document.documentElement.lang = currentLang;

    // Language toggle button label
    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
        langBtn.innerHTML = currentLang === 'id'
            ? `<span class="fi fi-gb"></span> EN`
            : `<span class="fi fi-id"></span> ID`;
        langBtn.title = currentLang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia';
    }

    // Update theme toggle button title
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        themeBtn.title = (typeof currentTheme !== 'undefined' && currentTheme === 'dark')
            ? t('switchLightMode')
            : t('switchDarkMode');
    }

    // Helper: set innerText safely
    const setText = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.innerText = t(key);
    };

    // Helper: set innerHTML safely
    const setHTML = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = t(key);
    };

    // Sidebar
    const appNameEl = document.getElementById('app-name');
    if (appNameEl) appNameEl.innerHTML = t('appName');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = t(key);
        if (el.hasAttribute('data-i18n-html')) {
            el.innerHTML = val;
        } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            if (el.hasAttribute('placeholder')) el.placeholder = val;
        } else {
            el.innerText = val;
        }
    });

    // Update current page title
    const tabTitleMap = {
        dashboard:   'titleDashboard',
        karyawan:    'titleKaryawan',
        pendaftaran: 'titlePendaftaran',
        penggajian:  'titlePenggajian',
        ai:          'titleAI',
        spreadsheet: 'titleSpreadsheet',
        pengaturan:  'titlePengaturan',
    };
    const activeTab = document.querySelector('.tab-content.active');
    if (activeTab) {
        const tabId = activeTab.id.replace('tab-', '');
        const titleEl = document.getElementById('page-title');
        if (titleEl && tabTitleMap[tabId]) titleEl.innerText = t(tabTitleMap[tabId]);
    }

    // Render dynamic payroll rules formatted in currency
    if (typeof formatRupiah === 'function') {
        const baseEl = document.getElementById('rule-base-salary');
        if (baseEl) baseEl.innerText = formatRupiah(BASE_SALARY);
        
        const otEl = document.getElementById('rule-overtime-bonus');
        if (otEl) otEl.innerText = `+ ${formatRupiah(OVERTIME_BONUS)}`;
        
        const abEl = document.getElementById('rule-absence-penalty');
        if (abEl) abEl.innerText = `- ${formatRupiah(ABSENCE_PENALTY)}`;
    }

    // Re-render dynamic content so it picks up the new language
    if (typeof renderAll === 'function') renderAll();
}
