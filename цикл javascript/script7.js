// 12) Napishite kod kotoriy budet sprashivat login s pomosh prompt. Esli posetitel vvodit 'admin' to prompt zaprashivat parol esli nichego ne vvedeno ili najata klavisha
// ESC pokazat otmeneo v protivniom sluchae otobrazit 'ya vas ne znayu'. Parol proveryat tak:
// esli vveden parol 'ya glavniy' to vivodit 'Zdrastvyute'
// inache 'Neverniy parol'  Pri otmeneno 'Otmeneno'

let userName = prompt('Kto tam?', '')

if(userName === 'Admin'){

    let pass = prompt('parol', '');
    
    if(pass === 'ya glavniy'){
        alert('zdrastvyute');
    }else if(pass === '' || pass === null){
        alert('otmeneno');
    }else{
        alert('neverniy parol');
    }

}else if (userName === '' || userName === null){
    alert('otmeneno');
}else{
    alert('ya vas ne znayu');
}


