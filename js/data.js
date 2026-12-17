/* Um objeto por jogo, do mais antigo pro mais novo. Pra adicionar um jogo novo, copie um bloco.
   theme: caminhos | volta | lago (cores e fonte do capítulo, em css/style.css)
   embed: false abre o jogo em nova aba (melhor pra jogos que prendem o mouse). */
window.GAMES = [
  {
    id: "caminhos", theme: "caminhos", name: "Caminhos da Cidadania",
    date: "2026-10-01", when: "outubro de 2026",
    hook: "O primeiro. Uma cidade em pixel art, um palco e muita pergunta.",
    text: "Você anda pela cidade, fala com os moradores e resolve missões sobre direitos, proteção e prevenção. Comecei ele no Lovable, pedindo, testando o que voltava e pedindo de novo. Foi aqui que entendi que o resultado muda muito conforme o jeito que eu explico a ideia.",
    learned: "Tirar uma ideia da cabeça e transformar num jogo que funciona, melhorando o prompt a cada versão.",
    stack: "JavaScript, Canvas 2D, Supabase no placar, com ajuda do Lovable",
    image: "img/caminhos.webp", alt: "Tela inicial: quatro personagens em pixel art dançando num palco",
    url: "https://0xnicolinux.github.io/caminhos-da-cidadania/", repo: "https://github.com/0xNicolinux/caminhos-da-cidadania", embed: true
  },
  {
    id: "volta-luz", theme: "volta", name: "Volta, Luz!",
    date: "2026-10-25", when: "25 de outubro de 2026",
    hook: "Acabou a luz na casa da vó. E agora eu queria em 3D.",
    text: "Primeira pessoa, uma casa no escuro, um fusível queimado e três pistas pra descobrir em que ordem religar os aparelhos. Com 3D não bastava dizer o que eu queria ver: eu precisava estudar como a coisa funciona pra saber o que pedir pra IA.",
    learned: "Pedir em 3D: câmera, luz, interação com objetos e um puzzle que muda a cada partida.",
    stack: "JavaScript e WebGL 2, com música e efeitos gerados por código",
    image: "img/volta-luz.webp", alt: "Cozinha escura em 3D com quadro de luz, extintor e o título Volta, Luz!",
    url: "https://0xnicolinux.github.io/Volta-Luz/", repo: "https://github.com/0xNicolinux/Volta-Luz", embed: true
  },
  {
    id: "wild-waters", theme: "lago", name: "Wild Waters",
    date: "2026-12-12", when: "dezembro de 2026, em desenvolvimento",
    hook: "Um lago inteiro, uma vara de pescar e nenhuma pressa.",
    text: "O mais ambicioso até agora: pesca em mundo aberto, clima, dia e noite, vila, bote e acampamento. É grande demais pra um prompt só, então mudei o jeito de trabalhar: agentes com funções diferentes, testes e um sistema de cada vez.",
    learned: "Dirigir a IA como um estúdio: dividir o jogo em partes, dar um papel pra cada agente e conferir o que sai.",
    stack: "JavaScript, Three.js, WebGL 2 e Vite, desenvolvido com ajuda de IA",
    image: "img/wild-waters.webp", alt: "Pescador num píer com a ficha de um tucunaré recém-pescado",
    url: "https://wild-waters-roan.vercel.app", repo: "https://github.com/0xNicolinux/Wild-Waters", embed: false,
    evolution: [
      { src: "img/ww-1.webp", label: "12 dez", note: "primeiro, o mundo: lago, serra e grama" },
      { src: "img/ww-2.webp", label: "13 dez", note: "depois, alguém pra pescar nele" },
      { src: "img/ww-3.webp", label: "13 dez", note: "aí ganhou nome, menu e cara de jogo" },
      { src: "img/ww-4.webp", label: "13 dez", note: "e no mesmo dia já dava pra acampar" }
    ]
  }
];
