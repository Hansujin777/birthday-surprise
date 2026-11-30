
const openButton = document.getElementById("openButton");
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("birthdayMusic");
const birthdayMessage = document.getElementById("birthdayMessage");

const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

// Pesan ulang tahun
const message = `
Selamat Ulang Tahun Desifa Puspitasari, Pacarnya ido! ♡

Selamat Ulang Tahun yang ke-21 Sayangg, Ido harap Tahun ini
menjadi salah satu tahun terbaiknya desi, semoga makin tumbuh,
makin sukses untuk perkuliahannya, dilancarkan rezeki,
diberikan kesehatan yahh, dan satu hal yang paling ido harap 
semoga tahun ini dan tahun tahun berikutnya kita masih
selalu bersama yahh sayang, pokoknya good things be with you ♡

Ohh iyaa tapi sebelum itu, ido minta maaf yahh kalau kemarin 
ido bikin desi marah, bahkan mungkin bikin hari harinya desi 
jadi kurang bersemangat, i know its my fault, ido terlalu tinggi
egonya, bahkan susah untuk turunin egonya, ido harap desi maafin 
ido yahh, dan kasih kesempatan ke ido buat evaluasi soal kesalahan
yang ido bikin. So, maaf yah sayang and happy birthday!!
`;

// Tombol membuka website
openButton.addEventListener("click", async () => {

  welcome.classList.add("hidden");
  mainContent.classList.remove("hidden");

  // Memulai musik setelah interaksi pengguna
  music.volume = 0.4;

  try {
    await music.play();
  } catch (error) {
    console.log("Musik belum bisa diputar:", error);
  }

  // Efek tulisan berjalan
  let index = 0;

  birthdayMessage.textContent = "";

  function typeWriter() {
    if (index < message.length) {
      birthdayMessage.textContent += message.charAt(index);
      index++;

      setTimeout(typeWriter, 35);
    }
  }

  typeWriter();

});

// Tombol kejutan
surpriseButton.addEventListener("click", () => {

  surpriseMessage.classList.remove("hidden");

  surpriseButton.textContent = "Surprise Unlocked! ♡";

  surpriseButton.disabled = true;

});
