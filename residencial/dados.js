/* Cadastro fictício de dois prestadores de reparos residenciais. Os três layouts leem só isto: é o que o robô já coleta do cliente. */
window.PERTINHO = (function () {
  /* O RAMO. Tudo o que fala do ramo fica aqui. */
  var ramo = { zapPedido: 'pedir um orçamento', sigla: 'RES', nome: 'Reparos residenciais', doRamo: 'do serviço de reparos', meu: 'o meu serviço de reparos', chamar: 'Agendar visita', chamarCurto: 'Agendar', chamarZap: 'Chamar no WhatsApp', tabela: 'Serviços e preços', ver: 'Ver serviços e preços', menu: 'Preços', verCurto: 'Ver preços', rotTabela: 'Tabela completa', /* quando TUDO é sob orçamento, vale a chave com "Sem" no fim */ tabelaSem: 'Serviços', verSem: 'Ver serviços', menuSem: 'Serviços', verCurtoSem: 'Ver serviços', rotTabelaSem: 'Lista completa', chamarSem: 'Pedir orçamento', chamarCurtoSem: 'Orçamento', semPreco: 'Sob orçamento', avisoPreco: 'Valores de referência. O preço final é confirmado no orçamento.', itens: 'serviços', simbolo: '✦', fim: { rua: 'Pode chamar.', chamado: 'Abra um chamado.', gaveteiro: 'Vamos resolver?' } };
  /* OS LAYOUTS desta pasta. */
  var layouts = [{ arq: 'rua', nome: 'Rua', sigla: 'RUA' }, { arq: 'chamado', nome: 'Chamado', sigla: 'CHA' }, { arq: 'gaveteiro', nome: 'Gaveteiro', sigla: 'GAV' }];
  /* Cadastro com endereço usa "endereco". Quem atende em domicílio sem ponto fixo usa "bairros" (e "cidade") no lugar. */
  /* SERVIÇOS: [nome, detalhe, preço, varia]. O preço aceita:
       'R$ 90'                        fixo
       { de: 'R$ 80' }                a partir de
       { de: 'R$ 150', ate: 'R$ 400' }  faixa
       null (ou '')                   sob orçamento
     "varia" é opcional: frase curta do cliente sobre o que muda o preço.
     "whatsapp" (opcional, só números com 55 e DDD): monta o wa.me do "Pedir orçamento"; sem ele, o link é de demonstração (#agendar). */
  /* REGRA: todos os cadastros de teste de um ramo usam o MESMO nome de estabelecimento, e nunca um nome de pessoa. */
  var casas = {
    prumo: {
      instagram: 'prumo_reparos_exemplo',
      nome: 'Prumo', bairro: 'Tatuapé', frase: 'O conserto da casa em boas mãos.',
      apoio: 'Elétrica, hidráulica e pequenos reparos no Tatuapé, de segunda a sábado.',
      servicos: [['Troca de chuveiro', 'retirada do antigo e instalação do novo', 'R$ 90'], ['Tomadas e interruptores', 'troca ou instalação, por ponto', 'R$ 60'], ['Vazamento em torneira e sifão', 'reparo ou troca da peça', 'R$ 110'], ['Ventilador de teto', 'instalação em ponto já existente', 'R$ 150'], ['Montagem de móveis', 'por móvel', 'R$ 120'], ['Suportes e prateleiras', 'furação e fixação', 'R$ 80']],
      diferenciais: ['Orçamento antes de começar', 'Atende com hora marcada', 'Aceita Pix e cartão'],
      horas: [['Segunda a sexta', '8h às 18h'], ['Sábado', '8h às 13h'], ['Domingo', 'fechado']],
      endereco: ['Praça Silvio Romero, 100', 'Tatuapé, São Paulo, SP']
    },
    prumo2: {
      nome: 'Prumo', bairro: 'Campinas', frase: 'Pequenos reparos, sem enrolação.',
      apoio: 'Elétrica em casa, em Campinas, de segunda a sábado.',
      servicos: [['Troca de chuveiro', '', 'R$ 80'], ['Instalação de tomada', 'por ponto', 'R$ 50']],
      diferenciais: [],
      horas: [['Segunda a sábado', '9h às 19h'], ['Domingo', 'fechado']],
      bairros: ['Cambuí', 'Taquaral', 'Guanabara', 'Castelo'],
      cidade: 'Campinas, SP'
    },
    /* CADASTRO DE TESTE com material do cliente. logo, fotos (até 12, legenda opcional) e instagram (sem @) são opcionais. */
    prumo3: {
      nome: 'Prumo', bairro: 'Penha', frase: 'Chamou, eu resolvo.',
      apoio: 'Elétrica, hidráulica e pintura na Penha e região, de segunda a sábado.',
      servicos: [['Troca de chuveiro', 'retirada do antigo e instalação do novo', 'R$ 90'], ['Tomadas e interruptores', 'por ponto', { de: 'R$ 55' }], ['Torneira e sifão', 'reparo ou troca da peça', { de: 'R$ 100', ate: 'R$ 180' }], ['Pintura de parede', 'com a tinta do cliente', null, 'depende do tamanho do cômodo'], ['Quadro de luz', 'troca de disjuntor', 'R$ 130'], ['Furação e suportes', 'TV, cortina e prateleira', { de: 'R$ 80' }]],
      whatsapp: '5511900000000',
      diferenciais: ['Orçamento antes de começar', 'Atende com hora marcada', 'Aceita Pix'],
      horas: [['Segunda a sexta', '8h às 18h'], ['Sábado', '8h às 14h'], ['Domingo', 'fechado']],
      endereco: ['Praça Oito de Setembro, 100', 'Penha, São Paulo, SP'],
      logo: 'logo.webp',
      instagram: 'prumo_reparos_exemplo',
      fotos: [{ arq: 'cli1.webp', legenda: 'Quadro revisado' }, { arq: 'cli2.webp' }, { arq: 'cli3.webp', legenda: 'Pintura da sala' }, { arq: 'cli4.webp' }, { arq: 'cli5.webp' }, { arq: 'cli6.webp', legenda: 'Pia da cozinha' }, { arq: 'cli7.webp' }, { arq: 'cli8.webp' }, { arq: 'cli9.webp' }]
    },
    /* CADASTRO DE TESTE magro: uma foto só, sem logo e sem instagram. */
    prumo4: {
      nome: 'Prumo', bairro: 'Santana', frase: 'Serviço pequeno também vale.',
      apoio: 'Reparos em Santana, de segunda a sábado.',
      servicos: [['Troca de torneira', '', null, 'depende do modelo da torneira'], ['Instalação de prateleira', '', null]],
      diferenciais: [],
      horas: [['Segunda a sábado', '8h às 17h'], ['Domingo', 'fechado']],
      endereco: ['Praça Heróis da FEB, 100', 'Santana, São Paulo, SP'],
      fotos: [{ arq: 'cli2.webp' }]
    }
  };
  /* Paletas medidas (WCAG 4,5 e APCA 60 no mínimo). */
  var paletas = {"rua": [{"nome": "Amarelo", "vars": {"--amarelo": "#ffd400", "--preto": "#0d0d0d", "--branco": "#ffffff"}, "amostra": ["#ffd400", "#0d0d0d", "#ffffff"]}, {"nome": "Papel", "vars": {"--amarelo": "#f1ecdf", "--preto": "#111111", "--branco": "#ffffff"}, "amostra": ["#f1ecdf", "#111111", "#ffffff"]}, {"nome": "Céu", "vars": {"--amarelo": "#bfe1ff", "--preto": "#0a2757", "--branco": "#ffffff"}, "amostra": ["#bfe1ff", "#0a2757", "#ffffff"]}, {"nome": "Menta", "vars": {"--amarelo": "#bdf0d2", "--preto": "#0b3a2a", "--branco": "#ffffff"}, "amostra": ["#bdf0d2", "#0b3a2a", "#ffffff"]}], "chamado": [{"nome": "Azul", "vars": {"--mesa": "#dbe4ee", "--papel": "#ffffff", "--tinta": "#14233a", "--sinal": "#0b4fb3"}, "amostra": ["#ffffff", "#14233a", "#0b4fb3"], "pares": [["#14233a", "#ffffff"], ["#0b4fb3", "#ffffff"], ["#ffffff", "#0b4fb3"], ["#ffffff", "#14233a"], ["#14233a", "#dbe4ee"]]}, {"nome": "Verde", "vars": {"--mesa": "#dce7de", "--papel": "#fdfdfa", "--tinta": "#16291f", "--sinal": "#125e3d"}, "amostra": ["#fdfdfa", "#16291f", "#125e3d"], "pares": [["#16291f", "#fdfdfa"], ["#125e3d", "#fdfdfa"], ["#fdfdfa", "#125e3d"], ["#fdfdfa", "#16291f"], ["#16291f", "#dce7de"]]}, {"nome": "Terra", "vars": {"--mesa": "#e8e0d4", "--papel": "#fffcf6", "--tinta": "#2a211a", "--sinal": "#95380a"}, "amostra": ["#fffcf6", "#2a211a", "#95380a"], "pares": [["#2a211a", "#fffcf6"], ["#95380a", "#fffcf6"], ["#fffcf6", "#95380a"], ["#fffcf6", "#2a211a"], ["#2a211a", "#e8e0d4"]]}, {"nome": "Grafite", "vars": {"--mesa": "#dcdcda", "--papel": "#ffffff", "--tinta": "#1b1c1e", "--sinal": "#3d4148"}, "amostra": ["#ffffff", "#1b1c1e", "#3d4148"], "pares": [["#1b1c1e", "#ffffff"], ["#3d4148", "#ffffff"], ["#ffffff", "#3d4148"], ["#ffffff", "#1b1c1e"], ["#1b1c1e", "#dcdcda"]]}], "gaveteiro": [{"nome": "Vermelho", "vars": {"--fundo": "#f4f2ee", "--texto": "#1c1c1e", "--aco": "#96191c", "--sobre": "#ffffff", "--destaque": "#ffd23f", "--sobred": "#1c1c1e"}, "amostra": ["#f4f2ee", "#96191c", "#ffd23f"], "pares": [["#1c1c1e", "#f4f2ee"], ["#96191c", "#f4f2ee"], ["#ffffff", "#96191c"], ["#1c1c1e", "#ffd23f"], ["#f4f2ee", "#1c1c1e"]]}, {"nome": "Azul aço", "vars": {"--fundo": "#eef1f4", "--texto": "#14202c", "--aco": "#1d4a73", "--sobre": "#ffffff", "--destaque": "#ffd23f", "--sobred": "#14202c"}, "amostra": ["#eef1f4", "#1d4a73", "#ffd23f"], "pares": [["#14202c", "#eef1f4"], ["#1d4a73", "#eef1f4"], ["#ffffff", "#1d4a73"], ["#14202c", "#ffd23f"], ["#eef1f4", "#14202c"]]}, {"nome": "Verde", "vars": {"--fundo": "#f0f3ee", "--texto": "#15241d", "--aco": "#1b5440", "--sobre": "#ffffff", "--destaque": "#ffd866", "--sobred": "#15241d"}, "amostra": ["#f0f3ee", "#1b5440", "#ffd866"], "pares": [["#15241d", "#f0f3ee"], ["#1b5440", "#f0f3ee"], ["#ffffff", "#1b5440"], ["#15241d", "#ffd866"], ["#f0f3ee", "#15241d"]]}, {"nome": "Grafite", "vars": {"--fundo": "#f2f1ef", "--texto": "#18191b", "--aco": "#2a2d32", "--sobre": "#ffffff", "--destaque": "#ffb52e", "--sobred": "#18191b"}, "amostra": ["#f2f1ef", "#2a2d32", "#ffb52e"], "pares": [["#18191b", "#f2f1ef"], ["#2a2d32", "#f2f1ef"], ["#ffffff", "#2a2d32"], ["#18191b", "#ffb52e"], ["#f2f1ef", "#18191b"]]}]};
  function partes() { var h = (location.hash || '').slice(1).split('-'); return [h[0], parseInt(h[1], 10) || 0]; }
  function pintar(layout) { var p = (paletas[layout] || [])[partes()[1]]; if (!p) return; for (var k in p.vars) document.documentElement.style.setProperty(k, p.vars[k]); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  /* Textos fixos do HTML que falam do ramo: o elemento leva data-ramo="chave" e recebe ramo[chave]. */
  function rotular() { [].forEach.call(document.querySelectorAll('[data-ramo]'), function (e) { var v = t(e.getAttribute('data-ramo')); if (v) e.textContent = v; }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rotular); else rotular();
  function casa() { return casas[partes()[0]] || casas[Object.keys(casas)[0]]; }
  function notaZap() { return 'No site do cliente, este botão abre o WhatsApp ' + ramo.doRamo + ' com a mensagem pronta.'; }
  /* Abre o Google Maps já com o trajeto: sem ponto de partida, o Maps usa a localização de quem clicou. Precisa de endereço completo, com cidade e estado. */
  function mapa(c) { return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(c.endereco.join(', ')); }
  /* Sem ponto fixo: nada de endereço nem de "Como chegar"; entram os bairros atendidos. */
  function temPonto(c) { return !!(c.endereco && c.endereco.length); }
  function lugar(c) { return temPonto(c) ? c.endereco.join(', ') : (c.bairros || []).join(' · ') + (c.cidade ? ', ' + c.cidade : ''); }
  function rotuloLocal(c) { return temPonto(c) ? 'Onde fica' : 'Onde atendo'; }
  /* ---------- PREÇOS: fixo, a partir de, faixa e sob orçamento. Tudo se formata aqui. ---------- */
  function preco(s) {
    var p = s[2];
    if (p && typeof p === 'object') return p.de ? { tipo: p.ate ? 'faixa' : 'apartir', de: p.de, ate: p.ate } : { tipo: 'orcamento' };
    return p ? { tipo: 'fixo', de: p } : { tipo: 'orcamento' };
  }
  function temVariavel(c) { return c.servicos.some(function (s) { return preco(s).tipo !== 'fixo'; }); }
  function soOrcamento(c) { return c.servicos.length > 0 && c.servicos.every(function (s) { return preco(s).tipo === 'orcamento'; }); }
  /* Texto do ramo: com tudo sob orçamento usa a chave "<chave>Sem", se existir. */
  function t(chave) { return (soOrcamento(casa()) && ramo[chave + 'Sem']) || ramo[chave]; }
  /* Elemento do valor (<b class="valor">). Preço não fixo ganha a classe "var", que pode quebrar em duas linhas. */
  function valor(s) {
    var p = preco(s), b = el('b', 'valor');
    if (p.tipo === 'fixo') { b.textContent = p.de; return b; }
    estilo(); b.className = 'valor var ' + p.tipo;
    if (p.tipo === 'apartir') { b.appendChild(el('span', 'pre', 'a partir de')); b.appendChild(document.createTextNode(' ')); b.appendChild(el('span', 'num-v', p.de)); }
    else if (p.tipo === 'faixa') { b.appendChild(el('span', 'num-v', p.de + ' a')); b.appendChild(document.createTextNode(' ')); b.appendChild(el('span', 'num-v', p.ate)); }
    else b.appendChild(el('span', 'pre', ramo.semPreco));
    return b;
  }
  /* Link "Pedir orçamento" de um serviço, com a mensagem pronta quando o cadastro tem "whatsapp". */
  function pedir(s) {
    estilo(); var a = el('a', 'pedir', 'Pedir orçamento'), n = String(casa().whatsapp || '').replace(/\D/g, '');
    a.href = n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent('Quero um orçamento de ' + s[0]) : '#agendar';
    a.setAttribute('aria-label', 'Pedir orçamento de ' + s[0]); return a;
  }
  /* Linha abaixo da tabela. null quando todos os preços são fixos. */
  function notaPrecos(c) { if (!temVariavel(c) || soOrcamento(c)) return null; estilo(); return el('p', 'aviso-preco', ramo.avisoPreco); }
  /* Blocos de conteúdo que todo negócio tem. O de diferenciais só existe se o cliente contou algum. */
  function blocos(c) {
    var top = c.servicos.slice(0, 3), b = [];
    b.push({ id: 'servicos', rotulo: top.length > 1 ? 'Mais procurados' : 'Serviço', titulo: 'O que a gente faz.', linhas: top.map(function (s) { return [s[0], null, s]; }), mais: c.servicos.length > top.length ? ['Ver os ' + c.servicos.length + ' ' + ramo.itens, '#precos'] : null });
    if (c.diferenciais.length) b.push({ id: 'porque', rotulo: 'Por que chamar', titulo: 'Do nosso jeito.', linhas: c.diferenciais.map(function (d) { return [d]; }), mais: null });
    b.push({ id: 'onde', rotulo: 'Onde e quando', titulo: temPonto(c) ? 'É logo ali.' : 'A gente vai até você.', linhas: c.horas.slice(0, 2).concat([[lugar(c)]]), mais: temPonto(c) ? ['Como chegar', mapa(c)] : ['Ver onde atendo', '#local'] });
    return b;
  }
  /* Linhas dos destaques. Item de serviço é [nome, null, serviço]; os outros são [texto, valor]. */
  function linhas(itens, cls) {
    var u = el('ul', cls || 'linhas'), so = soOrcamento(casa());
    itens.forEach(function (it) {
      var li = el('li'), n = el('span', null, it[0]), s = it[2]; li.appendChild(n);
      if (!s) { if (it[1]) li.appendChild(el('b', null, it[1])); }
      else { if (preco(s).tipo !== 'fixo') { n.appendChild(pedir(s)); u.classList.add('misto'); } if (!so) li.appendChild(valor(s)); }
      u.appendChild(li);
    });
    return u;
  }
  function precos(c, cls) {
    var so = soOrcamento(c), u = el('ul', cls || 'precos'); if (temVariavel(c)) { estilo(); u.classList.add(so ? 'so-orcamento' : 'misto'); }
    c.servicos.forEach(function (s, k) {
      var li = el('li'); li.appendChild(el('i', 'num', dois(k + 1)));
      var x = el('span', 'txt'); x.appendChild(el('span', 'servico', s[0])); if (s[1]) x.appendChild(el('span', 'det', s[1])); if (s[3]) x.appendChild(el('span', 'det varia', s[3])); li.appendChild(x);
      if (so) li.appendChild(pedir(s));
      else {
        if (preco(s).tipo !== 'fixo') x.appendChild(pedir(s));
        var g = el('span', 'guia'); g.setAttribute('aria-hidden', 'true'); li.appendChild(g); li.appendChild(valor(s));
      }
      u.appendChild(li);
    });
    return u;
  }
  /* Nome gigante: encolhe a letra até caber na largura, para nome curto ou comprido. */
  function caber(e) { function f() { e.style.fontSize = ''; var r = e.clientWidth / e.scrollWidth; if (r < 1) e.style.fontSize = (parseFloat(getComputedStyle(e).fontSize) * r * .98) + 'px'; } f(); window.addEventListener('resize', f); if (document.fonts && document.fonts.ready) document.fonts.ready.then(f); }
  /* Bloco fixo no fim de todo layout: com ponto fixo, "Onde fica" e botão do trajeto; sem ponto fixo, "Onde atendo" com os bairros. */
  function local(alvo, rotulo) { var c = casa(); if (!alvo) return; if (!temPonto(c) && !(c.bairros && c.bairros.length)) { alvo.hidden = true; return; } alvo.appendChild(el('p', rotulo, rotuloLocal(c))); alvo.appendChild(el('p', 'end', lugar(c))); if (temPonto(c)) { var a = el('a', 'btn alt', 'Como chegar'); a.href = mapa(c); alvo.appendChild(a); } }
  /* TRAÇOS do ramo: contornos em linha única (caixa 220 x 240) que se desenham quando entram na tela. Vazio = o ramo não usa. Desenhos prontos em assets/tracos/. */
  var tracos = { casa: 'M24 112 L106 40 C108 38 112 38 114 40 L142 65 L142 50 C142 46 144 44 148 44 L164 44 C168 44 170 46 170 50 L170 89 L196 112 L176 112 L176 196 C176 202 172 206 166 206 L132 206 L132 150 C132 144 128 140 122 140 L100 140 C94 140 90 144 90 150 L90 206 L54 206 C48 206 44 202 44 196 L44 112 L24 112', chave: 'M157 37 C163 29 185 47 179 55 C183 68 172 82 159 90 C147 98 141 106 138 119 C135 130 127 131 121 126 L116 122 L68 184 L67 195 L51 206 L41 198 L48 180 L58 176 L107 115 L102 111 C95 106 94 98 104 92 C116 87 122 79 127 65 C131 50 142 36 157 37' };
  /* P.traco('nome') devolve o desenho pronto para pôr na página; a cor é a do texto em volta (currentColor). */
  function traco(nome) {
    var d = tracos[nome]; if (!d) return null;
    if (!document.getElementById('estiloTraco')) { var st = el('style'); st.id = 'estiloTraco'; st.textContent = '.traco{fill:none;stroke:currentColor;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;overflow:visible;display:block}.traco path{stroke-dasharray:1;stroke-dashoffset:0}.traco.desenhar path{animation:tracoDesenha 2.8s ease-in-out both}@keyframes tracoDesenha{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}'; document.head.appendChild(st); }
    var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    s.setAttribute('viewBox', ramo.tracoCaixa || '0 0 220 240'); s.setAttribute('class', 'traco'); s.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', d); p.setAttribute('pathLength', '1'); s.appendChild(p);
    if ('IntersectionObserver' in window) { var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { s.classList.add('desenhar'); o.disconnect(); } }); }, { threshold: .4 }); o.observe(s); }
    return s;
  }
  /* ---------- MATERIAL DO CLIENTE (logo, fotos, instagram). Tudo é opcional: sem os campos, nada muda na página. ---------- */
  function material(c) { return (c.fotos || []).filter(function (f) { return f && f.arq; }).slice(0, 12); }
  function doCliente(f) { return { src: f.arq, cliente: true, legenda: f.legenda || '' }; }
  /* banco = fotos de banco dos lugares do layout, na ordem (a 1ª é a do topo). Devolve o que vai em cada lugar e o que sobrou. */
  function album(c, banco) {
    var m = material(c);
    return { temCliente: m.length > 0, lugares: banco.map(function (b, i) { return m[i] ? doCliente(m[i]) : { src: b, cliente: false, legenda: 'Foto ilustrativa' }; }), resto: m.slice(banco.length).map(doCliente) };
  }
  /* Põe o item do álbum num <img>. Foto do cliente leva a classe "do-cliente" (cor natural, sem efeito) e, se vertical, "em-pe". */
  function foto(img, it) {
    img.alt = it.cliente ? (it.legenda || 'Foto de ' + casa().nome) : '';
    if (it.cliente) { img.classList.add('do-cliente'); img.addEventListener('load', function () { img.classList.toggle('em-pe', img.naturalHeight > img.naturalWidth); }); }
    img.src = it.src; return img;
  }
  /* Legenda do lugar: texto do cliente, "Foto ilustrativa" no banco, escondida se a foto do cliente não tem legenda. */
  function legenda(e, it) { e.textContent = it.legenda; e.hidden = !it.legenda; return e; }
  /* Estilo base das peças novas. Entra no começo do <head> para o CSS do layout mandar. */
  var comEstilo = false;
  function estilo() {
    if (comEstilo) return; comEstilo = true;
    var st = el('style'); st.textContent = '.logo{display:inline-grid;place-items:center;flex:none;background:#fff;border:1px solid rgba(0,0,0,.4);border-radius:10px;padding:3px;line-height:0}.logo img{display:block;width:auto;height:var(--logo-h,40px);max-width:var(--logo-l,120px);object-fit:contain}.com-logo{display:flex;align-items:center;gap:10px;min-width:0}'
      + '.galeria ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--g-min,230px)),1fr));gap:var(--g-gap,18px)}.galeria li{min-width:0;margin:0}.galeria figure{margin:0}.galeria img{display:block;width:100%;height:auto;aspect-ratio:var(--g-razao,1/1);object-fit:cover}.galeria figcaption{font-size:13px;line-height:1.3;padding-top:6px;overflow-wrap:anywhere}'
      + '.galeria li.so-estreito,.galeria.so-estreito{display:none}@media (max-width:760px){.galeria ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.galeria li.so-estreito{display:list-item}.galeria.so-estreito{display:block}}.insta a{display:inline-flex;align-items:center;gap:10px;min-height:48px;max-width:100%;padding:6px 16px 6px 12px;border:2px solid currentColor;border-radius:10px;text-decoration:none;text-align:left;text-transform:none;letter-spacing:0;line-height:1.2}.insta a:hover b{text-decoration:underline}.insta svg{width:28px;height:28px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.insta a>span{display:flex;flex-direction:column;min-width:0;font-size:14px;overflow-wrap:anywhere}.insta b{font-family:inherit;font-weight:700;font-size:15px}'
      + '.pedir{display:inline-flex;align-items:center;align-self:flex-start;min-height:44px;font-family:inherit;font-size:14px;font-weight:700;letter-spacing:0;text-transform:none;text-decoration:underline;text-underline-offset:4px;white-space:nowrap}.linhas li>span>.pedir{display:flex;width:max-content;margin:-4px 0 -10px}.precos .txt>.pedir{margin:-4px 0 -12px}'
      + '.precos li .valor.var,.linhas li>.valor.var{margin-left:auto;white-space:normal;text-align:right;line-height:1.15}.valor .pre,.valor .num-v{white-space:nowrap}.valor .pre{font-size:max(12px,.6em);font-weight:700}'
      + '.precos.misto .txt,.precos.so-orcamento .txt{min-width:0}.precos.so-orcamento .txt{flex:1}.precos.so-orcamento li{align-items:center}.precos.so-orcamento .num{align-self:center}.precos li>.pedir{flex:none;align-self:center;margin-left:auto}.aviso-preco{font-size:14px;margin:16px 0 0}'
      + '@media (max-width:760px){.valor.var .pre,.valor.var .num-v{display:block}.precos.misto .guia{display:none}.precos.misto .txt{flex:1}}'
      + '@media (max-width:480px){.precos.so-orcamento li{display:grid;grid-template-columns:auto minmax(0,1fr);row-gap:0}.precos.so-orcamento li>.pedir{grid-column:2;justify-self:start;margin:-4px 0 -12px}}'
      + '@media (max-width:360px){.valor.orcamento .pre{white-space:normal;max-width:6.5em;margin-left:auto}.topo .marca.com-logo{font-size:13px;--logo-h:32px;gap:8px}}';
    document.head.insertBefore(st, document.head.firstChild);
  }
  /* Logo numa plaquinha branca (funciona em qualquer paleta, com logo de fundo branco ou transparente). null sem logo. */
  function logo(cls) { var c = casa(); if (!c.logo) return null; estilo(); var s = el('span', 'logo' + (cls ? ' ' + cls : '')), i = new Image(); i.src = c.logo; i.alt = ''; s.appendChild(i); return s; }
  /* Logo no cabeçalho, ao lado do nome que já está em "alvo". */
  function marcaLogo(alvo) { var l = logo(); if (!l) return; alvo.classList.add('com-logo'); var t = el('span', null, alvo.textContent); alvo.textContent = ''; alvo.appendChild(l); alvo.appendChild(t); }
  /* Ícone genérico, desenhado aqui: "@" num quadrado de cantos arredondados. Não é o logotipo do Instagram; vai sempre com a palavra. */
  function icone() {
    var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false');
    var r = document.createElementNS(ns, 'rect'); [['x', 1], ['y', 1], ['width', 22], ['height', 22], ['rx', 6]].forEach(function (a) { r.setAttribute(a[0], a[1]); }); s.appendChild(r);
    var p = document.createElementNS(ns, 'path'); p.setAttribute('d', 'M14.8 12a2.8 2.8 0 1 1-5.6 0a2.8 2.8 0 0 1 5.6 0v1.2c0 2.3 3.4 2.1 3.4-1.2a6.2 6.2 0 1 0-3 5.3'); s.appendChild(p);
    return s;
  }
  /* Botão do Instagram: ícone + "Instagram" + "@usuario". null sem instagram ou com usuário inválido. */
  function instagram(cls) {
    var c = casa(), u = String(c.instagram || '').replace(/^@/, ''); if (!/^[A-Za-z0-9._]{1,30}$/.test(u)) return null; estilo();
    var p = el('p', 'insta' + (cls ? ' ' + cls : '')), a = el('a'), x = el('span');
    a.href = 'https://www.instagram.com/' + u + '/'; a.setAttribute('aria-label', 'Instagram de ' + c.nome + ': @' + u);
    a.appendChild(icone()); x.appendChild(el('b', null, 'Instagram')); x.appendChild(document.createTextNode(' ')); x.appendChild(el('span', null, '@' + u)); a.appendChild(x); p.appendChild(a); return p;
  }
  /* Instagram no rodapé e, quando há foto do cliente, aviso certo sobre quais fotos são de banco. */
  function rodape(alvo) {
    var c = casa();
    if (material(c).length) alvo.textContent = 'Modelo de exemplo do Pertinho. Nomes, preços, horários e lugares são fictícios. As fotos marcadas como “Foto ilustrativa” são de banco de imagens.';
    var i = instagram(); if (i) alvo.appendChild(i);
  }
  /* Bloco "Fotos" antes de "antesDe", só se houver o que mostrar. "estreito" = fotos que o layout esconde na tela estreita e por isso aparecem aqui só nela. */
  function galeria(antesDe, resto, estreito) {
    var itens = (estreito || []).map(function (i) { return [i, 'so-estreito']; }).concat(resto.map(function (i) { return [i, '']; }));
    if (!itens.length) return null; estilo();
    var s = el('section', 'galeria' + (resto.length ? '' : ' so-estreito')), u = el('ul'); s.id = 'fotos'; s.appendChild(el('h2', null, 'Fotos'));
    itens.forEach(function (x) { var li = el('li', x[1]), f = el('figure'), i = new Image(); i.loading = 'lazy'; foto(i, x[0]); f.appendChild(i); if (x[0].legenda) f.appendChild(el('figcaption', null, x[0].legenda)); li.appendChild(f); u.appendChild(li); });
    s.appendChild(u); antesDe.parentNode.insertBefore(s, antesDe); return s;
  }
  function dois(n) { return ('0' + n).slice(-2); }
  window.addEventListener('hashchange', function () { if (casas[partes()[0]]) location.reload(); });
  /* Link para fora: dentro da moldura da apresentação, um link comum tentaria abrir o outro site dentro da moldura e seria barrado. Então o clique é repassado à página de cima, que abre o link; no site do cliente, abre em nova aba. */
  window.addEventListener('load', function () { [].forEach.call(document.querySelectorAll('a[href^="http"]'), function (l) {
    if (window.parent !== window) l.addEventListener('click', function (ev) { ev.preventDefault(); window.parent.postMessage({ pertinhoAbrir: l.href }, '*'); });
    else { l.target = '_blank'; l.rel = 'noopener'; }
  }); });
  /* Link interno (#precos, #local): rola até o bloco sem mudar o endereço, para o cadastro e a paleta não se perderem numa recarga. */
  document.addEventListener('click', function (ev) {
    var l = ev.target.closest && ev.target.closest('a[href^="#"]'); if (!l) return; ev.preventDefault();
    var id = l.getAttribute('href').slice(1), alvo = id && document.getElementById(id);
    if (alvo) alvo.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); else window.scrollTo(0, 0);
  });
  /* CLIENTE:INICIO — trecho idêntico nas dez pastas. NÃO edite aqui: edite site/_fonte/cliente.js e rode aplicar.py.
     Só age quando o servidor define window.PERTINHO_CLIENTE (site real). Sem ele, a demonstração não muda em nada. */
  if (window.PERTINHO_CLIENTE) (function () {
    var D = window.PERTINHO_CLIENTE, S = D.site || {}, dentista = ramo.sigla === 'DEN', tituloServidor = document.title;
    function txt(v) { return v == null || typeof v === 'object' ? '' : String(v).replace(/\s+/g, ' ').trim(); }
    function lista(v) { return Array.isArray(v) ? v : []; }
    function textos(v) { return lista(v).map(txt).filter(Boolean); }
    /* "50", "50,00", "R$ 50", "1200", "R$ 1.200,50" viram número; o resto vale como "não informado". */
    function numero(v) {
      var s = txt(v).replace(/^R\$/i, '').replace(/\s/g, '').replace(/,-+$/, '');
      if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
      else if (/^\d+([.,]\d{1,2})?$/.test(s)) s = s.replace(',', '.');
      else return 0;
      return Number(s);
    }
    function reais(n) { var c = n % 1 ? n.toFixed(2).split('.') : [String(n)]; return 'R$ ' + c[0].replace(/\B(?=(\d{3})+$)/g, '.') + (c[1] ? ',' + c[1] : ''); }
    function servico(x) {
      x = x || {};
      var nome = txt(x.nome), det = txt(x.detalhe), varia = txt(x.varia), p = null;
      if (dentista) return [nome, /R\$/.test(det) ? '' : det, null, ''];   /* dentista não anuncia preço */
      var de = numero(x.preco_de), ate = numero(x.preco_ate), fixo = numero(x.preco);
      if (x.sob_orcamento !== true && x.sob_orcamento !== 'true') {
        if (de && ate) p = de === ate ? reais(de) : { de: reais(Math.min(de, ate)), ate: reais(Math.max(de, ate)) };
        else if (de) p = { de: reais(de) };
        else if (fixo) p = reais(fixo);
        else {
          var porte = [numero(x.preco_pequeno), numero(x.preco_medio), numero(x.preco_grande)].filter(Boolean);
          if (porte.length) {
            var min = Math.min.apply(null, porte), max = Math.max.apply(null, porte);
            p = min === max ? reais(min) : { de: reais(min), ate: reais(max) };
            if (!varia) varia = 'conforme o porte';
          }
        }
      }
      return [nome, det, p, varia];
    }
    /* dentista: texto livre que traga valor em reais fica de fora */
    function semValor(v) { var t = txt(v); return dentista && /R\$/.test(t) ? '' : t; }
    var fotos = lista(D.fotos).filter(function (f) { return f && txt(f.url); });
    var lg = fotos.filter(function (f) { return f.uso === 'logo'; })[0];
    var bairro = txt(S.bairro), cidade = txt(S.cidade), rua = txt(S.endereco);
    var resp = S.responsavel && typeof S.responsavel === 'object' ? S.responsavel : { nome: S.responsavel, cro: S.registro };
    var zapNum = (txt(S.whatsapp) || txt(D.zap)).replace(/\D/g, '');
    if (zapNum.length === 10 || zapNum.length === 11) zapNum = '55' + zapNum;
    var C = {
      nome: txt(S.nome_negocio),
      bairro: bairro || cidade,   /* só para os rótulos; o endereço usa o bairro de verdade */
      frase: semValor(S.frase), apoio: semValor(S.descricao),
      servicos: lista(S.servicos).map(servico).filter(function (s) { return s[0]; }),
      diferenciais: textos(S.diferenciais).filter(function (d) { return !(dentista && /R\$/.test(d)); }).slice(0, 4),
      horas: lista(S.horarios).map(function (h) { return [txt(h && h.dias), txt(h && h.horario)]; }).filter(function (h) { return h[0] || h[1]; }),
      endereco: rua ? [rua, bairro, cidade].filter(Boolean) : [],
      bairros: rua ? [] : textos(S.bairros), cidade: cidade,
      logo: lg ? txt(lg.url) : '',
      fotos: fotos.filter(function (f) { return f.uso === 'foto'; }).slice(0, 12).map(function (f) { return { arq: txt(f.url), legenda: semValor(f.descricao) }; }),
      instagram: txt(S.instagram).replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, '').replace(/^@/, '').split(/[\/?#]/)[0],
      whatsapp: zapNum,
      responsavel: { nome: txt(resp.nome), cro: txt(resp.cro) }
    };
    var idx = D.paleta >= 0 && D.paleta % 1 === 0 ? Number(D.paleta) : 0;
    var semDemo = typeof soOrcamento === 'function';
    function wa(msg) { return 'https://wa.me/' + zapNum + '?text=' + encodeURIComponent(msg); }
    function fora(a) { a.target = '_blank'; a.rel = 'noopener'; }

    /* ----- troca das funções da demonstração pelas do site real ----- */
    casa = function () { return C; };
    partes = function () { return ['', idx]; };
    pintar = function (layout) { var l = paletas[layout] || [], p = l[idx] || l[0]; if (p) for (var k in p.vars) document.documentElement.style.setProperty(k, p.vars[k]); };
    notaZap = function () { return ''; };
    if (typeof pedir === 'function') pedir = function (s) {
      estilo(); var a = el('a', 'pedir', 'Pedir orçamento');
      if (zapNum) { a.href = wa('Quero um orçamento de ' + s[0] + '.'); fora(a); } else a.href = '#agendar';
      a.setAttribute('aria-label', 'Pedir orçamento de ' + s[0]); return a;
    };
    if (dentista) tecnico = function () { var r = C.responsavel; return [r.nome && 'Responsável técnico: ' + r.nome, r.cro && (r.nome ? r.cro : 'Registro: ' + r.cro)].filter(Boolean).join(' · '); };
    function ponto() { return C.endereco.length > 0; }
    function onde() { return ponto() ? C.endereco.join(', ') : C.bairros.join(' · ') + (C.bairros.length && C.cidade ? ', ' + C.cidade : ''); }
    var rotOnde = ponto() ? 'Onde fica' : 'Onde atendo';
    if (typeof temPonto === 'function') { temPonto = ponto; lugar = onde; rotuloLocal = function () { return rotOnde; }; }
    local = function (alvo, rotulo) {
      if (!alvo) return;
      if (!onde()) { alvo.hidden = true; alvo.style.display = 'none'; return; }
      alvo.appendChild(el('p', rotulo, rotOnde)); alvo.appendChild(el('p', 'end', onde()));
      if (ponto()) { var a = el('a', 'btn alt', 'Como chegar'); a.href = mapa(C); alvo.appendChild(a); }
    };
    var blocosDemo = blocos;
    blocos = function (c) {
      var b = blocosDemo(c).filter(function (bl) {
        if (bl.id === 'servicos') return c.servicos.length > 0;
        if (bl.id !== 'onde') return true;
        bl.linhas = c.horas.slice(0, 2); if (onde()) bl.linhas.push([onde()]);
        if (!ponto()) {
          bl.rotulo = c.bairros.length ? 'Onde e quando' : 'Horários';
          bl.titulo = c.bairros.length ? 'A gente vai até você.' : 'Quando atendemos.';
          bl.mais = c.bairros.length ? ['Ver onde atendo', '#local'] : null;
        }
        return bl.linhas.length > 0;
      });
      /* os layouts precisam de ao menos um bloco */
      if (!b.length) b.push({ id: 'onde', rotulo: 'Contato', titulo: 'Fale com a gente.', linhas: [], mais: null });
      return b;
    };
    /* Todo lugar com foto de banco leva "Foto ilustrativa", mesmo quando o cliente não mandou nenhuma foto. */
    var temBanco = false, albumDemo = album;
    album = function (c, banco) { var A = albumDemo(c, banco); A.temCliente = true; if (A.lugares.some(function (l) { return !l.cliente; })) temBanco = true; return A; };
    var rodapeAlvo = null;
    rodape = function (alvo) { rodapeAlvo = alvo; };
    /* Nome comprido: quebra em linhas antes de encolher demais. */
    caber = function (e) {
      function f() {
        e.style.fontSize = ''; e.style.whiteSpace = ''; e.style.transform = ''; e.style.lineHeight = ''; e.style.paddingTop = '';
        if (!e.clientWidth || e.scrollWidth <= e.clientWidth) return;
        var fs = parseFloat(getComputedStyle(e).fontSize), r = e.clientWidth / e.scrollWidth; e.style.transform = 'none';
        if (C.nome.length <= 14 || C.nome.indexOf(' ') < 0) { e.style.fontSize = (fs * r * .98) + 'px'; return; }
        e.style.whiteSpace = 'normal'; e.style.lineHeight = '1.02'; e.style.paddingTop = '.3em'; var n = fs * Math.min(1, r * 2.2); e.style.fontSize = n + 'px';
        while (e.scrollWidth > e.clientWidth && n > 12) { n *= .94; e.style.fontSize = n + 'px'; }
      }
      f(); window.addEventListener('resize', f); if (document.fonts && document.fonts.ready) document.fonts.ready.then(f);
    };

    /* ----- acabamento, depois que o layout montou a página ----- */
    function todos(sel) { return [].slice.call(document.querySelectorAll(sel)); }
    function sai(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
    function vazio(e) { return !e.children.length && !e.textContent.trim(); }
    function norma(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    function trocarTextos(fn) {
      var w = document.createTreeWalker(document.body, 4), n, l = [];
      while ((n = w.nextNode())) if (!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) l.push(n);
      l.forEach(function (t) { var v = fn(t.nodeValue, t); if (v !== t.nodeValue) t.nodeValue = v; });
    }
    function acabar() {
      var st = el('style'); st.textContent = '.marca,.marca>span{min-width:0;overflow-wrap:anywhere}h2,.servico,.det,.end,figcaption{overflow-wrap:break-word}h1,.etiqueta,.rot,.olho,.rubrica,.passo{overflow-wrap:anywhere}.fala,.caixa,.lead,.tabela>*,.precos,.precos li{min-width:0}.linhas li>span,.precos .txt{min-width:0}.linhas li>span{overflow-wrap:anywhere}.precos .servico{overflow-wrap:break-word;hyphens:auto}.nome-longo .marca{letter-spacing:.04em!important;line-height:1.2}.nome-longo .topo .marca{font-size:13px!important}.marca-banco{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:6;white-space:nowrap;background:#fff;color:#141414;border:1px solid #141414;border-radius:999px;padding:2px 9px;font:600 11px/1.4 system-ui,sans-serif;letter-spacing:0;text-transform:none}.mural figcaption small{display:inline!important}.assinatura{margin:8px 0 0}.assinatura a{display:inline-block;padding:6px 0;opacity:.85}.rodape .nome-rodape{margin:0 0 4px;font-weight:700}';
      document.head.appendChild(st);
      var botao = 'Oi! Vi o site e quero ' + (!dentista && semDemo && soOrcamento(C) ? 'pedir um orçamento' : ramo.zapPedido) + '.';
      if (zapNum) todos('a[href="#agendar"]').forEach(function (a) { a.href = wa(botao); fora(a); });
      var tabela = document.querySelector('ul.precos');
      if (tabela && !C.servicos.length) { var s = tabela.closest('section'); if (s) s.style.display = 'none'; }
      todos('p,span,small').forEach(function (p) { if (!p.children.length && p.textContent.trim() === 'Valores de exemplo.') sai(p); });
      todos('p.nota,#fimNota').forEach(function (p) { if (vazio(p)) sai(p); });
      if (dentista) {
        var r = C.responsavel;
        todos('.tecnico').forEach(function (e) { if (!e.textContent.trim()) sai(e); });
        todos('.quem').forEach(function (e) { if (!r.nome && !r.cro) return sai(e); [].slice.call(e.children).forEach(function (f) { if (vazio(f)) sai(f); }); if (!r.nome) e.firstChild.textContent = 'Registro'; });
      }
      todos('.campo').forEach(function (e) { var r = e.querySelector('.rot'); if (r && e.textContent === r.textContent) sai(e); });
      var grande = todos('#nome,.nome,.gigante').some(function (e) { return e.textContent.trim(); });
      todos('h1').forEach(function (h) { if (vazio(h)) { if (grande) sai(h); else h.textContent = C.nome; } });
      todos('h2,h3,p,figcaption,strong,.selo,#selo,#legenda').forEach(function (e) { if (vazio(e) && !(e.hidden && e.matches('.marcacao')) && (!e.id || e.id === 'selo' || e.id === 'legenda')) sai(e);   /* com id, o layout pode preencher depois */ });
      todos('ul.linhas').forEach(function (u) { if (!u.children.length) sai(u); });
      todos('a[href^="#"]').forEach(function (a) {
        var id = a.getAttribute('href').slice(1); if (!id || id === 'agendar') return;
        var t = document.getElementById(id);
        if (!t || t.hidden || getComputedStyle(t).display === 'none') { var pai = a.parentNode; sai(a); if (pai.nodeName === 'LI' && vazio(pai)) sai(pai); }
        else if (id === 'local' && a.textContent === 'Onde fica') a.textContent = rotOnde;
      });
      if (!C.bairro) trocarTextos(function (v) { return v.replace(/\s*·\s*$/, ''); });
      /* "Barbearia Barbearia do Centro": se o nome já começa com o ramo, o layout não repete o ramo. */
      var primeira = norma(ramo.nome).split(' ')[0];
      if (norma(C.nome).indexOf(primeira) === 0) {
        trocarTextos(function (v) { return v.split(ramo.nome + ' ' + C.nome).join(C.nome); });
        todos('.marca small').forEach(sai);
      }
      /* Faixa que corre: com pouco serviço, repete até cobrir a tela (sempre em dobro, para o laço não saltar). */
      var fita = document.getElementById('fita');
      if (fita) {
        if (!C.servicos.length) fita.parentNode.style.display = 'none';
        else for (var k = 0; k < 4 && fita.scrollWidth < 2 * Math.max(window.innerWidth, 1366); k++) todos('#fita>*').forEach(function (e) { fita.appendChild(e.cloneNode(true)); });
      }
      /* Toda foto de banco que o layout deixou sem marca ganha "Foto ilustrativa" (quadros que trocam de foto já têm legenda própria). */
      var doDono = [C.logo].concat(C.fotos.map(function (f) { return f.arq; }));
      todos('img').forEach(function (i) {
        var u = i.getAttribute('src'), caixa = i.parentElement;
        if (!u || doDono.indexOf(u) >= 0 || !caixa || caixa.querySelectorAll('img').length !== 1 || i.closest('.cenas,#cenas,.letreiro')) return;
        for (var e = caixa, k = 0; e && k < 3 && e.querySelectorAll('img').length === 1; e = e.parentElement, k++) if (/Foto ilustrativa/i.test(e.innerText || e.textContent)) return;   /* só conta a marca que aparece */
        if (getComputedStyle(caixa).position === 'static') caixa.style.position = 'relative';
        caixa.appendChild(el('span', 'marca-banco', 'Foto ilustrativa'));
      });
      if (rodapeAlvo) {
        var guarda = [].slice.call(rodapeAlvo.querySelectorAll('.tecnico'));
        rodapeAlvo.textContent = '';
        guarda.forEach(function (e) { rodapeAlvo.appendChild(e); });
        rodapeAlvo.appendChild(el('p', 'nome-rodape', C.nome));
        /* A frase sobre fotos de banco só aparece quando há alguma à vista (a tela estreita esconde quadros em alguns layouts). */
        var aviso = el('p', 'aviso-banco', 'As fotos marcadas como “Foto ilustrativa” são de banco de imagens.'); rodapeAlvo.appendChild(aviso);
        var verBanco = function () {
          aviso.hidden = !((temBanco && document.querySelector('.cenas')) || todos('img').some(function (i) { var u = i.getAttribute('src'); return u && doDono.indexOf(u) < 0 && !i.closest('.cenas') && i.getClientRects().length > 0; }));
        };
        verBanco(); window.addEventListener('resize', verBanco);
        var p = el('p', 'assinatura'), a = el('a', null, 'Site feito pela Pertinho'); a.href = 'https://wa.me/5515992373622'; fora(a); p.appendChild(a); rodapeAlvo.appendChild(p);
      }
      if (C.nome.length > 18) document.body.classList.add('nome-longo');
      /* Cinema no celular: logo, Instagram e a etiqueta "Foto ilustrativa" ficam abaixo do cabeçalho, sem se cobrir. */
      function arrumarTopo() {
        var topo = document.querySelector('.topo'), abre = document.querySelector('.abre-marca'), av = document.querySelector('.marca-foto');
        if (!topo) return;
        if (document.documentElement.style.getPropertyValue('--topo')) document.documentElement.style.setProperty('--topo', topo.offsetHeight + 'px');
        if (abre) abre.style.top = Math.max(topo.offsetHeight + 6, window.innerWidth <= 760 ? 72 : 78) + 'px';
        if (abre && av) av.style.top = window.innerWidth < 900 ? (abre.offsetTop + abre.offsetHeight + 6) + 'px' : '';
      }
      arrumarTopo(); window.addEventListener('resize', arrumarTopo); if (document.fonts && document.fonts.ready) document.fonts.ready.then(arrumarTopo);
      document.title = tituloServidor && !/^Layout /.test(tituloServidor) ? tituloServidor : C.nome;
      window.dispatchEvent(new Event('resize')); window.dispatchEvent(new Event('scroll'));
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', acabar); else setTimeout(acabar, 0);
  })();
  /* CLIENTE:FIM */
  return { ramo: ramo, layouts: layouts, notaZap: notaZap, casas: casas, casa: casa, el: el, mapa: mapa, blocos: blocos, linhas: linhas, precos: precos, dois: dois, caber: caber, paletas: paletas, temPonto: temPonto, rotuloLocal: rotuloLocal, pintar: pintar, local: local, preco: preco, soOrcamento: soOrcamento, temVariavel: temVariavel, t: t, valor: valor, pedir: pedir, notaPrecos: notaPrecos, material: material, album: album, foto: foto, legenda: legenda, estilo: estilo, logo: logo, marcaLogo: marcaLogo, instagram: instagram, rodape: rodape, galeria: galeria, tracos: tracos, traco: traco };
})();
