export const MAPA_CATEGORIAS = {
  musica: 1,
  music: 1,
  concierto: 1,
  festival: 1,
  recital: 1,
  fiesta: 1,
  electronica: 1,
  rock: 1,
  pop: 1,
  urbano: 1,
  teatro: 3,
  theatre: 3,
  arts: 3,
  'arts & theatre': 3,
  comedia: 3,
  'stand up': 3,
  'stand-up': 3,
  danza: 3,
  musical: 3,
  obra: 3,
  deportes: 4,
  sports: 4,
  futbol: 4,
  tenis: 4,
  running: 4,
  maraton: 4,
  torneo: 4,
  competencia: 4,
  familia: 5,
  family: 5,
  infantil: 5,
  circo: 5,
  exposicion: 5,
  ninos: 5,
  museo: 5,
  especiales: 6,
  miscellaneous: 6,
  charlas: 6,
  conferencia: 6,
  feria: 6,
  cultura: 6,
  otros: 6,
  otro: 6
};

export function limpiarTexto(texto) {
  if (typeof texto !== 'string') {
    return '';
  }
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function resolverIdTipoEvento(evento = {}) {
  const candidatos = [];

  if (Array.isArray(evento.clasificaciones_fuente)) {
    for (const clasificacion of evento.clasificaciones_fuente) {
      if (clasificacion?.macro_categoria) {
        candidatos.push(clasificacion.macro_categoria);
      }
      if (clasificacion?.subcategoria) {
        candidatos.push(clasificacion.subcategoria);
      }
    }
  }

  if (evento.categoria) candidatos.push(evento.categoria);
  if (evento.segmento) candidatos.push(evento.segmento);

  for (const candidato of candidatos) {
    const texto = limpiarTexto(candidato);
    if (MAPA_CATEGORIAS[texto]) {
      return MAPA_CATEGORIAS[texto];
    }
  }

  const nombre = limpiarTexto(evento.nombre);
  if (/\b(concierto|concert|festival|fest|recital|rock|pop)\b/i.test(nombre)) return 1;
  if (/\b(stand\s*up|obra|teatro|theatre|comedia|danza|musical)\b/i.test(nombre)) return 3;
  if (/\b(torneo|copa|vs|deportes|futbol|tenis|running|maraton)\b/i.test(nombre)) return 4;
  if (/\b(circo|infantil|familiar|familia|ninos|museo)\b/i.test(nombre)) return 5;

  return 6;
}
