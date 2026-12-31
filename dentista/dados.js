/* Cadastro fictício de um consultório em quatro versões de teste. Os três layouts leem só isto. Regra do ramo: nenhum valor em lugar nenhum, e todo cadastro tem o responsável técnico e o CRO. */
window.PERTINHO = (function () {
  /* O RAMO. Tudo o que fala do ramo fica aqui: ao levar os layouts a outro ramo, troque esta linha, os cadastros abaixo e as fotos. Nenhum HTML precisa mudar. */
  var ramo = { zapPedido: 'marcar uma consulta', sigla: 'DEN', nome: 'Dentista', doRamo: 'do consultório', meu: 'o meu consultório', chamar: 'Marcar consulta', chamarCurto: 'Marcar', chamarZap: 'Marcar no WhatsApp', tabela: 'Tratamentos', ver: 'Ver tratamentos', itens: 'tratamentos', fim: { roteiro: 'Até a consulta.', bandeja: 'Marque seu horário.', persiana: 'Venha com calma.' } };
  /* OS LAYOUTS desta pasta. A barra de apresentação monta os botões a partir daqui: arq é o nome do arquivo .html, sigla entra no código do modelo. */
  var layouts = [{ arq: 'roteiro', nome: 'Roteiro', sigla: 'ROT' }, { arq: 'bandeja', nome: 'Bandeja', sigla: 'BAN' }, { arq: 'persiana', nome: 'Persiana', sigla: 'PER' }];
  /* REGRA: todos os cadastros de teste do ramo usam o MESMO nome de estabelecimento, e nunca um nome de pessoa.
     MATERIAL DO CLIENTE, tudo opcional: "logo" (arquivo), "fotos" (até 12, {arq, legenda}; legenda opcional), "instagram" (sem @) e "whatsapp" (só números com 55 e DDD; guardado para o site do cliente). */
  var casas = {
    alvorada: {
      instagram: 'alvorada_exemplo',
      nome: 'Alvorada', bairro: 'República', frase: 'Cuidado com os dentes, sem pressa.',
      apoio: 'Consultório odontológico na República, aberto de segunda a sábado.',
      responsavel: { nome: 'Dra. Helena Exemplo', cro: 'CRO-SP 00000 (exemplo)' },
      servicos: [['Limpeza', 'remoção de placa e tártaro'], ['Restauração', 'em resina, na cor do dente'], ['Tratamento de canal', 'cuidado da parte interna do dente'], ['Clareamento', 'com avaliação antes de começar'], ['Aparelho ortodôntico', 'instalação e manutenção'], ['Prótese', 'fixa ou removível']],
      diferenciais: ['Atende com hora marcada', 'Atende crianças e adultos', 'Prédio com elevador'],
      horas: [['Segunda a sexta', '9h às 19h'], ['Sábado', '8h às 12h'], ['Domingo', 'fechado']],
      endereco: ['Praça da República, 100', 'República, São Paulo, SP']
    },
    alvorada2: {
      nome: 'Alvorada', bairro: 'Centro', frase: 'Seu dentista no Centro.',
      apoio: 'Consultório odontológico no Centro, de segunda a sexta.',
      responsavel: { nome: 'Dr. Paulo Modelo', cro: 'CRO-SP 00001 (exemplo)' },
      servicos: [['Limpeza', 'remoção de placa e tártaro'], ['Restauração', '']],
      diferenciais: [],
      horas: [['Segunda a sexta', '10h às 18h'], ['Sábado e domingo', 'fechado']],
      endereco: ['Praça Coronel Fernando Prestes, 50', 'Centro, Sorocaba, SP']
    },
    /* CADASTRO DE TESTE com material do cliente. */
    alvorada3: {
      nome: 'Alvorada', bairro: 'Vila Mariana', frase: 'Seu horário, com toda a atenção.',
      apoio: 'Consultório odontológico na Vila Mariana, de segunda a sábado.',
      responsavel: { nome: 'Dra. Marina Exemplo', cro: 'CRO-SP 00002 (exemplo)' },
      servicos: [['Limpeza', 'remoção de placa e tártaro'], ['Restauração', 'em resina, na cor do dente'], ['Tratamento de canal', 'cuidado da parte interna do dente'], ['Clareamento', 'com avaliação antes de começar'], ['Aparelho ortodôntico', 'instalação e manutenção'], ['Prótese', 'fixa ou removível']],
      diferenciais: ['Atende com hora marcada', 'Atende crianças e adultos', 'Prédio com elevador'],
      horas: [['Segunda a sexta', '8h às 18h'], ['Sábado', '8h às 12h'], ['Domingo', 'fechado']],
      endereco: ['Largo Ana Rosa, 100', 'Vila Mariana, São Paulo, SP'],
      whatsapp: '5511900000000',
      logo: 'logo.webp',
      instagram: 'alvorada_exemplo',
      fotos: [{ arq: 'cli1.webp', legenda: 'Nossa recepção' }, { arq: 'cli2.webp', legenda: 'Sala de atendimento' }, { arq: 'cli5.webp' }, { arq: 'cli4.webp', legenda: 'Fachada' }, { arq: 'cli3.webp' }, { arq: 'cli6.webp', legenda: 'Sala de espera' }, { arq: 'cli7.webp' }, { arq: 'cli8.webp' }, { arq: 'cli9.webp' }]
    },
    /* CADASTRO DE TESTE com uma foto só, sem logo e sem instagram. */
    alvorada4: {
      nome: 'Alvorada', bairro: 'Santana', frase: 'Cuidado perto de casa.',
      apoio: 'Consultório odontológico em Santana, de segunda a sábado.',
      responsavel: { nome: 'Dr. André Exemplo', cro: 'CRO-SP 00003 (exemplo)' },
      servicos: [['Limpeza', 'remoção de placa e tártaro'], ['Restauração', 'em resina, na cor do dente']],
      diferenciais: [],
      horas: [['Segunda a sábado', '9h às 18h'], ['Domingo', 'fechado']],
      endereco: ['Praça Heróis da FEB, 100', 'Santana, São Paulo, SP'],
      fotos: [{ arq: 'cli2.webp' }]
    }
  };
  /* Paletas de teste: cada layout aceita trocar as três cores. Todas medidas (WCAG 4,5 e APCA 60 no mínimo). */
  var paletas = {"roteiro": [{"nome": "Menta", "vars": {"--fundo": "#f3f8f6", "--texto": "#17302b", "--destaque": "#0f6153"}, "amostra": ["#f3f8f6", "#17302b", "#0f6153"]}, {"nome": "Céu", "vars": {"--fundo": "#f4f7fb", "--texto": "#142a44", "--destaque": "#1d5590"}, "amostra": ["#f4f7fb", "#142a44", "#1d5590"]}, {"nome": "Areia", "vars": {"--fundo": "#f8f5ef", "--texto": "#2c2a25", "--destaque": "#25605b"}, "amostra": ["#f8f5ef", "#2c2a25", "#25605b"]}, {"nome": "Lavanda", "vars": {"--fundo": "#f7f5fb", "--texto": "#27213f", "--destaque": "#56439a"}, "amostra": ["#f7f5fb", "#27213f", "#56439a"]}], "bandeja": [{"nome": "Água", "vars": {"--fundo": "#eef6f7", "--texto": "#12313a", "--destaque": "#0b5f70"}, "amostra": ["#eef6f7", "#12313a", "#0b5f70"]}, {"nome": "Porcelana", "vars": {"--fundo": "#f5f5f2", "--texto": "#22262b", "--destaque": "#315a86"}, "amostra": ["#f5f5f2", "#22262b", "#315a86"]}, {"nome": "Sálvia", "vars": {"--fundo": "#f1f5ee", "--texto": "#243022", "--destaque": "#3f6136"}, "amostra": ["#f1f5ee", "#243022", "#3f6136"]}, {"nome": "Malva", "vars": {"--fundo": "#f8f3f5", "--texto": "#33222b", "--destaque": "#84405e"}, "amostra": ["#f8f3f5", "#33222b", "#84405e"]}], "persiana": [{"nome": "Névoa", "vars": {"--fundo": "#f5f7f8", "--texto": "#1c2b33", "--destaque": "#1f5f78"}, "amostra": ["#f5f7f8", "#1c2b33", "#1f5f78"]}, {"nome": "Linho", "vars": {"--fundo": "#f9f6f1", "--texto": "#302a24", "--destaque": "#80502f"}, "amostra": ["#f9f6f1", "#302a24", "#80502f"]}, {"nome": "Hortelã", "vars": {"--fundo": "#f2f9f5", "--texto": "#15322a", "--destaque": "#136247"}, "amostra": ["#f2f9f5", "#15322a", "#136247"]}, {"nome": "Índigo", "vars": {"--fundo": "#f6f6fc", "--texto": "#1f2147", "--destaque": "#41479e"}, "amostra": ["#f6f6fc", "#1f2147", "#41479e"]}]};
  function partes() { var h = (location.hash || '').slice(1).split('-'); return [h[0], parseInt(h[1], 10) || 0]; }
  function pintar(layout) { var p = (paletas[layout] || [])[partes()[1]]; if (!p) return; for (var k in p.vars) document.documentElement.style.setProperty(k, p.vars[k]); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  /* Textos fixos do HTML que falam do ramo: o elemento leva data-ramo="chave" e recebe ramo[chave]. */
  function rotular() { [].forEach.call(document.querySelectorAll('[data-ramo]'), function (e) { var v = ramo[e.getAttribute('data-ramo')]; if (v) e.textContent = v; }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rotular); else rotular();
  function casa() { return casas[partes()[0]] || casas[Object.keys(casas)[0]]; }
  function notaZap() { return 'No site do cliente, este botão abre o WhatsApp ' + ramo.doRamo + ' com a mensagem pronta.'; }
  /* Abre o Google Maps já com o trajeto: sem ponto de partida, o Maps usa a localização de quem clicou. Precisa de endereço completo, com cidade e estado. */
  function mapa(c) { return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(c.endereco.join(', ')); }
  /* Blocos de conteúdo que todo negócio tem. O de diferenciais só existe se o cliente contou algum. */
  function blocos(c) {
    var top = c.servicos.slice(0, 3), b = [];
    b.push({ id: 'servicos', rotulo: top.length > 1 ? 'Tratamentos' : 'Tratamento', titulo: 'O que a gente faz.', linhas: top.map(function (s) { return [s[0]]; }), mais: c.servicos.length > top.length ? ['Ver os ' + c.servicos.length + ' ' + ramo.itens, '#tratamentos'] : null });
    if (c.diferenciais.length) b.push({ id: 'porque', rotulo: 'Por que vir aqui', titulo: 'Do jeito da casa.', linhas: c.diferenciais.map(function (d) { return [d]; }), mais: null });
    b.push({ id: 'onde', rotulo: 'Onde e quando', titulo: 'É logo ali.', linhas: c.horas.slice(0, 2).concat([[c.endereco.join(', ')]]), mais: ['Como chegar', mapa(c)] });
    return b;
  }
  function linhas(itens, cls) { var u = el('ul', cls || 'linhas'); itens.forEach(function (it) { var li = el('li'); li.appendChild(el('span', null, it[0])); if (it[1]) li.appendChild(el('b', null, it[1])); u.appendChild(li); }); return u; }
  /* Lista de tratamentos: só os nomes e a descrição, sem coluna de valor (dentista não anuncia preço). A classe "precos" é apenas o nome interno que conferir.py procura. */
  function precos(c, cls) { var u = el('ul', cls || 'precos'); c.servicos.forEach(function (s, k) { var li = el('li'); li.appendChild(el('i', 'num', dois(k + 1))); var t = el('span', 'txt'); t.appendChild(el('span', 'servico', s[0])); if (s[1]) t.appendChild(el('span', 'det', s[1])); li.appendChild(t); u.appendChild(li); }); return u; }
  /* Responsável técnico e inscrição no CRO: obrigatórios em anúncio de consultório. */
  function tecnico(c) { return 'Responsável técnico: ' + c.responsavel.nome + ' · ' + c.responsavel.cro; }
  /* Nome gigante: encolhe a letra até caber na largura, para nome curto ou comprido. */
  function caber(e) { function f() { e.style.fontSize = ''; var r = e.clientWidth / e.scrollWidth; if (r < 1) e.style.fontSize = (parseFloat(getComputedStyle(e).fontSize) * r * .98) + 'px'; } f(); window.addEventListener('resize', f); if (document.fonts && document.fonts.ready) document.fonts.ready.then(f); }
  /* Bloco fixo do endereço, no fim de todo layout: rótulo, endereço em destaque e botão do trajeto. Sem endereço, não aparece. */
  function local(alvo, rotulo) { var c = casa(); if (!alvo || !c.endereco || !c.endereco.length) { if (alvo) alvo.hidden = true; return; } alvo.appendChild(el('p', rotulo, 'Onde fica')); alvo.appendChild(el('p', 'end', c.endereco.join(', '))); var a = el('a', 'btn alt', 'Como chegar'); a.href = mapa(c); alvo.appendChild(a); }
  /* TRAÇOS do ramo: contornos em linha única (caixa 220 x 240) que se desenham quando entram na tela. Vazio = o ramo não usa. Desenhos prontos em assets/tracos/. */
  var tracos = {
    dente: 'M110 54 C96 44 80 28 60 30 C34 33 24 58 28 86 C31 110 44 122 48 142 C54 172 56 214 73 215 C91 216 86 154 110 153 C134 154 129 216 147 215 C164 214 166 172 172 142 C176 122 189 110 192 86 C196 58 186 33 160 30 C140 28 124 44 110 54 C101 60 90 60 80 54'
  };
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
  /* Põe o item do álbum num lugar de foto. Sem foto do cliente no cadastro, a figura fica como sempre foi. Com ela: a do cliente vai em moldura, com a legenda dela; a de banco ganha "Foto ilustrativa". */
  function vestir(fig, img, it, temCliente) {
    fig.appendChild(img);
    if (!temCliente) { img.src = it.src; img.alt = ''; return fig; }
    estilo(); fig.style.position = 'relative'; foto(img, it);
    if (it.cliente) fig.classList.add('moldura');
    if (it.legenda) fig.appendChild(el('figcaption', it.cliente ? '' : 'selo-foto', it.legenda));
    return fig;
  }
  /* Estilo base das peças novas. Entra no começo do <head> para o CSS do layout mandar. */
  var comEstilo = false;
  function estilo() {
    if (comEstilo) return; comEstilo = true;
    var st = el('style'); st.textContent = '.logo{display:inline-grid;place-items:center;flex:none;background:#fff;border:1px solid rgba(0,0,0,.4);border-radius:10px;padding:3px;line-height:0}.logo img{display:block;width:auto;height:var(--logo-h,40px);max-width:var(--logo-l,120px);object-fit:contain}.com-logo{display:flex;align-items:center;gap:10px;min-width:0}.com-logo>span:last-child{min-width:0}'
      + '.galeria ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:var(--g-gap,16px)}.galeria li{flex:0 0 calc((100% - (var(--g-col,3) - 1) * var(--g-gap,16px)) / var(--g-col,3));min-width:0;margin:0}.galeria figure{margin:0}.galeria img{display:block;width:100%;height:auto;aspect-ratio:var(--g-razao,1/1);object-fit:cover}.galeria figcaption{font-size:13px;line-height:1.3;padding-top:6px;overflow-wrap:anywhere;text-align:center}'
      + '@media (max-width:760px){.galeria ul{--g-col:2;--g-gap:12px}}'
      + '.insta{margin:0}.insta a{display:inline-flex;align-items:center;gap:10px;min-height:48px;max-width:100%;padding:5px 18px 5px 12px;border:2px solid currentColor;border-radius:999px;text-decoration:none;text-align:left;text-transform:none;letter-spacing:0;line-height:1.2}.insta a:hover b{text-decoration:underline}.insta svg{width:28px;height:28px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.insta a>span{display:flex;flex-direction:column;min-width:0;font-size:14px;overflow-wrap:anywhere}.insta b{font-family:var(--corpo);font-weight:700;font-size:15px}'
      /* foto do cliente: cor natural, sem efeito, inteira numa moldura (vertical em 4:5, horizontal em 4:3) */
      + 'img.do-cliente{animation:none!important;filter:none!important;transform:none!important}'
      + 'figure.moldura.moldura{display:flex;flex-direction:column;align-items:center;justify-content:center;height:auto;min-height:0;aspect-ratio:auto;padding:12px;background:var(--papel);border:1px solid var(--fio)}figure.moldura.moldura img.do-cliente{width:min(100%,var(--m-larga,620px));height:auto;aspect-ratio:4/3;object-fit:cover;object-position:50% 50%;border-radius:14px}figure.moldura.moldura img.do-cliente.em-pe{width:min(100%,var(--m-pe,380px));aspect-ratio:4/5}'
      + 'figure.moldura figcaption{font-size:13px;line-height:1.3;padding-top:8px;text-align:center}'
      + 'figure>.selo-foto{position:absolute;left:14px;bottom:14px;max-width:calc(100% - 28px);margin:0;padding:3px 11px;border-radius:999px;background:var(--texto);color:var(--fundo);font-size:12px;font-weight:600;line-height:1.4}';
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
  /* Instagram no rodapé e, quando há foto do cliente, aviso certo sobre quais fotos são de banco. O responsável técnico, que está dentro do rodapé, não é tocado. */
  function rodape(alvo) {
    var c = casa();
    if (material(c).length) alvo.lastChild.textContent = 'Modelo de exemplo do Pertinho. Nomes, registros e horários são fictícios e os endereços são de exemplo. As fotos marcadas como “Foto ilustrativa” são de banco de imagens.';
    var i = instagram(); if (i) { i.style.marginTop = '12px'; alvo.appendChild(i); }
  }
  /* Bloco "Fotos" antes de "antesDe", só se sobrou foto do cliente. */
  function galeria(antesDe, resto, cls) {
    if (!resto.length) return null; estilo();
    var s = el('section', 'galeria' + (cls ? ' ' + cls : '')), u = el('ul'); s.id = 'fotos'; s.appendChild(el('h2', null, 'Fotos'));
    resto.forEach(function (x) { var li = el('li'), f = el('figure'), i = new Image(); i.loading = 'lazy'; foto(i, x); f.appendChild(i); if (x.legenda) f.appendChild(el('figcaption', null, x.legenda)); li.appendChild(f); u.appendChild(li); });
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
  return { ramo: ramo, layouts: layouts, notaZap: notaZap, casas: casas, casa: casa, el: el, mapa: mapa, blocos: blocos, linhas: linhas, precos: precos, dois: dois, caber: caber, paletas: paletas, tecnico: tecnico, pintar: pintar, local: local, tracos: tracos, traco: traco, material: material, album: album, foto: foto, vestir: vestir, estilo: estilo, logo: logo, marcaLogo: marcaLogo, instagram: instagram, rodape: rodape, galeria: galeria };
})();
