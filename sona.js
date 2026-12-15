// --- Navbar scroll effect & Scroll to Top button ---
const navbar = document.getElementById('navbar');
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    // Navbar styling
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Scroll progress bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const myBar = document.getElementById("myBar");
    if (myBar) {
        myBar.style.width = scrolled + "%";
    }

    // Scroll to Top visibility
    if (window.scrollY > 500) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

// Scroll to top click event
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// --- Mobile Navigation Menu ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const navItems = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    
    // Toggle icon (bars vs times)
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('nav-active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// --- Scroll Reveal Animation ---
const faders = document.querySelectorAll('.fade-in-up');

const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// --- Active Nav Link highlighting on Scroll ---
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Note: The infinite looping logic for the gallery is handled strictly in CSS using keyframes to prevent pausing on hover, as requested.

// --- Custom Cursor ---
const customCursor = document.getElementById('custom-cursor');

// Only initialize custom cursor on non-touch devices and larger screens
if (customCursor && window.matchMedia("(pointer: fine)").matches && window.innerWidth > 992) {
    document.addEventListener('mousemove', (e) => {
        customCursor.style.left = e.clientX + 'px';
        customCursor.style.top = e.clientY + 'px';
    });

    document.addEventListener('mousedown', () => {
        customCursor.classList.add('click-anim');
    });

    customCursor.addEventListener('animationend', () => {
        customCursor.classList.remove('click-anim');
    });
}

// --- Services Accordion ---
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const content = item.querySelector('.accordion-content');
        const isActive = item.classList.contains('active');

        // Close all other accordions
        document.querySelectorAll('.accordion-item').forEach(otherItem => {
            otherItem.classList.remove('active');
            otherItem.querySelector('.accordion-content').style.maxHeight = null;
        });

        // Toggle current accordion
        if (!isActive) {
            item.classList.add('active');
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});

// --- Theme Toggle ---
// const themeToggle = document.getElementById('theme-toggle');
// const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

// if (themeToggle && themeIcon) {
//     // Check for saved theme in localStorage
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'light') {
//         document.body.classList.add('light-theme');
//         themeIcon.classList.remove('fa-sun');
//         themeIcon.classList.add('fa-moon');
//     }

//     themeToggle.addEventListener('click', () => {
//         document.body.classList.toggle('light-theme');
        
//         if (document.body.classList.contains('light-theme')) {
//             localStorage.setItem('theme', 'light');
//             themeIcon.classList.remove('fa-sun');
//             themeIcon.classList.add('fa-moon');
//         } else {
//             localStorage.setItem('theme', 'dark');
//             themeIcon.classList.remove('fa-moon');
//             themeIcon.classList.add('fa-sun');
//         }
//     });
// }
