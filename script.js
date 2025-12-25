document.addEventListener('DOMContentLoaded', function() {
    console.log('Открытка дружбы загружена!');
    
    // ===== 1. ПЕРСОНАЛИЗАЦИЯ =====
    const personalData = {
        friendName: 'Айдер',
        myName: 'Марк',
    };
    
    document.getElementById('friendName').textContent = personalData.myName;
    // Убрал .friend-name, так как его нет в текущем HTML
    
    // ===== 2. КОНФЕТТИ =====
    const confettiContainer = document.querySelector('.confetti-container');
    const confettiSound = document.getElementById('confettiSound');
    
    function createConfetti() {
        const colors = ['#2196F3', '#4CAF50', '#FF9800', '#9C27B0', '#00BCD4'];
        const confettiCount = 80;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.style.setProperty('--c', colors[Math.floor(Math.random() * colors.length)]);
            confetti.style.opacity = Math.random() + 0.5;
            confettiContainer.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }
    
    // Автоконфетти при загрузке
    setTimeout(createConfetti, 800);
    
    // ===== 3. ПЕРЕКЛЮЧЕНИЕ ФОТО В БОЛЬШОМ КРУГЕ =====
    const photoFrame = document.getElementById('photoFrame');
    const photos = document.querySelectorAll('.big-circle-photo');
    const photoTitles = document.querySelectorAll('.photo-title');
    
    if (photos.length >= 2 && photoFrame) {
        let currentPhotoIndex = 0;
        let isAnimating = false;
        let clickCount = 0;
        
        // Убедимся, что только первое фото активно
        photos.forEach((photo, index) => {
            if (index === 0) {
                photo.classList.add('active');
            } else {
                photo.classList.remove('active');
            }
        });
        
        // И подписи тоже
        photoTitles.forEach((title, index) => {
            if (index === 0) {
                title.classList.add('active');
            } else {
                title.classList.remove('active');
            }
        });
        
        function switchPhoto() {
            if (isAnimating) return;
            
            isAnimating = true;
            clickCount++;
            
            console.log(`Клик #${clickCount}: переключаем фото в круге`);
            
            // Анимация нажатия
            photoFrame.style.transform = 'scale(0.95)';
            
            // Звук переключения
            if (confettiSound) {
                confettiSound.currentTime = 0;
                confettiSound.volume = 0.2;
                confettiSound.play().catch(e => console.log("Звук не воспроизводится"));
            }
            
            // Скрываем текущее активное фото
            const currentActivePhoto = document.querySelector('.big-circle-photo.active');
            const currentActiveTitle = document.querySelector('.photo-title.active');
            
            if (currentActivePhoto) {
                currentActivePhoto.classList.remove('active');
            }
            if (currentActiveTitle) {
                currentActiveTitle.classList.remove('active');
            }
            
            // Ищем индекс следующего фото
            let nextIndex = 0;
            for (let i = 0; i < photos.length; i++) {
                if (photos[i] === currentActivePhoto) {
                    nextIndex = (i + 1) % photos.length;
                    break;
                }
            }
            
            // Показываем следующее фото
            setTimeout(() => {
                if (photos[nextIndex]) {
                    photos[nextIndex].classList.add('active');
                }
                if (photoTitles[nextIndex]) {
                    photoTitles[nextIndex].classList.add('active');
                }
                
                currentPhotoIndex = nextIndex;
                
                // Запускаем конфетти каждый 3-й раз
                if (clickCount % 3 === 0) {
                    createConfetti();
                }
                
                isAnimating = false;
            }, 300);
            
            // Возвращаем рамку в исходное состояние
            setTimeout(() => {
                photoFrame.style.transform = '';
            }, 500);
        }
        
        // Клик по фото
        photoFrame.addEventListener('click', switchPhoto);
        
        // Также можно кликать по самим фото
        photos.forEach(photo => {
            photo.addEventListener('click', function(e) {
                e.stopPropagation();
                switchPhoto();
            });
        });
        
        console.log('Переключение фото в круге настроено!');
        
    } else {
        console.warn('Не найдены фото для переключения в круге.');
    }
    
    // ===== 4. ИНТЕРАКТИВНАЯ ФОТО-ГАЛЕРЕЯ =====
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (slides.length > 0) {
        let currentSlide = 0;
        const totalSlides = slides.length;
        
        // Инициализация - показываем первый слайд
        function initGallery() {
            // Скрываем все слайды кроме первого
            slides.forEach((slide, index) => {
                slide.classList.remove('active');
                if (index === 0) {
                    slide.classList.add('active');
                }
            });
            
            // Активируем первую точку
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === 0);
            });
            
            console.log('Галерея инициализирована. Слайдов:', totalSlides);
        }
        
        // Функция переключения слайда
        function goToSlide(index) {
            // Проверяем границы
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;
            
            console.log('Галерея: переключаем на слайд:', index + 1);
            
            // Скрываем текущий слайд
            slides[currentSlide].classList.remove('active');
            
            // Показываем новый слайд
            slides[index].classList.add('active');
            
            // Обновляем активные точки
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
            
            // Сохраняем текущий индекс
            currentSlide = index;
            
            // Звук переключения
            if (confettiSound) {
                confettiSound.currentTime = 0;
                confettiSound.volume = 0.1;
                confettiSound.play().catch(e => console.log("Звук не воспроизводится"));
            }
            
            // Запускаем конфетти каждые 3 переключения
            if ((currentSlide + 1) % 3 === 0) {
                setTimeout(createConfetti, 300);
            }
            
            return true;
        }
        
        // Следующий слайд
        function nextSlide() {
            return goToSlide(currentSlide + 1);
        }
        
        // Предыдущий слайд
        function prevSlide() {
            return goToSlide(currentSlide - 1);
        }
        
        // Инициализация
        initGallery();
        
        // Обработчики для кнопок
        if (prevBtn) {
            prevBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                prevSlide();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                nextSlide();
            });
        }
        
        // Обработчики для точек
        dots.forEach(dot => {
            dot.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const index = parseInt(this.getAttribute('data-index'));
                goToSlide(index);
            });
        });
        
        // Клавиатурная навигация
        document.addEventListener('keydown', function(e) {
            // Проверяем, что нажатие не в поле ввода
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
            
            if (e.key === 'ArrowLeft' || e.key === 'Left') {
                e.preventDefault();
                prevSlide();
            } else if (e.key === 'ArrowRight' || e.key === 'Right') {
                e.preventDefault();
                nextSlide();
            }
        });
        
        console.log('Фото-галерея настроена!');
        
    } else {
        console.log('Слайды не найдены. Проверьте HTML структуру.');
    }
});