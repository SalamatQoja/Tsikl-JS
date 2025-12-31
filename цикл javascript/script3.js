// 4) Nayti summu i proizvedenietsifr, vvedennogo naturalnogo chislo.
//  naprimer esli vvedennogo chislo 325 to summa ego tsifr ravna 10 (3+2+5), a proizvedenie 30 (3*2*5). 

function sumOfDigits(num) {
     let sum = 0;
     for (; num > 0; num = Math.floor(num / 10)) {
         sum += num % 10;
     }
     return sum;
 }
 
 console.log(sumOfDigits(325));



