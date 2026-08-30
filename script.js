console.log("Mutiara Portfolio");
// Contact Form Handler
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Buat mailto link dengan isi otomatis
    const subject = `Message from ${name}`;
    const body = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`;
    
    window.location.href = `mailto:mutiaraanastasya12@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    
    // Feedback visual
    const btn = this.querySelector('.submit-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Sending... ✉️';
    btn.style.opacity = '0.7';
    
    setTimeout(() => {
        btn.innerHTML = 'Message Sent ✅';
        btn.style.background = '#e85d04';
        btn.style.opacity = '1';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '#171717';
            this.reset();
        }, 2000);
    }, 800);
});
// =========================
// DARK/LIGHT MODE
// =========================

const themeToggle = document.getElementById('themeToggle');
const toggleIcon = themeToggle?.querySelector('.toggle-icon');

// Cek preferensi user dari localStorage
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
updateIcon(currentTheme);

// Event listener toggle
themeToggle?.addEventListener('click', function() {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateIcon(newTheme);
});

function updateIcon(theme) {
    if (theme === 'dark') {
        toggleIcon.textContent = '☀️';
    } else {
        toggleIcon.textContent = '🌙';
    }
}

// Deteksi preferensi sistem (opsional)
if (!localStorage.getItem('theme')) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        updateIcon('dark');
    }
}
// =========================
// AI CHATBOT
// =========================

