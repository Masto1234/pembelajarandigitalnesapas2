// ===== DATA KONSTAN (MOCK DATA) =====
        
// Daftar Mata Pelajaran
const subjects = [
    { id: 'agama', name: 'Pendidikan Agama', icon: '🙏' },
    { id: 'pancasila', name: 'Pendidikan Pancasila', icon: '🛡️' },
    { id: 'b_indonesia', name: 'Bahasa Indonesia', icon: '🇮🇩' },
    { id: 'matematika', name: 'Matematika', icon: '🧮' },
    { id: 'b_inggris', name: 'Bahasa Inggris', icon: '🇬🇧' },
    { id: 'ipa', name: 'IPA', icon: '🔬' },
    { id: 'ips', name: 'IPS', icon: '🌍' },
    { id: 'pjok', name: 'PJOK', icon: '🤸' },
    { id: 'seni_rupa', name: 'Seni Rupa', icon: '🎨' },
    { id: 'seni_musik', name: 'Seni Musik', icon: '🎵' },
    { id: 'informatika', name: 'Informatika', icon: '💻' },
    { id: 'b_indramayu', name: 'Bahasa Indramayu', icon: '🏖️' },
    { id: 'bk', name: 'BK', icon: '🤝' }
];
        
// Mock Data untuk Bab (Contoh)
const chapterData = {
    'matematika': [
        { id: 'mtk_bab1', name: 'Bentuk Aljabar' },
        { id: 'mtk_bab2', name: 'Persamaan dan Pertidaksamaan Linear' },
        { id: 'mtk_bab3', name: 'Teorema Pythagoras' },
        { id: 'mtk_bab4', name: 'Lingkaran' },
    ],
    'ipa': [
        { id: 'ipa_bab1', name: 'Sistem Gerak pada Manusia' },
        { id: 'ipa_bab2', name: 'Sistem Pencernaan Makanan' },
        { id: 'ipa_bab3', name: 'Zat Aditif dan Adiktif' },
    ],
    'b_indonesia': [
        { id: 'bi_bab1', name: 'Teks Berita' },
        { id: 'bi_bab2', name: 'Iklan, Slogan, dan Poster' },
    ],
    // Tambahkan data lain sebagai placeholder
    'pancasila': [{ id: 'pp_bab1', name: 'Implementasi Pancasila' }],
    'agama': [{ id: 'ag_bab1', name: 'Kitab-kitab Allah' }],
    'b_inggris': [{ id: 'en_bab1', name: 'Introduction' }],
    'ips': [{ id: 'ips_bab1', name: 'Interaksi Antarruang' }],
    'pjok': [{ id: 'pjok_bab1', name: 'Sepak Bola' }],
    'seni_rupa': [{ id: 'sr_bab1', name: 'Menggambar Model' }],
    'seni_musik': [{ id: 'sm_bab1', name: 'Unsur-unsur Musik' }],
    'informatika': [{ id: 'inf_bab1', name: 'Dasar Algoritma' }],
    'b_indramayu': [{ id: 'bi_bab1', name: 'Paguneman' }],
    'bk': [{ id: 'bk_bab1', name: 'Mengenal Diri Sendiri' }],
};

// Variabel state global
let currentPage = 'matapelajaran';
let currentSubject = { id: '', name: '' };
let chatHistory = [];

// ===== FUNGSI NAVIGASI HALAMAN =====

