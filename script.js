// --- CONFIGURACIÓN ---
// Fecha calculada para que hoy sean 3 años, 8 meses y 17 días
const fechaInicio = new Date("2022-05-19T00:00:00"); 
const miNombre = "Tu Programador Favorito"; 
const mensajeAmor = "Desde el 19 de mayo de 2022, mi mundo cambió. Han pasado 3 años y cada día cuenta. Te amo mugrosa.";

// 1. Poner nombre en la firma
document.getElementById("myName").innerText = miNombre;

// 2. Función del Contador de Tiempo (¡Ahora con Años y Meses!)
function actualizarContador() {
    const ahora = new Date();
    
    let anos = ahora.getFullYear() - fechaInicio.getFullYear();
    let meses = ahora.getMonth() - fechaInicio.getMonth();
    let dias = ahora.getDate() - fechaInicio.getDate();

    // Ajuste si el día actual es menor al día de inicio (tomamos días del mes anterior)
    if (dias < 0) {
        meses--;
        // Obtenemos cuántos días tenía el mes anterior
        const mesAnterior = new Date(ahora.getFullYear(), ahora.getMonth(), 0);
        dias += mesAnterior.getDate();
    }

    // Ajuste si el mes es negativo (pasamos un año atrás)
    if (meses < 0) {
        anos--;
        meses += 12;
    }

    // Calculamos horas, minutos y segundos por separado para que se muevan
    const diferencia = ahora - fechaInicio;
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    // Mostramos el resultado formateado
    document.getElementById("counter").innerHTML = 
        `${anos} Años, ${meses} Meses, ${dias} Días<br>
        <span style="font-size: 0.8em">${horas}h : ${minutos}m : ${segundos}s</span>`;
}

setInterval(actualizarContador, 1000); // Actualiza cada segundo

// 3. Efecto de Máquina de Escribir
let i = 0;
const elementoTexto = document.getElementById("typewriter");
const velocidadEscritura = 50; 

function escribirTexto() {
    if (i < mensajeAmor.length) {
        // Si encontramos un salto de línea en el texto, usamos <br>
        if(mensajeAmor.charAt(i) === '\n') {
             elementoTexto.innerHTML += '<br>';
        } else {
             elementoTexto.innerHTML += mensajeAmor.charAt(i);
        }
        i++;
        setTimeout(escribirTexto, velocidadEscritura);
    }
}
window.onload = escribirTexto;

// 4. Lluvia de Corazones
function crearCorazon() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s"; 
    document.querySelector(".background-hearts").appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}
setInterval(crearCorazon, 300);