// Tunggu DOM selesai di-load
document.addEventListener('DOMContentLoaded', function() {

    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotMinimize = document.getElementById('chatbotMinimize');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatMessages = document.getElementById('chatbotMessages');

    // DEBUG: Cek apakah element ditemukan
    console.log('Chatbot elements:', {
        toggle: chatbotToggle,
        window: chatbotWindow,
        minimize: chatbotMinimize,
        input: chatInput,
        sendBtn: chatSendBtn,
        messages: chatMessages
    });

    // Toggle chatbot
    if (chatbotToggle && chatbotWindow) {
        chatbotToggle.addEventListener('click', function(e) {
            e.stopPropagation(); // Mencegah event bubbling
            console.log('Toggle clicked!'); // DEBUG
            
            const isOpen = chatbotWindow.classList.contains('open');
            
            if (isOpen) {
                chatbotWindow.classList.remove('open');
                this.classList.remove('active');
                console.log('Chatbot closed');
            } else {
                chatbotWindow.classList.add('open');
                this.classList.add('active');
                console.log('Chatbot opened');
                if (chatInput) chatInput.focus();
            }
        });
    } else {
        console.error('Chatbot toggle or window not found!');
    }

    // Minimize chatbot (tombol −)
    if (chatbotMinimize && chatbotWindow && chatbotToggle) {
        chatbotMinimize.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('Minimize clicked!');
            chatbotWindow.classList.remove('open');
            chatbotToggle.classList.remove('active');
        });
    }

    // Kirim pesan dengan tombol
    if (chatSendBtn && chatInput) {
        chatSendBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Send button clicked!');
            sendMessage();
        });
    }

    // Kirim pesan dengan Enter
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                console.log('Enter key pressed!');
                sendMessage();
            }
        });
    }

    // Fungsi sendMessage
    function sendMessage() {
        if (!chatInput || !chatMessages) return;
        
        const message = chatInput.value.trim();
        if (!message) {
            console.log('Message is empty');
            return;
        }

        console.log('Sending message:', message);

        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';
        chatInput.focus();

        // Show typing indicator
        showTyping();

        // Simulate AI response
        setTimeout(() => {
            hideTyping();
            const response = getAIResponse(message);
            addMessage(response, 'bot');
        }, 600 + Math.random() * 600);
    }

    // Add message to chat
    function addMessage(text, sender) {
        if (!chatMessages) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}`;
        
        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        bubble.innerHTML = text;
        
        messageDiv.appendChild(bubble);
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Show typing indicator
    function showTyping() {
        const indicator = document.querySelector('.typing-indicator');
        if (indicator) {
            indicator.classList.add('active');
        }
        if (chatMessages) {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }

    function hideTyping() {
        const indicator = document.querySelector('.typing-indicator');
        if (indicator) indicator.classList.remove('active');
    }

    // =========================
    // AI RESPONSE LOGIC
    // =========================

    function getAIResponse(message) {
        const msg = message.toLowerCase().trim();
        
        // Greetings
        if (msg.match(/hi|hello|hey|halo|hai|good morning|good afternoon/i)) {
            return `👋 Hello! Nice to meet you!<br><br>I'm Mutiara's AI assistant. Feel free to ask me about:<br>
            • 🎓 Her education<br>
            • 💼 Her experience<br>
            • 🛠️ Her skills<br>
            • 📁 Her projects<br>
            • 📬 How to contact her`;
        }
        
        // Education
        if (msg.match(/education|study|university|college|school|learn|course|gpa|ipk|thesis|skripsi/i)) {
            return `🎓 <strong>Education</strong><br><br>
            📚 <strong>Universitas Sriwijaya</strong><br>
            Informatics Engineering<br>
            📅 Sep 2022 – Oct 2026 (3 yrs 11 mos)<br>
            ⭐ GPA: 3.88<br><br>
            📝 <strong>Thesis:</strong> Tomato Freshness Classification using HSV Color Feature Extraction, SVM, and Random Forest.<br><br>
            📚 <strong>Coursework:</strong> Data Structures & Algorithms, Machine Learning, Computer Vision, Web Development, Database Management Systems, Software Engineering.<br><br>
            🏫 <strong>SMA Negeri 1 Binjai</strong><br>
            Natural Sciences (IPA) · Grade: 92.10`;
        }
        
        // Experience
        if (msg.match(/experience|intern|magang|telkom|fasco|committee|panitia|work|job|career|profesional|professional/i)) {
            return `💼 <strong>Experience</strong><br><br>
            🏢 <strong>Telkom Indonesia</strong><br>
            Web Developer Intern<br>
            📅 Dec 2024 – Jan 2025 (2 mos) · On-site<br>
            📍 Kota Binjai, North Sumatra<br>
            • Built Warehouse Management System with PHP & MySQL<br>
            • Translated business requirements into web modules<br><br>
            🎯 <strong>Fasilkom Science Community (FASCO)</strong><br>
            Event Committee - Debate Workshop<br>
            📅 Apr 2024 (1 mo) · Hybrid<br>
            📍 Palembang, South Sumatra<br>
            • Managed logistics & publication<br>
            • Implemented SEO & promotional strategies<br>
            • Coordinated event operations for high engagement`;
        }
        
        // Skills
        if (msg.match(/skill|tool|technology|tech|programming|python|php|javascript|machine learning|web dev|database|git|opencv|pandas|numpy|scikit|bootstrap|mysql|html|css/i)) {
            return `🛠️ <strong>Skills & Tools</strong><br><br>
            💻 <strong>Programming:</strong> Python, PHP, JavaScript<br><br>
            🤖 <strong>Machine Learning:</strong> Scikit-learn, OpenCV, Pandas, NumPy<br><br>
            🌐 <strong>Web Development:</strong> HTML, CSS, JavaScript, Bootstrap<br><br>
            🗄️ <strong>Database & Tools:</strong> MySQL, Git, GitHub<br><br>
            🎯 <strong>I specialize in:</strong> Building ML models, data processing, and creating functional web applications.`;
        }
        
        // Projects
        if (msg.match(/project|tomato|warehouse|citrus|quality|classification|github|repo|system/i)) {
            return `📁 <strong>Projects</strong><br><br>
            🍅 <strong>Tomato Ripeness & Freshness Classification</strong><br>
            ML model using HSV features, SVM & Random Forest<br>
            🔗 <a href="https://github.com/mutiiaaa09/tomato-ripeness-classification-svm-random-forest.git" target="_blank" style="color:#e85d04;">View on GitHub →</a><br><br>
            🍊 <strong>Citrus Disease Expert System</strong><br>
            Rule-based diagnosis system for citrus diseases<br>
            🔗 <a href="https://github.com/mutiiaaa09/Citrus-Disease-Expert-System.git" target="_blank" style="color:#e85d04;">View on GitHub →</a><br><br>
            🏢 <strong>Warehouse Management System</strong><br>
            PHP & MySQL web app (Internship at Telkom)<br>
            🔗 <a href="https://github.com/mutiiaaa09/warehouse-management-system.git" target="_blank" style="color:#e85d04;">View on GitHub →</a><br><br>
            🔬 <strong>Tomato Quality Classification</strong><br>
            Quality grading system for agricultural supply chains<br>
            🔗 <a href="https://github.com/mutiiaaa09/tomato-quality-classification.git" target="_blank" style="color:#e85d04;">View on GitHub →</a>`;
        }
        
        // Contact
        if (msg.match(/contact|email|linkedin|github|reach|connect|hire|recruit|opportunity|collaborate|kerja|lowongan|interview/i)) {
            return `📬 <strong>Contact Mutiara</strong><br><br>
            📧 <strong>Email:</strong> mutiaraanastasya12@gmail.com<br>
            💼 <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/mutiara-anastasya" target="_blank" style="color:#e85d04;">linkedin.com/in/mutiara-anastasya</a><br>
            🐙 <strong>GitHub:</strong> <a href="https://github.com/mutiiaaa09" target="_blank" style="color:#e85d04;">github.com/mutiiaaa09</a><br><br>
            She's open to new opportunities and collaborations. Feel free to reach out! 🚀`;
        }
        
        // About
        if (msg.match(/about|who|mutiara|anastasya|profile|background|graduate|lulusan|informatics|teknik informatika/i)) {
            return `👩‍💻 <strong>About Mutiara</strong><br><br>
            She's an Informatics Engineering graduate with a passion for turning ideas into data-driven solutions.<br><br>
            🎯 <strong>Specialties:</strong><br>
            • Machine Learning & Data Analytics<br>
            • Web Development<br>
            • Computer Vision<br><br>
            She enjoys working with data, developing intelligent solutions, and building functional web applications. Currently open to new opportunities! 🚀`;
        }
        
        // Default response
        return `🤔 Hmm, I'm not sure about that. But I can tell you about:<br>
        • 🎓 Education<br>
        • 💼 Experience<br>
        • 🛠️ Skills<br>
        • 📁 Projects<br>
        • 📬 Contact<br><br>
        Or you can just say "hello"! 😊`;
    }

    // Close chatbot with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && chatbotWindow && chatbotWindow.classList.contains('open')) {
            chatbotWindow.classList.remove('open');
            if (chatbotToggle) chatbotToggle.classList.remove('active');
        }
    });

}); // END DOMContentLoaded
// =========================
// LOADING SCREEN
// =========================

