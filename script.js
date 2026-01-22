document.addEventListener('DOMContentLoaded', () => {
    // --- Плавная прокрутка для навигационных ссылок ---
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });

            // Если это мобильное меню, закрываем его после клика
            if (document.querySelector('.main-nav').classList.contains('active')) {
                document.querySelector('.main-nav').classList.remove('active');
                document.querySelector('.burger-menu').textContent = '☰'; // Вернуть бургер
            }
        });
    });

    // --- Кнопка "Наверх" ---
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) { // Показать кнопку, если прокручено более 300px
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- Бургер-меню для мобильных ---
    const burgerMenu = document.querySelector('.burger-menu');
    const mainNav = document.querySelector('.main-nav');
    const headerContact = document.querySelector('.header-contact'); // Возможно, тоже нужно скрывать/показывать

    burgerMenu.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        // headerContact.classList.toggle('active'); // Если хотите скрывать/показывать контакты
        if (mainNav.classList.contains('active')) {
            burgerMenu.textContent = '✕'; // Крестик при открытом меню
        } else {
            burgerMenu.textContent = '☰'; // Бургер при закрытом меню
        }
    });

    // --- Модальное окно ---
    const modal = document.getElementById('contactModal');
    const openModalButtons = document.querySelectorAll('.open-modal');
    const closeModalButton = document.querySelector('.close-button');

    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            modal.style.display = 'flex'; // Показать модальное окно
            document.body.style.overflow = 'hidden'; // Запретить прокрутку фона
        });
    });

    closeModalButton.addEventListener('click', () => {
        modal.style.display = 'none'; // Скрыть модальное окно
        document.body.style.overflow = ''; // Разрешить прокрутку фона
    });

    // Закрыть модальное окно при клике вне его
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });

    // --- Обработка форм (просто пример, без реальной отправки на сервер) ---
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Предотвратить стандартную отправку формы

            alert('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
            form.reset(); // Очистить форму

            // Если это форма в модальном окне, закрыть его
            if (form.closest('.modal')) {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    });
});