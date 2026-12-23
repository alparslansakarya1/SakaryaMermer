// Mobil menü
document.getElementById("menuButonu").onclick = function () {
  let menu = document.getElementById("menu");
  if (menu.className == "acik") {
    menu.className = "";
  } else {
    menu.className = "acik";
  }
};

// Ürün sayfaları: listedeki her isim için bir kutu ekler
function urunleriGoster(adlar, klasor) {
  let kutu = document.getElementById("urunListesi");
  for (let i = 0; i < adlar.length; i++) {
    let resim = "resimler/" + klasor + "/" + adlar[i] + ".jpg";
    kutu.innerHTML += '<div class="urun"><img src="' + resim + '"><p>' + adlar[i] + '</p></div>';
  }
}

// İletişim formu (mesaj gerçekten gönderilmez)
let gonder = document.getElementById("gonder");
if (gonder != null) {
  gonder.onclick = function () {
    let ad = document.getElementById("ad").value;
    let eposta = document.getElementById("eposta").value;
    let mesaj = document.getElementById("mesaj").value;
    let sonuc = document.getElementById("sonuc");

    if (ad == "" || eposta == "" || mesaj == "") {
      sonuc.innerHTML = "Lütfen tüm alanları doldurun.";
    } else {
      sonuc.innerHTML = "Teşekkürler " + ad + ", mesajınız alındı.";
    }
  };
}
