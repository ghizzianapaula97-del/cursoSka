import { Magico } from "./magico.ts";
import { personagem } from "./personagem.ts";
import { Superhero } from "./superhero.ts";

export class Jogo {
  public async inicia(player1: personagem, player2: personagem) {
    let turno = 1;
     
    this.atualizarInterface(player1,player2)
    
    while (player1.isContinuaVivo() && player2.isContinuaVivo) {
      player1.log("\n ===== TURNO" + turno + "=====");
      player1.atacar(player2);
      this.atualizarInterface(player1,player2)
      await this.esperaTempo();

      if (!player2.isContinuaVivo()) {
        break;
      }

      player2.atacar(player1);
      this.atualizarInterface(player1,player2);
      this.esperaTempo();
      turno += 1;
    }

    this.atualizarInterface(player1,player2);
    if (player1.isContinuaVivo()) {
      console.log(`${player1.nome} ganhou a luta.`);
    } else {
      console.log(`${player2.nome} ganhou a luta`);
    }
  }

  buscaComponenteHtml( id:string){
    return document.getElementById(id);
  }
  public log (mensagem:string){
    console.log(mensagem);

    this.buscaComponenteHtml("console")!.innerHTML+="<p>" + mensagem + </p>;
  }

public atualizarInterface(jogadorUm:personagem,jogadorDois:personagem){
  (document.getElementById("imgjogadorUm") as HTMLImageElement).src=
   jogadorUm.getImg();


(document.getElementById("imgjogadorDois") as HTMLImageElement).src=  
jogadorDois.getImg();

this.buscaComponenteHtml("jogadorUmNome")!.textContent=jogadorUm.nome;
this.buscaComponenteHtml("jogadorDoisNome")!.textContent=jogadorDois.nome;

this.buscaComponenteHtml("jogadorUmvida")!.textContent=
"HP:" + jogadorUm.getVida();
this.buscaComponenteHtml("jogadorDoisvida")!.textContent=
"HP:" + jogadorDois.getVida();
}

public GoodGame(jogadorUm:personagem,jogadorDois:personagem){
  document.getElementById("imgjogadorUm") as HTMLImageElement).src=
  jogadorUm.getImg();
}

public esperaTempo(){
  const milesegundos=1000;
  return new Promise( (x) =>setTimeout(x,milesegundos));
  
}
}


function construirJogo() {
  const superhero = new Superhero("Superhero", 100, 100);
  const magico = new Magico("Magico", 100, 100);

  const jogo = new Jogo();
  jogo.batalhar(superhero, magico);
}

const botao = document.getElementById("botaojogar");

if (botao) {
  botao.addEventListener("click", construirJogo);
}