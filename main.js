// 1. CLASSE DE ABSTRAÇÃO (Classe Mãe)
// Esta classe define as características gerais que todos os veículos terão.
class Veiculo {
    constructor(marca, modelo, ano, cor) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.cor = cor;
    }

    acelerar() {
        console.log(`O ${this.modelo} está acelerando! Vrummm...`);
    }

    frear() {
        console.log(`O ${this.modelo} parou.`);
    }
}

// 2. CLASSES HERDEIRAS (Classes Filhas)
// Estas classes herdam de Veiculo e adicionam características específicas.

// Classe Carro herda de Veiculo
class Carro extends Veiculo {
    constructor(marca, modelo, ano, cor, numeroDePortas) {
        // O 'super' chama o construtor da classe mãe (Veiculo)
        super(marca, modelo, ano, cor);
        this.numeroDePortas = numeroDePortas;
    }

    // Método exclusivo de Carro
    ligarArCondicionado() {
        console.log(`O ar condicionado do ${this.modelo} está ligado.`);
    }
}

// Classe Moto herda de Veiculo
class Moto extends Veiculo {
    constructor(marca, modelo, ano, cor, cilindradas) {
        super(marca, modelo, ano, cor);
        this.cilindradas = cilindradas;
    }

    // Método exclusivo de Moto
    empinar() {
        console.log(`A moto ${this.modelo} está empinando! Cuidado!`);
    }
}

// 3. CRIAÇÃO DE INSTÂNCIAS (Objetos)
// Criando 3 objetos distintos baseados nas classes acima.

const carroDoJoao = new Carro("Toyota", "Corolla", 2022, "Prata", 4);
const carroDaMaria = new Carro("Fiat", "Uno", 2010, "Vermelho", 2);
const motoDoPedro = new Moto("Honda", "CB 500", 2021, "Preta", 500);

// Testando as instâncias no console
console.log(carroDoJoao);
carroDoJoao.acelerar();
carroDoJoao.ligarArCondicionado();

console.log("----------------");

console.log(carroDaMaria);
carroDaMaria.frear();

console.log("----------------");

console.log(motoDoPedro);
motoDoPedro.acelerar();
motoDoPedro.empinar();