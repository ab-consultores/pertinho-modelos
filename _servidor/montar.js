/* Monta o HTML do site de um cliente a partir do .html de um layout. Função pura, sem dependências:
   cole no nó Code do n8n (ou use require() no Node). Não altera os argumentos. */
function montar(p) {
  p = p || {};
  if (typeof p.html !== 'string' || !/<head[^>]*>/i.test(p.html)) throw new Error('montar: "html" precisa ser o texto de um layout com <head>');
  if (!p.base) throw new Error('montar: falta "base" (endereço da pasta do ramo)');
  if (!p.cliente || typeof p.cliente !== 'object') throw new Error('montar: falta "cliente"');
  function atr(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* JSON dentro de <script>: sem "<" nem ">" crus, nada fecha o bloco (</script>) nem abre comentário (<!--). */
  function json(v) { return JSON.stringify(v).replace(/[<>&\u2028\u2029]/g, function (c) { return '\\u' + ('000' + c.charCodeAt(0).toString(16)).slice(-4); }); }
  var base = String(p.base).replace(/\/?$/, '/');
  var site = p.cliente.site || {};
  var titulo = p.titulo || site.nome_negocio || '';
  var cabeca = '\n<base href="' + atr(base) + '">\n<title>' + atr(titulo) + '</title>';
  if (p.descricao) cabeca += '\n<meta name="description" content="' + atr(p.descricao) + '">\n<meta property="og:description" content="' + atr(p.descricao) + '">';
  cabeca += '\n<meta property="og:title" content="' + atr(titulo) + '">';
  if (p.imagem) cabeca += '\n<meta property="og:image" content="' + atr(p.imagem) + '">';
  if (p.robots) cabeca += '\n<meta name="robots" content="' + atr(p.robots === true ? 'noindex,nofollow' : p.robots) + '">';
  cabeca += '\n<script>window.PERTINHO_CLIENTE = ' + json(p.cliente) + ';</script>';
  var fim = p.html.search(/<\/head>/i);
  var topo = p.html.slice(0, fim), resto = p.html.slice(fim);
  topo = topo.replace(/<title>[\s\S]*?<\/title>\s*/i, '').replace(/<base\b[^>]*>\s*/i, '').replace(/<meta\s+(name|property)="(description|robots|og:title|og:description|og:image)"[^>]*>\s*/gi, '');
  /* logo depois do charset, para o <base> valer para tudo o que vem a seguir */
  var ch = topo.match(/<meta\s+charset=[^>]*>/i) || topo.match(/<head[^>]*>/i);
  var i = ch.index + ch[0].length;
  return topo.slice(0, i) + cabeca + topo.slice(i) + resto;
}
if (typeof module !== 'undefined' && module.exports) module.exports = montar;