window.addEventListener('load', function() {
    const loading = document.getElementById('loadingScreen');
    if (loading) {
        setTimeout(() => {
            loading.classList.add('hidden');
        }, 600);
    }
});

// =========================
// HAMBURGER MENU
// =========================

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// Tampilkan hamburger di mobile
function checkMobile() {
    if (window.innerWidth <= 768) {
        hamburger.style.display = 'flex';
    } else {
        hamburger.style.display = 'none';
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
    }
}

checkMobile();
window.addEventListener('resize', checkMobile);

hamburger?.addEventListener('click', function() {
    this.classList.toggle('active');
    navLinks.classList.toggle('open');
});

// Tutup menu saat link diklik
navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navLinks.classList.remove('open');
            hamburger.classList.remove('active');
        }
    });
});

// =========================
// SCROLL ANIMATIONS (Fade In)
// =========================

// Fungsi untuk menambahkan class fade-in ke semua section
document.querySelectorAll('section').forEach((section, index) => {
    // Lewati section pertama (home)
    if (index === 0) return;
    section.classList.add('fade-in');
});

// Fungsi untuk menambahkan class fade-in ke elemen-elemen di dalam section
document.querySelectorAll('.about-grid, .skills-list, .project-card, .experience-card, .edu-card, .contact-grid, .service-grid').forEach(el => {
    el.classList.add('fade-in');
});

// Intersection Observer
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe semua elemen dengan class fade-in
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// =========================
// SMOOTH SCROLL (untuk mobile)
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// =========================
// NAVBAR SHADOW ON SCROLL
// =========================

const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.06)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// =========================
// ACTIVE NAV LINK HIGHLIGHT
// =========================

const sections = document.querySelectorAll('section[id]');
const navLinkItems = document.querySelectorAll('.nav-links a:not(.theme-toggle)');

window.addEventListener('scroll', function() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// =========================
// COUNTER ANIMATION (Untuk angka stats)
// =========================

// Jika ada angka yang mau di-animate, tambahkan di sini
// Contoh: document.querySelectorAll('.stat-number') dst.

console.log('🚀 Portfolio Mutiara Anastasya siap!');
console.log('✨ Dark/Light Mode, Chatbot, dan Animasi aktif!');