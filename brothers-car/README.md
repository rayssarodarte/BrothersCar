# Brothers Car — Site institucional

Site estático (HTML5 + CSS3 + JS puro), sem necessidade de backend: todos os
CTAs abrem diretamente o WhatsApp `https://wa.me/5535999946293` com mensagem
pré-preenchida — por isso não incluí Node.js. Se no futuro você quiser um
formulário próprio (enviar por e-mail, salvar em banco etc.), aí sim entra
um backend simples em Node/Express; me avise que eu monto.

## Estrutura
```
/
├── index.html
├── css/style.css
├── js/script.js
├── images/
│   ├── logo.jpg
│   └── gallery/        → 8 fotos reais (extraídas do print do Instagram)
├── icons/               → vazio, reservado para ícones extras
├── fonts/                → vazio, fontes vêm do Google Fonts via CDN
├── robots.txt
└── sitemap.xml
```

## O que já está pronto com conteúdo real
- Logo da empresa (`images/logo.jpg`)
- 8 fotos da galeria (recortadas do print de Instagram que você enviou)
- Todos os textos, serviços, diferenciais, FAQ, footer
- Todos os botões de WhatsApp com número e mensagem corretos

## O que está como placeholder (marcado com `[ IMAGEM: ... ]` no próprio site)
- Imagem de fundo do Hero
- Foto da seção "Sobre"
- Uma foto por card de serviço (4 no total)
- Mapa do rodapé (é só colar o `<iframe>` do Google Maps no lugar indicado)

Basta substituir os arquivos dentro de `images/` (mantendo os mesmos nomes,
ou ajustando o `src` no `index.html`) para trocar qualquer placeholder por
foto real.

## Onde editar o que aparece com mais frequência
- **Depoimentos**: `index.html`, seção `<!-- DEPOIMENTOS -->` — cada bloco
  `.testi-slide` é um depoimento.
- **FAQ**: seção `<!-- FAQ -->` — cada `.faq-item` é uma pergunta.
- **Cores**: topo de `css/style.css`, bloco `:root` (tudo deriva dali).
- **WhatsApp**: para trocar o número, busque `5535999946293` no projeto
  inteiro (aparece em vários botões).
