import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Game from './Game';
import Swal from 'sweetalert2';

let player1;
let player2;
let personaje1 = "";
let personaje2 = "";
let turnoJugador = 'player1'; // empieza el turno del jugador 1
let victorias1 = 0;
let victorias2 = 0;


const bloquearBotonesJugador = (player) => {
    const botones = player === 'player1' 
        ? document.querySelectorAll('#batalla .player1 button')
        : document.querySelectorAll('#batalla .player2 button');
    
    botones.forEach(btn => btn.disabled = true);
};

const habilitarBotonesJugador = (player) => {
    const botones = player === 'player1' 
        ? document.querySelectorAll('#batalla .player1 button')
        : document.querySelectorAll('#batalla .player2 button');
    
    botones.forEach(btn => btn.disabled = false);
};

// --- VALIDACIÓN DE RECURSOS ---
const validarRecurso = (player, tipoAccion) => {
    if (tipoAccion === "semilla" && player.getVida() >= 1000 && player.getEnergia() >= 1000) {
        Swal.fire({
            icon: "warning",
            title: "No puedes usar Semilla",
            text: "Tus barras de vida y energía ya están llenas",
            timer: 1500,
            showConfirmButton: false
        });
        return false;
    }
    if (tipoAccion === "ki" && player.getKi() >= 1000) {
        Swal.fire({
            icon: "warning",
            title: "No puedes cargar Ki",
            text: "Tu barra de Ki ya está llena",
            timer: 1500,
            showConfirmButton: false
        });
        return false;
    }
    if ((tipoAccion === "basico" || tipoAccion === "especial") && player.getEnergia() <= 0) {
        Swal.fire({
            icon: "warning",
            title: "No puedes usar esta habilidad",
            text: "Te falta energía para usar ataques",
            timer: 1500,
            showConfirmButton: false
        });
        return false;
    }
    return true;
};

// --- NUEVA FUNCIÓN DE EJECUCIÓN DE ACCIONES ---
const ejecutarAccion = (player, accionCallback) => {
    if (player !== turnoJugador) {
        Swal.fire({
            icon: 'warning',
            title: '¡No es tu turno!',
            text: 'Espera a que el otro jugador realice su acción',
            timer: 1500,
            showConfirmButton: false
        });
        return;
    }

    // Ejecutar la acción
    accionCallback();

    // Cambiar turno al otro jugador
    turnoJugador = player === 'player1' ? 'player2' : 'player1';

    // Bloquear botones del jugador que acaba de actuar y habilitar del otro
    bloquearBotonesJugador(player);
    habilitarBotonesJugador(turnoJugador);
};

const accionesPersonaje = {
    "Cell": {
        "basico": { img: "Cell/basico.png", msj: "Mondongo" },
        "especial": { img: "Cell/especial.png", msj: "Mondongo Especial" },
        "semilla": { img: "Cell/energia.png", msj: "Curacion maxima" },
        "ki": { img: "Cell/curar.png", msj: "Tiren paroooo" }
    },
    "Gohan": {
        "basico": { img: "Gohan/basico.png", msj: "Kame Hame Ha" },
        "especial": { img: "Gohan/especial.png", msj: "copia del Kame Hame Ha" },
        "semilla": { img: "Gohan/curar.png", msj: "Le avientan un bolillo" },
        "ki": { img: "Gohan/energia.png", msj: "Cargar Ki" }
    },
    "Gogueta": {
        "basico": { img: "Gogueta/basico.png", msj: "Kame Hame Ha" },
        "especial": { img: "Gogueta/especial.png", msj: "Mas Kame Hame Ha" },
        "semilla": { img: "Gogueta/curar.png", msj: "Curacion maxima" },
        "ki": { img: "Gogueta/energia.png", msj: "Cargar Ki" }
    },
    "Goku": {
        "basico": { img: "Goku/basico.png", msj: "Kame Hame Ha" },
        "especial": { img: "Goku/especial.png", msj: "Bomba Yucateca" },
        "semilla": { img: "Goku/curar.png", msj: "Curacion maxima" },
        "ki": { img: "Goku/energia.png", msj: "Cargar Ki" }
    },
    "Pikoro": {
        "basico": { img: "Pikoro/basico.png", msj: "Kame Hame Ha" },
        "especial": { img: "Pikoro/especial.png", msj: "Mas Kame Hame Ha" },
        "semilla": { img: "Pikoro/curar.png", msj: "Curacion maxima" },
        "ki": { img: "Pikoro/energia.png", msj: "Cargar Ki" }
    },
    "Trunks": {
        "basico": { img: "Trunks/basico.png", msj: "Kame Hame Ha" },
        "especial": { img: "Trunks/especial.png", msj: "Mas Kame Hame Ha" },
        "semilla": { img: "Trunks/curar.png", msj: "Curacion maxima" },
        "ki": { img: "Trunks/energia.png", msj: "Cargar Ki" }
    },
    "Veguetta": {
        "basico": { img: "Veguetta/basico.png", msj: "Kame Hame Ha" },
        "especial": { img: "Veguetta/especial.png", msj: "Bomba Yucatecaa!" },
        "semilla": { img: "Veguetta/curacion.png", msj: "Curacion maxima" },
        "ki": { img: "Veguetta/energia.png", msj: "Cargar Ki" }
    },
    "Veguito": {
        "basico": { img: "Veguito/basico.png", msj: "Kame Hame Ha" },
        "especial": { img: "Veguito/especial.png", msj: "Mas Kame Hame Ha" },
        "semilla": { img: "Veguito/curar.png", msj: "Curacion maxima" },
        "ki": { img: "Veguito/energia.png", msj: "Cargar Ki" }
    }
};

