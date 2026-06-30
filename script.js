const form = document.getElementById("formNen");
const resultado = document.getElementById("resultado");
const sliders = document.querySelectorAll('input[type="range"]');

sliders.forEach(slider => {
  slider.addEventListener("input", () => {
    slider.nextElementSibling.textContent = slider.value;
  });
});

function valor(id) {
  return document.getElementById(id).value.trim();
}

function numero(id) {
  return Number(document.getElementById(id).value);
}

function pontosCusto(custo) {
  if (custo === "Baixo") return 1;
  if (custo === "Médio") return 3;
  if (custo === "Alto") return 5;
  return 7;
}

function qualidadeTexto(texto) {
  if (texto.length > 55) return 3;
  if (texto.length > 25) return 2;
  if (texto.length > 8) return 1;
  return 0;
}

function rank(poder) {
  if (poder >= 92) return "Rank S";
  if (poder >= 78) return "Rank A";
  if (poder >= 62) return "Rank B";
  if (poder >= 45) return "Rank C";
  return "Rank D";
}

function nivelRisco(valor) {
  if (valor >= 9) return "Crítico";
  if (valor >= 7) return "Alto";
  if (valor >= 4) return "Moderado";
  return "Baixo";
}

function topAtributos(attrs) {
  return Object.entries(attrs)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(item => item[0]);
}

function sugestao(apelona, limites, custo, risco, poder) {
  if (apelona && limites < 4) return "Adicione uma condição de ativação mais difícil, uma restrição real ou uma fraqueza clara.";
  if (apelona && custo < 5) return "Aumente o custo de aura para justificar o poder da habilidade.";
  if (risco >= 8) return "O risco está muito alto. Explique melhor como o usuário lida com esse perigo.";
  if (poder < 45) return "A habilidade está segura, mas pode ganhar mais impacto aumentando potência, controle ou duração.";
  return "A habilidade está bem encaminhada. Mantenha as limitações claras para ela continuar equilibrada.";
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nomeHabilidade = valor("nomeHabilidade") || "Habilidade sem nome";
  const nomeUsuario = valor("nomeUsuario") || "Usuário desconhecido";
  const tipoNen = valor("tipoNen");
  const objetivo = valor("objetivo");
  const estilo = valor("estilo");
  const alcanceTexto = valor("alcanceTexto");
  const custoAura = valor("custoAura");
  const condicao = valor("condicao") || "nenhuma condição definida";
  const restricao = valor("restricao") || "nenhuma restrição definida";
  const fraqueza = valor("fraqueza") || "nenhuma fraqueza definida";
  const personalidade = valor("personalidade") || "personalidade não informada";

  const attrs = {
    Potência: numero("potencia"),
    Alcance: numero("alcance"),
    Velocidade: numero("velocidade"),
    Controle: numero("controle"),
    Defesa: numero("defesa"),
    Duração: numero("duracao"),
    Versatilidade: numero("versatilidade"),
    Risco: numero("risco")
  };

  const soma = attrs.Potência + attrs.Alcance + attrs.Velocidade + attrs.Controle + attrs.Defesa + attrs.Duração + attrs.Versatilidade;
  const poderTotal = Math.round((soma * 1.25) + (attrs.Risco * 0.7));
  const custoBase = pontosCusto(custoAura);
  const limites = qualidadeTexto(condicao) + qualidadeTexto(restricao) + qualidadeTexto(fraqueza);
  const custoCalculado = Math.min(10, Math.round((poderTotal / 16) + custoBase));
  const riscoCalculado = Math.min(10, Math.round(attrs.Risco + (poderTotal > 75 ? 1 : 0) + (limites < 3 ? 2 : 0) - (custoBase >= 5 ? 1 : 0)));
  const diferenca = poderTotal - (limites * 8 + custoBase * 6 + attrs.Risco * 1.5);
  const apelona = poderTotal >= 72 && diferenca > 30;
  const equilibrada = !apelona;
  const fortes = topAtributos(attrs);

  const explicacao = equilibrada
    ? "A habilidade possui poder proporcional às limitações apresentadas. As condições, restrições ou fraquezas ajudam a manter o uso justo dentro de uma lógica de RPG."
    : "A habilidade está forte demais para as limitações atuais. Para ficar mais equilibrada, precisa de custo maior, fraqueza mais clara ou condição de ativação mais difícil.";

  resultado.innerHTML = `
    <h3>${nomeHabilidade}</h3>
    <span class="selo-rank">${rank(poderTotal)}</span>
    <p><strong>Usuário:</strong> ${nomeUsuario}</p>
    <p><strong>Tipo de Nen:</strong> ${tipoNen}</p>
    <p><strong>Função:</strong> ${objetivo}</p>
    <p><strong>Estilo:</strong> ${estilo}</p>
    <p><strong>Alcance:</strong> ${alcanceTexto}</p>
    <p><strong>Poder total:</strong> ${poderTotal}</p>
    <p><strong>Custo de aura calculado:</strong> ${custoCalculado}/10</p>
    <p><strong>Nível de risco:</strong> ${nivelRisco(riscoCalculado)}</p>
    <p><strong>Status:</strong> <span class="${equilibrada ? "status-equilibrada" : "status-apelona"}">${equilibrada ? "Equilibrada" : "Apelona"}</span></p>

    <h4>Pontos fortes</h4>
    <ul>
      <li>${fortes[0]}</li>
      <li>${fortes[1]}</li>
      <li>${fortes[2]}</li>
    </ul>

    <h4>Fraquezas e limites</h4>
    <p><strong>Condição:</strong> ${condicao}</p>
    <p><strong>Restrição:</strong> ${restricao}</p>
    <p><strong>Fraqueza:</strong> ${fraqueza}</p>

    <h4>Balanceamento</h4>
    <p>${explicacao}</p>
    <p><strong>Sugestão:</strong> ${sugestao(apelona, limites, custoBase, riscoCalculado, poderTotal)}</p>

    <h4>Descrição final</h4>
    <p>${nomeHabilidade} é uma habilidade de ${tipoNen} usada por ${nomeUsuario}. Ela funciona como uma técnica de ${objetivo.toLowerCase()} no estilo ${estilo.toLowerCase()}, com alcance de ${alcanceTexto.toLowerCase()}. Para ser ativada, exige: ${condicao}. Sua principal restrição é: ${restricao}. Sua fraqueza é: ${fraqueza}. A personalidade do usuário foi considerada como: ${personalidade}.</p>
  `;
});
