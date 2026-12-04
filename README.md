# Site institucional — Grupo Nagao

Site one page do **Grupo Nagao** (Nagao Imóveis + Cais Ativos Imobiliários), Paranaguá/PR.
É um site estático, sem etapa de build: HTML, CSS e JavaScript puros. Para publicar, basta enviar estes arquivos para a hospedagem.

## Estrutura

```
index.html              → página completa (seções, estilos e scripts)
assets/js/config.js     → CONFIGURAÇÃO CENTRAL: links, WhatsApp, CRECI, e-mail do formulário, política de privacidade
assets/img/             → imagens e logomarcas
```

## Alterações mais comuns

| O que mudar | Onde |
|---|---|
| Site da Nagao / da Cais | `assets/js/config.js` → `urls.nagao` / `urls.cais` |
| Números de WhatsApp | `assets/js/config.js` → `whatsapp` (o 1º número de cada empresa é o usado no formulário e no botão flutuante) |
| CRECI da Cais (oculto enquanto `null`) | `assets/js/config.js` → `creci.cais` |
| E-mail que recebe o formulário | `assets/js/config.js` → `formEmail` |
| Instagram | `assets/js/config.js` → `instagram` |
| Política de Privacidade | `assets/js/config.js` → `privacyHTML` (HTML aprovado juridicamente) |
| Textos das seções | `index.html` (cada seção é marcada com um comentário `<!-- ============ NOME ============ -->`) |

### Trocar imagens

Substitua o arquivo em `assets/img/` mantendo **o mesmo nome**:

- `logo-grupo-nagao.png` / `logo-grupo-nagao-branco.png` — logomarca (fundo claro / fundo escuro)
- `favicon.png` — ícone da aba do navegador
- `edson-nagao.jpg`, `leonardo-nagao.jpg` — fotos dos sócios (4:5, 800×1000 px, P&B)
- `nagao-imoveis-card.jpg`, `cais-card.jpg` — imagens de "Nossas empresas" (fundo **sem** a logomarca)
- `nagao-imoveis-logo.png`, `cais-logo.png` — logomarcas que flutuam sobre os cards (PNG transparente)

## Formulário de contato (e-mail)

O formulário envia para o e-mail configurado em `formEmail`, usando o serviço gratuito [FormSubmit](https://formsubmit.co).

1. Com o site publicado, faça um envio de teste.
2. O FormSubmit envia um e-mail de ativação para o endereço configurado — clique em **Activate Form** (verifique o spam).
3. Depois da ativação, é possível trocar o e-mail pelo código aleatório fornecido pelo FormSubmit, para não expor o endereço.

Se o envio falhar, o site oferece automaticamente o envio pelo WhatsApp da empresa selecionada.

## Publicação

- **GitHub Pages:** Settings → Pages → *Deploy from a branch* → `main` / `/ (root)`.
- **Hospedagem própria (Hostinger, Locaweb etc.):** envie todos os arquivos para a pasta pública (`public_html`).
- Quando o domínio definitivo estiver no ar, descomente em `index.html` as tags `canonical`, `og:url` e `og:image`.

## Comportamento

- Fundo da abertura animado (geometria arquitetônica 3D em canvas), faixa de princípios em slide e logotipos flutuantes.
- Versão estática automática ("lite") apenas em navegadores sem suporte ou se o script falhar. Para visualizar: adicione `?lite` ao endereço.

## Pendências antes da publicação

- [ ] CRECI da Cais
- [ ] Texto definitivo da Política de Privacidade
- [x] Domínio definitivo: gruponagao.com (arquivo `CNAME`, canonical e Open Graph configurados)
- [ ] Ativar o formulário no FormSubmit
- [ ] Confirmar o domínio da Cais (`caisativosimobiliario.com.br` × Instagram `@caisativosimobiliarios`)
