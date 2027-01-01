// ============================================================
// CANAL DE EXEMPLO — copie este arquivo para criar os seus.
// Vídeos reais de exemplo, já com horários, para você ver a
// grade funcionando. Quando fizer seus canais, apague a linha
// dele no indice.js (e pode apagar este arquivo).
//
// NOME DO CANAL x NOME DO ARQUIVO (são coisas diferentes):
// - O nome que aparece na TV é o campo nome aqui dentro.
//   Pode ter espaço e acento:  nome: "TV Cultura"
// - O nome do arquivo JS é só o arquivo, não aparece na TV.
//   Sem espaço, sem acento, minúsculas, hífen se precisar:
//   tv-cultura.js, sbt.js, manchete.js
// - O número do canal também é campo aqui dentro (numero),
//   não vem do nome do arquivo.
//
// HORA: só a hora cheia, número de 0 a 23.
//   hora: 15  -> 15:00     hora: 0 -> meia-noite à 1h da manhã
// Programa SEM hora = tapa-buraco: toca aleatório quando não
// houver programa naquele horário, igual Chaves de madrugada.
// faixaHoras: quantas horas seguidas o programa ocupa (padrão 1).
// Episódios menores enchem a faixa em sequência (20 min = 3 por
// hora); o que passar da faixa é cortado na virada da hora.
//
// DIAS DA SEMANA: siglas em maiúsculas, sem acento, em lista:
//   "DOM" domingo   "SEG" segunda   "TER" terça    "QUA" quarta
//   "QUI" quinta    "SEX" sexta     "SAB" sábado
// Atalhos: "TODOS" (todos os dias), "UTEIS" (segunda a sexta),
// "FIM_DE_SEMANA" (sábado e domingo). Pode misturar atalho com
// dia solto, e pode ser um dia só, dois ou quantos quiser.
//
// ORDEM DOS PROGRAMAS: você só lista os programas aqui, em
// qualquer ordem, não precisa organizar nada.
// - Modo Ao vivo: o script organiza sozinho por dia e hora.
// - Modo Clássico: o script sorteia a ordem dos programas do
//   canal, ignorando horário, e sorteia de novo ao fechar o ciclo.
// - Modo Normal: os programas aparecem no menu na ordem em que
//   você escreveu aqui, para você escolher.
// ============================================================
registrarCanal({
  numero: 13,
  nome: "Canal de exemplo",
  programas: [

    // ---- Manhã: desenho, segunda a sábado às 7:00 ----
    {
      nome: "Caverna do Dragão",
      tipo: "desenho",              // serie, desenho, filme, programa, musica
      dias: ["SEG", "TER", "QUA", "QUI", "SEX", "SAB"],
      hora: 7,                      // 07:00, faixa de 1 hora
      epoca: "anos 80",             // anos 80, anos 90, anos 2000, todas
      videos: [
        { id: "fElPC7K4cQk", titulo: "Caverna do Dragão - Episódio 1 - A Noite sem Amanhã (HD)", duracao: 1196 },
        { id: "ojLwdR2ITXk", titulo: "Caverna do Dragão - Episódio 2 - O Olho do Observador (HD)", duracao: 1120 }
      ]
    },

    // ---- Manhã: programa infantil às 9:00 ----
    {
      nome: "O Mundo de Beakman",
      tipo: "programa",
      dias: ["UTEIS"],                 // atalho: segunda a sexta
      hora: 9,
      epoca: "anos 90",
      videos: [
        { id: "foZpk8s1a94", titulo: "T01E01 | O Mundo de Beakman [Dublado]: Chuvas, Beakmania e Vulcões", duracao: 1300 },
        { id: "HcApChxzwNM", titulo: "O Mundo de Beakman - 1°Temp. Ep.26", duracao: 827 }
      ]
    },

    // ---- Fim da manhã: programa de auditório às 11:00 ----
    {
      nome: "Xou da Xuxa",
      tipo: "programa",
      dias: ["SEG", "TER", "QUA", "QUI", "SEX", "SAB"],
      hora: 11,
      epoca: "anos 80",
      videos: [
        { id: "6mz_9t36s3o", titulo: "Xou Da Xuxa Especial 2 Anos (30/06/1988) Programa Completo", duracao: 8139 },
        { id: "q2c5tG5mK9I", titulo: "Xou da Xuxa - 1 ano - 1987", duracao: 2891 }
      ]
    },

    // ---- Tarde: sessão de filme às 15:00, ocupa 2 horas ----
    {
      nome: "Sessão da Tarde",
      tipo: "filme",
      dias: ["SEG", "TER", "QUA", "QUI", "SEX"],
      hora: 15,                     // 15:00
      faixaHoras: 2,                // sessão de filme ocupa 2 horas
      epoca: "todas",
      videos: [
        { id: "52jyiZdrEiA", titulo: "Sessão da Tarde (03/04/2000) - Menino Maluquinho 2: A Aventura", duracao: 5166 },
        { id: "HmSKILNXz9c", titulo: "FESTA (1989)", duracao: 4744 }
      ]
    },

    // ---- Fim de tarde: série às 18:00 ----
    // Episódio curto enche a faixa: vários episódios na mesma hora.
    {
      nome: "Chaves",
      tipo: "serie",
      dias: ["TODOS"],                 // atalho: todos os dias
      hora: 18,
      epoca: "todas",
      videos: [
        { id: "c-TZWiIQWOg", titulo: "Chaves - Chiquinha, O Terror Do Cortiço [1975] HD Part1", duracao: 671 },
        { id: "HSx37iqoszQ", titulo: "Chaves - Escolinha do Professor Girafales Completo", duracao: 4791 }
      ]
    },

    // ---- Noite: série às 19:00 ----
    {
      nome: "Black Kamen Rider",
      tipo: "serie",
      dias: ["SEG", "TER", "QUA", "QUI", "SEX"],
      hora: 19,
      epoca: "anos 90",
      videos: [
        { id: "aI7hXn4xLb4", titulo: "BLACK KAMEN RIDER | EP 30 | A Misteriosa Lana (Dublado)", duracao: 1477 },
        { id: "QXFx9oyw18I", titulo: "BLACK KAMEN RIDER | EP 36 | O Renascimento dos Sacerdotes (Dublado)", duracao: 1462 }
      ]
    },

    // ---- Noite: música às 21:00 (entra também no modo Música) ----
    {
      nome: "Videoclipes",
      tipo: "musica",
      dias: ["FIM_DE_SEMANA", "SEX"],  // sexta, sábado e domingo
      hora: 21,
      epoca: "anos 90",
      videos: [
        { id: "VV1XWJN3nJo", titulo: "Natalie Imbruglia - Torn (Official Video)", duracao: 243 },
        { id: "8SbUC-UaAxE", titulo: "Guns N' Roses - November Rain", duracao: 557 }
      ]
    },

    // ---- Noite: cinema às 22:00, ocupa 2 horas ----
    {
      nome: "Cinema em Casa",
      tipo: "filme",
      dias: ["SEG", "TER", "QUA", "QUI", "SEX", "SAB"],
      hora: 22,
      faixaHoras: 2,
      epoca: "todas",
      videos: [
        { id: "m1Bt4sIk67U", titulo: "O Trem Desgovernado (1973) - Cinema em Casa (SBT 25/08/1993)", duracao: 6095 }
      ]
    },

    // ---- Sem hora: tapa-buraco ----
    // Toca aleatório nos horários em que não houver programa,
    // inclusive de madrugada, igual Chaves no SBT.
    {
      nome: "Pica-Pau da Madrugada",
      tipo: "desenho",
      epoca: "todas",
      videos: [
        { id: "am5CynyrLKA", titulo: "Pica-Pau em Português | Míssil Misguided | Desenhos Animados", duracao: 1373 },
        { id: "xk4CFq9e0IA", titulo: "Os Cãezinhos Do Canil - Cãezinhos Em Fuga", duracao: 644 },
        { id: "0uYPW7XiA0w", titulo: "O Gato - Os cãezinhos do canil", duracao: 527 }
      ]
    }
  ]
});
