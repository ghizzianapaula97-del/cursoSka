"use strict";
(() => {
  // personagem.ts
  var personagem = class {
    constructor(nome, for\u00E7a, vida, cura, defesa, imagem) {
      this.nome = "personagem";
      this.for\u00E7a = 0;
      this.vida = 0;
      this.cura = 0;
      this.Defesa = 0;
      this.imagem = "";
      this.jausoucura = false;
      this.nome = nome;
      this.for\u00E7a = for\u00E7a;
      this.vida = vida;
      this.cura = cura;
      this.Defesa = defesa;
      this.imagem = imagem;
    }
    isContinuaVivo() {
      return this.vida > 0;
    }
    sofrerAtaque(dano) {
      this.vida = this.vida - dano;
      console.log(
        `${this.nome} recebeu ${dano} de dano.vida atual: ${this.vida}`
      );
      this.usarCura();
    }
    getVida() {
      return this.vida;
    }
    getImg() {
      return this.imagem;
    }
    usarCura() {
      if (this.vida <= 50 && !this.jausoucura) {
        this.vida = this.vida + this.cura;
        this.jausoucura = true;
        console.log(
          `${this.nome} recebeu${this.cura} de cura vida atual: ${this.vida}`
        );
      }
    }
    gerarAtaque() {
      let maximoAtK = 3;
      return Math.floor(Math.random() * maximoAtK);
    }
  };

  // magico.ts
  var Magico = class extends personagem {
    constructor(nome, forca, vida) {
      super(
        nome,
        forca,
        vida,
        100,
        50,
        "https://tse1.mm.bing.net/th/id/OIP.Ud5DZ1b8ceEZgIH3eigI5gHaJ6?rs=1&pid=ImgDetMain&o=7&rm=3"
      );
    }
    atacar(persona) {
      console.log(`${this.nome} ata com magia o: ${persona.nome}`);
      persona.sofrerAtaque(this.for\u00E7a);
    }
  };

  // superhero.ts
  var Superhero = class extends personagem {
    constructor(nome, forca, vida) {
      super(
        nome,
        forca,
        vida,
        90,
        50,
        "https://www.pngarts.com/files/11/Marvel-Doctor-Strange-Free-PNG-Image.png"
      );
    }
    atacar(persona) {
      console.log(`${this.nome} ata com magia o: ${persona.nome}`);
      persona.sofrerAtaque(this.for\u00E7a);
    }
  };

  // jogo.ts
  var Jogo = class {
    batalhar(player1, player2) {
      let turno = 1;
      this.atualizarInterface(player1, player2);
      while (player1.isContinuaVivo() && player2.isContinuaVivo) {
        console.log("\n ===== TURNO" + turno + "=====");
        player1.atacar(player2);
        this.atualizarInterface(player1, player2);
        this.esperaTempo();
        if (!player2.isContinuaVivo()) {
          break;
        }
        player2.atacar(player1);
        this.atualizarInterface(player1, player2);
        this.esperaTempo();
        turno += 1;
      }
      this.atualizarInterface(player1, player2);
      if (player1.isContinuaVivo()) {
        console.log(`${player1.nome} ganhou a luta.`);
      } else {
        console.log(`${player2.nome} ganhou a luta`);
      }
    }
    buscaComponenteHtml(id) {
      return document.getElementById(id);
    }
    log(mensagem) {
      this.buscaComponenteHtml("console").textContent = mensagem + "\n";
    }
    atualizarInterface(jogadorUm, jogadorDois) {
      document.getElementById("imgjogadorUm").src = jogadorUm.getImg();
      document.getElementById("imgjogadorDois").src = jogadorDois.getImg();
      this.buscaComponenteHtml("jogadorUmNome").textContent = jogadorUm.nome;
      this.buscaComponenteHtml("jogadorDoisNome").textContent = jogadorDois.nome;
      this.buscaComponenteHtml("jogadorUmvida").textContent = "HP:" + jogadorUm.getVida();
      this.buscaComponenteHtml("jogadorDoisvida").textContent = "HP:" + jogadorDois.getVida();
    }
    esperaTempo() {
      const milesegundos = 1e3;
      return new Promise((x) => setTimeout(x, milesegundos));
    }
  };
  function construirjogo() {
    let superhero = new Superhero("superhero", 100, 100);
    let magico = new Magico("Magico", 100, 100);
    let jogo = new Jogo();
    jogo.batalhar(superhero, magico);
  }
  document.getElementById("botaojogar").addEventListener("click", construirjogo);
})();
