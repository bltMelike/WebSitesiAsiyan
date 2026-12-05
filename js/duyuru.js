
(function () {
  /* data-id ile kartlar eşleşir. Paragraflar ayrı ayrı yazılır.
     Metinde çift tırnak gerekirse “ ” kullan, düz " yazma. */
  var duyurular = {
    1: {
      baslik: "Ev Dizaynı Güncellemesi: Eski zamana geri dönüş",
      paragraflar: [
        "Günümüz ev tasarımlarında geçmişe dönüş belirgin bir eğilim haline geldi. 1960'lar ve 1970'lerin konik ayaklı koltukları, ceviz ve tik kaplamalı dolapları, kadife kumaşları ve toprak tonları bugünün evlerine yeniden giriyor.",
        "Bu geri dönüşün arkasında sürdürülebilirlik anlayışı da var. İnsanlar yeni ürün almak yerine dayanıklı dönem parçalarını yeniden keşfediyor ve farklı dönemlerin eşyalarını aynı salonda bir araya getiriyor. Aşiyan'ın dönem koleksiyonları da bu karma ve sıcak görünümü kolaylaştırmak için hazırlandı."
      ],
      ekler: []
    },
    2: {
      baslik: "1970'ler koleksiyonu yayında",
      paragraflar: [
        "Koyu ceviz kaplamalar, fitilli kadife kumaşlar ve kalın tüylü halılarla 70'lerin sıcak salonları bugüne taşındı. Yanık turuncu, hardal ve avokado yeşili gibi toprak tonları koleksiyonun ana rengini oluşturuyor.",
        "Alçak ve derin oturma grupları, makrome detaylar ve seramik objelerle tamamlanan bu seçki, sohbetin merkezde olduğu samimi evler için tasarlandı. Koleksiyonun tüm parçalarını Ürünlerimiz bölümünde inceleyebilirsiniz."
      ],
      ekler: []
    },
    3: {
      baslik: "Biliyor muydunuz? Eski duvar kağıtlarının canlı renkleri zehirliydi",
      paragraflar: [
        "Sanayi Devrimi ile birlikte canlı renkler ucuzladı ve Viktorya dönemi İngiltere, Avrupa ve Amerika'sında burjuva evlerinin salon ve yemek odalarında duvar kağıtları ile yağlı boyalar çok moda oldu. Ancak bu renklerin birçoğu zehirli maddelerle elde ediliyordu. Parlak yeşiller arsenik içeriyordu. Kırmızı ve turuncu tonlarda ise kurşun, cıva ve arsenik bileşikleri kullanılıyordu.",
        "Evlerdeki nem ve küf, arsenikli duvar kağıtlarından zehirli gaz çıkmasına yol açtığı düşünülüyor. Kurşunlu boyalar ise döküldükçe toz haline geliyor, ev halkında yıllar içinde kronik zehirlenmelere neden oluyordu. Bugün bu pigmentlerin kullanımı yasak, yerlerini güvenli boyalar aldı. Aşiyan'da dönem renklerini, eski evlerin görünümünü yaşatan ama sağlığı tehdit etmeyen güvenli boya ve kaplamalarla sunuyoruz."
      ],
      ekler: []
    },
    4: {
      baslik: "Biliyor muydunuz? Mutfak tezgahlarının “formica”sı aslında bir yalıtım malzemesiydi",
      paragraflar: [
        "Formica adı, “mikanın yerine” anlamına gelir. 1910'ların başında Amerika'da geliştirilen bu malzeme, elektrik yalıtımında kullanılan mikanın ucuz bir alternatifi olarak ortaya çıktı. Sonradan reçine emdirilmiş kağıt katmanlarının sıkıştırılmasıyla elde edilen sert ve dayanıklı yüzey, dekoratif kullanıma uygun olduğu fark edilince mutfaklara girdi.",
        "1950'lerde pastel renkler ve desenlerle üretilen laminat, kolay silinebilir ve lekelenmez yapısıyla mutfak tezgahlarının, masaların ve dolapların favorisi oldu. Aşiyan'ın 1960'lar mutfak kurgusunda gördüğünüz parlak laminat dolaplar bu mirasın devamıdır."
      ],
      ekler: []
    },
    5: {
      baslik: "Biliyor muydunuz? Bugünkü yerleşik mutfakların atası 1926'da tasarlandı",
      paragraflar: [
        "Avusturyalı mimar Margarete Schütte-Lihotzky, 1926'da Frankfurt'taki toplu konut projeleri için “Frankfurt Mutfağı” adlı bir tasarım geliştirdi. Dar bir alanda yemek hazırlamanın en az adımla yapılabilmesi için tezgah, dolap, ocak ve depolama alanları ölçülü bir düzenle yan yana dizildi. Binlerce evde kullanılan bu mutfak, modern yerleşik mutfakların atası kabul edilir.",
        "Bu tasarım anlayışı, sonraki on yıllarda mutfakların nasıl planlandığını değiştirdi. Bugün tezgah, ocak ve dolapların birlikte tasarlanmasını normal karşılamamızın nedeni, bir asırlık bu fikirdir."
      ],
      ekler: []
    },
    6: {
      baslik: "Biliyor muydunuz? Eames koltuğu, eski İngiliz club koltuğuna modern bir cevaptı",
      paragraflar: [
        "Charles ve Ray Eames çifti, 1956'da Herman Miller için tasarladıkları Lounge Chair ve Ottoman setini tanıttı. Tasarım, eski İngiliz club koltuklarının derin ve rahat havasını, o zamanın yeni teknolojisi olan kıvrılmış kontrplak kabuklarla yeniden yorumluyordu.",
        "İlk üretimlerde koyu renkli gülağacı kaplama ve deri minderler kullanıldı. Aradan yaklaşık yetmiş yıl geçmesine rağmen hâlâ üretilen bu koltuk, 1950'ler ve 60'lar modern salonlarının simgesi sayılıyor."
      ],
      ekler: []
    },
    7: {
      baslik: "Biliyor muydunuz? 80'lerin renkli mobilyaları Milano'da bir grup tasarımcıdan çıktı",
      paragraflar: [
        "İtalyan tasarımcı Ettore Sottsass'ın başını çektiği bir grup tasarımcı, 1980'in sonunda Milano'da Memphis Grubu'nu kurdu ve ilk koleksiyonlarını 1981'de sergiledi. Grubun adının, toplantı sırasında çalan bir Bob Dylan şarkısından geldiği anlatılır.",
        "Memphis tasarımları o güne kadar “iyi zevk” sayılan sade çizgilere karşı çıkıyordu: laminat yüzeyler, parlak renkler, geometrik desenler ve beklenmedik formlar. 80'lerin cesur renk kontrastları ve geometrik halıları bu akımdan beslenmiştir."
      ],
      ekler: []
    }
  };

  var modal = document.getElementById("asiyanDuyuruModal");

  /* Modal açılırken, tıklanan butonun data-id'sine göre içeriği doldur */
  modal.addEventListener("show.bs.modal", function (olay) {
    var buton = olay.relatedTarget;
    var d = duyurular[buton.getAttribute("data-id")];
    if (!d) return;

    /* Tarih: tıklanan kartın üstündeki tarihten otomatik alınır */
    var kart = buton.closest(".asiyan-duyuru-kart");
    document.getElementById("asiyanModalTarih").textContent =
      kart.querySelector(".asiyan-tarih").textContent.trim();

    document.getElementById("asiyanModalBaslik").textContent = d.baslik;

    /* İçerik: paragraflar arasına boşluk koyarak yaz (p içinde p açmamak için br kullanılır) */
    var icerik = document.getElementById("asiyanModalIcerik");
    icerik.textContent = "";
    d.paragraflar.forEach(function (metin, i) {
      if (i > 0) {
        icerik.appendChild(document.createElement("br"));
        icerik.appendChild(document.createElement("br"));
      }
      icerik.appendChild(document.createTextNode(metin));
    });

    /* Ekler (PDF, Word, resim): { ad: "Katalog.pdf", url: "dosyalar/katalog.pdf" } */
    var ekler = document.getElementById("asiyanModalEkler");
    ekler.textContent = "";
    d.ekler.forEach(function (e) {
      var a = document.createElement("a");
      a.href = e.url;
      a.textContent = e.ad;
      a.className = "btn btn-outline-primary btn-sm me-2 mb-2";
      a.setAttribute("download", "");
      ekler.appendChild(a);
    });
  });
})();