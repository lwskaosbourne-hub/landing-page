document.addEventListener('DOMContentLoaded', () => {
            // 1. Controle do Menu Mobile
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            const mobileLinks = document.querySelectorAll('.mobile-link');

            mobileMenuBtn.addEventListener('click', () => {
                const isHidden = mobileMenu.classList.toggle('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
            });

            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                });
            });

            // 2. Carrosséis / Slides Interativos de Projetos (com suporte a clique e touch/swipe)
            const sliders = document.querySelectorAll('[data-slider]');
            sliders.forEach(slider => {
                const track = slider.querySelector('.slider-track');
                const slides = Array.from(track.children);
                const prevBtn = slider.querySelector('.slider-prev');
                const nextBtn = slider.querySelector('.slider-next');
                const dotsContainer = slider.querySelector('.slider-dots');
                let currentIndex = 0;

                // Se houver apenas 1 slide, oculta controles
                if (slides.length <= 1) {
                    if (prevBtn) prevBtn.classList.add('hidden');
                    if (nextBtn) nextBtn.classList.add('hidden');
                    if (dotsContainer) dotsContainer.classList.add('hidden');
                    return;
                }

                // Cria os indicadores (bolinhas)
                const dots = slides.map((_, idx) => {
                    const dot = document.createElement('button');
                    dot.type = 'button';
                    dot.setAttribute('aria-label', `Ir para slide ${idx + 1}`);
                    dot.className = 'w-2 h-2 rounded-full transition-all ' + (idx === 0 ? 'bg-accent w-4' : 'bg-text-secondary/40 hover:bg-text-secondary');
                    dot.addEventListener('click', () => goToSlide(idx));
                    dotsContainer.appendChild(dot);
                    return dot;
                });

                function goToSlide(index) {
                    currentIndex = (index + slides.length) % slides.length;
                    track.style.transform = `translateX(-${currentIndex * 100}%)`;
                    dots.forEach((dot, idx) => {
                        if (idx === currentIndex) {
                            dot.classList.remove('bg-text-secondary/40', 'hover:bg-text-secondary');
                            dot.classList.add('bg-accent', 'w-4');
                        } else {
                            dot.classList.remove('bg-accent', 'w-4');
                            dot.classList.add('bg-text-secondary/40', 'hover:bg-text-secondary');
                        }
                    });
                }

                prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
                nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

                // Suporte a Touch / Swipe em celulares
                let touchStartX = 0;
                let touchEndX = 0;

                slider.addEventListener('touchstart', (e) => {
                    touchStartX = e.changedTouches[0].screenX;
                }, { passive: true });

                slider.addEventListener('touchend', (e) => {
                    touchEndX = e.changedTouches[0].screenX;
                    const diff = touchStartX - touchEndX;
                    if (Math.abs(diff) > 40) {
                        if (diff > 0) {
                            goToSlide(currentIndex + 1);
                        } else {
                            goToSlide(currentIndex - 1);
                        }
                    }
                }, { passive: true });
            });

            // 3. Feedback visual do formulário de contato (Front-end)
            const contactForm = document.getElementById('contact-form');
            const formFeedback = document.getElementById('form-feedback');
            const submitBtn = document.getElementById('submit-btn');

            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const originalText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Enviando...';

                setTimeout(() => {
                    formFeedback.classList.remove('hidden');
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;

                    setTimeout(() => {
                        formFeedback.classList.add('hidden');
                    }, 6000);
                }, 600);
            });
        });