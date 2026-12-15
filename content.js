// Тексты и материалы открытки. Файлы положи в media/ и укажи пути вида "./media/имя.jpg".
window.cardContent = {
  code: "18",
  to: "Для Полинки",
  toInside: "Для любимой Полюшки",
  anniversaryInside: "Два месяца с тобой",
  anniversary: "Два месяца вместе",
  greeting: "С нашим днём",
  dedication: "Люблю тебя так же сильно, как и в день первый",

  videoTitle: "Наши два месяца",
  videoCaption: "Поля, здесь немного нашего счастья — чтобы прожить его ещё раз.",
  video: {
    src: "", // Например "./media/our-video.mp4"
    poster: "./media/poster.webp",
    missing: "Здесь будет наше видео",
    missingOnPlay: "Наше видео ещё в монтаже.",
    error: "Видео не открылось. Попробуй ещё раз.",
  },

  memoriesTitle: "То, что хочется помнить",
  collage: [
    { src: "./media/sky.webp", alt: "Сумерки над тихой водой" },
    { src: "./media/flowers.webp", alt: "Вечерние полевые цветы" },
    { src: "./media/window.webp", alt: "Тёплый свет за дождливым окном" },
    { src: "./media/coffee.webp", alt: "Две чашки на столе" },
  ],
  letterTitle: "Для Полюшки",
  letterParagraphs: [
    "Киса, с тобой даже тишина становится уютной.",
    "Здесь будет моё письмо тебе.",
  ],
  seriesTitle: "Из маленьких радостей",
  series: [
    { src: "./media/moon.webp", alt: "Луна над горами", caption: "Долгий вечер", doodle: "✧" },
    { src: "./media/coffee.webp", alt: "Две чашки на столе", caption: "Кофе на двоих", doodle: "♡" },
    { src: "./media/flowers.webp", alt: "Цветы в сумерках", caption: "Просто так", doodle: "✦" },
    { src: "./media/window.webp", alt: "Окно в тёплом свете", caption: "Когда за окном дождь" },
    { src: "./media/sky.webp", alt: "Закат над водой", caption: "До самого заката" },
    { src: "./media/poster.webp", alt: "Вечернее море", caption: "Ещё один вечер" },
  ],

  playlistTitle: "Любимая моя, я рядом",
  playlistMissing: "Ссылка на наш плейлист появится здесь.",
  playlist: {
    url: "https://music.yandex.ru/playlists/b6236bfb-32fa-0513-af0c-b25ec4afa291",
    cover: "./media/playlist.webp",
  },
  closing: "Люблю тебя, замечательная моя",
};
