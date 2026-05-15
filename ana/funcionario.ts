export abstract class Funcionario {
  public nome: string = "alan";
  protected salario: number = 0;

  constructor(nome: string, salario: number) {
    this.nome = nome;
    this.salario = salario;
  }

  abstract GanharAumento(salario: number): string;

  Falar() {
    console.log(
      "Olá, me chamo " + this.nome + " e meu salário é " + this.salario,
    );
  }

  getSalario() {
    return this.salario;
  }

  setSalario(valor: number) {
    this.salario = valor;
  }
}
