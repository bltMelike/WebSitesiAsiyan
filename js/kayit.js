(function () {
  var form = document.querySelector('.asiyan-auth-form');
  if (!form) return;

  var mesaj = document.getElementById('authMesaj');

  /* "Şifreyi göster" kutusu: formdaki tüm şifre alanlarını açar/kapatır */
  var goster = form.querySelector('[data-sifre-goster]');
  if (goster) {
    goster.addEventListener('change', function () {
      form.querySelectorAll('input[data-sifre]').forEach(function (alan) {
        alan.type = goster.checked ? 'text' : 'password';
      });
    });
  }

  /* Şifre tekrar alanı: ilk şifreyle eşleşmiyorsa geçersiz say */
  var tekrar = form.querySelector('[data-eslesme]');
  function eslesmeKontrol() {
    if (!tekrar) return;
    var asil = document.getElementById(tekrar.dataset.eslesme);
    tekrar.setCustomValidity(tekrar.value !== asil.value ? 'Şifreler eşleşmiyor' : '');
  }
  if (tekrar) {
    tekrar.addEventListener('input', eslesmeKontrol);
    document.getElementById(tekrar.dataset.eslesme).addEventListener('input', eslesmeKontrol);
  }

  /* Gönderme: sunucu yok, sadece doğrulama ve yönlendirme */
  form.addEventListener('submit', function (olay) {
    olay.preventDefault();
    eslesmeKontrol();
    mesaj.className = 'asiyan-auth-mesaj';
    mesaj.textContent = '';

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      var ilkHata = form.querySelector(':invalid');
      if (ilkHata) ilkHata.focus();
      return;
    }

    mesaj.textContent = form.dataset.basari;
    mesaj.classList.add('basarili');
    setTimeout(function () { window.location.href = form.dataset.yonlendir; }, 1500);
  });
})();