function sapa(){
  document.getElementById("hasil").innerHTML =
  "Halo, saya Dean. Website ini didesain langsung menggunakan figma, dan dibantu ai dalam eksplorasi code css juga java";
}

function gantiBackground(){
  const body = document.body;
  body.style.background =
  "linear-gradient(to bottom, #000000, #f00000, #0055cc)";
}

function tampilkanWaktu(){
  const waktu = new Date();
  document.getElementById("hasil").innerHTML =
  "Waktu sekarang : " + waktu.toLocaleTimeString();
}

function kirimPesan(){
  alert("Pesan berhasil dikirim!");
}