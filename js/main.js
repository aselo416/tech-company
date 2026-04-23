// قائمة الجوال
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// إغلاق القائمة عند النقر على رابط
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// تأثير الظل على القائمة عند التمرير
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// فلترة الأعمال في صفحة الأعمال
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // إزالة النشاط من جميع الأزرار
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // إضافة النشاط للزر المضغوط
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// التحقق من نموذج التواصل
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const service = document.getElementById('service').value;
        
        if (name && email && service) {
            // هنا يمكنك إضافة كود إرسال البيانات للخادم
            alert('شكراً لك ' + name + '! تم استلام رسالتك وسنقوم بالتواصل معك قريباً.');
            contactForm.reset();
        } else {
            alert('الرجاء ملء جميع الحقول المطلوبة');
        }
    });
}

// عداد الأرقام المتحرك في الصفحة الرئيسية
const stats = document.querySelectorAll('.stat-item h3');
let counted = false;

const countUp = () => {
    stats.forEach(stat => {
        const target = parseInt(stat.innerText.replace(/[^0-9]/g, ''));
        const suffix = stat.innerText.replace(/[0-9]/g, '');
        let count = 0;
        const increment = target / 50;
        
        const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
                stat.innerText = target + suffix;
                clearInterval(timer);
            } else {
                stat.innerText = Math.floor(count) + suffix;
            }
        }, 30);
    });
};

// تشغيل العداد عند الوصول للقسم
const statsSection = document.querySelector('.stats');
if (statsSection) {
    window.addEventListener('scroll', () => {
        if (!counted && window.scrollY + window.innerHeight > statsSection.offsetTop) {
            countUp();
            counted = true;
        }
    });
}

// تأثير الظهور التدريجي للعناصر
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// تطبيق المراقب على البطاقات
document.querySelectorAll('.service-card, .portfolio-item, .team-member').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
VANTA.NET({
  el: "#bg",
  mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  scale: 1.00,
  scaleMobile: 1.00,
  color: 0x3b82f6,          // لون الخطوط
  backgroundColor: 0x0f172a, // لون الخلفية
  points: 12.00,
  maxDistance: 22.00,
  spacing: 18.00
});
