// 14. Найти наибольший общий делитель двух заданных натуральных чисел, используя алгоритм Евклида.

let str1, str2;

str1 = prompt('vediste pervoe chislo','');
let num1 = parseInt(str1);
str2 = prompt('vedite vtoroe chislo','');
let num2 = parseInt(str2);

while(num1!= 0 && num2!= 0){
    if(num1 > num2){
        num1 = num1 % num2;
    }else{
        num2 = num2%num1;
    }
    document.write('naybolshim obshim delitelem chisel'  + num1 + 'i' + num2 +  'yavlaetsya chislo...')

}