const display = document.getElementById("hasil");

function tambah(angka){
    display.value += angka;
}
function hapus(){
    display.value = "";
}
function hitung(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "";
    }
}