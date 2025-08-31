let numeroSecreto = 0;
let intentos =0;
let numerosSorteados = [];
let numeroMaximo =10;

function asignarTextoElemeto(elemento, texto) {
    let elementoHTML= document.querySelector(elemento);
    elementoHTML.innerHTML =texto;
    return;
}
console.log(intentos);
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    console.log(numeroSecreto);
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemeto('p',`Acertaste el numero en ${intentos} ${(intentos===1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemeto ('p','El numero es menor');
        } else{
            asignarTextoElemeto ('p','El numero es mayor');
    }
    intentos++;
    limpiarCaja();
    }
    return; 
}

function limpiarCaja() {
     document.querySelector('#valorUsuario').value ='';
}

function generarNumeroSecreto(params) {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(numerosSorteados);  
    // si ya sorteamos todos los numeros
    if (numerosSorteados.length == numeroMaximo) {
        asignarTextoElemeto ('p','ya se sortearon todos los numeros posibles');
    } else {
      //si el nuemro generado esta en la lista
      if (numerosSorteados.includes(numeroGenerado) ){
        return generarNumeroSecreto ();
      } else {
        numerosSorteados.push(numeroGenerado);
        return numeroGenerado;
     }
    } 
}

function condicionesIniciales(){
asignarTextoElemeto('h1','juego del numero secreto');
asignarTextoElemeto(`p','indica un numero de 1 al ${numeroMaximo}`);
 numeroSecreto = generarNumeroSecreto();
 intentos = 1;
}


function reiniciarJuego(){ 
    // limpiar caja
    limpiarCaja();
    // indicar mensaje de intervalo de nuemeros
    // genrar el numero aleatoreo
    // inicializar el numero de intentos    
    condicionesIniciales();
    // deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');

}

condicionesIniciales();





/*
 console.log (typeof(numeroDeUsuario));
    console.log (numeroSecreto);
    console.log (typeof(numeroSecreto));
    console.log (numeroDeUsuario);
    console.log (numeroDeUsuario === numeroSecreto); 
  */  