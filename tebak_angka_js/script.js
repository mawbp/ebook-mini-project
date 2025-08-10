let angkaAcak = Math.floor(Math.random() * 100) + 1;
let benar = false;

document.getElementById("cek").addEventListener("click", function(){
    const input = document.getElementById("tebakan").value;
    const tebakan = parseInt(input);
    const tombol = document.getElementById("cek");
    const hasil = document.getElementById("hasil");
    if (!benar) {
        if (isNaN(tebakan)) {
            hasil.textContent = "Masukkan angka yang valid";
        } else if (tebakan < angkaAcak) {
            hasil.textContent = "Tebakanmu terlalu kecil!";
        } else if (tebakan > angkaAcak) {
            hasil.textContent = "Tebakanmu terlalu besar!";
        } else {
            hasil.textContent = "🎉 Selamat!, Tebakanmu benar";
            benar = true;
            tombol.textContent = "Main Lagi";
        }
    } else {
        angkaAcak = Math.floor(Math.random() * 100) + 1;
        benar = false
        tombol.textContent = "Cek Jawaban";
        hasil.textContent = "Selamat menebak!";
        document.getElementById("tebakan").value = "";
    }  
})