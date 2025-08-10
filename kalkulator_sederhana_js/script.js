const angka1 = document.querySelector("#angka1");
const operator = document.querySelector("#operator");
const angka2 = document.querySelector("#angka2");
const hitung = document.querySelector("#hitung");
const hasil = document.querySelector("#hasil");

hitung.addEventListener("click", function(){
    let hasilHitung;
    const angkaPertama = parseFloat(angka1.value);
    const angkaKedua = parseFloat(angka2.value);
})

switch(operator.value) {
    case '+':
        hasilHitung = angkaPertama + angkaKedua;
        break;
    case '-':
        hasilHitung = angkaPertama - angkaKedua;
        break;
    case '*':
        hasilHitung = angkaPertama * angkaKedua;
        break;
    case '/':
        hasilHitung = angkaPertama / angkaKedua;
        break;
    default:
        hasilHitung = "";
}

hasil.textContent = `Hasil: ${hasilHitung}`;
