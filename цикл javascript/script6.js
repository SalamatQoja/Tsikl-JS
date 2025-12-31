// 9) Napisat progarammu kotoraya budet skladivat vichitat, umnojat ili delit dva chislo. Chislo i znak opeartsi vvodyatsya polzovateliem.
//  Posle vipolnenye vichislenya programma ne doljna zavershaetsya, a doljna zaprashivat novie dannie dlya vichisleni. Zavesrshenie programma doljna vipolnayetsya pri vivode simvola '0'
//  v kachestve  znaka operatsya. esli polzovatel vvodit neverniy znak(ne '0' '+ ' '-' '*' '/'), to programma doljna sobshat emu ob oshibke i snova zaprashivat znak operatsii.
// Takje sobshat nevozmojno deleniye na NodeList, esli on vvel 0 v kachestve delitelya

function multiplyBy()
{
        num1 = document.getElementById("firstNumber").value;
        num2 = document.getElementById("secondNumber").value;
        document.getElementById("result").innerHTML = num1 * num2;
}

function divideBy()
{
         num1 = document.getElementById("firstNumber").value;
         num2 = document.getElementById("secondNumber").value;
 document.getElementById("result").innerHTML = num1 / num2;
}
