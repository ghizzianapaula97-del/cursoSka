class contador{
    static total: number=0; //pertence a classe
    public nome:string; //pertence a instancia

    constructor(nome: string){
        this.nome= nome;
        contador.total++; //acessa via nome da classe
    }
    static resetar():void {
        contador.total=0;
    }
}
