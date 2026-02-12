document.addEventListener('DOMContentLoaded', function () {
    // --- Navbar toggle ---
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    navToggle.addEventListener('click', function () {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        navMenu.classList.toggle('show'); // Ensure 'show' is also toggled if needed for visibility
    });

    // --- Slider logic ---
    let currentIndex = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
                dots[i].classList.add('active');
            }
        });
        currentIndex = index;
    }

    // Initialize the first slide on load
    showSlide(currentIndex); // Add this line to show the first slide when the page loads

    window.nextSlide = function () {
        const nextIndex = (currentIndex + 1) % slides.length;
        showSlide(nextIndex);
    };

    window.previousSlide = function () {
        const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    };

    window.currentSlide = function (n) {
        showSlide(n - 1);
    };

   
    // --- Modal Logic (moved from inline script in HTML) ---
    // Define your openModal and closeModal functions here
    window.openModal = function (person) {
        const modal = document.getElementById('personModal');
        const nameEl = document.getElementById('modalName');
        const titleEl = document.getElementById('modalTitle');
        const imgEl = document.getElementById('modalImage');
        const experienceEl = document.getElementById('modalExperience');
        // You had educationEl, but it's not in your HTML for the main modal. Removed for now.
        // const educationEl = document.getElementById('modalEducation'); // If you add this ID to your main modal

        if (person === 'christopher') { // Ensure case matches your onclick attribute
            nameEl.textContent = 'Christopher Murimba';
            titleEl.textContent = 'Executive Director';
            imgEl.src = 'Images/ChristopherM.jpg'; 
            // Use the placeholder or actual image for Chris
            experienceEl.textContent = `I bring over 20 years of professional experience in development management, policy analysis, and communications, with a strong focus on HIV/AIDS, Sexual Reproductive Health and Rights (SRHR), and youth empowerment across Southern Africa. Bachelor of Science Honours in Political Science (University of Zimbabwe), Master of Arts in Development Studies (Nelson Mandela Metropolitan University), with various certifications in Public Relations, M&E, and Leadership Development.`;
            // if (educationEl) educationEl.textContent = `...education text for Christopher...`;
        } else if (person === 'lynnette') {
            nameEl.textContent = 'Lynnette Murimba';
            titleEl.textContent = 'Executive Director';
            imgEl.src = 'Images/Lynnette1.jpg'; // Use the actual image for Lynnette
            experienceEl.textContent = `Lynnette Murimba is a Senior Programme Manager: Retention, Innovations & Psychosocial Support Services in the Wits Reproductive Health and HIV Institute (Wits RHI) “Gophelega programme (Striving for good health)- Sustaining HIV/TB Epidemic Control (SHEC)” that supports the South African National Department of Health (DoH) to deliver quality HIV and TB treatment and targeted prevention services for people living with or at risk of HIV and TB. She holds a Master of Education (Educational Psychology) from the University of Pretoria, a Master of Arts in Social and Behavioural Studies in HIV and AIDS and a BSc Honours degree in Psychology and other professional qualifications and training. She is an experienced psychosocial professional specialising in the comprehensive care and support of children, adolescents, and adults. With a robust background in psychology, Lynnette has dedicated her career to improving mental health outcomes and fostering resilience across diverse populations. She is experienced in conceptualizing and managing public health programs with over 15 years of experience in HIV/AIDS management, orphaned and vulnerable children (OVC), sexual and reproductive health and rights for adolescents and youth, psychosocial support services and educational psychology.`;
            // if (educationEl) educationEl.textContent = `...education text for Lynnette...`;
        }

        modal.style.display = 'block';
    };

    window.closeModal = function () {
        document.getElementById('personModal').style.display = 'none';
    };

    // Close when clicking outside
    window.onclick = function (event) {
        const modal = document.getElementById('personModal');
        if (event.target === modal) {
            closeModal();
        }
    };
 (function () {
    // Initialize EmailJS with your Public Key
   emailjs.init("qhpnMjb4zdNfNIW3m");
})();

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const btn = document.getElementById('button');
    const originalText = btn.innerText;

    // 1. Visual Feedback: Show "Sending..." and disable the button
    btn.innerText = 'Sending...';
    btn.disabled = true;

    // 2. Use your updated Service ID: service_vruy9te
    emailjs.sendForm("service_vruy9te", "template_m9sn3pc", this)
        .then(function (response) {
            alert('Message sent successfully!');
            
            // 3. Reset the UI
            btn.innerText = originalText;
            btn.disabled = false;
            document.getElementById('contactForm').reset(); 
        }, function (error) {
            console.error('EmailJS Error:', error);
            alert('Failed to send. Please check your connection or try again later.');
            
            // 4. Reset the button so they can try again
            btn.innerText = originalText;
            btn.disabled = false;
        });
});
});