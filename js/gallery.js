function initMenuModal() {
    const menuModal = document.getElementById('menu-modal');
    const openMenuBtn = document.getElementById('open-menu');
    const closeModalBtn = document.querySelector('.close-modal');

    if (!menuModal || !openMenuBtn || !closeModalBtn) return;

    openMenuBtn.addEventListener('click', () => {
        menuModal.style.display = 'flex';
        setTimeout(() => menuModal.classList.add('active'), 10);
        document.body.style.overflow = 'hidden';
    });

    closeModalBtn.addEventListener('click', () => {
        menuModal.classList.remove('active');
        setTimeout(() => {
            menuModal.style.display = 'none';
            document.body.style.overflow = '';
        }, 800);
    });

    window.addEventListener('click', (e) => {
        if (e.target === menuModal) {
            closeModalBtn.click();
        }
    });
}

function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;

        btn.innerText = 'Enviando...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerText = 'Solicitud Enviada';
            btn.style.background = '#28a745';
            btn.style.borderColor = '#28a745';
            btn.style.color = 'white';
            contactForm.reset();

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
                btn.style.borderColor = '';
                btn.style.color = '';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}