// Fungsi untuk menampilkan halaman
function showPage(pageId) {
    // Sembunyikan semua halaman
    document.querySelectorAll('.page-content').forEach(page => {
        page.classList.add('hidden');
    });
    // Tampilkan halaman yang diminta
    const activePage = document.getElementById(`page-${pageId}`);
    if (activePage) {
        activePage.classList.remove('hidden');
        activePage.classList.add('page-content'); // Menambahkan kelas animasi
    }
    
    // Update status aktif di navigasi desktop
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('border-primary', 'text-gray-900');
        link.classList.add('border-transparent', 'text-gray-500', 'hover:border-gray-300', 'hover:text-gray-700');
        
        if (link.dataset.page === pageId) {
            link.classList.add('border-primary', 'text-gray-900');
            link.classList.remove('border-transparent', 'text-gray-500');
        }
    });
    
    // Update status aktif di navigasi mobile
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.classList.remove('bg-primary-50', 'border-primary', 'text-primary');
        link.classList.add('border-transparent', 'text-gray-500', 'hover:bg-gray-50', 'hover:border-gray-300', 'hover:text-gray-700');
        
        if (link.dataset.page === pageId) {
            link.classList.add('bg-primary-50', 'border-primary', 'text-primary');
            link.classList.remove('border-transparent', 'text-gray-500');
        }
    });
    
    // Tutup menu mobile setelah klik
    document.getElementById('mobile-menu').classList.add('hidden');
    document.querySelector('#mobile-menu-button svg.block').classList.remove('hidden');
    document.querySelector('#mobile-menu-button svg.hidden').classList.add('hidden');

    currentPage = pageId;
    window.scrollTo(0, 0); // Scroll ke atas
}
    
// Fungsi untuk menampilkan detail mata pelajaran (daftar bab)
function showSubjectDetail(subjectId, subjectName) {
    currentSubject = { id: subjectId, name: subjectName };
    showPage('subject-detail');
    document.getElementById('subject-title').textContent = subjectName;
    
    const chapters = chapterData[subjectId] || [];
    const chapterList = document.getElementById('chapter-list');
    chapterList.innerHTML = ''; // Kosongkan daftar
    
    if (chapters.length > 0) {
        chapters.forEach(chapter => {
            const chapterCard = document.createElement('div');
            chapterCard.className = 'bg-white p-5 rounded-lg shadow hover:shadow-lg transition cursor-pointer flex justify-between items-center';
            chapterCard.innerHTML = `
                <div>
                    <h3 class="text-lg font-semibold text-gray-800">${chapter.name}</h3>
                    <span class="text-sm text-gray-500">${subjectName}</span>
                </div>
                <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            `;
            chapterCard.onclick = () => showChapterDetail(chapter.id, chapter.name);
            chapterList.appendChild(chapterCard);
        });
    } else {
        chapterList.innerHTML = '<p class="text-gray-500">Belum ada bab untuk mata pelajaran ini.</p>';
    }
}
    
// Fungsi untuk menampilkan detail bab (materi)
function showChapterDetail(chapterId, chapterName) {
    showPage('chapter-detail');
    document.getElementById('chapter-title').textContent = chapterName;
    document.getElementById('chapter-subject').textContent = `Mata Pelajaran: ${currentSubject.name}`;
    
    // Update placeholder di konten tab
    document.querySelectorAll('#tab-video p').forEach(p => p.textContent = `Tonton video ini untuk memahami konsep ${chapterName} dengan lebih mudah.`);
    document.querySelectorAll('#tab-teks h3').forEach(h => h.textContent = `Rangkuman Materi: ${chapterName}`);
    document.querySelectorAll('#tab-teks p')[0].textContent = `Ini adalah rangkuman materi untuk ${chapterName}.`;
    document.querySelectorAll('#tab-kuis p')[0].textContent = `Sudah siap? Yuk, coba kuis singkat tentang ${chapterName} untuk mengukur sejauh mana pemahamanmu.`;

    // Setel tombol kembali
    const backButton = document.getElementById('back-to-subject');
    backButton.onclick = () => showSubjectDetail(currentSubject.id, currentSubject.name);
    
    // Reset ke tab pertama (Video)
    switchTab('video');
}

