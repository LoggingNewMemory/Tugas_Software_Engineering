// ============================================================
//  Smart Absensi — Main Logic
// ============================================================

// --- KONFIGURASI PENGGAJIAN ---
const WORKING_DAYS     = 22;
const BASE_SALARY      = 5000000;
const OVERTIME_BONUS   = 75000;
const ABSENCE_PENALTY  = 25000;
const LATE_TIME_LIMIT  = 8.00;   // 08:00
const OVERTIME_LIMIT   = 17.00;  // 17:00

// ==========================================
// URL DEFAULT PERMANENT DARI GOOGLE SCRIPT & SHEETS
// ==========================================
const PERMANENT_API_URL = "https://script.google.com/macros/s/AKfycbxuf5kqF6iTMVmv-P13H4yfkWgM_5ye4OitoGXg-SKnLcfjd-o3TzKYvn3F4FxA7Vah/exec";

// PENTING: Ganti link di bawah ini dengan link dari menu "Publikasikan ke web" -> Sematkan (Embed)
const SPREADSHEET_URL = "https://docs.google.com/spreadsheets/d/16QpcLtH7KH0pT1HX406Lq-XsSlKMtvue0KcvtXmLvaE/pubhtml";

// Link untuk tombol "Buka Penuh"
const SPREADSHEET_EDIT_URL = "https://docs.google.com/spreadsheets/d/16QpcLtH7KH0pT1HX406Lq-XsSlKMtvue0KcvtXmLvaE/edit?gid=0#gid=0";

let API_URL = PERMANENT_API_URL;

let isSimulated    = true;
let isSyncing      = false;
let aiChartInstance = null;

let employees      = [];
let attendanceLogs = [];
let lastDataHash   = "";

// ============================================================
// INIT & THEME STATE
// ============================================================
let currentTheme = localStorage.getItem('smartAbsensiTheme') || 'light';

function applyTheme() {
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = document.getElementById('theme-toggle-icon');
    
    if (currentTheme === 'dark') {
        document.documentElement.classList.add('dark');
        if (themeIcon) {
            themeIcon.setAttribute('data-lucide', 'sun');
        }
    } else {
        document.documentElement.classList.remove('dark');
        if (themeIcon) {
            themeIcon.setAttribute('data-lucide', 'moon');
        }
    }
    
    // Update theme toggle button tooltip using translation
    if (themeBtn && typeof t === 'function') {
        themeBtn.title = currentTheme === 'dark' ? t('switchLightMode') : t('switchDarkMode');
    }
    
    lucide.createIcons();
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('smartAbsensiTheme', currentTheme);
    applyTheme();
}

lucide.createIcons();

window.onload = () => {
    document.getElementById('api-url').value = API_URL;

    const iframeUrl = SPREADSHEET_URL.includes("pubhtml")
        ? SPREADSHEET_URL + "?widget=true&headers=false"
        : SPREADSHEET_URL;
    document.getElementById('sheet-iframe').src = iframeUrl;

    setupPullToRefresh();

    // Apply saved theme on load
    applyTheme();

    // Apply saved language on load
    applyTranslations();

    if (API_URL) {
        fetchData();
        setInterval(silentFetchData, 8000);
    } else {
        loadMockData();
    }
};

// ============================================================
// BACKGROUND AUTO REFRESH (POLLING)
// ============================================================
async function silentFetchData() {
    if (!API_URL || !API_URL.startsWith('http') || isSyncing) return;
    try {
        const response = await fetch(API_URL, { method: 'GET', redirect: 'follow' });
        if (!response.ok) return;

        const text = await response.text();
        if (text !== lastDataHash && lastDataHash !== "") {
            const data = JSON.parse(text);
            if (data.attendance && data.employees) {
                attendanceLogs = data.attendance;
                employees      = data.employees;
                renderAll();
                showToast(t('toastLiveUpdate'));

                const iframe = document.getElementById('sheet-iframe');
                iframe.src = iframe.src;
            }
        }
        lastDataHash = text;
    } catch (error) {
        // Ignore silent fetch errors
    }
}

