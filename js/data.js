/* Um objeto por jogo, do mais antigo pro mais novo. Pra adicionar um jogo novo, copie um bloco.
   theme: caminhos | volta | lago (cores e fonte do capítulo, em css/style.css)
   embed: false abre o jogo em nova aba (melhor pra jogos que prendem o mouse). */
window.GAMES = [
  {
    id: "caminhos", theme: "caminhos", name: "Caminhos da Cidadania",
    date: "2026-10-01", when: "outubro de 2026",
    hook: "Uma cidade em pixel art onde cada esquina te faz uma pergunta.",
    text: "Foi onde tudo começou. Você anda pela cidade, conversa com os moradores e resolve missões sobre direitos, proteção e prevenção. Eu queria que um assunto de sala de aula desse vontade de jogar, então ele abre com um show: cortina, holofote e personagem dançando.",
    stack: "JavaScript, Canvas 2D, Supabase no placar, com ajuda do Lovable",
    image: "img/caminhos.webp", alt: "Tela inicial: quatro personagens em pixel art dançando num palco",
    url: "https://0xnicolinux.github.io/caminhos-da-cidadania/", repo: "https://github.com/0xNicolinux/caminhos-da-cidadania", embed: true
  },
  {
    id: "volta-luz", theme: "volta", name: "Volta, Luz!",
    date: "2026-10-25", when: "25 de outubro de 2026",
    hook: "Acabou a luz na casa da vó. Resolve.",
    text: "Meu salto pro 3D. É em primeira pessoa: você acha as luvas, testa o circuito com o multímetro, troca o fusível queimado e junta três pistas pra descobrir em que ordem religar os aparelhos. A ordem muda a cada partida, então decorar não adianta.",
    stack: "JavaScript e WebGL 2, com música e efeitos gerados por código",
    image: "img/volta-luz.webp", alt: "Cozinha escura em 3D com quadro de luz, extintor e o título Volta, Luz!",
    url: "https://0xnicolinux.github.io/Volta-Luz/", repo: "https://github.com/0xNicolinux/Volta-Luz", embed: true
  },
  {
    id: "wild-waters", theme: "lago", name: "Wild Waters",
    date: "2026-12-12", when: "dezembro de 2026, em desenvolvimento",
    hook: "Um lago inteiro, uma vara de pescar e nenhuma pressa.",
    text: "O maior até agora. Pesca em 3D num mundo aberto, com peixes diferentes por região, ciclo de dia e noite, clima, mercado na vila, bote e um acampamento que você monta pra assar marshmallow. Sem fome, sem energia, sem cronômetro. É o jogo pra desacelerar.",
    stack: "JavaScript, Three.js, WebGL 2 e Vite, desenvolvido com ajuda de IA",
    image: "img/wild-waters.webp", alt: "Pescador num píer com a ficha de um tucunaré recém-pescado",
    url: "https://wild-waters-roan.vercel.app", repo: "https://github.com/0xNicolinux/Wild-Waters", embed: false,
    evolution: [
      { src: "img/ww-1.webp", label: "12 dez", note: "só o mundo: lago, serra e grama" },
      { src: "img/ww-2.webp", label: "13 dez", note: "o pescador chega, com vara na mão" },
      { src: "img/ww-3.webp", label: "13 dez", note: "ganhou cara de jogo: título e menu" },
      { src: "img/ww-4.webp", label: "13 dez", note: "e já dava pra acampar" }
    ]
  }
];