// Fungsi untuk ganti tab materi
function switchTab(tabId) {
    // Sembunyikan semua konten tab
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    // Tampilkan konten tab yang dipilih
    document.getElementById(`tab-${tabId}`).classList.remove('hidden');
    
    // Update style link tab
    document.querySelectorAll('.tab-link').forEach(link => {
        link.classList.remove('border-primary', 'text-primary');
        link.classList.add('border-transparent', 'text-gray-500', 'hover:text-gray-700', 'hover:border-gray-300');
        if (link.dataset.tab === tabId) {
            link.classList.add('border-primary', 'text-primary');
            link.classList.remove('border-transparent', 'text-gray-500');
        }
    });
}

// ===== INISIALISASI HALAMAN =====

// Fungsi untuk mengisi grid mata pelajaran
function initSubjectGrid() {
    const grid = document.getElementById('subject-grid');
    grid.innerHTML = '';
    
    const colors = ['bg-indigo-100', 'bg-emerald-100', 'bg-amber-100', 'bg-sky-100', 'bg-rose-100', 'bg-teal-100'];
    
    subjects.forEach((subject, index) => {
        const card = document.createElement('div');
        card.className = `p-5 rounded-lg shadow-sm hover:shadow-lg transform hover:-translate-y-1 transition duration-300 cursor-pointer ${colors[index % colors.length]}`;
        card.innerHTML = `
            <div class="flex items-center justify-center h-16 w-16 rounded-full bg-white bg-opacity-50 mb-4 text-3xl">${subject.icon}</div>
            <h3 class="text-base sm:text-lg font-semibold text-gray-800">${subject.name}</h3>
        `;
        card.onclick = () => showSubjectDetail(subject.id, subject.name);
        grid.appendChild(card);
    });
}
    
// ===== EVENT LISTENERS =====
    
document.addEventListener('DOMContentLoaded', () => {
    // Inisialisasi grid mata pelajaran
    initSubjectGrid();
    
    // Event listener untuk semua link navigasi
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showPage(link.dataset.page);
        });
    });
    
    // Event listener untuk tombol menu mobile
    document.getElementById('mobile-menu-button').addEventListener('click', () => {
        const menu = document.getElementById('mobile-menu');
        const iconOpen = document.querySelector('#mobile-menu-button svg.block');
        const iconClose = document.querySelector('#mobile-menu-button svg.hidden');
        
        menu.classList.toggle('hidden');
        iconOpen.classList.toggle('hidden');
        iconClose.classList.toggle('hidden');
    });
    
    // Event listener untuk tab materi
    document.querySelectorAll('.tab-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab(link.dataset.tab);
        });
    });

    // Event listener untuk Chat AI
    const chatBubble = document.getElementById('chat-bubble');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const chatForm = document.getElementById('chat-form');

    chatBubble.addEventListener('click', () => {
        chatWindow.classList.remove('hidden', 'scale-95', 'opacity-0');
        chatWindow.classList.add('flex', 'scale-100', 'opacity-100');
        chatBubble.classList.add('hidden');
    });
    
    closeChat.addEventListener('click', () => {
        chatWindow.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            chatWindow.classList.add('hidden');
            chatWindow.classList.remove('flex', 'scale-100', 'opacity-100');
            chatBubble.classList.remove('hidden');
        }, 300); // Sesuaikan dengan durasi transisi
    });

    chatForm.addEventListener('submit', handleSendMessage);
});

// ===== FUNGSI CHAT AI (GEMINI) =====

const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chat-input');
const chatLoading = document.getElementById('chat-loading');

// Fungsi untuk menambahkan pesan ke UI
function addMessageToUI(sender, message) {
    const messageElement = document.createElement('div');
    messageElement.className = 'flex';
    
    if (sender === 'user') {
        messageElement.classList.add('justify-end');
        messageElement.innerHTML = `
            <div class="bg-primary text-white p-3 rounded-lg max-w-xs">
                <p>${message}</p>
            </div>
        `;
    } else {
        messageElement.innerHTML = `
            <div class="bg-gray-200 text-gray-800 p-3 rounded-lg max-w-xs">
                <p>${message}</p>
            </div>
        `;
    }
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll ke bawah
}

