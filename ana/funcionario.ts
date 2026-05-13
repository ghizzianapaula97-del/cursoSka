export abstract class funcionario{
    
        public nome:string="alan";
        protectd salario:Number="0";
        constructor(nome:string,salario:number)
        this.nome= nome;
        this.salario=salario;

abstract ganharaumento(salario:number);string;       

Falar (){
    console.log(
        "ola,me chamo alan" + this.nome + "meu salario é" + this.salario
    );
    getsalario (){
        return this.salario;
    }
    setsalario (valor:number){
        this.salario= valor ;
    }
 
