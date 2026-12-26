function vaqt()
{
    let matn1 = document.getElementById("m1");
    let matn2 = document.getElementById("m2");

    matn1.style.wordSpacing ="25px";

    let hozir = new Date();
    let yil = hozir.getFullYear();
    let oy = hozir.getMonth()+1;
    let kun = hozir.getDate();
    let soat = hozir.getHours();
    let minut = hozir.getMinutes();
    let sekunt = hozir.getSeconds();

    matn1.innerHTML=soat+":"+minut+":"+sekunt
    matn2.innerHTML=kun+"."+oy+"."+yil

    setInterval("vaqt()" ,1000)

    




}