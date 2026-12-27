// ============================================================
// CANAIS IPTV REAIS (stream ao vivo de verdade).
// Ficam numa seção à parte no menu, mas também entram nos
// canais da TV, sintonizáveis por Canal -/+ junto dos canais
// de programas. Número pode misturar: canal seu no 1, IPTV
// no 2, e assim por diante. Só não repetir número.
//
// Para adicionar outro canal IPTV: copie um bloco { ... },
// troque numero, nome e endereço, e não esqueça a vírgula
// entre um bloco e outro. O programa pesquisar_iptv.py gera
// esse bloco pronto para colar aqui dentro da lista.
//
// Canal que transmite ao vivo no YouTube 24 horas pode usar
//   youtube: "ID_DO_VIDEO_AO_VIVO"
// junto com enderecos de reserva. A TV tenta a live primeiro;
// se ela cair, der erro ou não começar a tocar, tenta os
// endereços IPTV na ordem. Só fica fora do ar se a live e
// todos os endereços falharem. É o caso da Novo Tempo: o
// endereço IPTV dela é http (bloqueado em página https) e não
// pegou, então ela entra pela live oficial 24h do YouTube, que
// toca no PC e hospedado, com o endereço IPTV de reserva para
// quando a live estiver fora (a reserva http só toca rodando
// em http local, não em página https).
// ============================================================
registrarIPTV([
  { numero: 1, nome: "Novo Tempo",
    youtube: "l2_O7pDT0Fg",
    enderecos: ["http://186.219.52.187/novo_tempo/index.m3u8"] },
  { numero: 4, nome: "TV Terceiro Anjo",
    enderecos: ["https://streamer1.streamhost.org/salive/GMI3anjoh/playlist.m3u8"] },
  { numero: 8, nome: "Comedy Central Brasil",
    enderecos: ["https://stmv2.srvif.com/gafeab/gafeab/playlist.m3u8"] },
	{ numero: 5, nome: "Gospel Cartoon",
  enderecos: ["https://stmv1.srvif.com/gospelcartoon/gospelcartoon/playlist.m3u8"] },
{ numero: 7, nome: "Gospel Movie TV",
  enderecos: ["https://stmv1.srvif.com/gospelf/gospelf/playlist.m3u8"] },
  { numero: 10, nome: "+Maisum",
  enderecos: ["https://stream.ichibansys.com:3230/hybrid/play.m3u8"] }
]);
