// 3) S formirovat iz vvedennogo chislo obratnoe poraydku vxodyashix v nego tsifr i vivesti na ekran.
//  Naprimer, esli vvedeno chislo 3486, to nado vivesti chislo 6843 

function reverseNumber(num) {
    let reversedNum = parseInt(num.toString().split('').reverse().join(''));
    return (num < 0) ? -reversedNum : reversedNum;
  }
   
  console.log(reverseNumber(3486));