const alertAtack = (personaje, accion) => {
    let timerInterval;
    Swal.fire({
        title: accionesPersonaje[personaje][accion].msj,
        imageUrl: `./public/img/${accionesPersonaje[personaje][accion].img}`,
        imageWidth: 200,
        imageHeight: 200,
        background: "none",
        html: "<b></b>",
        backdrop: `rgba(221, 255, 0, 1)`,
        timer: 2000,
        willClose: () => {
            clearInterval(timerInterval);
        }
    });
};

// --- FUNCIÓN PARA VERIFICAR SI EL JUEGO TERMINA ---
const verificarFinJuego = () => {
    if (player1.getVida() <= 0 || player2.getVida() <= 0) {
        // Determinar ganador
        let ganador = player1.getVida() > 0 ? player1 : player2;
        if (ganador === player1) {
    victorias1++;
    document.getElementById("victorias1").innerText = `Victorias: ${victorias1}`;
} else {
    victorias2++;
    document.getElementById("victorias2").innerText = `Victorias: ${victorias2}`;
}


        // Incrementar contador de victorias
        ganador.ganarVictoria();

        // Actualizar DOM de victorias
        document.getElementById("victorias1").innerText = `Victorias: ${player1 ? player1.getVictorias() : 0}`;
        document.getElementById("victorias2").innerText = `Victorias: ${player2 ? player2.getVictorias() : 0}`;

        // Alerta de victoria y opción de revancha
        Swal.fire({
            title: `${ganador.getNombre()} ha ganado!`,
            text: "¿Quieres la revancha?",
            icon: "success",
            showCancelButton: true,
            confirmButtonText: "Sí",
            cancelButtonText: "No",
        }).then((result) => {
            if (result.isConfirmed) {
                // ----------------------
                // REINICIAR CON LOS MISMOS PERSONAJES
                // ----------------------
                player1.reset();
                player2.reset();

                // Actualizamos las barras visuales
                actualizarBarrasJugador(player1, "vida1", "energia1", "ki1");
                actualizarBarrasJugador(player2, "vida2", "energia2", "ki2");

                // Reiniciamos el turno
                turnoJugador = 'player1';
                habilitarBotonesJugador('player1');
                bloquearBotonesJugador('player2');

                // Mensaje de nueva ronda
                Swal.fire({
                    icon: 'info',
                    title: '¡Nueva ronda!',
                    text: 'El combate reinicia con los mismos personajes.',
                    timer: 2000,
                    showConfirmButton: false
                });

            } else {
                // ----------------------
                // REINICIO COMPLETO (NO)
                // ----------------------

                // Limpiar variables y objetos
                player1 = null;
                player2 = null;
                personaje1 = "";
                personaje2 = "";
                turnoJugador = 'player1';

                // Ocultar pantalla de batalla
                document.getElementById("batalla").classList.add("d-none");

                // Mostrar pantallas de selección
                document.getElementById("jugador1").classList.remove("d-none");
                document.getElementById("jugador2").classList.remove("d-none");

                // Limpiar nombres e imágenes
                document.getElementById("username1").innerText = "";
                document.getElementById("username2").innerText = "";
                document.getElementById("img_personaje1").src = "";
                document.getElementById("img_personaje2").src = "";

                // Limpiar inputs
                document.getElementById("username_py1").value = "";
                document.getElementById("username_py2").value = "";

                // Limpiar selección de botones
                const botones1 = document.querySelectorAll("#seleccion_personaje_py1 button");
                botones1.forEach(btn => {
                    btn.classList.remove("btn-warning");
                    btn.classList.add("btn-danger");
                });

                const botones2 = document.querySelectorAll("#seleccion_personaje_py2 button");
                botones2.forEach(btn => {
                    btn.classList.remove("btn-warning");
                    btn.classList.add("btn-primary");
                });

                // Reiniciar barras de vida, energía y Ki
                ["vida1","energia1","ki1","vida2","energia2","ki2"].forEach(id => {
                    document.getElementById(id).style.width = `0%`;
                    document.getElementById(id).innerText = `0`;
                });

                // Reiniciar victorias a 0 porque no hay jugadores activos
                document.getElementById("victorias1").innerText = `Victorias: 0`;
                document.getElementById("victorias2").innerText = `Victorias: 0`;

                // Mensaje de vuelta al menú
                Swal.fire({
                    icon: 'info',
                    title: 'Volviendo al menú principal...',
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    }
};



// --- BOTONES Y SELECCIÓN DE PERSONAJES ---
// Botones aceptar
let btn_py1 = document.getElementById("btn_py1");
let btn_py2 = document.getElementById("btn_py2");

// Selección de personajes
let seleccion1 = document.getElementById("seleccion_personaje_py1");
let seleccion2 = document.getElementById("seleccion_personaje_py2");

const cambiarSeleccion = (botones, seleccionado, color) => {
    botones.forEach(btn => {
        if (seleccionado === btn.querySelector("img").title) {
            btn.classList.remove(color);
            btn.classList.add("btn-warning");
        } else {
            btn.classList.remove("btn-warning");
            btn.classList.add(color);
        }
    });
};

// Player 1 selección
if (seleccion1) {
    seleccion1.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (evento) => {
            cambiarSeleccion(seleccion1.querySelectorAll("button"), evento.target.title, "btn-danger");
            personaje1 = evento.target.title;
        });
    });
}

// Player 2 selección
if (seleccion2) {
    seleccion2.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (evento) => {
            cambiarSeleccion(seleccion2.querySelectorAll("button"), evento.target.title, "btn-primary");
            personaje2 = evento.target.title;
        });
    });
}

