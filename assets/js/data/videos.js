// PON AQUÍ TUS VIDEOS. Copia los archivos en assets/videos/ (MP4 H.264).
// Si una ruta queda vacía o el archivo no existe, se muestra la imagen actual.
const VIDEOS = {
  // true: además del sonido, el clic en el carrusel abre el caso de estudio
  abrirCasoAlClick: false,

  // CARRUSEL: para agregar un video, copia el archivo en assets/videos/
  // y añade una línea: { archivo: 'mi-video.mp4', titulo: 'Mi video' },
  // El orden de la lista es el orden en pantalla. "caso" e "imagen" son opcionales.
  carrusel: [
    {"archivo": "reel-1.mp4", "titulo": "Octava Club", "caso": "Octava Club — Aftermovie", "imagen": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80"},
    {"archivo": "reel-2.mp4", "titulo": "Daniel Chacon Arquitecto", "caso": "Daniel Chacon Arquitecto — Arq Study", "imagen": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"},
    {"archivo": "FINAL_2.mp4", "titulo": "Ichigo Ichie", "caso": "Daniel Chacon Arquitecto — Arq Study",},
    {"archivo": "reel-3.mp4", "titulo": "laripolloficial", "caso": "Neon Pulse — VFX Study", "imagen": "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80"},
    {"archivo": "reel-4.mp4", "titulo": "Praga Design", "caso": "Aether House — ArchViz", "imagen": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"},
    {"archivo": "reel-5.mp4", "titulo": "Tanaka Sushi", "caso": "Echoes Live — Tour Film"},
    
    {"archivo": "NARUTO.mp4", "titulo": "Tanaka Sushi"},
    {"archivo": "Promo.mp4", "titulo": "Tanaka Sushi"},
    {"archivo": "video3.mp4", "titulo": "Sapiens Research"},
    {"archivo": "video4.mp4", "titulo": "Sapiens Research"},
    {"archivo": "video5.mp4", "titulo": "Praga Design"},  
    {"archivo": "video6.mp4", "titulo": "Daniel Chacon Arquitecto"},
    {"archivo": "Final2.mp4", "titulo": "abril.gdl"},
    {"archivo": "FINAL_6_V2.mp4", "titulo": "abril.gdl"},
    {"archivo": "Arq.mp4", "titulo": "Arq Study"},

  ],

  // Proyectos (4 tarjetas, en orden). "portada" es opcional: si la dejas vacía
  // se usa un fotograma del video.
  proyectos: [
    { video: 'assets/videos/FINAL_2.mp4', portada: '' },
    { video: 'assets/videos/FINAL1.mp4', portada: '' },
    { video: 'assets/videos/Arq.mp4', portada: '' },
    { video: 'assets/videos/FINALFINAL.mp4', portada: '' },
  ],

  // Caso de estudio: 'Nombre del caso': ['video1.mp4', 'video2.mp4']
  casos: {},

  // Showreel: ID del video en Vimeo (el número del enlace)
  showreelVimeo: '1102083691',

  // Canción del botón "Ver con sonido": guarda tu MP3 en assets/audio/
  musica: 'assets/audio/musica.mp3',
  volumenMusica: 0.4,        // 0 a 1
  volumenConVideo: 0,     // volumen de la canción mientras suena un video
};