// ============================================================
// PULL TO REFRESH
// ============================================================
function setupPullToRefresh() {
    const scrollArea  = document.getElementById('main-scroll-area');
    const syncPopup   = document.getElementById('sync-popup');
    const syncText    = document.getElementById('sync-text');
    const syncSpinner = document.getElementById('sync-spinner');

    let touchStartY = 0;
    let isPulling   = false;

    scrollArea.addEventListener('touchstart', (e) => {
        if (scrollArea.scrollTop <= 0 && !isSyncing) {
            touchStartY = e.touches[0].clientY;
            isPulling = true;
        }
    }, { passive: true });

    scrollArea.addEventListener('touchmove', (e) => {
        if (!isPulling || isSyncing) return;
        const currentY = e.touches[0].clientY;
        const distance = currentY - touchStartY;

        if (distance > 0 && scrollArea.scrollTop <= 0) {
            if (e.cancelable) e.preventDefault();

            syncPopup.style.transform = `translate(-50%, ${Math.min((distance * 0.4) - 50, 24)}px)`;

            if (distance > 150) {
                if (syncText.innerText !== t('syncLepaskan')) {
                    syncText.innerText = t('syncLepaskan');
                    syncSpinner.setAttribute('data-lucide', 'refresh-cw');
                    syncSpinner.classList.add('animate-spin');
                    lucide.createIcons();
                }
            } else {
                if (syncText.innerText !== t('syncTarik')) {
                    syncText.innerText = t('syncTarik');
                    syncSpinner.setAttribute('data-lucide', 'arrow-down-circle');
                    syncSpinner.classList.remove('animate-spin');
                    lucide.createIcons();
                }
            }
        }
    }, { passive: false });

    scrollArea.addEventListener('touchend', (e) => {
        if (!isPulling || isSyncing) return;
        isPulling = false;
        const distance = e.changedTouches[0].clientY - touchStartY;

        if (distance > 150 && scrollArea.scrollTop <= 0) {
            fetchData();
        } else {
            syncPopup.style.transform = 'translate(-50%, -150%)';
        }
    });
}

// ============================================================
// NAVIGASI
// ============================================================
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('hidden');
}

function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('aside a').forEach(el => {
        el.classList.remove('bg-blue-50', 'border-r-4', 'border-blue-600', 'text-blue-600', 'dark:bg-blue-950/30', 'dark:text-blue-400', 'dark:border-blue-500');
        el.classList.add('text-gray-600', 'dark:text-slate-400');
    });

    document.getElementById(`tab-${tabId}`).classList.add('active');
    const navItem = document.getElementById(`nav-${tabId}`);
    navItem.classList.remove('text-gray-600', 'dark:text-slate-400');
    navItem.classList.add('bg-blue-50', 'border-r-4', 'border-blue-600', 'text-blue-600', 'dark:bg-blue-950/30', 'dark:text-blue-400', 'dark:border-blue-500');

    const titleMap = {
        'dashboard'  : 'titleDashboard',
        'karyawan'   : 'titleKaryawan',
        'pendaftaran': 'titlePendaftaran',
        'penggajian' : 'titlePenggajian',
        'ai'         : 'titleAI',
        'spreadsheet': 'titleSpreadsheet',
        'pengaturan' : 'titlePengaturan'
    };
    document.getElementById('page-title').innerText = t(titleMap[tabId] || 'titleDashboard');

    if (window.innerWidth < 768) {
        const sidebar = document.getElementById('sidebar');
        if (!sidebar.classList.contains('-translate-x-full')) {
            toggleSidebar();
        }
    }
}

// ============================================================
// UI HELPERS
// ============================================================
function openModal(id) {
    const modal   = document.getElementById(id);
    const content = document.getElementById(id + 'Content');
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        content.classList.remove('scale-95');
    }, 10);
}

function closeModal(id) {
    const modal   = document.getElementById(id);
    const content = document.getElementById(id + 'Content');
    modal.classList.add('opacity-0');
    content.classList.add('scale-95');
    setTimeout(() => { modal.classList.add('hidden'); }, 300);
}

function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').innerText = message;

    const icon = document.getElementById('toast-icon');
    if (isError) {
        icon.setAttribute('data-lucide', 'alert-circle');
        icon.classList.replace('text-green-400', 'text-red-400');
    } else {
        icon.setAttribute('data-lucide', 'check-circle-2');
        icon.classList.replace('text-red-400', 'text-green-400');
    }
    lucide.createIcons();

    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => { toast.classList.add('translate-y-20', 'opacity-0'); }, 3500);
}

