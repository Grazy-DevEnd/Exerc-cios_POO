//Atividade 1, fêssor

class Pessoa {
constructor(nome, idade) {
this.nome = nome;
this.idade = idade;
}

//Atividade 2, fêssor

apresentar() {
return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
}
}

const grazyelly = new Pessoa("Grazyelly", 21);
const philipe = new Pessoa("Philipe", 22);

//Atividade 3, fêssor

class Calculando {
somar(a, b) {
return a + b;
}

multiplicar(a, b) {
return a * b;
}
}

const calc = new Calculando();

//Atividade 4, fêssor

class Turma {
constructor() {
this.alunos = []; 
}

adicionarAluno(nome) {
this.alunos.push(nome); 
}

listarAlunos() {
console.log("Alunos da turma:");
this.alunos.forEach((aluno) => {
console.log(aluno);
});
}
}

const turmaOnePiece = new Turma();

turmaOnePiece.adicionarAluno("Luffy");
turmaOnePiece.adicionarAluno("Zoro");
turmaOnePiece.adicionarAluno("Nami");
turmaOnePiece.adicionarAluno("Sanji");
turmaOnePiece.adicionarAluno("Chopper");

turmaOnePiece.listarAlunos();

//Atividade 5, fêssor

class Funcionario {
constructor(nome, salario) {
this.nome = nome;
this.salario = salario;
}
}

class Gerente1 extends Funcionario {
constructor(nome, salario, departamento) {
super(nome, salario);
this.departamento = departamento;
}
}

const gerente1 = new Gerente1("Grazyelly", 5000, "Recursos Humanos");

console.log(`Nome: ${gerente1.nome}`);
console.log(`Salário: R$ ${gerente1.salario}`);
console.log(`Departamento: ${gerente1.departamento}`);

//Atividade 6, fêssor

class Funcionario1 {
constructor(nome, salario) {
this.nome = nome;
this.salario = salario;
}

mostrarDados() {
return `Nome: ${this.nome} | Salário: R$ ${this.salario}`;
}
}

class Gerente extends Funcionario1 {
constructor(nome, salario, departamento) {
super(nome, salario);
this.departamento = departamento;
}

mostrarDados() {
return `${super.mostrarDados()} | Departamento: ${this.departamento}`;
}
}

const gerente2 = new Gerente("Grazyelly", 5000, "RH");

console.log(gerente2.mostrarDados());

//Atividade 7, fêssor

class Pet {
barulho() {
console.log("Som de pet");
}
}

class Cachorro extends Pet {
barulho() {
console.log("Wolf!");
}
}

class Gato extends Pet {
barulho() {
console.log("Miau!");
}
}

const animais = [
new Cachorro(),
new Gato(),
];

animais.forEach(pet => {
pet.barulho();
});

//Atividade 8, fêssor

class Veiculo {
constructor(marca, ano) {
this.marca = marca;
this.ano = ano;
}
}

class Carro1 extends Veiculo {
constructor(marca, ano, modelo) {
super(marca, ano);
this.modelo = modelo;
}

mostrarInfo() {
return `Marca: ${this.marca} | Modelo: ${this.modelo} | Ano: ${this.ano}`;
}
}

const carro1 = new Carro1("Lamborghini", 2024, "Aventador SVJ");
const carro2 = new Carro1("Ferrari", 2023, "SF90 Stradale");
const carro3 = new Carro1("Bugatti", 2022, "Chiron Super Sport");

console.log(carro1.mostrarInfo());
console.log(carro2.mostrarInfo());
console.log(carro3.mostrarInfo());

//Atividade 9, fêssor

class Forma {
area() {
return 0;
}
}

class Quadrado extends Forma {
constructor(lado) {
super();
this.lado = lado;
}

area() {
return this.lado * this.lado;
}
}

class Triangulo extends Forma {
constructor(base, altura) {
super();
this.base = base;
this.altura = altura;
}

area() {
return (this.base * this.altura) / 2;
}
}

const quadrado = new Quadrado(5);
const triangulo = new Triangulo(6, 4);

console.log("Área do Quadrado:", quadrado.area());
console.log("Área do Triângulo:", triangulo.area());

//Atividade 10, fêssor

class Transporte {
constructor(tipo) {
this.tipo = tipo;
}

mover() {
console.log("O transporte está se movendo.");
}
}

class Carro extends Transporte {
constructor() {
super("Carro");
}

mover() {
console.log("O carro está dirigindo.");
}
}

class Aviao extends Transporte {
constructor() {
super("Avião");
}

mover() {
console.log("O avião está voando.");
}
}

const carro = new Carro();
const aviao = new Aviao();

carro.mover();
aviao.mover();