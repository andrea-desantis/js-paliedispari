// Chiedere all’utente di inserire una parola
// Creare una funzione per capire se la 
// parola inserita è palindroma 
// (NON usare split, reverse e join)
let parola = prompt('inserisci una parola');
function ePalindroma(parola){
    let parola2 = "";
    let lunghezza = parola.length;
   
    let palindroma;
    for(let i = lunghezza - 1; i >= 0; i--){

        parola2 = parola2 + parola [i];
       
    }
    console.log( parola);
    console.log( parola2);
    if(parola === parola2){
        return  'la parola è palindroma';
    }
    else{
        return  'la parola non è palindroma';
    }
    palindroma;
}

let risultato = ePalindroma(parola);
console.log(risultato);