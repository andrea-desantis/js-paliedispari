// L’utente sceglie pari o dispari e inserisce un numero da 1 a 5.
// Generiamo un numero random (sempre da 1 a 5) per il computer 
// (usando una funzione).
// Sommiamo i due numeri
// Stabiliamo se la somma dei due numeri è pari o dispari 
// (usando una funzione)
// Dichiariamo chi ha vinto.
let sceltaUtente = prompt('scegli: pari o dispari?').toLowerCase();
let numeroUtente = parseInt(prompt('inserisci un numero da 1 a 5'));

function numeroCasuale(){
    let numero = Math.floor(Math.random() * 5 ) + 1;
    return numero;
}
function sommaPariDispari(numeroUtente, numeroPc){
    
    let somma = numeroUtente + numeroPc;

    if(somma % 2 === 0){
        return 'vince pari';
    }else{
        return 'vince dispari';
    }

}
let numeroPc = numeroCasuale();
let risultato = sommaPariDispari(numeroUtente, numeroPc);

if(sceltaUtente === 'pari' || sceltaUtente === 'dispari'){

    if(0<numeroUtente && numeroUtente<=5){
        console.log(`il computer ha scelto ${numeroPc}`);
        console.log(risultato);
    } else {
        console.log('numero non valido, ricaricare la pagina.');
    }

} else{
    console.log('errore: ricarica la pagina e riprova scrivendo solo pari o dispari senza ulteriori caratteri o spazi.');
}
