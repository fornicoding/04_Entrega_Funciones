import "./style.css";

const contadorElement = document.getElementById("numero-turno");
let turnoactual = 0;

const turnocustomizado = document.getElementById("turno-customizado");

function conseguirturnoactual () : void {
    if (contadorElement !== undefined && contadorElement !== null){
        contadorElement.innerHTML = turnoactual.toString().padStart(2,"0");
    }
}

function sumarturno () : void {
    turnoactual++;
    conseguirturnoactual();
} 

function restarturno () : void {
    if (turnoactual === 0) {
        resetturno();
        alert("No puedes bajar de 0");
    }
    else {
        turnoactual--;
        conseguirturnoactual();
    }

} 

function resetturno () : void {
    turnoactual = 0;
    conseguirturnoactual();
}

function turnopersonalizado () : void {
    if (turnocustomizado !== null && turnocustomizado !== undefined && contadorElement !== null && contadorElement !== undefined) {
        turnoactual = parseInt((turnocustomizado as HTMLInputElement).value);
        if (!isNaN(turnoactual) && turnoactual > 0) {
            conseguirturnoactual();
        }
        else {
            alert("Introduce un número mayor a 0");
        }
    }
}

const botonsumar = document.getElementById("btn-sumar");
const botonrestar = document.getElementById("btn-restar");
const botonreset = document.getElementById("btn-reset");

if (botonsumar !== null && botonsumar !== undefined) {
    botonsumar.addEventListener("click", () => sumarturno());
}

if (botonrestar !== null && botonrestar !== undefined) {
    botonrestar.addEventListener("click", () => restarturno());
}

if (botonreset !== null && botonreset !== undefined) {
    botonreset.addEventListener("click", () => resetturno());
}

const botonperso = document.getElementById("btn-perso");

if (botonperso !== null && botonperso !== undefined) {
    botonperso.addEventListener("click", () => turnopersonalizado ());
}