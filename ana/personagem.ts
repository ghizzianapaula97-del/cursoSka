export abstract class personagem {
  public nome: string = "personagem";
  protected força: number = 0;
  protected vida: number = 0;
  protected cura:number=0;
  protected Defesa:number=0;
  protected imagem:string= "";
  
  private jausoucura: boolean= false;

  constructor(nome: string, força: number, vida: number,cura:number,defesa:number, imagem:string) {
    this.nome = nome;
    this.força = força;
    this.vida = vida;
    this.cura=cura;
    this.Defesa=defesa;
    this.imagem=imagem;

  }

  public isContinuaVivo(): boolean {
    return this.vida > 0;
  }

  sofrerAtaque(dano: number): void {
    this.vida = this.vida - dano;
    console.log(
          `${this.nome} recebeu ${dano} de dano.vida atual: ${this.vida}`,
    );

  this.usarCura();
  }
  getVida(){
    return this.vida;
  }

  getImg(){
    return this.imagem;
  }

  public log(mensagem:string){
    document.getElementById("console")!.textContent = mensagem + "\n";
  }

  usarCura():void{
    if(this.vida<=50 && !this.jausoucura){
      this.vida= this.vida + this.cura;
      this.jausoucura=true;
      console.log(
        `${this.nome} recebeu${this.cura} de cura vida atual: ${this.vida}`,
      );
    }
  }
  
  gerarAtaque():number{
    let maximoAtK = 3;
    return Math.floor(Math.random() * maximoAtK);
  }

  public abstract atacar(persona: personagem): void;
}

