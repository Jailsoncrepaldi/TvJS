// Núcleo da grade: funções puras, sem tela. Testável fora do navegador.
(function (global) {
  "use strict";
  var COD = ["DOM","SEG","TER","QUA","QUI","SEX","SAB"];
  // Dias da semana: siglas em maiusculas, sem acento.
  //   "DOM" domingo   "SEG" segunda   "TER" terca   "QUA" quarta
  //   "QUI" quinta    "SEX" sexta     "SAB" sabado
  // Atalhos: "TODOS" = todos os dias,
  //          "UTEIS" = segunda a sexta,
  //          "FIM_DE_SEMANA" = sabado e domingo.
  // Programa pode ter um dia so, dois ou quantos quiser.
  function diaOk(prog, dia) {
    var dias = prog.dias;
    if (!dias || !dias.length) return true;
    if (dias.indexOf("TODOS") >= 0) return true;
    if (dias.indexOf(dia) >= 0) return true;
    if (dias.indexOf("UTEIS") >= 0 &&
        ["SEG","TER","QUA","QUI","SEX"].indexOf(dia) >= 0) return true;
    if (dias.indexOf("FIM_DE_SEMANA") >= 0 &&
        (dia === "SAB" || dia === "DOM")) return true;
    return false;
  }
  // Hora é só a hora cheia, número de 0 a 23: hora: 15 = 15:00.
  function minutos(hora) {
    if (typeof hora === "number") return hora * 60;
    var p = String(hora || "0").split(":");
    return (+p[0] || 0) * 60;
  }
  // Horario unico: hora: 15. Varios horarios: horas: [4, 18]
  // (o mesmo programa passa as 4h e as 18h, cada vez na sua faixa).
  function horasDoPrograma(prog) {
    if (prog.horas && prog.horas.length) return prog.horas;
    if (Array.isArray(prog.hora)) return prog.hora;
    if (prog.hora != null) return [prog.hora];
    return [];
  }
  function faixaMin(prog) {
    return prog.faixaHoras ? prog.faixaHoras * 60 : (prog.faixaMinutos || 60);
  }
  function epocaOk(prog, epoca) {
    return !epoca || epoca === "todas" || !prog.epoca ||
           prog.epoca === "todas" || prog.epoca === epoca;
  }
  // Programas com horário que estão no ar neste instante.
  function elegiveis(canal, agora, epoca) {
    var dia = COD[agora.getDay()], min = agora.getHours() * 60 + agora.getMinutes();
    return (canal.programas || []).filter(function (p) {
      if (!horasDoPrograma(p).length || !epocaOk(p, epoca)) return false;
      if (!diaOk(p, dia)) return false;
      var faixa = faixaMin(p);
      return horasDoPrograma(p).some(function (h) {
        var ini = minutos(h);
        return min >= ini && min < ini + faixa;
      });
    });
  }
  // Rodízio: dois programas no mesmo horário alternam por dia do ano.
  function escolherRodizio(lista, agora) {
    if (!lista.length) return null;
    var inicioAno = new Date(agora.getFullYear(), 0, 0);
    var diaAno = Math.floor((agora - inicioAno) / 86400000);
    return lista[diaAno % lista.length];
  }
  // Onde a faixa está: episódio e ponto, enchendo a hora com a lista.
  // Vídeo que passa da faixa é cortado na virada (restanteFaixa).
  function posicaoNaFaixa(prog, agora) {
    var seg = agora.getHours() * 3600 + agora.getMinutes() * 60 + agora.getSeconds();
    var faixa = faixaMin(prog) * 60, ini = null;
    horasDoPrograma(prog).forEach(function (h) {
      var i = minutos(h) * 60;
      if (seg >= i && seg < i + faixa) ini = i;
    });
    if (ini == null) ini = minutos(horasDoPrograma(prog)[0] || 0) * 60;
    var decorrido = seg - ini;
    var videos = prog.videos || [];
    if (!videos.length || decorrido < 0 || decorrido >= faixa) return null;
    var ciclo = videos.reduce(function (s, v) { return s + (v.duracao || 600); }, 0);
    /* Gira a lista pelo dia: hoje comeca num episodio, amanha
       no seguinte, em vez de repetir o mesmo todo dia. */
    var inicioAno = new Date(agora.getFullYear(), 0, 0);
    var diaAno = Math.floor((agora - inicioAno) / 86400000);
    var desloc = 0;
    for (var k = 0; k < diaAno % videos.length; k++)
      desloc += videos[k].duracao || 600;
    var pos = ciclo ? (desloc + decorrido) % ciclo : 0, acc = 0;
    for (var i = 0; i < videos.length; i++) {
      var d = videos[i].duracao || 600;
      if (pos < acc + d) {
        return { indice: i, video: videos[i], ponto: pos - acc,
                 restanteVideo: acc + d - pos,
                 restanteFaixa: faixa - decorrido };
      }
      acc += d;
    }
    return { indice: 0, video: videos[0], ponto: 0,
             restanteVideo: videos[0].duracao || 600,
             restanteFaixa: faixa - decorrido };
  }
  // O que toca neste canal agora: horário, tapa-buraco ou fora do ar.
  function agoraNoCanal(canal, agora, epoca, aleatorio) {
    var lista = elegiveis(canal, agora, epoca);
    if (lista.length) {
      var prog = escolherRodizio(lista, agora);
      return { tipo: "horario", programa: prog,
               posicao: posicaoNaFaixa(prog, agora) };
    }
    var buracos = (canal.programas || []).filter(function (p) {
      return !horasDoPrograma(p).length && epocaOk(p, epoca) && (p.videos || []).length;
    });
    if (buracos.length) {
      var rnd = aleatorio || Math.random;
      var p2 = buracos[Math.floor(rnd() * buracos.length)];
      var vi = Math.floor(rnd() * p2.videos.length);
      var v = p2.videos[vi];
      return { tipo: "tapa-buraco", programa: p2,
               posicao: { indice: vi, video: v,
                          ponto: Math.floor(rnd() * Math.max(1, (v.duracao || 600) - 30)),
                          restanteVideo: v.duracao || 600, restanteFaixa: 3600 } };
    }
    return { tipo: "fora-do-ar", proximo: proximoPrograma(canal, agora, epoca) };
  }
  function proximoPrograma(canal, agora, epoca) {
    var melhor = null;
    for (var delta = 0; delta < 8; delta++) {
      var dia = COD[(agora.getDay() + delta) % 7];
      var minAgora = agora.getHours() * 60 + agora.getMinutes();
      (canal.programas || []).forEach(function (p) {
        if (!horasDoPrograma(p).length || !epocaOk(p, epoca)) return;
        if (!diaOk(p, dia)) return;
        horasDoPrograma(p).forEach(function (h) {
          var ini = minutos(h);
          if (delta === 0 && ini <= minAgora) return;
          var quando = delta * 1440 + ini;
          if (!melhor || quando < melhor.quando)
            melhor = { programa: p, dia: dia, hora: h, quando: quando };
        });
      });
      if (melhor) break;
    }
    return melhor;
  }
  global.TVModelo = { elegiveis: elegiveis, escolherRodizio: escolherRodizio,
    posicaoNaFaixa: posicaoNaFaixa, agoraNoCanal: agoraNoCanal,
    proximoPrograma: proximoPrograma, minutos: minutos, faixaMin: faixaMin, horasDoPrograma: horasDoPrograma,
    diaOk: diaOk };
  if (typeof module !== "undefined") module.exports = global.TVModelo;
})(typeof window !== "undefined" ? window : globalThis);
