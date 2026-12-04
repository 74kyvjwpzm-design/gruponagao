/* =====================================================================
   CONFIGURAÇÃO CENTRAL DO SITE — GRUPO NAGAO
   Edite aqui links, contatos, CRECI, e-mail do formulário e política de privacidade.
   ===================================================================== */
window.CONFIG = {
  urls: {
    nagao: "https://www.nagaoimoveis.com",
    cais: "https://www.caisativosimobiliario.com.br",
    maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Rua Professor Cleto, 667 - Tuiuti, Paranaguá - PR")
  },
  creci: { nagao: "J8197", cais: null }, // PENDENTE: CRECI da Cais — enquanto null, não é exibido
  whatsapp: {
    nagao: [{ label: "(41) 99199-6119", number: "5541991996119" }, { label: "(41) 99128-2812", number: "5541991282812" }],
    cais:  [{ label: "(41) 99196-9814", number: "5541991969814" }]
  },
  names: { nagao: "Nagao Imóveis", cais: "Cais Ativos Imobiliários" },
  instagram: [
    { handle: "@gruponagao", url: "https://www.instagram.com/gruponagao/" },
    { handle: "@nagaoimoveis", url: "https://www.instagram.com/nagaoimoveis/" },
    { handle: "@caisativosimobiliarios", url: "https://www.instagram.com/caisativosimobiliarios/" }
  ],
  /* E-mail que recebe as mensagens do formulário (via FormSubmit.co — sem servidor próprio).
     IMPORTANTE: no 1º envio, o FormSubmit manda um e-mail de ativação para este endereço; é preciso clicar em "Activate".
     Depois da ativação, pode-se trocar o e-mail pelo código aleatório que o FormSubmit fornece, para não expor o endereço no código. */
  formEmail: "leonardo@gruponagao.com",
  get formEndpoint() { return this.formEmail ? "https://formsubmit.co/ajax/" + this.formEmail : null; },
  privacyHTML: null   // PENDENTE: conteúdo definitivo e aprovado da Política de Privacidade (HTML)
};