const ocultarSeleccion1 = () => {
    if (player1 != "" && personaje1 != "") {
        document.getElementById("jugador1").classList.add("d-none");
        document.getElementById("nombre_personaje1").innerText = personaje1;
    }
};
const ocultarSeleccion2 = () => {
    if (player2 != "" && personaje2 != "") {
        document.getElementById("jugador2").classList.add("d-none");
        document.getElementById("nombre_personaje2").innerText = personaje2;
    }
};
const mostrarBatalla = () => {
    if (player1 !== "" && personaje1 !== "" && player2 !== "" && personaje2 !== "") {
        const batallaDiv = document.getElementById("batalla");
        batallaDiv.classList.remove("d-none");
        // Al iniciar, habilitar botones solo del jugador 1
        habilitarBotonesJugador('player1');
        bloquearBotonesJugador('player2');
    }
};

// --- BOTÓN ACEPTAR PLAYER 1 ---
btn_py1.addEventListener("click", () => {
    let user_py1 = document.getElementById("username_py1").value;

    if (user_py1 !== "") {
        if (personaje1 === "") {
            Swal.fire({ icon: 'error', title: 'Oops...', text: 'Debe seleccionar un personaje' });
            return;
        }

        // Crear jugador 1 y actualizar barras
        player1 = new Game(user_py1);
        actualizarBarrasJugador(player1, "vida1", "energia1", "ki1");

        // Actualizar DOM
        document.getElementById("username1").innerText = user_py1;
        document.getElementById("img_personaje1").src = `/public/img/${personaje1}/base.png`;

        // Ocultar selección
        document.getElementById("jugador1").classList.add("d-none");
        document.getElementById("nombre_personaje1").innerText = personaje1;
    } else {
        Swal.fire({ icon: 'error', title: 'Oops...', text: 'El nombre no puede estar vacío' });
    }
});

// --- BOTÓN ACEPTAR PLAYER 2 ---
btn_py2.addEventListener("click", () => {
    let user_py2 = document.getElementById("username_py2").value;

    if (user_py2 !== "") {
        if (personaje2 === "") {
            Swal.fire({ icon: 'error', title: 'Oops...', text: 'Debe seleccionar un personaje' });
            return;
        }

        // Crear jugador 2 y actualizar barras
        player2 = new Game(user_py2);
        actualizarBarrasJugador(player2, "vida2", "energia2", "ki2");

        // Actualizar DOM
        document.getElementById("username2").innerText = user_py2;
        document.getElementById("img_personaje2").src = `/public/img/${personaje2}/base.png`;

        // Ocultar selección
        document.getElementById("jugador2").classList.add("d-none");
        document.getElementById("nombre_personaje2").innerText = personaje2;

        // Mostrar batalla cuando ambos jugadores estén listos
        if (player1 && player2) {
            document.getElementById("batalla").classList.remove("d-none");

            // Al iniciar, habilitar botones solo del jugador 1
            habilitarBotonesJugador('player1');
            bloquearBotonesJugador('player2');
        }
    } else {
        Swal.fire({ icon: 'error', title: 'Oops...', text: 'El nombre no puede estar vacío' });
    }
});


