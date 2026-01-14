document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const pageTitle = document.getElementById('page-title');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();

            // 1. Update active class sa sidebar
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');

            // 2. Itago lahat ng sections
            sections.forEach(section => section.style.display = 'none');

            // 3. Ipakita ang target section
            const targetId = this.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if(targetSection) {
                targetSection.style.display = 'block';
            }

            // 4. Update ang title sa Header
            const linkText = this.querySelector('a').innerText.replace(/[^\w\s]/gi, '').trim();
            pageTitle.textContent = linkText;
        });
    });
});