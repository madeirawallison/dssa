/*
 * ============================================================
 *  CONFIGURAÇÃO DO SITE D'SSA — edite só este arquivo
 * ============================================================
 *  - Produtos: copie um bloco { ... } da lista "produtos" e troque os dados.
 *  - Fotos: arquivo em img/produtos/ (ex.: "conjunto-lilas.jpg")
 *    ou foto do Unsplash no formato "u:ID-DA-FOTO".
 *    As fotos "u:" são ilustrativas (Unsplash, uso livre): troque pelas
 *    fotos reais da D'SSA assim que a cliente tiver o ensaio.
 *  - categoria, estilos e cores usam os ids definidos logo abaixo.
 *  - Preços são de EXEMPLO: confirmar com a cliente.
 */
window.SITE_CONFIG = {
  whatsapp: "553140428010",     // DDI + DDD + número, só dígitos. PROVISÓRIO (atendimento TW) até a cliente aprovar
  instagram: "dssaoficial",
  dominio: "dssa.com.br",
  metaPixelId: "",              // Meta Pixel. Deixe "" para desligar.
  parcelas: 3,                  // "ou 3x de R$ ..." sem juros
  freteGratisAcima: 299,        // valor do carrinho para frete grátis (null desliga)
  mensagemPadrao: "Oi, D'SSA! Vim pelo site e quero ajuda para escolher a minha peça.",

  categorias: [
    { id: "conjuntos",   nome: "Conjuntos",   icone: "conjunto" },
    { id: "sutias",      nome: "Sutiãs",      icone: "sutia" },
    { id: "calcinhas",   nome: "Calcinhas",   icone: "calcinha" },
    { id: "bodies",      nome: "Bodies",      icone: "body" },
    { id: "camisolas",   nome: "Camisolas",   icone: "camisola" },
    { id: "modeladores", nome: "Modeladores", icone: "modelador" }
  ],

  // "Qual mulher você quer ser hoje?" — do recatado ao provocante
  estilos: [
    { id: "delicada",    nome: "Delicada",    foto: "u:1791975811629-87bfed69b03a",
      texto: "Renda clara, laço, toque de seda. Romântica sem pedir licença." },
    { id: "confortavel", nome: "Confortável", foto: "u:1633460169288-aae1f61e3a53",
      texto: "Sem aro, sem aperto, sem marca. Do café da manhã ao fim do dia." },
    { id: "sensual",     nome: "Sensual",     foto: "u:1620856237373-b1341e8a146c",
      texto: "Transparência na medida, decote que valoriza. Para se olhar no espelho." },
    { id: "ousada",      nome: "Ousada",      foto: "u:1645994743079-05b61e33fbb7",
      texto: "Vermelho, tiras, corselet. Para quando você quer ser vista." }
  ],

  cores: [
    { id: "preto",     nome: "Preto",     hex: "#151112" },
    { id: "vinho",     nome: "Vinho",     hex: "#6e0d1b" },
    { id: "vermelho",  nome: "Vermelho",  hex: "#c1121f" },
    { id: "nude",      nome: "Nude",      hex: "#e2bfa6" },
    { id: "chocolate", nome: "Chocolate", hex: "#6b4a3e" },
    { id: "branco",    nome: "Branco",    hex: "#f7f3ee" },
    { id: "lilas",     nome: "Lilás",     hex: "#c79bb6" },
    { id: "terracota", nome: "Terracota", hex: "#b0624f" },
    { id: "esmeralda", nome: "Esmeralda", hex: "#0f6b62" },
    { id: "amarelo",   nome: "Amarelo",   hex: "#efe2a6" }
  ],

  tamanhos: ["42", "44", "46", "48", "50", "52", "54", "56", "58", "60"],

  produtos: [
    {
      id: "conjunto-esmeralda",
      nome: "Conjunto Esmeralda Transpassado",
      categoria: "conjuntos",
      estilos: ["sensual", "confortavel"],
      preco: 239.9, precoDe: 279.9,
      cores: ["esmeralda", "preto", "vinho"],
      tamanhos: ["46", "48", "50", "52", "54", "56", "58", "60"],
      fotos: ["conjunto-esmeralda.jpg"],
      selo: "Mais desejado",
      destaque: 1,
      descricao: "Top transpassado com bojo leve que sustenta sem apertar e calcinha de cós alto que abraça a cintura. O verde que ilumina qualquer tom de pele.",
      detalhes: ["Bojo removível", "Alças largas reguláveis", "Cós alto que não enrola", "Microfibra com toque gelado"]
    },
    {
      id: "conjunto-amarelo",
      nome: "Conjunto Manteiga com Renda",
      categoria: "conjuntos",
      estilos: ["delicada", "confortavel"],
      preco: 219.9,
      cores: ["amarelo", "nude", "branco"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54"],
      fotos: ["conjunto-amarelo.jpg"],
      selo: "Nova coleção",
      destaque: 2,
      descricao: "Sutiã com bojo e base em renda delicada, calcinha com recorte rendado nas costas. Leveza de manhã de domingo.",
      detalhes: ["Sutiã com aro anatômico", "Renda francesa", "Calcinha com fundo de algodão", "Fecho triplo nas costas"]
    },
    {
      id: "conjunto-nude-renda",
      nome: "Conjunto Nude Bordado",
      categoria: "conjuntos",
      estilos: ["delicada", "sensual"],
      preco: 259.9,
      cores: ["nude", "preto", "branco"],
      tamanhos: ["42", "44", "46", "48", "50", "52"],
      fotos: ["conjunto-nude.jpg"],
      selo: "Premium",
      destaque: 3,
      descricao: "Bordado sobre tule nude que some na pele e deixa só o desenho aparecer. Calcinha de cintura alta com transparência na frente.",
      detalhes: ["Tule com bordado", "Sutiã meia-taça", "Cintura alta", "Laço frontal em cetim"]
    },
    {
      id: "corselet-branco",
      nome: "Corselet Noiva com Renda",
      categoria: "conjuntos",
      estilos: ["delicada", "ousada"],
      preco: 289.9,
      cores: ["branco", "preto", "vermelho"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54"],
      fotos: ["corselet-branco.jpg"],
      selo: "Noite especial",
      destaque: 4,
      descricao: "Corselet com barbatanas que desenham a cintura, tiras cruzadas no decote e calcinha de renda. Para noiva, lua de mel ou qualquer noite que mereça.",
      detalhes: ["Barbatanas flexíveis", "Tiras cruzadas", "Fecho em colchetes", "Acompanha calcinha"]
    },
    {
      id: "conjunto-lilas",
      nome: "Conjunto Lilás Segunda Pele",
      categoria: "conjuntos",
      estilos: ["confortavel", "delicada"],
      preco: 189.9,
      cores: ["lilas", "nude", "preto", "chocolate"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54", "56", "58", "60"],
      fotos: ["conjunto-lilas.jpg"],
      selo: "Do 42 ao 60",
      destaque: 5,
      descricao: "Sem costura, sem aro e sem marca na roupa. O conjunto que você esquece que está vestindo.",
      detalhes: ["Tecnologia seamless", "Sem aro", "Não marca na roupa", "Calcinha cintura alta"]
    },
    {
      id: "bralette-terracota",
      nome: "Top Bralette Terracota",
      categoria: "sutias",
      estilos: ["confortavel"],
      preco: 129.9,
      cores: ["terracota", "preto", "nude", "lilas"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54", "56", "58", "60"],
      fotos: ["bralette-terracota.jpg"],
      selo: "Conforto absoluto",
      destaque: 6,
      descricao: "Top longline com acabamento em renda que pode aparecer por baixo da camisa aberta. Sustentação com faixa larga, sem nenhum aro.",
      detalhes: ["Sem aro", "Faixa inferior larga", "Pode usar como cropped", "Alças fixas largas"]
    },
    {
      id: "sutia-renda-vermelho",
      nome: "Sutiã Paixão Renda Vermelha",
      categoria: "sutias",
      estilos: ["sensual", "ousada"],
      preco: 159.9,
      cores: ["vermelho", "preto", "vinho"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54", "56"],
      fotos: ["u:1604367285486-763bed037bd7"],
      selo: null,
      destaque: 7,
      descricao: "Renda vermelha com bojo meia-taça que levanta e valoriza o colo. O vermelho que muda o humor do dia.",
      detalhes: ["Meia-taça com aro", "Renda elástica", "Alças reguláveis", "Fecho triplo"]
    },
    {
      id: "sutia-preto-tule",
      nome: "Sutiã Noir Tule e Renda",
      categoria: "sutias",
      estilos: ["sensual"],
      preco: 149.9,
      cores: ["preto", "vinho", "nude"],
      tamanhos: ["44", "46", "48", "50", "52", "54", "56", "58"],
      fotos: ["u:1609522522191-287ae3d75c51"],
      selo: null,
      destaque: 8,
      descricao: "Base em tule transparente com renda nas laterais. Sustentação de verdade para seios grandes, sem abrir mão da sensualidade.",
      detalhes: ["Aro anatômico", "Laterais reforçadas", "Alças largas", "Até taça G"]
    },
    {
      id: "calcinha-cintura-alta",
      nome: "Calcinha Cintura Alta Renda",
      categoria: "calcinhas",
      estilos: ["delicada", "sensual"],
      preco: 69.9,
      cores: ["preto", "nude", "vinho", "branco", "vermelho"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54", "56", "58", "60"],
      fotos: ["u:1620900128850-b12749d73093"],
      selo: "Leve 3, pague 2",
      destaque: 9,
      descricao: "Renda que abraça a cintura sem apertar e não enrola no cós. Fundo de algodão para o dia inteiro.",
      detalhes: ["Cintura alta", "Fundo de algodão", "Renda elástica", "Não enrola"]
    },
    {
      id: "calcinha-fio-tiras",
      nome: "Calcinha Fio Tiras Ousadia",
      categoria: "calcinhas",
      estilos: ["ousada"],
      preco: 59.9,
      cores: ["vermelho", "preto", "vinho"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54", "56"],
      fotos: ["u:1645994743490-d79646e25776"],
      selo: null,
      destaque: 10,
      descricao: "Tiras ajustáveis no quadril e fio nas costas. Pequena no tamanho, enorme na atitude.",
      detalhes: ["Tiras reguláveis", "Fio dental", "Tule com renda", "Fundo de algodão"]
    },
    {
      id: "calcinha-conforto",
      nome: "Calcinha Conforto Sem Costura",
      categoria: "calcinhas",
      estilos: ["confortavel"],
      preco: 49.9,
      cores: ["nude", "preto", "chocolate", "lilas", "terracota"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54", "56", "58", "60"],
      fotos: ["u:1590042143662-7cba10c44773"],
      selo: "Leve 3, pague 2",
      destaque: 11,
      descricao: "Corte a laser, sem costura e sem marca. Some debaixo da calça de alfaiataria e do vestido de malha.",
      detalhes: ["Corte a laser", "Não marca", "Microfibra respirável", "Cós invisível"]
    },
    {
      id: "body-renda-preto",
      nome: "Body Renda Noite",
      categoria: "bodies",
      estilos: ["sensual", "ousada"],
      preco: 229.9, precoDe: 259.9,
      cores: ["preto", "vinho", "vermelho"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54", "56", "58"],
      fotos: ["u:1620856239172-88499500d6b4", "u:1620856237373-b1341e8a146c"],
      selo: "Mais vendido",
      destaque: 12,
      descricao: "Body de renda com decote profundo e costas abertas. Usa como lingerie ou por baixo do blazer para sair.",
      detalhes: ["Renda inteira", "Fechamento com colchetes", "Costas abertas", "Vira look com blazer"]
    },
    {
      id: "body-modelador",
      nome: "Body Modelador Segunda Pele",
      categoria: "modeladores",
      estilos: ["confortavel"],
      preco: 199.9,
      cores: ["nude", "preto", "chocolate"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54", "56", "58", "60"],
      fotos: ["u:1576134902862-6eca58baee0b"],
      selo: null,
      destaque: 13,
      descricao: "Compressão leve que alinha a silhueta sem tirar o fôlego. Alças finas e abertura inferior com colchetes.",
      detalhes: ["Compressão leve", "Abertura inferior", "Alças reguláveis", "Não marca na roupa"]
    },
    {
      id: "conjunto-vermelho-tiras",
      nome: "Conjunto Rubi com Tiras",
      categoria: "conjuntos",
      estilos: ["ousada", "sensual"],
      preco: 249.9,
      cores: ["vermelho", "preto"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54"],
      fotos: ["u:1642945680515-faada4c0ca7b", "u:1645994743079-05b61e33fbb7"],
      selo: "Provocante",
      destaque: 14,
      descricao: "Sutiã de renda com tiras no colo e calcinha com elásticos cruzados. Vermelho rubi para quem decidiu ser o centro das atenções.",
      detalhes: ["Tiras no decote", "Renda com aro", "Calcinha com tiras", "Cinta-liga opcional"]
    },
    {
      id: "conjunto-preto-renda",
      nome: "Conjunto Noir Renda Clássica",
      categoria: "conjuntos",
      estilos: ["sensual", "delicada"],
      preco: 209.9,
      cores: ["preto", "branco", "vinho"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54", "56"],
      fotos: ["u:1568663521381-33b7c467fda0", "u:1626781232026-32a00f19ed5f"],
      selo: null,
      destaque: 15,
      descricao: "O pretinho básico da lingerie: renda clássica, meia-taça e calcinha de cintura média. Nunca erra.",
      detalhes: ["Meia-taça", "Renda clássica", "Cintura média", "Alças reguláveis"]
    },
    {
      id: "camisola-cetim",
      nome: "Camisola Cetim e Renda",
      categoria: "camisolas",
      estilos: ["delicada", "sensual"],
      preco: 179.9,
      cores: ["vinho", "preto", "nude", "branco"],
      tamanhos: ["42", "44", "46", "48", "50", "52", "54", "56", "58", "60"],
      fotos: ["u:1582745140877-0480c22d91ee", "u:1606259458027-54d2a728b6ab"],
      selo: null,
      destaque: 16,
      descricao: "Cetim que desliza no corpo, decote em renda e fenda lateral. Para dormir bem ou para não dormir.",
      detalhes: ["Cetim de toque macio", "Decote em renda", "Fenda lateral", "Alças reguláveis"]
    }
  ]
};
