// Welcome alert
window.onload = () => {
    alert("Welcome to Tanu Kumari Vishwakarma's Portfolio!");
};

// Smooth scrolling for navigation links
document.querySelectorAll('.navbar .btn').forEach(link => {
    link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Theme toggle (light/dark mode) with localStorage
const themeBtn = document.createElement('button');
themeBtn.id = 'theme-toggle';
themeBtn.className = 'btn';
themeBtn.textContent = 'Switch Theme';
Object.assign(themeBtn.style, {
    position: 'fixed',
    top: '20px',
    right: '20px',
    zIndex: 1000
});
document.body.appendChild(themeBtn);

const setTheme = theme => {
    document.body.classList.toggle('dark-theme', theme === 'dark');
    localStorage.setItem('theme', theme);
};

themeBtn.onclick = () => {
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    setTheme(currentTheme === 'light' ? 'dark' : 'light');
};

// Load theme from localStorage
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

// Contact form validation
document.getElementById('contact-form').onsubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const feedback = document.getElementById('form-feedback');

    if (!name || !email || !message) {
        feedback.textContent = "Please fill in all fields.";
        feedback.style.color = "red";
        return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
        feedback.textContent = "Please enter a valid email address.";
        feedback.style.color = "red";
        return;
    }
    feedback.textContent = "Thank you for contacting me, " + name + "!";
    feedback.style.color = "green";
    document.getElementById('contact-form').reset();
};

// Scroll-triggered fade-in animation
function revealOnScroll() {
    document.querySelectorAll('.fade-in').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.style.opacity = 1;
            el.style.transform = 'translateY(0)';
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Mobile menu toggle (for future use)
const navbar = document.querySelector('.navbar');
if (navbar) {
    const menuBtn = document.createElement('button');
    menuBtn.textContent = '☰';
    menuBtn.className = 'btn';
    menuBtn.style.display = 'none';
    menuBtn.style.position = 'fixed';
    menuBtn.style.top = '20px';
    menuBtn.style.left = '20px';
    menuBtn.style.zIndex = '1000';
    document.body.appendChild(menuBtn);

    function checkWidth() {
        if (window.innerWidth < 600) {
            navbar.style.display = 'none';
            menuBtn.style.display = 'block';
        } else {
            navbar.style.display = 'block';
            menuBtn.style.display = 'none';
        }
    }
    menuBtn.onclick = () => {
        navbar.style.display = navbar.style.display === 'block' ? 'none' : 'block';
    };
    window.addEventListener('resize', checkWidth);
    window.addEventListener('load', checkWidth);
}