const formatRupiah = (number) => {
    const locale = currentLang === 'en' ? 'en-US' : 'id-ID';
    return new Intl.NumberFormat(locale, { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
};

function parseTime(timeStr) {
    if (!timeStr || timeStr === "" || timeStr === "-") return 0;
    let timeClean = timeStr.split(' ')[0];
    let parts     = timeClean.split(':');
    let hour      = parseInt(parts[0]);
    let minute    = parseInt(parts[1]) / 60;
    if (timeStr.includes('PM') && hour < 12) hour += 12;
    if (timeStr.includes('AM') && hour === 12) hour = 0;
    return hour + minute;
}

// ============================================================
// FETCH DARI GOOGLE SHEETS (API)
// ============================================================
async function fetchData() {
    if (!API_URL || !API_URL.startsWith('http') || API_URL.includes('...')) {
        showToast(t('toastURLTidakValid'), true);
        loadMockData();
        return;
    }

    if (isSyncing) return;
    isSyncing = true;

    const syncPopup   = document.getElementById('sync-popup');
    const syncText    = document.getElementById('sync-text');
    const syncSpinner = document.getElementById('sync-spinner');

    syncPopup.style.transform = 'translate(-50%, 24px)';
    syncText.innerText = t('syncSedang');
    syncSpinner.setAttribute('data-lucide', 'refresh-cw');
    syncSpinner.className = "w-4 h-4 md:w-5 md:h-5 text-blue-600 animate-spin";
    lucide.createIcons();

    try {
        const response = await fetch(API_URL, { method: 'GET', redirect: 'follow' });
        if (!response.ok) throw new Error("HTTP Status " + response.status);

        const text = await response.text();
        const data = JSON.parse(text);

        if (data.attendance && data.employees) {
            lastDataHash   = text;
            attendanceLogs = data.attendance;
            employees      = data.employees;

            isSimulated = false;
            document.getElementById('status-text').innerText = t('liveConnected');
            document.getElementById('status-indicator').classList.replace('bg-orange-500', 'bg-green-500');

            renderAll();

            const iframe = document.getElementById('sheet-iframe');
            iframe.src = iframe.src;

            syncText.innerText = t('syncSukses');
            syncSpinner.setAttribute('data-lucide', 'check-circle-2');
            syncSpinner.className = "w-4 h-4 md:w-5 md:h-5 text-green-500";
            lucide.createIcons();
        }
    } catch (error) {
        console.error("Fetch error:", error);

        syncText.innerText = t('syncGagal');
        syncSpinner.setAttribute('data-lucide', 'x-circle');
        syncSpinner.className = "w-4 h-4 md:w-5 md:h-5 text-red-500";
        lucide.createIcons();

        loadMockData();
    } finally {
        setTimeout(() => {
            syncPopup.style.transform = 'translate(-50%, -150%)';
            setTimeout(() => { isSyncing = false; }, 300);
        }, 1500);
    }
}

// ============================================================
// SUBMIT PENDAFTARAN KARYAWAN (POST KE GOOGLE)
// ============================================================
function submitRegistration(e) {
    e.preventDefault();

    if (!API_URL || !API_URL.startsWith('http') || API_URL.includes('...')) {
        alert(t('alertURLKosong'));
        switchTab('pengaturan');
        return;
    }

    const nip   = document.getElementById('reg-nip').value.trim().toUpperCase();
    const fname = document.getElementById('reg-fname').value.trim();
    const lname = document.getElementById('reg-lname').value.trim();
    const pos   = document.getElementById('reg-pos').value;

    const btn          = document.getElementById('btn-register');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = `<svg class="animate-spin -ml-1 mr-3 h-4 w-4 md:h-5 md:w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> ${t('btnMemproses')}`;
    btn.disabled = true;

    const payload = {
        command: "register",
        values : `${nip},${fname},${lname},${pos}`
    };

    fetch(API_URL, {
        method : 'POST',
        mode   : 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body   : JSON.stringify(payload)
    }).then(() => {
        showToast(t('toastBerhasil'));
        document.getElementById('regForm').reset();
        btn.innerHTML = `<i data-lucide="save" class="w-4 h-4 md:w-5 md:h-5 mr-2"></i> ${t('btnSimpan')}`;
        btn.disabled  = false;
        lucide.createIcons();
        setTimeout(fetchData, 1500);
    }).catch(() => {
        showToast(t('toastGagalDaftar'), true);
        btn.innerHTML = `<i data-lucide="save" class="w-4 h-4 md:w-5 md:h-5 mr-2"></i> ${t('btnCobaLagi')}`;
        btn.disabled  = false;
        lucide.createIcons();
    });
}

// ============================================================
// RENDER UI
// ============================================================
function renderAll() {
    renderDashboard();
    renderEmployees();
    renderSalary();
    runAIClassification();
}

function renderDashboard() {
    document.getElementById('stat-total-emp').innerText = employees.length;

    let lateCount     = 0;
    let presentToday  = 0;
    let overtimeToday = 0;

    const todayStr = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const tbody    = document.getElementById('recent-logs-body');
    tbody.innerHTML = '';

    [...attendanceLogs].reverse().forEach((log, index) => {
        const tIn  = parseTime(log.timeIn);
        const tOut = parseTime(log.timeOut);

        if (log.date === todayStr || (attendanceLogs.length > 0 && log.date === attendanceLogs[attendanceLogs.length - 1].date)) {
            presentToday++;
            if (tIn > LATE_TIME_LIMIT)   lateCount++;
            if (tOut > OVERTIME_LIMIT)   overtimeToday++;
        }

        if (index < 100) {
            const isLate     = tIn  > LATE_TIME_LIMIT;
            const isOvertime = tOut > OVERTIME_LIMIT;

            let statusTags = "";
            if (isLate)                           statusTags += `<span class="bg-orange-100 text-orange-700 px-2 py-0.5 rounded font-semibold text-[9px] md:text-[10px] uppercase mr-1 whitespace-nowrap">${t('tagTelat')}</span>`;
            if (isOvertime)                       statusTags += `<span class="bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-semibold text-[9px] md:text-[10px] uppercase mr-1 whitespace-nowrap">${t('tagLembur')}</span>`;
            if (!isLate && !isOvertime && log.timeOut) statusTags += `<span class="bg-green-100 text-green-700 px-2 py-0.5 rounded font-semibold text-[9px] md:text-[10px] uppercase whitespace-nowrap">${t('tagNormal')}</span>`;
            if (!log.timeOut)                     statusTags += `<span class="bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-semibold text-[9px] md:text-[10px] uppercase whitespace-nowrap">${t('tagDiKantor')}</span>`;

            tbody.innerHTML += `
                <tr class="hover:bg-blue-50/50 transition-colors">
                    <td class="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-600 whitespace-nowrap">${log.date}</td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-medium ${isLate ? 'text-orange-600' : 'text-gray-700'} whitespace-nowrap">${log.timeIn}</td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm ${isOvertime ? 'text-purple-600 font-bold' : 'text-gray-500'} whitespace-nowrap">${log.timeOut || '-'}</td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-bold text-gray-800 whitespace-nowrap">${log.name || t('kartuTidakValid')}</td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500 whitespace-nowrap">${log.position ? t(log.position) : '-'}</td>
                    <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">${statusTags}</td>
                </tr>
            `;
        }
    });

    document.getElementById('stat-present').innerText  = presentToday;
    document.getElementById('stat-late').innerText     = lateCount;
    document.getElementById('stat-overtime').innerText = overtimeToday;
}

function renderEmployees() {
    const tbody = document.getElementById('employee-table-body');
    tbody.innerHTML = '';
    employees.forEach(emp => {
        const initial = emp.firstName ? emp.firstName.charAt(0) : '?';
        tbody.innerHTML += `
            <tr class="hover:bg-blue-50/50 transition-colors cursor-pointer" onclick="openProfileDetail('${emp.nip}')">
                <td class="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-mono font-bold text-blue-600 whitespace-nowrap">
                    <div class="flex items-center gap-1.5 md:gap-2"><i data-lucide="credit-card" class="w-3 h-3 md:w-4 md:h-4 text-gray-400"></i> ${emp.nip}</div>
                </td>
                <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                    <div class="flex items-center">
                        <div class="w-7 h-7 md:w-9 md:h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-[10px] md:text-sm shadow-sm mr-2.5 md:mr-3 flex-shrink-0">
                            ${initial}
                        </div>
                        <span class="font-medium text-xs md:text-sm text-gray-900">${emp.firstName} ${emp.lastName || ''}</span>
                    </div>
                </td>
                <td class="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500 whitespace-nowrap"><span class="px-2 md:px-2.5 py-0.5 md:py-1 bg-gray-100 rounded-lg text-[10px] md:text-xs font-semibold">${t(emp.position)}</span></td>
                <td class="px-4 md:px-6 py-3 md:py-4 text-center whitespace-nowrap">
                    <button class="bg-white border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-300 px-2.5 md:px-3 py-1 md:py-1.5 rounded-lg text-[10px] md:text-xs font-medium shadow-sm transition-all" onclick="event.stopPropagation(); openProfileDetail('${emp.nip}')">${t('btnSlipGaji')}</button>
                </td>
            </tr>
        `;
    });
    lucide.createIcons();
}

function renderSalary() {
    const tbody = document.getElementById('salary-table-body');
    tbody.innerHTML = '';

    employees.forEach(emp => {
        const logs       = attendanceLogs.filter(l => l.nip === emp.nip);
        let daysPresent  = logs.length;
        let overtimeDays = 0;
        let lateDays     = 0;

        logs.forEach(l => {
            if (parseTime(l.timeOut) > OVERTIME_LIMIT) overtimeDays++;
            if (parseTime(l.timeIn)  > LATE_TIME_LIMIT) lateDays++;
        });

        let daysAbsent = Math.max(0, WORKING_DAYS - daysPresent);
        let bonus      = overtimeDays * OVERTIME_BONUS;
        let penalty    = daysAbsent   * ABSENCE_PENALTY;
        let final      = BASE_SALARY  + bonus - penalty;

        tbody.innerHTML += `
            <tr class="hover:bg-blue-50/50 transition-colors">
                <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                    <div class="font-bold text-xs md:text-sm text-gray-900">${emp.firstName} ${emp.lastName || ''}</div>
                    <div class="text-[9px] md:text-[10px] uppercase font-semibold text-gray-400 mt-0.5">${t(emp.position)}</div>
                </td>
                <td class="px-4 md:px-6 py-3 md:py-4 text-center whitespace-nowrap">
                    <div class="inline-flex flex-col items-center">
                        <span class="font-bold text-xs md:text-sm text-gray-800">${daysPresent} <span class="text-[9px] md:text-xs font-normal text-gray-500">${t('unitHari')}</span></span>
                        ${lateDays > 0 ? `<span class="text-[9px] md:text-[10px] text-orange-500 font-medium">${lateDays}${t('xTelat')}</span>` : ''}
                    </div>
                </td>
                <td class="px-4 md:px-6 py-3 md:py-4 text-center whitespace-nowrap">
                    <div class="inline-flex flex-col items-center">
                        <span class="font-bold text-xs md:text-sm text-purple-700">${overtimeDays} <span class="text-[9px] md:text-xs font-normal text-purple-400">${t('unitKali')}</span></span>
                        <span class="text-[9px] md:text-xs text-green-600 font-medium">+${formatRupiah(bonus)}</span>
                    </div>
                </td>
                <td class="px-4 md:px-6 py-3 md:py-4 text-center whitespace-nowrap">
                    <div class="inline-flex flex-col items-center">
                        <span class="font-bold text-xs md:text-sm text-red-600">${daysAbsent} <span class="text-[9px] md:text-xs font-normal text-red-400">${t('unitHari')}</span></span>
                        <span class="text-[9px] md:text-xs text-red-500 font-medium">-${formatRupiah(penalty)}</span>
                    </div>
                </td>
                <td class="px-4 md:px-6 py-3 md:py-4 text-right font-black text-blue-700 text-sm md:text-lg whitespace-nowrap">
                    ${formatRupiah(final)}
                </td>
                <td class="px-4 md:px-6 py-3 md:py-4 text-center whitespace-nowrap">
                    <button onclick="openProfileDetail('${emp.nip}')" class="text-gray-400 hover:text-blue-600 bg-gray-50 hover:bg-blue-50 p-1.5 md:p-2 rounded-lg transition-colors">
                        <i data-lucide="file-text" class="w-4 h-4"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    lucide.createIcons();
}

// ============================================================
// AI CLASSIFICATION (TABEL + DIAGRAM)
// ============================================================
function runAIClassification() {
    const tbody = document.getElementById('ai-classification-body');
    tbody.innerHTML = '';

    const labelBeresiko      = t('aiBeresiko');
    const labelProduktif     = t('aiSangatProduktif');
    const labelStabil        = t('aiStabil');
    const labelWarning       = t('aiWarning');

    let classCounts = {};
    classCounts[labelBeresiko]  = 0;
    classCounts[labelProduktif] = 0;
    classCounts[labelStabil]    = 0;
    classCounts[labelWarning]   = 0;

    employees.forEach(emp => {
        const logs       = attendanceLogs.filter(l => l.nip === emp.nip);
        let daysPresent  = logs.length;
        let lateDays     = 0;
        let overtimeDays = 0;

        logs.forEach(l => {
            if (parseTime(l.timeIn)  > LATE_TIME_LIMIT) lateDays++;
            if (parseTime(l.timeOut) > OVERTIME_LIMIT)  overtimeDays++;
        });

        let absentDays = Math.max(0, WORKING_DAYS - daysPresent);

        let aiClass       = "";
        let badgeColor    = "";
        let recommendation = "";

        if (absentDays >= 3 || lateDays >= 5) {
            aiClass        = labelBeresiko;
            classCounts[labelBeresiko]++;
            badgeColor     = "bg-red-100 text-red-700 border-red-200";
            recommendation = t('recBeresiko');
        } else if (overtimeDays >= 5 && absentDays === 0) {
            aiClass        = labelProduktif;
            classCounts[labelProduktif]++;
            badgeColor     = "bg-blue-100 text-blue-700 border-blue-200";
            recommendation = t('recSangatProduktif');
        } else if (daysPresent >= WORKING_DAYS - 2 && lateDays <= 2) {
            aiClass        = labelStabil;
            classCounts[labelStabil]++;
            badgeColor     = "bg-green-100 text-green-700 border-green-200";
            recommendation = t('recStabil');
        } else {
            aiClass        = labelWarning;
            classCounts[labelWarning]++;
            badgeColor     = "bg-orange-100 text-orange-700 border-orange-200";
            recommendation = t('recWarning');
        }

        tbody.innerHTML += `
            <tr class="hover:bg-purple-50/30 transition-colors">
                <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                    <div class="font-bold text-xs md:text-sm text-gray-900">${emp.firstName} ${emp.lastName || ''}</div>
                    <div class="text-[9px] md:text-[10px] uppercase font-semibold text-gray-400 mt-0.5">${t('totalHadir')}: ${daysPresent} ${t('unitHari')}</div>
                </td>
                <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                    <span class="px-2.5 md:px-3 py-1 border rounded-full text-[10px] md:text-xs font-bold shadow-sm inline-flex items-center gap-1 ${badgeColor}">
                        <i data-lucide="activity" class="w-3 h-3"></i> ${aiClass}
                    </span>
                </td>
                <td class="px-4 md:px-6 py-3 md:py-4 text-[11px] md:text-sm text-gray-600 leading-relaxed min-w-[200px]">
                    ${recommendation}
                </td>
            </tr>
        `;
    });
    lucide.createIcons();
    updateChart(classCounts);
}

// ============================================================
// CHART.JS — DONUT DIAGRAM
// ============================================================
function updateChart(counts) {
    const ctx = document.getElementById('aiChart').getContext('2d');
    if (aiChartInstance) aiChartInstance.destroy();

    const labels = Object.keys(counts);
    const data   = Object.values(counts);

    aiChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels,
            datasets: [{
                data,
                backgroundColor: ['#fecaca', '#bfdbfe', '#bbf7d0', '#ffedd5'],
                borderColor    : ['#ef4444', '#3b82f6', '#22c55e', '#f97316'],
                borderWidth    : 1
            }]
        },
        options: {
            responsive        : true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels  : { boxWidth: 12, font: { size: 11, family: "'Inter', sans-serif" } }
                }
            },
            cutout: '65%'
        }
    });
}

// ============================================================
// CHATBOT ASSISTANT
// ============================================================
function handleChatKeyPress(event) {
    if (event.key === 'Enter') sendChatMessage();
}

function appendMessage(sender, text) {
    const chatContainer = document.getElementById('chat-messages');
    let msgDiv          = document.createElement('div');

    if (sender === 'user') {
        msgDiv.className = "flex items-start justify-end gap-2 mt-3 chat-bubble";
        msgDiv.innerHTML = `<div class="bg-blue-600 text-white p-2.5 md:p-3 rounded-xl rounded-tr-none max-w-[85%] text-[11px] md:text-sm shadow-sm">${text}</div>`;
    } else {
        msgDiv.className = "flex items-start gap-2 mt-3 chat-bubble";
        msgDiv.innerHTML = `
            <div class="w-6 h-6 md:w-8 md:h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-1">
                <i data-lucide="bot" class="w-3 h-3 md:w-4 md:h-4 text-purple-600"></i>
            </div>
            <div class="bg-white border border-gray-100 text-gray-700 p-2.5 md:p-3 rounded-xl rounded-tl-none max-w-[85%] text-[11px] md:text-sm shadow-sm leading-relaxed">${text}</div>
        `;
    }
    chatContainer.appendChild(msgDiv);
    lucide.createIcons();
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function sendChatMessage() {
    const inputEl = document.getElementById('chat-input');
    let query     = inputEl.value.trim();
    if (!query) return;

    appendMessage('user', query);
    inputEl.value = "";

    setTimeout(() => {
        let botReply = generateBotResponse(query);
        appendMessage('bot', botReply);
    }, 600);
}

function generateBotResponse(query) {
    query = query.toLowerCase();
    let response = "";

    let stats = employees.map(emp => {
        const logs = attendanceLogs.filter(l => l.nip === emp.nip);
        let late = 0, overtime = 0;
        logs.forEach(l => {
            if (parseTime(l.timeIn)  > LATE_TIME_LIMIT) late++;
            if (parseTime(l.timeOut) > OVERTIME_LIMIT)  overtime++;
        });
        let absent = Math.max(0, WORKING_DAYS - logs.length);
        return { name: emp.firstName + ' ' + (emp.lastName || ''), late, overtime, absent, logs: logs.length };
    });

    const kwTelat  = t('kwTelat');
    const kwLembur = t('kwLembur');
    const kwBolos  = t('kwBolos');

    if (kwTelat.some(kw => query.includes(kw))) {
        let lateEmp = stats.filter(s => s.late > 0).sort((a, b) => b.late - a.late);
        if (lateEmp.length > 0) {
            response = t('botTelatHeader');
            lateEmp.slice(0, 3).forEach(s => response += t('botTelat')(s.name, s.late));
        } else {
            response = t('botNoTelat');
        }
    } else if (kwLembur.some(kw => query.includes(kw))) {
        let ovEmp = stats.filter(s => s.overtime > 0).sort((a, b) => b.overtime - a.overtime);
        if (ovEmp.length > 0) {
            response = t('botLemburHeader');
            ovEmp.slice(0, 3).forEach(s => response += t('botLembur')(s.name, s.overtime));
        } else {
            response = t('botNoLembur')();
        }
    } else if (kwBolos.some(kw => query.includes(kw))) {
        let abEmp = stats.filter(s => s.absent > 0).sort((a, b) => b.absent - a.absent);
        if (abEmp.length > 0) {
            response = t('botBolosHeader');
            abEmp.slice(0, 3).forEach(s => response += t('botBolos')(s.name, s.absent));
        } else {
            response = t('botNoBolos');
        }
    } else {
        let found = stats.find(s => query.includes(s.name.toLowerCase().split(' ')[0]));
        if (found) {
            response = t('botLaporan')(found.name, found.logs, found.late, found.overtime, found.absent);
        } else {
            response = t('botTidakMengerti');
        }
    }
    return response;
}

// ============================================================
// MODAL DETAIL PROFIL & SLIP GAJI
// ============================================================
function openProfileDetail(nip) {
    const emp = employees.find(e => e.nip === nip);
    if (!emp) return;

    document.getElementById('prof-avatar').innerText = emp.firstName.charAt(0);
    document.getElementById('prof-name').innerText   = `${emp.firstName} ${emp.lastName || ''}`;
    document.getElementById('prof-pos').innerText    = t(emp.position);
    document.getElementById('prof-nip').innerText    = emp.nip;

    const logs         = attendanceLogs.filter(l => l.nip === nip);
    let daysPresent    = logs.length;
    let overtimeDays   = 0;
    let lateDays       = 0;

    const tbodyHistory = document.getElementById('prof-history-body');
    tbodyHistory.innerHTML = '';

    [...logs].reverse().forEach(l => {
        const tIn  = parseTime(l.timeIn);
        const tOut = parseTime(l.timeOut);
        let isLate     = false;
        let isOvertime = false;

        if (tIn  > LATE_TIME_LIMIT) { lateDays++;     isLate     = true; }
        if (tOut > OVERTIME_LIMIT)  { overtimeDays++; isOvertime = true; }

        let statusBadge = "";
        if (isLate)     statusBadge += `<span class="text-orange-600 font-bold text-[9px] md:text-[10px] uppercase border border-orange-200 px-1 md:px-1.5 rounded mr-1">${t('tagTelat')}</span>`;
        if (isOvertime) statusBadge += `<span class="text-purple-600 font-bold text-[9px] md:text-[10px] uppercase border border-purple-200 px-1 md:px-1.5 rounded">${t('tagLembur')}</span>`;
        if (!isLate && !isOvertime && l.timeOut) statusBadge = `<span class="text-green-600 text-[10px] md:text-xs">${t('tagNormal')}</span>`;

        tbodyHistory.innerHTML += `
            <tr class="hover:bg-gray-50">
                <td class="px-3 md:px-4 py-2 md:py-3 whitespace-nowrap">${l.date}</td>
                <td class="px-3 md:px-4 py-2 md:py-3 ${isLate ? 'text-orange-600 font-semibold' : ''} whitespace-nowrap">${l.timeIn}</td>
                <td class="px-3 md:px-4 py-2 md:py-3 ${isOvertime ? 'text-purple-600 font-semibold' : ''} whitespace-nowrap">${l.timeOut || '-'}</td>
                <td class="px-3 md:px-4 py-2 md:py-3 whitespace-nowrap">${statusBadge || '-'}</td>
            </tr>
        `;
    });

    if (logs.length === 0) {
        tbodyHistory.innerHTML = `<tr><td colspan="4" class="px-4 py-3 text-center text-gray-500 italic">${t('belumAdaRiwayat')}</td></tr>`;
    }

    let daysAbsent = Math.max(0, WORKING_DAYS - daysPresent);
    let bonus      = overtimeDays * OVERTIME_BONUS;
    let penalty    = daysAbsent   * ABSENCE_PENALTY;
    let final      = BASE_SALARY  + bonus - penalty;

    document.getElementById('prof-stat-hadir').innerHTML  = `${daysPresent}  <span class="text-[10px] md:text-sm font-normal">${t('unitHari')}</span>`;
    document.getElementById('prof-stat-bolos').innerHTML  = `${daysAbsent}   <span class="text-[10px] md:text-sm font-normal">${t('unitHari')}</span>`;
    document.getElementById('prof-stat-telat').innerHTML  = `${lateDays}     <span class="text-[10px] md:text-sm font-normal">${t('unitKali')}</span>`;
    document.getElementById('prof-stat-lembur').innerHTML = `${overtimeDays} <span class="text-[10px] md:text-sm font-normal">${t('unitKali')}</span>`;

    document.getElementById('prof-gaji-pokok').innerText     = formatRupiah(BASE_SALARY);
    document.getElementById('prof-gaji-lembur').innerText    = `+ ${formatRupiah(bonus)}`;
    document.getElementById('prof-gaji-potongan').innerText  = `- ${formatRupiah(penalty)}`;
    document.getElementById('prof-gaji-final').innerText     = formatRupiah(final);

    openModal('profileModal');
}

// ============================================================
// DATA SIMULASI OFFLINE (Mock Data)
// ============================================================
function loadMockData() {
    isSimulated = true;
    document.getElementById('status-text').innerText = t('modeSimulasi');
    document.getElementById('status-indicator').classList.replace('bg-green-500', 'bg-orange-500');

    employees = [
        { nip: "12345",  firstName: "Budi",   lastName: "Santoso", position: "Staff"   },
        { nip: "A1B2C3", firstName: "Jeremy", lastName: "Arduino", position: "Teknisi" },
        { nip: "E5F6G7", firstName: "Arden",  lastName: "Tech",    position: "Manager" }
    ];

    const today = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });
    attendanceLogs = [
        { date: "15/04/2026", timeIn: "08:05:00", timeOut: "17:00:00", nip: "12345",  name: "Budi Santoso",   position: "Staff"   },
        { date: "15/04/2026", timeIn: "08:00:00", timeOut: "18:05:00", nip: "A1B2C3", name: "Jeremy Arduino", position: "Teknisi" },
        { date: today,        timeIn: "07:55:00", timeOut: "17:30:00", nip: "12345",  name: "Budi Santoso",   position: "Staff"   },
        { date: today,        timeIn: "08:15:00", timeOut: "16:00:00", nip: "A1B2C3", name: "Jeremy Arduino", position: "Teknisi" },
        { date: today,        timeIn: "07:45:00", timeOut: "",         nip: "E5F6G7", name: "Arden Tech",     position: "Manager" },
        { date: today,        timeIn: "09:15:00", timeOut: "16:00:00", nip: "E5F6G7", name: "Arden Tech",     position: "Manager" },
        { date: "14/04/2026", timeIn: "09:30:00", timeOut: "15:00:00", nip: "E5F6G7", name: "Arden Tech",     position: "Manager" }
    ];
    renderAll();
}
