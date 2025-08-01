let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados =  [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHtml = document.querySelector(elemento);
    elementoHtml.innerHTML = texto;
    return;
}


function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);
   
    console.log (numeroSecreto);
    if (numeroUsuario === numeroSecreto){
        asignarTextoElemento (`p`, `Acertaste el numero en ${intentos} ${(intentos === 1) ? `vez` : `veces`}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        //el usuario no acerto
        if (numeroUsuario > numeroSecreto) {
            asignarTextoElemento ("p", "El numero secreto es menor");
        } else {
            asignarTextoElemento ("p", "El numero secreto es mayor");
        }
        intentos = intentos + 1;
        limpiarCaja();

    }
    return;
}

function limpiarCaja() {
    let valorCaja = document.querySelector("#valorUsuario");
    valorCaja.value = "";
}
    

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p", "Ya se sortearon todos los numeros posibles");
    } else  {
        //si el numero generado esta incluido en la lista
         if (listaNumerosSorteados.includes(numeroGenerado)){
             return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }    
}

function condicionesIniciales() {
    asignarTextoElemento("h1", "Juego del número secreto");
    asignarTextoElemento("p", `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}
    
function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //indicar mensaje de intervalo de numeros
    //generar el numero aleatorio
    //inicializar el numero de intentos
    condicionesIniciales();
    intentos = 1;
    //deshabilitar el boton de juego
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
}    

condicionesIniciales();