// Fungsi untuk mengirim pesan
async function handleSendMessage(e) {
    e.preventDefault();
    const userMessage = chatInput.value.trim();
    if (userMessage === '') return;
    
    // Tambahkan pesan pengguna ke UI
    addMessageToUI('user', userMessage);
    
    // Tambahkan ke riwayat chat
    chatHistory.push({ role: 'user', parts: [{ text: userMessage }] });
    
    chatInput.value = '';
    chatLoading.classList.remove('hidden'); // Tampilkan loading
    
    try {
        const botResponse = await callGeminiAPI(userMessage);
        
        // Tambahkan respons bot ke UI
        addMessageToUI('model', botResponse);
        
        // Tambahkan ke riwayat chat
        chatHistory.push({ role: 'model', parts: [{ text: botResponse }] });

    } catch (error) {
        console.error('Error calling Gemini API:', error);
        addMessageToUI('model', 'Maaf, sepertinya terjadi kesalahan. Coba tanyakan lagi nanti.');
    } finally {
        chatLoading.classList.add('hidden'); // Sembunyikan loading
    }
}
    
// Fungsi untuk memanggil Gemini API
async function callGeminiAPI(prompt) {
    const apiKey = ""; // API Key Anda (biarkan kosong, akan di-handle oleh environment)
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    
    // Sistem prompt untuk mengarahkan AI
    const systemPrompt = "Anda adalah 'Cerdas', asisten AI yang ramah, sopan, dan mendidik. Anda bertugas membantu siswa SMP di platform pembelajaran 'Pembelajaran Digital Nesapas'. Jawablah pertanyaan siswa terkait materi pelajaran (seperti Matematika, IPA, Bahasa Indonesia, dll) dengan jelas, singkat, dan mudah dipahami. Selalu gunakan Bahasa Indonesia yang baik dan benar.";

    // Kirim riwayat chat (jika sudah ada) dan pesan baru
    const contents = [
        ...chatHistory,
        // Pesan terakhir pengguna sudah ditambahkan di handleSendMessage
    ];
    
    const payload = {
        contents: contents,
        systemInstruction: {
            parts: [{ text: systemPrompt }]
        },
        generationConfig: {
            temperature: 0.7,
            topK: 1,
            topP: 1,
            maxOutputTokens: 2048,
        }
    };
    
    // Logika retry (exponential backoff)
    let response;
    let retries = 3;
    let delay = 1000;
    
    for (let i = 0; i < retries; i++) {
        try {
            response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                const result = await response.json();
                if (result.candidates && result.candidates[0].content.parts[0].text) {
                    return result.candidates[0].content.parts[0].text;
                } else {
                    // Tangani jika respons valid tapi tidak ada konten (misal: safety filter)
                    return "Maaf, saya tidak bisa merespons pertanyaan itu saat ini.";
                }
            } else if (response.status === 429 || response.status >= 500) {
                // Jika rate limit atau server error, tunggu dan coba lagi
                console.warn(`Attempt ${i + 1} failed with status ${response.status}. Retrying in ${delay}ms...`);
                await new Promise(res => setTimeout(res, delay));
                delay *= 2; // Double delay
    D       } else {
                // Error lain (misal: 400 Bad Request), jangan retry
                console.error('API Error:', response.status, await response.text());
                throw new Error(`API request failed with status ${response.status}`);
            }
        } catch (error) {
            // Error jaringan, coba lagi
            console.warn(`Attempt ${i + 1} fetch failed. Retrying in ${delay}ms...`);
            if (i === retries - 1) throw error; // Lempar error jika sudah retry terakhir
            await new Promise(res => setTimeout(res, delay));
            delay *= 2;
        }
    }

    // Jika semua retry gagal
    throw new Error('Gagal mendapatkan respons dari API setelah beberapa kali percobaan.');
}