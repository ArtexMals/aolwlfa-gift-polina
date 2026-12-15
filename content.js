// Тексты и материалы открытки. Файлы положи в media/ и укажи пути вида "./media/имя.jpg".
window.cardContent = {
  code: "18",
  to: "Для Полины",
  anniversary: "Два месяца вместе",
  greeting: "С нашим днём",
  dedication: "Очень тебя люблю",

  videoTitle: "Наши два месяца",
  videoCaption: "Собрал здесь то, что хочется пересматривать.",
  video: {
    src: "", // Например "./media/our-video.mp4"
    poster: "./media/poster.webp",
    missing: "Здесь будет наше видео",
    missingOnPlay: "Наше видео ещё в монтаже.",
    error: "Видео не открылось. Попробуй ещё раз.",
  },

  memoriesTitle: "То, что хочется помнить",
  largePhoto: { src: "./media/sky.webp", alt: "Сумерки над тихой водой" },
  largeCaption: "С тобой даже обычный день хочется запомнить.",
  pairQuote: "Люблю, как с тобой даже тишина становится уютной.",
  pair: [
    { src: "./media/flowers.webp", alt: "Вечерние полевые цветы", caption: "Когда хочется остановиться" },
    { src: "./media/window.webp", alt: "Тёплый свет за дождливым окном", caption: "И побыть ещё чуть-чуть" },
  ],
  seriesTitle: "Из маленьких радостей",
  series: [
    { src: "./media/moon.webp", alt: "Луна над горами", caption: "Долгий вечер", doodle: "✧" },
    { src: "./media/coffee.webp", alt: "Две чашки на столе", caption: "Кофе на двоих", doodle: "♡" },
    { src: "./media/flowers.webp", alt: "Цветы в сумерках", caption: "Просто так", doodle: "✦" },
  ],

  playlistTitle: "Наш плейлист",
  playlistCaption: "Песни, которые хочется слушать вместе.",
  playlistMissing: "Ссылка на наш плейлист появится здесь.",
  playlist: {
    url: "", // Вставь полную ссылку, скопированную в Яндекс Музыке
    cover: "./media/playlist.webp",
  },
  closing: "Люблю тебя, Полина.",
};
