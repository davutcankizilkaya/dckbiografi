/* =========================================================
   Davut Can Kızılkaya — Bilgisayar Mühendisi Portfolyo JS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* Otomatik Güncel Yıl */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 1. Sticky Navbar & Scroll Spy */
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    let currentId = "anasayfa";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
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
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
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
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  /* 5. Interactive Modal System */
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
        html: `
          <p>Nesne yönelimli programlama (OOP) ve modüler yazılım mimarisi ilkeleriyle güvenilir, okunabilir ve kolay geliştirilebilir yazılım çözümleri üretiyorum.</p>
          <ul class="modal-list">
            <li>Temiz kod prensipleri, sınıf tasarımı ve katmanlı yapı</li>
            <li>Problem analizi, gereksinim modelleme ve algoritma tasarımı</li>
            <li>Uzun vadede bakımı kolay, ölçeklenebilir sistem geliştirme</li>
          </ul>
        `
      },
      "masaustu-uygulama": {
        badge: "HİZMET DETAYI",
        title: "Masaüstü Uygulama Geliştirme (C# / WinForms)",
        html: `
          <p>C# ve Windows Forms teknolojileriyle olay tabanlı mimariye sahip, işletmelerin günlük iş akışlarını kolaylaştıran masaüstü yazılımları geliştiriyorum.</p>
          <ul class="modal-list">
            <li>Restoran adisyon, stok ve kayıt takip sistemleri</li>
            <li>Olay tabanlı (Event-Driven) ve OOP destekli form arayüzleri</li>
            <li>Hızlı, kararlı ve sezgisel kullanıcı deneyimi</li>
          </ul>
        `
      },
      "sistem-algoritma": {
        badge: "HİZMET DETAYI",
        title: "Sistem & Algoritma Geliştirme (C / C++)",
        html: `
          <p>C ve C++ programlama dilleriyle performans odaklı algoritmalar, veri yapıları ve dosya tabanlı kalıcı veri yönetimi uygulamaları tasarlıyorum.</p>
          <ul class="modal-list">
            <li>Dosyalardan güvenli veri okuma, yazma ve güncelleme sistemleri</li>
            <li>Veri yapıları ve bellek verimli algoritma tasarımları</li>
            <li>Konsol ve çekirdek sistem araçları geliştirme</li>
          </ul>
        `
      },
      "yapay-zeka-veri": {
        badge: "HİZMET DETAYI",
        title: "Yapay Zeka & Veri Odaklı Çözümler",
        html: `
          <p>Python ekosistemi kullanarak veri odaklı yazılım projeleri, analitik betikler ve yapay zeka alanındaki güncel yaklaşımlar üzerine çözümler geliştiriyorum.</p>
          <ul class="modal-list">
            <li>Python ile veri işleme ve otomasyon uygulamaları</li>
            <li>Veri saklama, sınıflandırma ve problem analizi</li>
            <li>Yapay zeka tabanlı yeni nesil prototip çalışmaları</li>
          </ul>
        `
      },
      "web-gelistirme": {
        badge: "HİZMET DETAYI",
        title: "Web Geliştirme",
        html: `
          <p>HTML5, CSS3 ve modern web standartlarıyla tüm cihazlarla tam uyumlu, hızlı açılan ve sade kişisel veya kurumsal web siteleri hazırlıyorum.</p>
          <ul class="modal-list">
            <li>Semantik HTML5 ve erişilebilir yapı</li>
            <li>Mobil öncelikli (responsive) CSS Grid / Flexbox tasarımı</li>
            <li>Temiz ve yüksek performanslı statik/dinamik sayfalar</li>
          </ul>
        `
      },
      "git-ekip": {
        badge: "HİZMET DETAYI",
        title: "Git & Ekip Geliştirme",
        html: `
          <p>Git ve GitHub tabanlı versiyon kontrol iş akışlarıyla düzenli kod geçmişi, işbirlikçi geliştirme ve disiplinli proje yönetimi sağlıyorum.</p>
          <ul class="modal-list">
            <li>Branch stratejileri, düzenli commit ve pull request süreçleri</li>
            <li>Açık kaynak ve ekip içi dokümantasyon alışkanlığı</li>
            <li>Takım çalışmasına uyumlu çevik iletişim</li>
          </ul>
        `
      }
    },
    project: {
      p1: {
        badge: "MASAÜSTÜ & C#",
        title: "Restoran Adisyon Sistemi",
        html: `
          <p>C# ve Windows Forms kullanılarak masaüstü tabanlı restoran adisyon ve sipariş takip sistemi geliştirildi.</p>
          <ul class="modal-list">
            <li>Nesne yönelimli programlama (OOP) prensipleri uygulandı.</li>
            <li>Olay tabanlı programlama (Event-Driven) yapısıyla hızlı sipariş ve hesap yönetimi sağlandı.</li>
            <li>Teknolojiler: C#, Windows Forms, .NET.</li>
          </ul>
          <p style="margin-top:16px;"><a href="https://github.com/davutcankizilkaya" target="_blank" rel="noopener noreferrer" style="color:#E63946;font-weight:700;">GitHub Profilini İncele &rarr;</a></p>
        `
      },
      p2: {
        badge: "SİSTEM & C",
        title: "Öğrenci Bilgi Sistemi",
        html: `
          <p>C programlama dili ile geliştirilen, öğrenci bilgilerini ekleme, listeleme ve güncelleme işlemlerini gerçekleştiren dosya tabanlı yönetim uygulaması.</p>
          <ul class="modal-list">
            <li>Dosyalardan bilgi girişi ve kalıcı veri saklama konularında pratik deneyim kazanıldı.</li>
            <li>Veri saklama, arama ve kayıt güncelleme akışları yapılandırıldı.</li>
            <li>Teknoloji: C Programlama Dili.</li>
          </ul>
          <p style="margin-top:16px;"><a href="https://github.com/davutcankizilkaya" target="_blank" rel="noopener noreferrer" style="color:#E63946;font-weight:700;">GitHub Profilini İncele &rarr;</a></p>
        `
      },
      p3: {
        badge: "OOP & C#",
        title: "Nesne Dayalı Programlama Uygulamaları",
        html: `
          <p>C# dilinde sınıf tasarımı, kalıtım, kapsülleme ve çok biçimlilik gibi nesne yönelimli programlama kavramlarını içeren modüler kod örnekleri.</p>
          <p style="margin-top:16px;"><a href="https://github.com/davutcankizilkaya/NesneDayaliProgramlama" target="_blank" rel="noopener noreferrer" style="color:#E63946;font-weight:700;">GitHub Deposunu Aç &rarr;</a></p>
        `
      },
      p4: {
        badge: "PYTHON & VERİ",
        title: "Python Çalışma & Algoritma Arşivi",
        html: `
          <p>Python üzerinde algoritma geliştirme, temel veri yapıları ve veri odaklı programlama pratiklerini içeren açık kaynak çalışma arşivi.</p>
          <p style="margin-top:16px;"><a href="https://github.com/davutcankizilkaya/Python_Calisma" target="_blank" rel="noopener noreferrer" style="color:#E63946;font-weight:700;">GitHub Deposunu Aç &rarr;</a></p>
        `
      },
      p5: {
        badge: "C++ & ALGORİTMA",
        title: "C++ Algoritma & Programlama Örnekleri",
        html: `
          <p>C++ diliyle geliştirilmiş algoritma çözümleri, nesne yönelimli örnekler ve sistem programlama pratikleri.</p>
          <p style="margin-top:16px;"><a href="https://github.com/davutcankizilkaya/Cpp_ornekleri" target="_blank" rel="noopener noreferrer" style="color:#E63946;font-weight:700;">GitHub Deposunu Aç &rarr;</a></p>
        `
      },
      p6: {
        badge: "WEB & ARAYÜZ",
        title: "HTML & CSS Web Arayüz Örnekleri",
        html: `
          <p>Semantik HTML5 ve modern CSS3 teknikleriyle geliştirilmiş duyarlı (responsive) web sayfası şablonları ve arayüz örnekleri.</p>
          <p style="margin-top:16px;"><a href="https://github.com/davutcankizilkaya/HTML_ornekler" target="_blank" rel="noopener noreferrer" style="color:#E63946;font-weight:700;">GitHub Deposunu Aç &rarr;</a></p>
        `
      }
    },
    blog: {
      b1: {
        badge: "YAZILIM MÜHENDİSLİĞİ · 18 ARALIK 2026",
        title: "C# ve Windows Forms ile OOP Tabanlı Masaüstü Uygulama Tasarımı",
        html: `
          <p>Masaüstü uygulamaları geliştirirken tüm iş mantığını tek bir form dosyasına yazmak, proje büyüdükçe bakımı zorlaştırır. Nesne yönelimli programlama (OOP) bu karmaşayı önlemenin en etkili yoludur.</p>
          <ul class="modal-list">
            <li>Model sınıflarını (ör. Ürün, Masa, Sipariş) arayüz katmanından ayırın.</li>
            <li>Olay (event) işleyicilerini kısa tutun ve iş kurallarını yardımcı servis sınıflarına taşıyın.</li>
            <li>Kapsülleme (encapsulation) ile geçersiz veri girişlerini daha nesne oluşurken engelleyin.</li>
          </ul>
        `
      },
      b2: {
        badge: "SİSTEM PROGRAMLAMA · 05 ARALIK 2026",
        title: "C Dilinde Dosya İşlemleri ve Güvenli Veri Saklama Yöntemleri",
        html: `
          <p>Öğrenci Bilgi Sistemi gibi dosya tabanlı C projelerinde verilerin bozulmadan saklanması ve güncellenmesi kritik önem taşır.</p>
          <ul class="modal-list">
            <li>Her <code>fopen</code> çağrısından sonra dosya işaretçisinin <code>NULL</code> olup olmadığını mutlaka kontrol edin.</li>
            <li>Kayıt güncelleme işlemlerinde geçici dosya (temp file) yöntemiyle atomik yazma yaklaşımı kullanın.</li>
            <li>İşlem sonunda <code>fclose</code> ile kaynakları serbest bırakmayı unutmayın.</li>
          </ul>
        `
      },
      b3: {
        badge: "YAPAY ZEKA & PYTHON · 22 KASIM 2026",
        title: "Python ile Veri Odaklı Yazılım Geliştirmeye Sağlam Başlangıç",
        html: `
          <p>Python, okunabilir sözdizimi ve güçlü kütüphane ekosistemi sayesinde veri odaklı projeler ve yapay zeka çalışmaları için ideal bir başlangıç dilidir.</p>
          <p>Öncelikle temel veri yapıları (liste, sözlük, küme), dosya işleme ve fonksiyon tasarımında ustalaşmak; ardından veri analizi ve makine öğrenmesi araçlarına geçmeyi çok daha kolaylaştırır.</p>
        `
      }
    }
  };

  const openModal = (badge, title, html) => {
    modalBadge.textContent = badge;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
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
      if (item) openModal(item.badge, item.title, item.html);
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

  /* 6. Contact Form (Doğrulama + E-posta İstemcisi ile Gönderim) */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.fullName.value.trim();
      const email = contactForm.email.value.trim();
      const service = contactForm.service.value;
      const message = contactForm.message.value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Lütfen yıldızlı (*) zorunlu alanların tamamını doldurun.";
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
