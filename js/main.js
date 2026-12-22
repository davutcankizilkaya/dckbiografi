/* =========================================================
   Davut Can Kızılkaya — Bilgisayar Mühendisi Portfolyo JS
   (DOM-safe: zero innerHTML, strict CSP compatible)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 1. Sticky Navbar & Scroll Spy */
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const handleScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
    let currentId = "anasayfa";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 130) {
        currentId = sec.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* 2. Mobile Menu */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navLinks");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 3. Skills Filter */
  const skillBtns = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll("#skillsGrid .skill-card");

  skillBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.skillFilter;
      skillBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      skillCards.forEach((card) => {
        card.classList.toggle("hidden", !(filter === "all" || card.dataset.category === filter));
      });
    });
  });

  /* 4. Portfolio Filter */
  const portfolioBtns = document.querySelectorAll("[data-portfolio-filter]");
  const projectCards = document.querySelectorAll("#portfolioGrid .project-card");

  portfolioBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.portfolioFilter;
      portfolioBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      projectCards.forEach((card) => {
        card.classList.toggle("hidden", !(filter === "all" || card.dataset.category === filter));
      });
    });
  });

  /* 5. Interactive Modal System (100% DOM-Safe) */
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  const modalData = {
    service: {
      "yazilim-muhendisligi": {
        badge: "HİZMET DETAYI",
        title: "Yazılım Mühendisliği",
        paragraphs: [
          "Nesne yönelimli programlama (OOP) ve modüler yazılım mimarisi ilkeleriyle güvenilir, okunabilir ve kolay geliştirilebilir yazılım çözümleri üretiyorum."
        ],
        bullets: [
          "Temiz kod prensipleri, sınıf tasarımı ve katmanlı yapı",
          "Problem analizi, gereksinim modelleme ve algoritma tasarımı",
          "Uzun vadede bakımı kolay, ölçeklenebilir sistem geliştirme"
        ]
      },
      "masaustu-uygulama": {
        badge: "HİZMET DETAYI",
        title: "Masaüstü Uygulama Geliştirme (C# / WinForms)",
        paragraphs: [
          "C# ve Windows Forms teknolojileriyle olay tabanlı mimariye sahip, işletmelerin günlük iş akışlarını kolaylaştıran masaüstü yazılımları geliştiriyorum."
        ],
        bullets: [
          "Restoran adisyon, stok ve kayıt takip sistemleri",
          "Olay tabanlı (Event-Driven) ve OOP destekli form arayüzleri",
          "Hızlı, kararlı ve sezgisel kullanıcı deneyimi"
        ]
      },
      "sistem-algoritma": {
        badge: "HİZMET DETAYI",
        title: "Sistem & Algoritma Geliştirme (C / C++)",
        paragraphs: [
          "C ve C++ programlama dilleriyle performans odaklı algoritmalar, veri yapıları ve dosya tabanlı kalıcı veri yönetimi uygulamaları tasarlıyorum."
        ],
        bullets: [
          "Dosyalardan güvenli veri okuma, yazma ve güncelleme sistemleri",
          "Veri yapıları ve bellek verimli algoritma tasarımları",
          "Konsol ve çekirdek sistem araçları geliştirme"
        ]
      },
      "yapay-zeka-veri": {
        badge: "HİZMET DETAYI",
        title: "Yapay Zeka & Veri Odaklı Çözümler",
        paragraphs: [
          "Python ekosistemi kullanarak veri odaklı yazılım projeleri, analitik betikler ve yapay zeka alanındaki güncel yaklaşımlar üzerine çözümler geliştiriyorum."
        ],
        bullets: [
          "Python ile veri işleme ve otomasyon uygulamaları",
          "Veri saklama, sınıflandırma ve problem analizi",
          "Yapay zeka tabanlı yeni nesil prototip çalışmaları"
        ]
      },
      "web-gelistirme": {
        badge: "HİZMET DETAYI",
        title: "Web Geliştirme",
        paragraphs: [
          "HTML5, CSS3 ve modern web standartlarıyla tüm cihazlarla tam uyumlu, hızlı açılan ve sade kişisel veya kurumsal web siteleri hazırlıyorum."
        ],
        bullets: [
          "Semantik HTML5 ve erişilebilir yapı",
          "Mobil öncelikli (responsive) CSS Grid / Flexbox tasarımı",
          "Temiz ve yüksek performanslı statik/dinamik sayfalar"
        ]
      },
      "git-ekip": {
        badge: "HİZMET DETAYI",
        title: "Git & Ekip Geliştirme",
        paragraphs: [
          "Git ve GitHub tabanlı versiyon kontrol iş akışlarıyla düzenli kod geçmişi, işbirlikçi geliştirme ve disiplinli proje yönetimi sağlıyorum."
        ],
        bullets: [
          "Branch stratejileri, düzenli commit ve pull request süreçleri",
          "Açık kaynak ve ekip içi dokümantasyon alışkanlığı",
          "Takım çalışmasına uyumlu çevik iletişim"
        ]
      }
    },
    project: {
      p1: {
        badge: "MASAÜSTÜ & C#",
        title: "Restoran Adisyon Sistemi",
        paragraphs: [
          "C# ve Windows Forms kullanılarak masaüstü tabanlı restoran adisyon ve sipariş takip sistemi geliştirildi."
        ],
        bullets: [
          "Nesne yönelimli programlama (OOP) prensipleri uygulandı.",
          "Olay tabanlı programlama (Event-Driven) yapısıyla hızlı sipariş ve hesap yönetimi sağlandı.",
          "Teknolojiler: C#, Windows Forms, .NET."
        ],
        link: { text: "GitHub Profilini İncele →", href: "https://github.com/davutcankizilkaya" }
      },
      p2: {
        badge: "SİSTEM & C",
        title: "Öğrenci Bilgi Sistemi",
        paragraphs: [
          "C programlama dili ile geliştirilen, öğrenci bilgilerini ekleme, listeleme ve güncelleme işlemlerini gerçekleştiren dosya tabanlı yönetim uygulaması."
        ],
        bullets: [
          "Dosyalardan bilgi girişi ve kalıcı veri saklama konularında pratik deneyim kazanıldı.",
          "Veri saklama, arama ve kayıt güncelleme akışları yapılandırıldı.",
          "Teknoloji: C Programlama Dili."
        ],
        link: { text: "GitHub Profilini İncele →", href: "https://github.com/davutcankizilkaya" }
      },
      p3: {
        badge: "OOP & C#",
        title: "Nesne Dayalı Programlama Uygulamaları",
        paragraphs: [
          "C# dilinde sınıf tasarımı, kalıtım, kapsülleme ve çok biçimlilik gibi nesne yönelimli programlama kavramlarını içeren modüler kod örnekleri."
        ],
        link: { text: "GitHub Deposunu Aç →", href: "https://github.com/davutcankizilkaya/NesneDayaliProgramlama" }
      },
      p4: {
        badge: "PYTHON & VERİ",
        title: "Python Çalışma & Algoritma Arşivi",
        paragraphs: [
          "Python üzerinde algoritma geliştirme, temel veri yapıları ve veri odaklı programlama pratiklerini içeren açık kaynak çalışma arşivi."
        ],
        link: { text: "GitHub Deposunu Aç →", href: "https://github.com/davutcankizilkaya/Python_Calisma" }
      },
      p5: {
        badge: "C++ & ALGORİTMA",
        title: "C++ Algoritma & Programlama Örnekleri",
        paragraphs: [
          "C++ diliyle geliştirilmiş algoritma çözümleri, nesne yönelimli örnekler ve sistem programlama pratikleri."
        ],
        link: { text: "GitHub Deposunu Aç →", href: "https://github.com/davutcankizilkaya/Cpp_ornekleri" }
      },
      p6: {
        badge: "WEB & ARAYÜZ",
        title: "HTML & CSS Web Arayüz Örnekleri",
        paragraphs: [
          "Semantik HTML5 ve modern CSS3 teknikleriyle geliştirilmiş duyarlı (responsive) web sayfası şablonları ve arayüz örnekleri."
        ],
        link: { text: "GitHub Deposunu Aç →", href: "https://github.com/davutcankizilkaya/HTML_ornekler" }
      }
    },
    blog: {
      b1: {
        badge: "YAZILIM MÜHENDİSLİĞİ · 18 ARALIK 2026",
        title: "C# ve Windows Forms ile OOP Tabanlı Masaüstü Uygulama Tasarımı",
        paragraphs: [
          "Masaüstü uygulamaları geliştirirken tüm iş mantığını tek bir form dosyasına yazmak, proje büyüdükçe bakımı zorlaştırır. Nesne yönelimli programlama (OOP) bu karmaşayı önlemenin en etkili yoludur."
        ],
        bullets: [
          "Model sınıflarını (ör. Ürün, Masa, Sipariş) arayüz katmanından ayırın.",
          "Olay (event) işleyicilerini kısa tutun ve iş kurallarını yardımcı servis sınıflarına taşıyın.",
          "Kapsülleme (encapsulation) ile geçersiz veri girişlerini daha nesne oluşurken engelleyin."
        ]
      },
      b2: {
        badge: "SİSTEM PROGRAMLAMA · 05 ARALIK 2026",
        title: "C Dilinde Dosya İşlemleri ve Güvenli Veri Saklama Yöntemleri",
        paragraphs: [
          "Öğrenci Bilgi Sistemi gibi dosya tabanlı C projelerinde verilerin bozulmadan saklanması ve güncellenmesi kritik önem taşır."
        ],
        bullets: [
          "Her fopen çağrısından sonra dosya işaretçisinin NULL olup olmadığını mutlaka kontrol edin.",
          "Kayıt güncelleme işlemlerinde geçici dosya (temp file) yöntemiyle atomik yazma yaklaşımı kullanın.",
          "İşlem sonunda fclose ile kaynakları serbest bırakmayı unutmayın."
        ]
      },
      b3: {
        badge: "YAPAY ZEKA & PYTHON · 22 KASIM 2026",
        title: "Python ile Veri Odaklı Yazılım Geliştirmeye Sağlam Başlangıç",
        paragraphs: [
          "Python, okunabilir sözdizimi ve güçlü kütüphane ekosistemi sayesinde veri odaklı projeler ve yapay zeka çalışmaları için ideal bir başlangıç dilidir.",
          "Öncelikle temel veri yapıları (liste, sözlük, küme), dosya işleme ve fonksiyon tasarımında ustalaşmak; ardından veri analizi ve makine öğrenmesi araçlarına geçmeyi çok daha kolaylaştırır."
        ]
      }
    }
  };

  const openModal = (item) => {
    modalBadge.textContent = item.badge;
    modalTitle.textContent = item.title;
    modalBody.replaceChildren();

    (item.paragraphs || []).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      modalBody.appendChild(p);
    });

    if (item.bullets && item.bullets.length > 0) {
      const ul = document.createElement("ul");
      ul.className = "modal-list";
      item.bullets.forEach((b) => {
        const li = document.createElement("li");
        li.textContent = b;
        ul.appendChild(li);
      });
      modalBody.appendChild(ul);
    }

    if (item.link) {
      const a = document.createElement("a");
      a.className = "modal-ext-link";
      a.href = item.link.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.link.text;
      modalBody.appendChild(a);
    }

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-modal-type]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const { modalType, modalId } = trigger.dataset;
      const item = modalData[modalType]?.[modalId];
      if (item) openModal(item);
    });
  });

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
      closeModal();
    }
  });

  /* 6. Contact Form (Doğrulama + E-posta İstemcisi) */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.fullName.value.trim();
      const email = contactForm.email.value.trim();
      const service = contactForm.service.value;
      const message = contactForm.message.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        formStatus.textContent = "Lütfen yıldızlı (*) zorunlu alanların tamamını doldurun.";
        formStatus.className = "form-status error";
        return;
      }

      if (!emailPattern.test(email)) {
        formStatus.textContent = "Lütfen geçerli bir e-posta adresi girin.";
        formStatus.className = "form-status error";
        return;
      }

      const subject = encodeURIComponent(`[Portfolyo İletişim] ${service} — ${name}`);
      const body = encodeURIComponent(
        `Gönderen: ${name}\nE-posta: ${email}\nKonu: ${service}\n\nMesaj:\n${message}`
      );
      window.location.href = `mailto:davut.taha50@gmail.com?subject=${subject}&body=${body}`;

      formStatus.textContent = "E-posta uygulamanız hazırlandı! Doğrudan davut.taha50@gmail.com adresine de yazabilirsiniz.";
      formStatus.className = "form-status success";
      contactForm.reset();
    });
  }
});
