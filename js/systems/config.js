const venueQuery = "Jardín de los Sueños";

export const config = Object.freeze({
  eventDate: new Date(2027, 3, 10, 19, 0, 0),
  celebrantName: "Mayra",
  venue: venueQuery,
  mapCoordinates: null,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueQuery)}`,
  bankAlias: "",
  whatsappNumber: "50238912806",
  audioPath: "audio/Dick Bakker Orchestra - Can't Take My Eyes Off You.mp3",
  audioStartSecond: 4,
  carouselInterval: 5000,
  messages: Object.freeze({
    copied: "Alias copiado.",
    aliasUnavailable: "El alias bancario aún no está configurado.",
    copyFailed: "No se pudo copiar el alias.",
    songUnavailable: "No se pudo cargar la canción. Verifica el archivo de audio.",
    songPrompt: "¿Qué canción te gustaría recomendar?",
    rsvp: "Hola, soy {fullName} y confirmo mi asistencia a los XV años de {name}.",
    rsvpNamePrompt: "Escribe tu nombre completo para confirmar tu asistencia:",
    rsvpNameRequired: "Escribe tu nombre completo para continuar.",
    rsvpNameNeedsSurname: "Incluye tu nombre y al menos un apellido.",
    rsvpOpened: "Abre WhatsApp para enviar tu confirmación.",
    locationOpened: "Abriendo la ubicación.",
    songShared: "Abriendo WhatsApp para compartir tu recomendación.",
    audioRepeatOn: "Repetición activada.",
    audioRepeatOff: "Repetición desactivada.",
    audioMuted: "Audio silenciado.",
    audioEnabled: "Audio activado.",
    audioVolume: "Volumen: {volume}%.",
    audioShuffleUnavailable: "La reproducción aleatoria requiere más de una canción."
  })
});
