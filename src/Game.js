class Game {
    #username;
    #vida;
    #energia;
    #ki;

    constructor(username) {
        this.#username = username;
        this.#vida = 1000;
        this.#energia = 1000;
        this.#ki = 1000;
        this.victorias = 0;
        this.mostrarStats();
    }

    // Mostrar stats
    mostrarStats() {
        console.log(`vida: ${this.#vida} energia: ${this.#energia} ki: ${this.#ki} nombre: ${this.#username}`);
    }

      ganarVictoria() {
        this.victorias += 1;
    }

    getVictorias() {
        return this.victorias;
    }

    // Getters
    getVida() {
        return this.#vida;
    }
    getKi() {
        return this.#ki;
    }
    getEnergia() {
        return this.#energia;
    }
    getNombre() {
        return this.#username;
    }

    // Decrementar vida
    decrementaVida(cantidad = 175) {
        this.#vida = this.#vida - cantidad >= 0 ? this.#vida - cantidad : 0;
        this.mostrarStats();
    }

    // Ataque básico (consume ki y energía)
    atk_basic(player) {
        this.#energia = this.#energia - 150 >= 0 ? this.#energia - 150 : 0;
        this.#ki = this.#ki - 200 >= 0 ? this.#ki - 200 : 0;
        player.decrementaVida(175);
        this.mostrarStats();
    }

    // Ataque especial (consume más ki y energía)
    atk_especial(player) {
        this.#energia = this.#energia - 300 >= 0 ? this.#energia - 300 : 0;
        this.#ki = this.#ki - 400 >= 0 ? this.#ki - 400 : 0;
        player.decrementaVida(350);
        this.mostrarStats();
    }

    // Cargar Ki
    cargarKi() {
        this.#ki = this.#ki + 200 <= 1000 ? this.#ki + 200 : 1000;
        this.mostrarStats();
    }

    // Semilla (restaurar TODO)
    semilla() {
        this.#vida = 1000;
        this.#energia = 1000;
        this.#ki = 1000;
        this.mostrarStats();
    }

     // Método reset para la revancha
    reset() {
        this.semilla(); // reinicia stats
    }
}


export default Game;
