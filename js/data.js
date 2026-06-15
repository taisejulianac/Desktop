/* ============================================================
   Content for every screen — kept separate so the words stay
   easy to read and adjust.
   ============================================================ */
window.DATA = {
  menu: [
    { id: "milton",     icon: "🍗", title: "Conheça Milton",   sub: "O Rei do Petisco",     tone: "caramel" },
    { id: "mirian",     icon: "👑", title: "Conheça Mirian",   sub: "A Princesa do Humor",  tone: "rose" },
    { id: "jeito",      icon: "🐾", title: "Jeito Corgi",      sub: "Coisas de corgi",      tone: "sage" },
    { id: "dizem",      icon: "💬", title: "O Que Eles Dizem", sub: "Sem precisar falar",   tone: "caramel" },
    { id: "momentos",   icon: "✨", title: "Momentos Especiais", sub: "Memórias-tesouro",   tone: "rose" },
    { id: "cartinhas",  icon: "💌", title: "Cartinhas",        sub: "Escritas por eles",    tone: "sage" },
    { id: "manual",     icon: "📋", title: "Manual da Humana", sub: "Regras oficiais",      tone: "caramel" },
    { id: "certificado",icon: "🏅", title: "Certificado",      sub: "De amor corgi",        tone: "rose" }
  ],

  milton: {
    name: "Milton Neves",
    desc: "Milton tem 2 anos e é um corgi gordinho, esfomeado, engraçado e muito convincente quando quer petisco.",
    nicknames: ["Miltinho", "Rei do Petisco", "Bolotinha"],
    food: "Petiscos, frango e qualquer coisa com cheiro interessante",
    quirk: "Aparecer do nada quando ouve uma embalagem",
    meters: [
      { label: "Nível de fome",  value: 10, icon: "🍖", tone: "caramel" },
      { label: "Nível de drama", value: 8,  icon: "🎭", tone: "rose" }
    ]
  },

  mirian: {
    name: "Mirian Neves",
    desc: "Mirian tem 1 ano e é uma corgi temperamental, carinhosa, charmosa e cheia de opinião.",
    nicknames: ["Mimi", "Princesa Mirian", "Dona do Humor"],
    food: "Petiscos delicados e mimos especiais",
    quirk: "Pedir carinho e depois fingir independência",
    meters: [
      { label: "Nível de charme", value: 10, icon: "💖", tone: "rose" },
      { label: "Nível de drama",  value: 9,  icon: "🎭", tone: "caramel" }
    ]
  },

  jeito: {
    title: "Coisas que só um corgi entende",
    cards: [
      { emoji: "👂", front: "Orelhas grandes para escutar pacotes", back: "Do outro lado da casa, dormindo profundamente: nenhuma embalagem passa despercebida. É um superpoder." },
      { emoji: "🦴", front: "Patinhas curtas, presença enorme", back: "São baixinhos, mas ocupam a casa inteira e o coração todinho. Pura física afetiva." },
      { emoji: "🥺", front: "Olhar pidão profissional", back: "Anos de prática num olhar que diz: “eu nunca comi na vida”. Funciona sempre." },
      { emoji: "🐑", front: "Energia de pastor em corpo compacto", back: "Querem organizar tudo: pessoas, outros pets e o caminho até a cozinha." },
      { emoji: "😤", front: "Teimosia com muito carisma", back: "Fazem do jeito deles, mas com tanto charme que ninguém consegue brigar de verdade." },
      { emoji: "🍑", front: "Bumbum famoso e coração gigante", back: "O fofo-bumbum é lendário, mas o amor que cabe nesse corpinho é ainda maior." }
    ]
  },

  dizem: {
    title: "O que eles dizem sem falar",
    cards: [
      { emoji: "🚶", text: "Quando seguem você pela casa:", soft: "quero estar perto." },
      { emoji: "😴", text: "Quando dormem pertinho:", soft: "confio em você." },
      { emoji: "🫶", text: "Quando pedem carinho:", soft: "você é meu lugar seguro." },
      { emoji: "🎉", text: "Quando fazem festa:", soft: "meu mundo melhorou porque você chegou." }
    ]
  },

  momentos: {
    title: "Memórias que viraram tesouro",
    cards: [
      { emoji: "🌪️", title: "A maior bagunça",      text: "Milton provando que nenhum petisco está realmente seguro." },
      { emoji: "💤", title: "A soneca mais fofa",    text: "Mirian dormindo depois de um dia inteiro sendo intensa." },
      { emoji: "🦮", title: "O passeio favorito",    text: "Os dois andando com confiança de celebridade." },
      { emoji: "🥹", title: "O olhar irresistível",  text: "Milton fazendo cara de quem nunca comeu na vida." },
      { emoji: "💞", title: "O momento mais amoroso", text: "Mirian encostando pertinho no modo mais doce." },
      { emoji: "🏠", title: "A casa dominada",       text: "Em algum momento, a casa deixou de ser dos humanos." }
    ]
  },

  cartinhas: {
    title: "Cartinhas dos corgis",
    letters: [
      { from: "milton", author: "Milton", text: "Eu te amo muito. Também amo petiscos. Mas você vem primeiro. Quase sempre." },
      { from: "mirian", author: "Mirian", text: "Eu posso ser temperamental, mas meu carinho por você é muito sério." },
      { from: "both",   author: "Milton e Mirian", text: "Obrigada por cuidar da gente todos os dias, mesmo quando fazemos drama." },
      { from: "both",   author: "Milton e Mirian", text: "Com você, qualquer casa vira lar e qualquer cantinho vira lugar de soneca." }
    ]
  },

  manual: {
    title: "Manual da Humana Oficial",
    rules: [
      { emoji: "🍪", text: "Petisco nunca é demais." },
      { emoji: "🛋️", text: "Sofá é território corgi." },
      { emoji: "😴", text: "Soneca precisa ser respeitada." },
      { emoji: "🌳", text: "Passeio é evento importante." },
      { emoji: "🤗", text: "Carinho diário é obrigatório." },
      { emoji: "🍗", text: "Milton sempre estará com fome." },
      { emoji: "💅", text: "Mirian sempre terá opinião." },
      { emoji: "🥺", text: "Olhar pidão deve ser levado a sério." }
    ]
  },

  certificado: {
    title: "Certificado de Amor Corgi",
    main: "Certificamos que a humana favorita desta casa é oficialmente amada, escolhida e supervisionada por Milton Neves e Mirian Neves.",
    sub: "Por sua paciência, carinho, cuidado, petiscos e amor por duas criaturas de pernas curtas e personalidade enorme.",
    signatures: ["Milton Neves", "Mirian Neves"]
  }
};
