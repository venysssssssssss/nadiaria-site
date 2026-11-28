// Gera páginas de SEO local (categoria × Salvador e diarista × bairro-polo). Rodar: node gen-seo.mjs
// Conteúdo honesto: faixas de preço de referência (mesmas do app) e regras reais; sem números inventados.
import { mkdirSync, writeFileSync } from 'node:fs';

const SITE = 'https://venysssssssssss.github.io/nadiaria-site/';
const cats = [
  { slug: 'diarista', name: 'Diarista e faxina', titulo: 'Diarista em Salvador', unit: 'diária', min: 90, max: 160,
    inclui: ['Faxina completa ou de manutenção', 'Faxina pesada e pós-obra', 'Passar roupa, janelas, geladeira e forno (combine no pedido)'],
    faq: [['Quanto custa uma diária de faxina em Salvador?', 'A referência na NaDiaria vai de R$ 90 a R$ 160 a diária, conforme o tamanho do imóvel e o que entra no serviço. Cada profissional manda o próprio preço por escrito.'],
          ['A diarista leva os produtos?', 'Depende de cada profissional. Isso vem escrito na proposta, junto com preço e data.']] },
  { slug: 'pedreiro', name: 'Pedreiro e ajudante', titulo: 'Pedreiro em Salvador', unit: 'diária', min: 150, max: 250,
    inclui: ['Reforma e alvenaria', 'Reboco, contrapiso e assentamento de piso', 'Pequenos reparos de obra'],
    faq: [['Como contratar pedreiro por diária em Salvador?', 'Descreva a obra com fotos, escolha o bairro e o dia, e receba até 5 propostas de pedreiros verificados. Você escolhe pela nota e pelo preço.'],
          ['O pedreiro vê meu endereço antes de eu aceitar?', 'Não. Só o profissional que você escolher vê seu endereço e seu WhatsApp, depois do aceite.']] },
  { slug: 'pintor', name: 'Pintor', titulo: 'Pintor em Salvador', unit: 'diária', min: 140, max: 220,
    inclui: ['Pintura interna e externa', 'Textura e massa corrida', 'Retoques e preparação de parede'],
    faq: [['Quanto cobra um pintor por dia em Salvador?', 'A referência na NaDiaria vai de R$ 140 a R$ 220 a diária. O valor final vem na proposta, por escrito.'],
          ['Posso mandar foto da parede?', 'Sim. Pedidos com foto recebem propostas mais certeiras.']] },
  { slug: 'eletricista-encanador', name: 'Eletricista e encanador', titulo: 'Eletricista e encanador em Salvador', unit: 'serviço', min: 100, max: 250,
    inclui: ['Chuveiro, tomada, disjuntor e iluminação', 'Vazamento, torneira, registro e desentupimento', 'Instalações e pequenos reparos'],
    faq: [['Como achar eletricista confiável em Salvador?', 'Na NaDiaria todo profissional tem documento, selfie e certidão de antecedentes conferidos pela Equipe, e as avaliações são só de quem contratou.'],
          ['O conserto é cobrado antes?', 'Recomendamos pagar só depois do serviço feito, por Pix, direto para o profissional. Sinal, no máximo 20%.']] },
];
const polos = ['Pituba', 'Imbuí', 'Caminho das Árvores', 'Itaigara', 'Costa Azul', 'Vilas do Atlântico'];
const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const brl = (v) => `R$ ${v}`;

function page({ file, title, h1, desc, lead, cat, extra = '' }) {
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Service', serviceType: cat.name, areaServed: { '@type': 'City', name: 'Salvador' },
      provider: { '@type': 'Organization', name: 'NaDiaria', url: SITE },
      offers: { '@type': 'AggregateOffer', priceCurrency: 'BRL', lowPrice: cat.min, highPrice: cat.max } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: cat.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}servicos/${file}">
<link rel="icon" href="../img/favicon.png">
<link rel="stylesheet" href="../site.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<main class="doc">
  <p><a href="../index.html"><img src="../img/wordmark-anil.svg" alt="NaDiaria" width="132" height="27"></a></p>
  <h1>${esc(h1)}</h1>
  <p class="lead">${esc(lead)}</p>
  <div class="actions"><a class="btn btn-sol" href="../index.html#baixar">Pedir grátis pelo app</a></div>
  <h2>Quanto custa</h2>
  <p>Referência na NaDiaria: <strong>${brl(cat.min)} a ${brl(cat.max)} por ${cat.unit}</strong>. Cada profissional manda o próprio preço, por escrito, e você compara até 5 propostas.</p>
  <h2>O que dá para pedir</h2>
  <ul>${cat.inclui.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
  ${extra}
  <h2>Como funciona</h2>
  <ol>
    <li>Conte o que precisa, com fotos se quiser. Pedir é grátis.</li>
    <li>Receba até 5 propostas de profissionais com documento e antecedentes conferidos.</li>
    <li>Escolha pela nota, pelo preço e pelo comparecimento. Só quem você escolher vê seu endereço e WhatsApp.</li>
    <li>Pague depois do serviço, por Pix, direto para quem trabalhou. Avalie, e o profissional avalia você.</li>
  </ol>
  <h2>Perguntas frequentes</h2>
  ${cat.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n  ')}
  <p class="small">Trabalha com isso? <a href="../trabalhe.html">Cadastre-se grátis: aqui você não paga para ver cliente</a>.</p>
  <p class="small"><a href="../regras.html">Regras da comunidade</a> · <a href="../privacidade.html">Privacidade</a></p>
</main>
</body>
</html>
`;
}

mkdirSync('servicos', { recursive: true });
const urls = [];
for (const c of cats) {
  const file = `${c.slug}-salvador.html`;
  writeFileSync(`servicos/${file}`, page({ file, cat: c, title: `${c.titulo}: profissionais verificados · NaDiaria`, h1: c.titulo,
    desc: `${c.titulo} com documento e antecedentes conferidos. Até 5 propostas por escrito, de ${brl(c.min)} a ${brl(c.max)} por ${c.unit}. Pedir é grátis.`,
    lead: `${c.name} verificados em Salvador e Lauro de Freitas. Até 5 propostas por escrito e ninguém liga para você: quem você escolher vê seu contato.` }));
  urls.push(`servicos/${file}`);
}
const dia = cats[0];
for (const b of polos) {
  const file = `diarista-${slugify(b)}.html`;
  const cidade = b === 'Vilas do Atlântico' ? 'Lauro de Freitas' : 'Salvador';
  writeFileSync(`servicos/${file}`, page({ file, cat: dia, title: `Diarista em ${b}, ${cidade}: faxina com quem é verificada · NaDiaria`, h1: `Diarista em ${b}`,
    desc: `Faxina em ${b} (${cidade}) com diaristas verificadas. Até 5 propostas por escrito, de ${brl(dia.min)} a ${brl(dia.max)} a diária.`,
    lead: `Precisa de faxina em ${b}? Peça grátis e receba propostas de diaristas que atendem ${b}, com documento e antecedentes conferidos.`,
    extra: `<h2>Diaristas que atendem ${esc(b)}</h2><p>Cada diarista escolhe os bairros onde trabalha. Seu pedido em ${esc(b)} chega só para quem atende a região, com aviso no celular na hora.</p>` }));
  urls.push(`servicos/${file}`);
}
const all = ['', 'trabalhe.html', 'regras.html', 'privacidade.html', 'excluir-conta.html', ...urls];
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`${urls.length} páginas + sitemap`);