// --- FUNCIONES AUXILIARES ---
const actualizarBarrasJugador = (player, vidaId, energiaId, kiId) => {
    // Vida
    document.getElementById(vidaId).style.width = `${(player.getVida() / 1000) * 100}%`;
    document.getElementById(vidaId).innerText = `${player.getVida()} Vida`;

    // Energía
    document.getElementById(energiaId).style.width = `${(player.getEnergia() / 1000) * 100}%`;
    document.getElementById(energiaId).innerText = `${player.getEnergia()} Energía`;

    // Ki
    document.getElementById(kiId).style.width = `${(player.getKi() / 1000) * 100}%`;
    document.getElementById(kiId).innerText = `${player.getKi()} Ki`;
};


// --- ATAQUES ---
// Ataques básicos, especiales, semilla y Ki para ambos jugadores
document.getElementById("btn_atk_basico1").addEventListener("click", () => {
    if (!validarRecurso(player1, "basico")) return;
    ejecutarAccion("player1", () => {
        alertAtack(personaje1, "basico");
        player1.atk_basic(player2);
        actualizarBarrasJugador(player2, "vida2", "energia2", "ki2");
        actualizarBarrasJugador(player1, "vida1", "energia1", "ki1");
        verificarFinJuego();
    });
});

document.getElementById("btn_atk_basico2").addEventListener("click", () => {
    if (!validarRecurso(player2, "basico")) return;
    ejecutarAccion("player2", () => {
        alertAtack(personaje2, "basico");
        player2.atk_basic(player1);
        actualizarBarrasJugador(player1, "vida1", "energia1", "ki1");
        actualizarBarrasJugador(player2, "vida2", "energia2", "ki2");
        verificarFinJuego();
    });
});

document.getElementById("btn_atk_especial1").addEventListener("click", () => {
    if (!validarRecurso(player1, "especial")) return;
    ejecutarAccion("player1", () => {
        alertAtack(personaje1, "especial");
        player1.atk_especial(player2);
        actualizarBarrasJugador(player2, "vida2", "energia2", "ki2");
        actualizarBarrasJugador(player1, "vida1", "energia1", "ki1");
        verificarFinJuego();
    });
});

document.getElementById("btn_atk_especial2").addEventListener("click", () => {
    if (!validarRecurso(player2, "especial")) return;
    ejecutarAccion("player2", () => {
        alertAtack(personaje2, "especial");
        player2.atk_especial(player1);
        actualizarBarrasJugador(player1, "vida1", "energia1", "ki1");
        actualizarBarrasJugador(player2, "vida2", "energia2", "ki2");
        verificarFinJuego();
    });
});

document.getElementById("btn_semilla1").addEventListener("click", () => {
    if (!validarRecurso(player1, "semilla")) return;
    ejecutarAccion("player1", () => {
        alertAtack(personaje1, "semilla");
        player1.semilla();
        actualizarBarrasJugador(player1, "vida1", "energia1", "ki1");
        verificarFinJuego();
    });
});

document.getElementById("btn_semilla2").addEventListener("click", () => {
    if (!validarRecurso(player2, "semilla")) return;
    ejecutarAccion("player2", () => {
        alertAtack(personaje2, "semilla");
        player2.semilla();
        actualizarBarrasJugador(player2, "vida2", "energia2", "ki2");
        verificarFinJuego();
    });
});

document.getElementById("btn_cargarki1").addEventListener("click", () => {
    if (!validarRecurso(player1, "ki")) return;
    ejecutarAccion("player1", () => {
        alertAtack(personaje1, "ki");
        player1.cargarKi();
        actualizarBarrasJugador(player1, "vida1", "energia1", "ki1");
        verificarFinJuego();
    });
});

document.getElementById("btn_cargarki2").addEventListener("click", () => {
    if (!validarRecurso(player2, "ki")) return;
    ejecutarAccion("player2", () => {
        alertAtack(personaje2, "ki");
        player2.cargarKi();
        actualizarBarrasJugador(player2, "vida2", "energia2", "ki2");
        verificarFinJuego();
    });
});
