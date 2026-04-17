document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Logic
    let lastScroll = 0;
    const nav = document.getElementById('main-nav');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    // Mobile Menu Toggle
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            menuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
            menuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });

    // Close menu when clicking links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Sticky effect
        if (currentScroll > 50) {
            nav.classList.add('nav-scrolled');
        } else {
            nav.classList.remove('nav-scrolled');
        }

        // Hide/Show on scroll
        if (currentScroll > lastScroll && currentScroll > 200) {
            nav.classList.add('nav-hidden');
        } else {
            nav.classList.remove('nav-hidden');
        }
        lastScroll = currentScroll;
    });

    // 2. Hero Slider Logic
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    setInterval(nextSlide, 5000); // Change slide every 5 seconds

    // 3. Massage Methods Modal Logic
    const modal = document.getElementById('method-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal');

    const methodData = {
        'swedish': {
            title: 'İsveç Masajı',
            img: 'assets/img/method1.png',
            desc: 'İsveç masajı, batı dünyasının en popüler masaj tekniğidir. Beş ana hareketten (öfleraj, petrisaj, friksiyon, tapotman ve vibrasyon) oluşur. Kasları gevşetir, kan dolaşımını artırır ve vücuttaki toksinlerin atılmasına yardımcı olur.'
        },
        'aromatherapy': {
            title: 'Aromaterapi Masajı',
            img: 'assets/img/aromatherapy.png',
            desc: 'Bitki özlerinden elde edilen esansiyel yağların rahatlatıcı gücünü keşfedin. Her yağın kendine has bir iyileştirici özelliği vardır. Masaj sırasında deriye nüfuz eden bu yağlar, hem fiziksel hem de psikolojik bir arınma sağlar.'
        },
        'deep-tissue': {
            title: 'Derin Doku Masajı',
            img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800&auto=format&fit=crop',
            desc: 'Yoğun kas gerginliği ve kronik ağrılar için idealdir. Terapistimiz, kasın en derin katmanlarına ulaşarak düğümlenmeleri çözer. Sporcular ve masa başı çalışanları tarafından sıkça tercih edilir.'
        },
        'hot-stone': {
            title: 'Sıcak Taş Masajı',
            img: 'assets/img/hotstone.png',
            desc: 'Isıtılmış pürüzsüz volkanik taşların vücudun enerji merkezlerine yerleştirilmesiyle uygulanır. Taşların ısısı kasların derinlerine nüfuz ederek gerginliği yok eder ve eşsiz bir rahatlama sağlar.'
        },
        'bali': {
            title: 'Bali Masajı',
            img: 'assets/img/bali.png',
            desc: 'Endonezya nın geleneksel tekniklerini içeren bu masaj; akupresür, germe ve aromaterapiyi birleştirir. Vücuttaki enerji akışını dengeleyerek tam bir yenilenme hissi verir.'
        },
        'thai': {
            title: 'Thai Masajı',
            img: 'assets/img/thai.png',
            desc: 'Thai masajı, yerde özel bir mat üzerinde kıyafetlerle uygulanan, pasif yoga olarak da bilinen bir yöntemdir. Vücudun enerji kanallarını açar, esnekliği artırır ve stresi derinlemesine yok eder.'
        }
    };

    window.openMethod = (methodKey) => {
        const data = methodData[methodKey];
        if (data) {
            modalBody.innerHTML = `
                <img src="${data.img}" alt="${data.title}">
                <h2>${data.title}</h2>
                <p>${data.desc}</p>
            `;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Stop scrolling
        }
    };

    closeModal.onclick = () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    };

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    // 4. Reviews Logic
    const reviewsContainer = document.getElementById('reviews-container');
    const reviews = [
        { name: 'Ayşe Yılmaz', text: "Hayatımda aldığım en iyi İsveç masajıydı. Atmosfer çok huzurlu, çalışanlar çok ilgili.", stars: 5, tag: 'Düzenli Müşteri' },
        { name: 'Mehmet Kaya', text: "Bel ağrılarım için Derin Doku masajını denedim, ilk seanstan sonra bile farkı hissettim.", stars: 5, tag: 'Sporcu' },
        { name: 'Selin Demir', text: "Aromaterapi masajı inanılmazdı. Kullanılan yağların kokusu hala burnumda, çok rahatladım.", stars: 5, tag: 'İş İnsanı' }
    ];

    function renderReviews() {
        reviewsContainer.innerHTML = reviews.map(r => `
            <div class="review-card glass">
                <div class="stars">
                    ${'<i class="fas fa-star"></i>'.repeat(r.stars)}
                </div>
                <p>"${r.text}"</p>
                <div class="author">
                    <strong>${r.name}</strong>
                    <span>${r.tag || 'Yeni Müşteri'}</span>
                </div>
            </div>
        `).join('');
    }

    renderReviews();

    const reviewModal = document.getElementById('review-modal');
    window.openReviewModal = () => {
        reviewModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    document.querySelector('.close-review-modal').onclick = () => {
        reviewModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    const reviewForm = document.getElementById('review-form');
    reviewForm.onsubmit = (e) => {
        e.preventDefault();
        const newReview = {
            name: document.getElementById('review-name').value,
            text: document.getElementById('review-text').value,
            stars: parseInt(document.getElementById('review-stars').value),
            tag: 'Yeni Müşteri'
        };
        reviews.unshift(newReview); // Add to beginning
        renderReviews();
        reviewModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        reviewForm.reset();
    };

    // 5. Appointment Form Handling
    const form = document.getElementById('appointment-form');
    const formMessage = document.getElementById('form-message');

    form.onsubmit = (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const massageTypeElement = document.getElementById('massage-type');
        const massageType = massageTypeElement.options[massageTypeElement.selectedIndex].text;

        const whatsappNumber = '905304827798';
        const message = `Merhaba, Yeni bir randevu talebim var:\n\n👤 *Ad Soyad:* ${name}\n📞 *Telefon:* ${phone}\n📅 *Tarih:* ${date}\n⏰ *Saat:* ${time}\n💆‍♂️ *Masaj Türü:* ${massageType}`;
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        formMessage.innerHTML = `<p style="color: #d4af37; margin-top: 20px; font-weight: 600;"><i class="fas fa-spinner fa-spin"></i> Randevunuz hazırlanıyor, WhatsApp'a yönlendiriliyorsunuz...</p>`;

        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            form.reset();
            formMessage.innerHTML = `<p style="color: #25d366; margin-top: 20px; font-weight: 600;"><i class="fas fa-check-circle"></i> Randevu isteği başarıyla iletildi!</p>`;
        }, 1500);
    };

    // 5. Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 6. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));
});
