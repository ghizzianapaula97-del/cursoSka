import {funcionario} from ".\funcionario.ts"
export class extends funcionario {
    public cargo:string="gerente";
    constructor(cargo:string,nome:string,salario:number){
        super (nome,salario);//chama o construtor de funcionario
        this.cargo=cargo;
    }
    mandar alguem(){
        console.log("quero um relatorio ate o fim do dia")
    } 