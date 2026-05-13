<div class="calc">
  <div id="display">0</div>
  <div class="botoes">
    <button onclick="pressionar('7')">7</button>
    <button onclick="pressionar('8')">8</button>
    <button onclick="pressionar('9')">9</button>
    <button onclick="pressionar('+')">+</button>
    <!-- ... mais botões -->
    <button onclick="calcular()">=</button>
  </div>
</div>

<script>
  let expressao = "";

  function pressionar(val) {
    expressao += val;
    document.querySelector("#display").textContent = expressao;
  }

  function calcular() {
    expressao = String(eval(expressao));
    document.querySelector("#display").textContent = expressao;
  }
</script>