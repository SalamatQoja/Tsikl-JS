// 7) pochitat chetnie i nechetnie tsifri vvedennogo naturalnogo chislo . 
// Naprimer esli vedeno chislo 34560 to unego 3 chetnie tsifri (4,6,0) i 2 ne chetine (3, 5)

let key = 2;
while(key < 7){
    if(key % 2 == 0)
        console.log(key);

    key++;
    if(key % 2 == 1)
        console.log(key);

}