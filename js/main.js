(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('bg-white shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('bg-white shadow-sm').css('top', '-150px');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Header carousel
    $(".header-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        loop: true,
        dots: true,
        items: 1
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        items: 1,
        autoplay: true,
        smartSpeed: 1000,
        animateIn: 'fadeIn',
        animateOut: 'fadeOut',
        dots: true,
        loop: true,
        nav: false
    });
    
})(jQuery);


(function () {
  var bolum = document.getElementById('rakamlarla-asiyan');
  if (!bolum) return;

  /* Hareketi azaltmayı seçen kullanıcılar için animasyon kapalı (erişilebilirlik) */
  var hareketsiz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- 1) Sayılar: 0'dan hedefe doğru sayarak gelir --- */
  function sayaclariBaslat() {
    document.querySelectorAll('.sayac').forEach(function (el) {
      var hedef = parseInt(el.dataset.hedef, 10);
      if (hareketsiz) { el.textContent = hedef.toLocaleString('tr-TR'); return; }

      var sure = 2000, baslangic = null;
      function adim(zaman) {
        if (!baslangic) baslangic = zaman;
        var oran = Math.min((zaman - baslangic) / sure, 1);
        var yumusak = 1 - Math.pow(1 - oran, 3);   /* sonlara doğru yavaşlar */
        el.textContent = Math.round(yumusak * hedef).toLocaleString('tr-TR');
        if (oran < 1) requestAnimationFrame(adim);
      }
      requestAnimationFrame(adim);
    });
  }

 /*Grafikler*/ 
  function cubukGrafik(id, etiketler, veri, ad, yatay, birim) {
    new Chart(document.getElementById(id), {
      type: 'bar',
      data: {
        labels: etiketler,
        datasets: [{
          label: ad,
          data: veri,
          backgroundColor: '#0B5A5D',
          hoverBackgroundColor: '#D49B2A',
          borderRadius: 4
        }]
      },
      options: {
        indexAxis: yatay ? 'y' : 'x',
        maintainAspectRatio: false,
        animation: hareketsiz ? false : { duration: 1800, easing: 'easeOutQuart' },
        plugins: { legend: { display: false } },
        scales: {
          [yatay ? 'x' : 'y']: {
            beginAtZero: true,
            ticks: { callback: function (v) { return (birim || '') + v; } }
          }
        }
      }
    });
  }

  function grafikleriCiz() {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.font.family = '"Segoe UI", system-ui, sans-serif';
    Chart.defaults.color = '#1C1F22';

    cubukGrafik('grafikDonem',
      ["1960'lar", "1970'ler", "1980'ler", "1990'lar", "2000'ler", 'Günümüz'],
      [16, 26, 18, 14, 10, 16], 'İlgi oranı (%)', false, '%');

    cubukGrafik('grafikUrun',
      ['Salon', 'Mutfak', 'Yatak Odası'],
      [34, 27, 25], 'Ürün sayısı', true);

    cubukGrafik('grafikMusteri',
      ['2022', '2023', '2024', '2025', '2026'],
      [180, 390, 640, 930, 1240], 'Toplam müşteri', false);
  }

  /* --- 3) Bölüm ekrana gelince ikisini birden başlat (bir kez) --- */
  function baslat() { sayaclariBaslat(); grafikleriCiz(); }

  if ('IntersectionObserver' in window) {
    var gozlemci = new IntersectionObserver(function (kayit) {
      if (kayit[0].isIntersecting) { baslat(); gozlemci.disconnect(); }
    }, { threshold: 0.25 });
    gozlemci.observe(bolum);
  } else {
    baslat();
  }
})();


(function () {
  // Kaydırdıkça yan menüde o an görünen dönemi işaretler
  var linkler = Array.prototype.slice.call(document.querySelectorAll('#donemMenu a'));
  var bolumler = linkler.map(function (a) { return document.querySelector(a.getAttribute('href')); });

  function takip() {
    var aktif = bolumler[0];
    bolumler.forEach(function (b) { if (b.getBoundingClientRect().top <= 140) aktif = b; });
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) aktif = bolumler[bolumler.length - 1];
    linkler.forEach(function (a) { a.classList.toggle('aktif', a.getAttribute('href') === '#' + aktif.id); });
  }
  window.addEventListener('scroll', takip, { passive: true });
  window.addEventListener('resize', takip);
  takip();
})();
 /*İLETİİSİM */
 (function () {
  var form = document.getElementById('geriBildirimForm');
  
  if (!form) return;   // bu sayfada form yoksa hiçbir şey yapma

  var durum = document.getElementById('formDurum');
  var btn = form.querySelector('button[type="submit"]');

  // Gönderim mantığı: bu bilgiler müşteri ilişkileri temsilcisine e-postayla iletilecektir.
  var TEMSILCI_EPOSTA = 'musteri@asiyan.com';

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Boş alan kontrolü
    if (!form.checkValidity()) {
      durum.className = 'alert alert-warning mt-3';
      durum.textContent = 'Lütfen tüm alanları doğru şekilde doldurun.';
      form.reportValidity();
      return;
    }

    var veri = {
      alici: TEMSILCI_EPOSTA,
      gonderen: form.eposta.value.trim(),
      baslik: form.baslik.value.trim(),
      icerik: form.icerik.value.trim()
    };

    // Gönderim simülasyonu (sunucu kodu yok)
    btn.disabled = true;
    btn.textContent = 'Gönderiliyor...';
    durum.className = '';
    durum.textContent = '';

    setTimeout(function () {
      console.log('Müşteri ilişkilerine iletilecek veri:', veri);
      durum.className = 'alert alert-success mt-3';
      durum.textContent = 'Mesajınız müşteri ilişkileri temsilcisine iletildi. Teşekkür ederiz!';
      form.reset();
      btn.disabled = false;
      btn.textContent = 'Gönder';
    }, 800);
  });
})();