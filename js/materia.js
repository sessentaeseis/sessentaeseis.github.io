(function () {

  const botoes = Array.from(document.querySelectorAll('.aba'));
  const paineis = Array.from(document.querySelectorAll('.painel'));

  paineis.forEach((painel, indice) => {
    if (!/^painel-\d+$/.test(painel.id)) {
      painel.id = 'painel-' + (indice + 1);
    }
  });

  botoes.forEach((btn, indice) => {
    if (!btn.dataset.aba) {
      btn.dataset.aba = String(indice + 1);
    }
    btn.id = btn.id || 'aba-' + btn.dataset.aba;
    btn.setAttribute('aria-controls', 'painel-' + btn.dataset.aba);
    btn.tabIndex = btn.getAttribute('aria-selected') === 'true' ? 0 : -1;

    const painel = document.getElementById('painel-' + btn.dataset.aba);
    if (painel) {
      painel.setAttribute('aria-labelledby', btn.id);
    }
  });

  function ativarAba(n) {
    const numero = String(n);

    botoes.forEach(btn => {
      const selecionado = btn.dataset.aba === numero;
      btn.setAttribute('aria-selected', selecionado ? 'true' : 'false');
      btn.tabIndex = selecionado ? 0 : -1;
    });

    paineis.forEach(p => {
      if (p.id === 'painel-' + numero) {
        p.classList.add('ativa');
      } else {
        p.classList.remove('ativa');
      }
    });
  }

  botoes.forEach(btn => {
    btn.addEventListener('click', function () {
      const valor = this.dataset.aba;
      ativarAba(valor);
    });

    btn.addEventListener('keydown', function (evento) {
      const indiceAtual = botoes.indexOf(this);
      let indiceDestino;

      if (evento.key === 'ArrowRight') {
        indiceDestino = (indiceAtual + 1) % botoes.length;
      } else if (evento.key === 'ArrowLeft') {
        indiceDestino = (indiceAtual - 1 + botoes.length) % botoes.length;
      } else if (evento.key === 'Home') {
        indiceDestino = 0;
      } else if (evento.key === 'End') {
        indiceDestino = botoes.length - 1;
      } else {
        return;
      }

      evento.preventDefault();
      botoes[indiceDestino].focus();
      ativarAba(botoes[indiceDestino].dataset.aba);
    });
  });

  document.addEventListener('keydown', evento => {
    if (evento.defaultPrevented) {
      return;
    }

    if (evento.key !== 'ArrowLeft' && evento.key !== 'ArrowRight') {
      return;
    }

    const alvo = evento.target;
    if (alvo instanceof HTMLElement && (alvo.isContentEditable || alvo.matches('input, textarea, select'))) {
      return;
    }

    const indiceAtual = botoes.findIndex(btn => btn.getAttribute('aria-selected') === 'true');
    if (indiceAtual === -1) {
      return;
    }

    const direcao = evento.key === 'ArrowRight' ? 1 : -1;
    const proximo = (indiceAtual + direcao + botoes.length) % botoes.length;
    evento.preventDefault();
    botoes[proximo].click();
  });

  document.addEventListener('keydown', evento => {
    if (!/^[1-9]$/.test(evento.key)) {
      return;
    }

    const alvo = evento.target;
    if (alvo instanceof HTMLElement && (alvo.isContentEditable || alvo.matches('input, textarea, select'))) {
      return;
    }

    const botao = botoes[Number(evento.key) - 1];
    if (botao) {
      botao.focus();
      ativarAba(botao.dataset.aba);
    }
  });

  document.querySelectorAll('.atividade-fotos').forEach(carrossel => {
    const fotos = Array.from(carrossel.querySelectorAll('.atividade-foto'));
    let atual = 0;

    function mostrarFoto(indice) {
      atual = (indice + fotos.length) % fotos.length;
      fotos.forEach((foto, fotoIndice) => {
        foto.classList.toggle('ativa', fotoIndice === atual);
      });
    }

    function trocarFoto(direcao, evento) {
      evento.preventDefault();
      evento.stopPropagation();
      mostrarFoto(atual + direcao);
    }

    carrossel.querySelector('.foto-anterior').addEventListener('click', evento => trocarFoto(-1, evento));
    carrossel.querySelector('.foto-proxima').addEventListener('click', evento => trocarFoto(1, evento));
    carrossel.querySelectorAll('[role="button"]').forEach(controle => {
      controle.addEventListener('keydown', evento => {
        if (evento.key === 'Enter' || evento.key === ' ') {
          evento.preventDefault();
          controle.click();
        }
      });
    });
  });

  const inicial = botoes.find(b => b.getAttribute('aria-selected') === 'true') || botoes[0];
  if (inicial) ativarAba(inicial.dataset.aba);

})();
