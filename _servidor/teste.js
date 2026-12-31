/* node teste.js */
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const montar = require('./montar.js');
const html = fs.readFileSync(path.join(__dirname, '../barbearia/revista.html'), 'utf8');
const nome = 'Avenida "da Praça" \'10\' </script><script>alert(1)</script> <!-- ✂️💈 $& $1 \u2028 fim';
const cliente = { site: { nome_negocio: nome, servicos: [{ nome: 'Corte </SCRIPT >', preco: '50' }] }, fotos: [], paleta: 0, zap: '5511999999999' };
const antes = JSON.stringify(cliente);
const out = montar({ html, base: 'https://exemplo.test/pertinho-modelos/barbearia', cliente, titulo: nome, descricao: nome, imagem: 'https://exemplo.test/a.webp?x=1&y="2"' });

const blocos = [...out.matchAll(/<script>(window\.PERTINHO_CLIENTE[\s\S]*?)<\/script>/g)];
assert.strictEqual(blocos.length, 1, 'um só bloco de cliente');
const corpo = blocos[0][1];
assert(!/<|>/.test(corpo.replace(/^window\.PERTINHO_CLIENTE = /, '')), 'nenhum < ou > cru no JSON');
const ctx = { window: {} }; vm.runInNewContext(corpo, ctx);
assert.strictEqual(JSON.stringify(ctx.window.PERTINHO_CLIENTE), antes, 'o cadastro volta idêntico (aspas, </script>, emoji)');
assert.strictEqual(JSON.stringify(cliente), antes, 'não altera o argumento');
assert.strictEqual((out.match(/<script/gi) || []).length, (html.match(/<script/gi) || []).length + 1, 'nada injetado');
assert(out.includes('<base href="https://exemplo.test/pertinho-modelos/barbearia/">'), 'base com barra final');
assert(out.indexOf('<base') < out.indexOf('<link'), 'base antes dos links');
assert(out.indexOf('window.PERTINHO_CLIENTE =') < out.indexOf('src="dados.js"'), 'cliente antes do dados.js');
assert.strictEqual((out.match(/<title>/g) || []).length, 1);
assert(out.includes('<title>Avenida &quot;da Praça&quot; &#39;10&#39; &lt;/script&gt;'), 'título escapado');
assert(out.includes('✂️💈 $&amp; $1'), 'emoji e $ preservados');
['name="description"', 'property="og:title"', 'property="og:description"', 'property="og:image"'].forEach(t => assert(out.includes(t), t));
assert(out.includes('x=1&amp;y=&quot;2&quot;'));
assert(!out.includes('name="robots"'), 'robots só se pedido');
assert(montar({ html, base: 'x/', cliente, robots: true }).includes('<meta name="robots" content="noindex,nofollow">'));
assert(!montar({ html, base: 'x/', cliente }).includes('name="description"'));
assert.throws(() => montar({ html, cliente }));
/* como no nó Code do n8n: sem "module" */
const n8n = vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'montar.js'), 'utf8') + '\nmontar', {});
assert.strictEqual(n8n({ html, base: 'x/', cliente }), montar({ html, base: 'x/', cliente }));
console.log('montar.js: todos os testes passaram');
