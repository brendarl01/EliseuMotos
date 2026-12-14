/* ============ CONFIGURAÇÕES (edite aqui) ============ */
const CONFIG = {
  // WHATSAPP: número com 55 + DDD + número, só dígitos. Exemplo de formato: 5549999999999
  whatsapp: "5549991004175",           // <- TROQUE pelo número oficial
  // ENDEREÇO E HORÁRIOS
  endereco: "AV. Jardim minuano, 340 - sala 2, São Joaquim – SC ",
  horarios: "Segunda a sexta: 08h30 - 12h | 13h30 - 18h30 · Sábado: 08h30 | 12h",
  mapaEmbed: "",                        // link do iframe do Google Maps (src)
  mapaRota: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Eliseu Motos São Joaquim SC"),
  // INSTAGRAM
  instagram: "https://www.instagram.com/eliseumotos.sj?knvt=aGI2ejNweWQ5MjQ3",  // <- cole o perfil da loja
  mensagem: nome => `Olá! Gostaria de saber qual o valor da ${nome} que vi no site da Eliseu Motos.`
};

/* ============ CADASTRO DAS MOTOS ============
   Para adicionar, copie um bloco e preencha. Para remover, apague o bloco.
   fotos: lista de caminhos, ex.: ["fotos/cg160-1.jpg","fotos/cg160-2.jpg"] (a 1ª é a principal)
   destaque: true faz a moto aparecer no carrossel. demo: true mostra a etiqueta “Exemplo” (remova ao cadastrar moto real). */
const MOTOS = [
   {
    id: 1,
    nome: "NXR Bros 160",
    marca: "Honda",
    modelo: "NXR",
    ano: 2027,
    km: 0,
    cc: 160,
    cor: "Vermelha",
    categoria: "Trail",
    destaque: true,
    demo: false,
    fotos: ["fotos/bros160.jpg", "fotos/brosVerm2027.jpeg", "fotos/brosVerm20271.jpeg", "fotos/brosVerm20273.jpeg"],
    descricao: "Honda NXR Bros 160 2027, zero quilômetro. Uma moto versátil, ideal para quem busca conforto, resistência e desempenho tanto na cidade quanto na estrada.",
    extras: []
  },
  {
    id: 2,
    nome: "CG Fan 160",
    marca: "Honda",
    modelo: "CG",
    ano: 2027,
    km: 0,
    cc: 160,
    cor: "Vermelha",
    categoria: "Street",
    destaque: true,
    demo: false,
    fotos: ["fotos/fan160.png", "fotos/fan1601.jpeg", "fotos/fan1602.jpeg", "fotos/fan1603.jpeg", "fotos/fan16027.jpeg", "fotos/fan160271.jpeg"],
    descricao: "Honda CG Fan 160 2027, zero quilômetro. Econômica, confortável e ideal para o dia a dia. Uma excelente opção para quem procura praticidade e confiança.",
    extras: []
  },
  {
    id: 3,
    nome: "NXR Bros 160",
    marca: "Honda",
    modelo: "NXR",
    ano: 2027,
    km: 0,
    cc: 160,
    cor: "Verde Explorer",
    categoria: "Trail",
    destaque: true,
    demo: false,
    fotos: [
      "fotos/bros2027.jpg", "fotos/bros20271.jpeg","fotos/bros20272.jpeg", "fotos/brosVerde.jpeg" ],
    descricao: "Honda NXR Bros 160 2027 na cor Verde Explorer. Zero quilômetro, com versatilidade, conforto e excelente desempenho para diferentes trajetos.",
    extras: []
  },
  {
    id: 4,
    nome: "CG Start 160",
    marca: "Honda",
    modelo: "CG",
    ano: 2027,
    km: 0,
    cc: 160,
    cor: "Vermelha",
    categoria: "Street",
    destaque: true,
    demo: false,
    fotos: ["fotos/start20272.png", "fotos/start2027.jpeg", "fotos/start20271.jpeg", "fotos/start20272.png"],
    descricao: "Honda CG Start 160 2027, zero quilômetro. Uma moto prática, econômica e confiável, perfeita para acompanhar sua rotina.",
    extras: []
  },
  {
    id: 5,
    nome: "Honda CG 150",
    marca: "Honda",
    modelo: "CG",
    ano: 2014,
    km: "-",
    cc: 150,
    cor: "Vermelha",
    categoria: "Street",
    destaque: false,
    demo: false,
    fotos: ["fotos/fan160usad.jpeg", "fotos/fan1601.jpeg", "fotos/fan1602.jpeg", "fotos/fan1603.jpeg"],
    descricao: "Honda XRE 190, ano 2021. Uma opção para quem procura conforto, versatilidade e desempenho em diferentes tipos de percurso.",
    extras: []
  },
  {
    id: 6,
    nome: "Honda CG 150",
    marca: "Honda",
    modelo: "CG",
    ano: 2014,
    km: 45021,
    cc: 150,
    cor: "Preta",
    categoria: "Street",
    destaque: false,
    demo: false,
    fotos: ["fotos/fan160preta.jpeg", "fotos/fan160preta2.jpeg", "fotos/fan160preta3.jpeg", "fotos/fan160preta4.jpeg"],
    descricao: "Honda CG 125, ano 2016. Uma moto prática para o dia a dia.",
    extras: []
  }
];

/* SERVIÇOS: edite títulos e textos */
const SERVICOS = [
  ["Compra de motos","Avaliamos a sua moto e fazemos uma proposta justa.","M3 17h4l3-8h5l2 4h3M7 17a3 3 0 1 0 0 .1M20 17a3 3 0 1 0 0 .1"],
  ["Venda de motos","Motos revisadas e com documentação conferida.","M4 12l5 5L20 6"],
  ["Troca","Dê a sua moto como parte do pagamento da próxima.","M7 7h12l-3-3M17 17H5l3 3"],
  ["Financiamento","Parcelas que cabem no seu orçamento, com ajuda em todo o processo.","M3 7h18v11H3zM3 11h18"],
  ["Peças e acessórios","Itens para manter e personalizar a sua moto.","M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3"],
  ["Simulação sem custo","Simule o financiamento antes de decidir, sem compromisso.","M5 4h14v16H5zM8 8h8M8 12h3M8 16h3M14 12h2M14 16h2"]
];

/* DÚVIDAS FREQUENTES: edite perguntas e respostas */
const FAQ = [
  ["Como faço para consultar o valor de uma moto?","Clique em “Consultar valor pelo WhatsApp” no card da moto. A conversa abre com o nome dela já escrito, é só enviar."],
  ["A loja aceita moto na troca?","Sim. Envie fotos e dados da sua moto pelo WhatsApp que fazemos a avaliação."],
  ["Vocês trabalham com financiamento?","Sim. Ajudamos você do início ao fim, da simulação à liberação."],
  ["Como funciona a simulação de financiamento?","Você informa a moto e a entrada que pretende dar, e nós calculamos as opções de parcelas. Não tem custo."],
  ["Posso visitar a loja para conhecer as motos?","Pode. Veja o endereço e os horários na seção “Onde estamos”."],
  ["Vocês compram motocicletas?","Sim. Chame no WhatsApp com modelo, foto, video, ano e quilometragem."],
  ["Como faço para entrar em contato?","Pelo botão de WhatsApp do site, que fica sempre visível, ou visitando a loja."]
];
