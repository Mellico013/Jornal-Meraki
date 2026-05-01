// =====================================================
//  ARQUIVO DE NOTÍCIAS - JORNAL MERAKI
//  Edite este arquivo para modificar as notícias!
//  Basta alterar os textos entre aspas e salvar.
// =====================================================

const CONFIGURACAO = {
  nomeJornal: "Meraki 🐢",
  sloganJornal: "O jornal do Grêmio Estudantil",
  escola: "Escola Estadual Rubens Paiva",
  edicao: "Edição Nº 12 · Abril 2026",
  corPrimaria: "#1a1a2e",
  corDestaque: "#1f6bc1",
};

const NOTICIAS = [
  // -------------------------------------------------------
  // NOTÍCIA DESTAQUE (a principal, maior, no topo)
  // -------------------------------------------------------
  {
    id: 1,
    destaque: true,           // true = notícia principal grande
    categoria: "GRÊMIO",
    titulo: "Grêmio aprova novas iniciativas para o segundo semestre",
    subtitulo: "Reunião histórica define projetos de cultura, esporte e bem-estar para os estudantes",
    texto: `Em uma assembleia marcada pelo entusiasmo e participação recorde, o Grêmio Estudantil aprovou nesta semana um pacote de iniciativas que promete transformar o segundo semestre. Entre os projetos aprovados estão a criação de um espaço de leitura colaborativa, a retomada do campeonato interno de futsal e a implementação de uma semana cultural com apresentações artísticas abertas à comunidade.

    A presidenta do Grêmio, destacou que "este é um momento histórico para nossa escola. Cada projeto foi pensado pelos estudantes, para os estudantes". A votação contou com mais de 80% de aprovação nas três propostas apresentadas.

    Os projetos começam a ser implementados a partir do próximo mês, e qualquer aluno interessado em colaborar pode se inscrever na sala do Grêmio.`,
    autor: "Redação Meraki",
    data: "28 de Abril de 2026",
    imagem: "", // deixe vazio ou coloque uma URL de imagem
    imagemDescricao: "Assembleia do Grêmio Estudantil"
  },

  // -------------------------------------------------------
  // NOTÍCIAS SECUNDÁRIAS (aparecem em grade abaixo)
  // -------------------------------------------------------
  {
    id: 2,
    destaque: false,
    categoria: "CULTURA",
    titulo: "Mostra de arte reúne trabalhos de mais de 40 alunos",
    subtitulo: "Exposição fica aberta por duas semanas no corredor principal",
    texto: `A mostra "Olhares", organizada pelos alunos do 3º ano, reuniu obras de pintura, fotografia e arte digital de estudantes de todas as séries. O evento, que acontece no corredor principal da escola, ficará aberto até o final do mês.

    Os visitantes podem votar na obra favorita e o trabalho mais votado será reproduzido em um mural permanente na quadra poliesportiva. Não perca!`,
    autor: "Ana Luíza Santos",
    data: "25 de Abril de 2026",
    imagem: "",
    imagemDescricao: ""
  },
  {
    id: 3,
    destaque: false,
    categoria: "ESPORTES",
    titulo: "Time de vôlei feminino conquista o regional",
    subtitulo: "Equipe vence por 3 sets a 1 na final disputada no ginásio municipal",
    texto: `Em uma tarde emocionante, o time feminino de vôlei da escola conquistou o título do campeonato regional após vencer a equipe da Escola Centro por 3 sets a 1. Foi o primeiro título regional do time em quatro anos.

    A capitã do time celebrou a vitória: "Treinamos muito, foi uma superação enorme. Agradeço a toda a escola pelo apoio". O time segue agora para a fase estadual, prevista para junho.`,
    autor: "Carlos Mendes",
    data: "22 de Abril de 2026",
    imagem: "",
    imagemDescricao: ""
  },
  {
    id: 4,
    destaque: false,
    categoria: "ESCOLA",
    titulo: "Biblioteca recebe mais de 300 livros novos",
    subtitulo: "Acervo foi ampliado com doações de ex-alunos e campanha online",
    texto: `A biblioteca da escola acaba de receber uma renovação significativa em seu acervo: mais de 300 títulos novos, entre literatura, ciências, história e livros técnicos para o ensino médio. A iniciativa foi resultado de uma campanha online liderada pelo Grêmio em parceria com a direção.

    Os livros já estão disponíveis para empréstimo. Cada aluno pode retirar até 2 livros por vez com prazo de 15 dias.`,
    autor: "Fernanda Costa",
    data: "20 de Abril de 2026",
    imagem: "",
    imagemDescricao: ""
  },
  {
    id: 5,
    destaque: false,
    categoria: "OPINIÃO",
    titulo: "Por que devemos valorizar o grêmio estudantil?",
    subtitulo: "Artigo de opinião escrito por aluno do 2º ano",
    texto: `Muitos ainda enxergam o grêmio como apenas um grupo de alunos que organiza festas e eventos. Mas a realidade é muito mais ampla: o grêmio é o espaço onde aprendemos a ter voz, a debater ideias e a construir soluções coletivas para os problemas que vivemos todos os dias na escola.

    Participar do grêmio é exercitar a democracia antes mesmo de poder votar. É aprender que mudança começa com organização. Convido todos os colegas a participarem — sua voz importa.`,
    autor: "Pedro Alves, 2º ano B",
    data: "18 de Abril de 2026",
    imagem: "",
    imagemDescricao: ""
  },
  {
    id: 6,
    destaque: false,
    categoria: "TECNOLOGIA",
    titulo: "Laboratório de informática é reformado com novos computadores",
    subtitulo: "20 máquinas novas chegam para substituir equipamentos antigos",
    texto: `O laboratório de informática passou por uma grande reforma neste mês: 20 computadores novos foram instalados, substituindo os equipamentos com mais de 10 anos de uso. A reforma foi fruto de uma verba estadual conquistada após pedido formal da direção com apoio do Grêmio.

    As aulas de informática e os projetos interdisciplinares já podem ser realizados com muito mais qualidade. O espaço estará disponível também no contraturno para projetos dos alunos.`,
    autor: "Redação Meraki",
    data: "15 de Abril de 2026",
    imagem: "",
    imagemDescricao: ""
  }
];

// NÃO ALTERE ABAIXO DESTA LINHA
// (a menos que saiba o que está fazendo)
