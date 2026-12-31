export const referenceVideo = "https://youtu.be/blWnqtNxhYA";

export const levels = [
  {
    number: 1, title: "Capturando a atenção", prompt: "O que naturalmente chama sua atenção?",
    examples: [
      { title: "Concerto em Lá menor, RV 356", composer: "Antonio Vivaldi", performer: "Avi Avital e Venice Baroque Orchestra", youtubeId: "p-cRtKu0UD0", blockedYoutubeId: "39fVw936EQw", linkStatus: "substituição por vídeo WQXR", observations: "Nahre Sol percebe imediatamente o andamento rápido e a sensação de urgência." },
      { title: "Duet", composer: "Steve Reich", performer: "Kristjan Järvi; MDR Sinfonieorchester Leipzig", youtubeId: "KQT4CDpfN4k", linkStatus: "YouTube — Sony Classical; gravação com Kristjan Järvi, Waltraut Wächter, Andreas Hartmann e MDR Leipzig Radio Symphony Orchestra", observations: "A atenção de Nahre Sol é atraída pela sensação de ar e vento." },
      { title: "Pictures at an Exhibition: The Gnome", composer: "Modest Mussorgsky", performer: "Semyon Bychkov; Oslo Philharmonic", youtubeId: "XwJMpQiqCm4", youtubeStart: 118, linkStatus: "gravação alternativa — Oslo Philharmonic (2022)", observations: "Nahre Sol nota imediatamente que as alturas são graves." }
    ]
  },
  {
    number: 2, title: "Descrevendo o fluxo", prompt: "Como você descreveria o fluxo da música?",
    examples: [
      { title: "Pictures at an Exhibition: The Gnome", composer: "Modest Mussorgsky", performer: "Semyon Bychkov; Oslo Philharmonic", youtubeId: "XwJMpQiqCm4", youtubeStart: 118, linkStatus: "gravação alternativa — Oslo Philharmonic (2022)", observations: "O fluxo é interrompido bruscamente." },
      { title: "Reeling", composer: "Julia Wolfe", performer: "Bang on a Can All-Stars", youtubeId: "Dd1xESSjJWI", alternateYoutubeId: "bqMvQsDp4vA", linkStatus: "confirmar versão", observations: "O fluxo parece contínuo, mas se fragmenta quando se escutam as diferentes partes." },
      { title: "Sonata nº 23 em fá menor, Op. 57 — Appassionata", composer: "Ludwig van Beethoven", performer: "Alexander Malofeev", youtubeId: null, linkStatus: "pendente", observations: "As notas repetidas sustentam um fluxo regular; os acordes acrescentam irregularidade e aspereza." }
    ]
  },
  {
    number: 3, title: "Criando espaço", prompt: "Que tipo de espaço esta música cria?",
    examples: [
      { title: "Reeling", composer: "Julia Wolfe", performer: "Bang on a Can All-Stars", youtubeId: "Dd1xESSjJWI", alternateYoutubeId: "bqMvQsDp4vA", linkStatus: "confirmar versão", observations: "A combinação de cordas, clarinete, canto, ritmo e batidas sugere música folclórica, um espaço íntimo, cheio e comunitário, com dança." },
      { title: "Appassionata", composer: "Ludwig van Beethoven", performer: "Alexander Malofeev", youtubeId: null, linkStatus: "pendente", observations: "Nahre Sol imagina um espaço escuro, semelhante a um túnel, estreito e contido." },
      { title: "Gravação em Oiso, Japão (outubro de 2025)", composer: "Fabiano do Nascimento", performer: "Vincent Moon / Petites Planètes", youtubeId: null, linkStatus: "pendente", observations: "A música sugere um espaço leve e arejado, com som brilhante, delicado e harmonia em escalas maiores." }
    ]
  },
  {
    number: 4, title: "Traduzindo em movimento", prompt: "Como a música se traduz em movimento?",
    examples: [
      { title: "Quarteto de cordas em Fá maior — segundo movimento", composer: "Maurice Ravel", performer: "Enso Quartet", youtubeId: "iIXpbfIvko8", linkStatus: "candidato não validado", observations: "Nahre Sol observa gestos, ataques, desaparecimento dos sons, notas longas que deslizam e pizzicatos curtos que produzem movimentos de elevação. A distribuição entre notas agudas e graves também influencia a percepção de movimento." },
      { title: "Gravação em Oiso, Japão (outubro de 2025)", composer: "Fabiano do Nascimento", performer: "Vincent Moon / Petites Planètes", youtubeId: null, linkStatus: "pendente", observations: "Nahre Sol percebe um movimento delicado e quase estático, que associa a flutuação e balanço, como sinos de vento." }
    ]
  },
  {
    number: 5, title: "Compreendendo a respiração", prompt: "Como está a respiração da música?",
    examples: [
      { title: "O Quebra-Nozes — Pas de deux", composer: "Pyotr Ilyich Tchaikovsky", performer: "Mariss Jansons; Berlin Philharmonic", youtubeId: "O71mstUeVuU", linkStatus: "registrado", observations: "O andamento permanece relativamente constante. Quando a música fica mais suave, pode parecer que ele muda mais do que realmente muda. Ao ouvir o movimento inteiro, percebe-se uma respiração de maior duração." },
      { title: "Kogi", composer: "Jacob Mann", performer: "Jacob Mann Big Band", youtubeId: "QOLaY-ybd2c", linkStatus: "registrado", observations: "Batidas curtas contrastam com batidas mais longas, criando um groove cíclico irregular, brincalhão e ousado." }
    ],
    alternatives: [
      { title: "Adagio for Strings", composer: "Samuel Barber", youtubeId: null },
      { title: "The Power of Love", composer: "Céline Dion", youtubeId: null },
      { title: "Get Lucky", composer: "Daft Punk", youtubeId: null },
      { title: "The Power of Love", composer: "Huey Lewis & The News", youtubeId: null }
    ]
  },
  {
    number: 6, title: "Determinando a direção", prompt: "Para onde a música quer ir?",
    examples: [
      { title: "O Quebra-Nozes — Pas de deux", composer: "Pyotr Ilyich Tchaikovsky", performer: "Mariss Jansons; Berlin Philharmonic", youtubeId: "O71mstUeVuU", linkStatus: "registrado", observations: "A linha melódica conduz a direção; a harmonia cria expectativas, tensão e resolução." },
      { title: "Concerto em Lá menor, RV 356", composer: "Antonio Vivaldi", performer: "Avi Avital e Venice Baroque Orchestra", youtubeId: "39fVw936EQw", linkStatus: "candidato", observations: "A sequência estabelece expectativas; a mudança de centro tonal torna-se inesperada e altera a sensação de direção." },
      { title: "Choro Meu", composer: "Keco Brandão", performer: "Tatiana Parra e Vardan Ovsepian", youtubeId: "k7sxmJmmwvE", linkStatus: "registrado pelo usuário", observations: "A linha melódica é imprevisível, mas a harmonia sustenta uma sensação de direção, especialmente perceptível nas notas do baixo." }
    ]
  },
  {
    number: 7, title: "Identificando os papéis", prompt: "Quem está falando na música?",
    examples: [
      { title: "Quarteto de cordas em Fá maior — segundo movimento", composer: "Maurice Ravel", performer: "Enso Quartet", youtubeId: "iIXpbfIvko8", linkStatus: "candidato não validado", observations: "A melodia passa do violoncelo à viola e depois ao primeiro violino; os demais instrumentos sustentam e respondem." },
      { title: "Appassionata", composer: "Ludwig van Beethoven", performer: "Alexander Malofeev", youtubeId: null, linkStatus: "pendente", observations: "Nahre Sol separa as frases e percebe respostas entre as partes, embora à primeira vista pareçam apenas arpejos." }
    ]
  },
  {
    number: 8, title: "Observando a energia", prompt: "Como a energia está se comportando?",
    examples: [
      { title: "Duet", composer: "Steve Reich", performer: "Kristjan Järvi; MDR Sinfonieorchester Leipzig", youtubeId: null, linkStatus: "pendente", observations: "Nahre Sol descreve correntes longas e interligadas, com pulsos que dão uma sensação expansiva, como grandes asas planando." },
      { title: "Appassionata", composer: "Ludwig van Beethoven", performer: "Alexander Malofeev", youtubeId: null, linkStatus: "pendente", observations: "A energia parece querer escapar, contida sob a articulação áspera e a agressividade." },
      { title: "Quarteto de cordas em Fá maior — segundo movimento", composer: "Maurice Ravel", performer: "Enso Quartet", youtubeId: "iIXpbfIvko8", linkStatus: "candidato não validado", observations: "O pizzicato sugere faíscas; a energia permanece concentrada, mas com espaços entre os elementos." }
    ],
    alternatives: [
      { title: "Boléro", composer: "Maurice Ravel", youtubeId: null },
      { title: "Adagio for Strings", composer: "Samuel Barber", youtubeId: null },
      { title: "The Great Gig in the Sky", composer: "Pink Floyd", youtubeId: null },
      { title: "Get Lucky", composer: "Daft Punk", youtubeId: null }
    ]
  },
  {
    number: 9, title: "Encontrando a narrativa", prompt: "Qual é o arco narrativo da música?",
    examples: [
      { title: "Pictures at an Exhibition: The Gnome", composer: "Modest Mussorgsky", performer: "Semyon Bychkov; Oslo Philharmonic", youtubeId: "XwJMpQiqCm4", youtubeStart: 118, linkStatus: "gravação alternativa — Oslo Philharmonic (2022)", observations: "Nahre Sol propõe acompanhar o fluxo inteiro, o desenrolar dos eventos e a forma musical, usando a imaginação para criar uma história própria." },
      { title: "Appassionata", composer: "Ludwig van Beethoven", performer: "Alexander Malofeev", youtubeId: null, linkStatus: "pendente", observations: "Nahre Sol imagina um homem perturbado por uma força que desperta dentro dele: tenta compreendê-la e controlá-la, encontra alguma paz, mas acaba enfrentando uma força devastadora." }
    ]
  },
  {
    number: 10, title: "Devaneio musical", prompt: "Para onde esta música me leva?",
    examples: [
      { title: null, composer: null, performer: null, audioPath: "assets/audio/nivel-10/liszt-mephistopheles-2-pianos.mp3", anonymous: true, linkStatus: "MP3 recebido na conversa", observations: "Após o registro do participante, apresentar as observações de Nahre Sol sobre o devaneio musical, a pesquisa de Elizabeth Margulis, a relação entre imaginação e memória e o estado híbrido da escuta musical." }
    ],
    alternatives: [
      { title: "Rhapsody in Blue", composer: "George Gershwin", audioPath: "assets/audio/nivel-10/gershwin-rhapsody-in-blue.mp3", anonymous: true },
      { title: "Also sprach Zarathustra", composer: "Richard Strauss", audioPath: "assets/audio/nivel-10/strauss-also-sprach-zarathustra.mp3", anonymous: true },
      { title: "Morning Mood", composer: "Edvard Grieg", audioPath: "assets/audio/nivel-10/grieg-morning-mood.mp3", anonymous: true },
      { title: "Flying (Remastered 2009)", composer: "The Beatles", performer: "The Beatles", album: "Magical Mystery Tour", youtubeId: "Z1ONJQLdZrk", linkStatus: "YouTube oficial/distribuído pela Universal Music Group", anonymous: false }
    ]
  }
];
