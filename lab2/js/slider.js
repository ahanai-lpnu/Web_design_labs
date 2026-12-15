document.addEventListener('DOMContentLoaded', () => {
    // Дані для відгуків (можеш додати свої або змінити тексти/імена)
    const testimonials = [
        {
            name: "Edward Newgate",
            role: "Founder Circle",
            text: "Our dedicated patient engagement app and web portal allow you to access information instantaneously (no tedeous form, long calls, or administrative hassle) and securely",
            avatar: "images/customer.png"
        },
        {
            name: "Jane Doe",
            role: "Product Manager at MedTech",
            text: "The platform streamlined our communication process drastically. Booking consultations and tracking medical history has never been this seamless and reliable.",
            avatar: "images/customer.png"
        },
        {
            name: "Alexander Smith",
            role: "Healthcare Consultant",
            text: "Intuitive interface and exceptional response speed. It bridges the gap between doctors and patients with unmatched efficiency and data protection.",
            avatar: "images/customer.png"
        },
        {
            name: "Emily Watson",
            role: "Chief Medical Officer",
            text: "A game-changing solution for modern clinics. Patient satisfaction ratings increased by over 40% within just two months of integration.",
            avatar: "images/customer.png"
        }
    ];

    let currentIndex = 0;

    const authorName = document.querySelector('.author-name');
    const authorRole = document.querySelector('.author-role');
    const testimonialText = document.querySelector('.testimonial-text');
    const authorAvatar = document.querySelector('img.author-avatar');
    const dots = document.querySelectorAll('.nav-dots .dot');
    const prevBtn = document.querySelector('.prev-arrow');
    const nextBtn = document.querySelector('.next-arrow');
    const contentBox = document.querySelector('.testimonial-content');

    function updateSlider(index) {
        // Додаємо плавний ефект зникнення перед зміною
        contentBox.classList.add('fade-out');

        setTimeout(() => {
            currentIndex = index;
            const data = testimonials[currentIndex];

            authorName.textContent = data.name;
            authorRole.textContent = data.role;
            testimonialText.textContent = `"${data.text}"`;
            authorAvatar.src = data.avatar;

            // Оновлюємо активну крапку
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });

            // Повертаємо видимість
            contentBox.classList.remove('fade-out');
        }, 200);
    }

    // Клік "Вперед"
    nextBtn.addEventListener('click', () => {
        const nextIndex = (currentIndex + 1) % testimonials.length;
        updateSlider(nextIndex);
    });

    // Клік "Назад"
    prevBtn.addEventListener('click', () => {
        const prevIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        updateSlider(prevIndex);
    });

    // Клік по крапках
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            if (i !== currentIndex) {
                updateSlider(i);
            }
        });
    });
});