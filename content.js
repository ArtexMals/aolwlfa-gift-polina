// Тексты и материалы открытки. Файлы положи в media/ и укажи пути вида "./media/имя.jpg".
window.cardContent = {
  code: "18 12",
  toInside: "Для любимой Полюшки",
  anniversaryInside: "Два месяца с тобой",
  greeting: "С нашим днём",
  dedication: "Люблю тебя так же сильно, как и в день первый",

  videoTitle: "Наши два месяца",
  videoCaption: "Поля, здесь немного нашего счастья — чтобы прожить его ещё раз.",
  video: {
    src: "./media/our-video.mp4",
    poster: "./media/our-video-poster.jpg",
    missing: "Здесь будет наше видео",
    missingOnPlay: "Наше видео ещё в монтаже.",
    error: "Видео не открылось. Попробуй ещё раз.",
  },

  memoriesTitle: "То, что хочется помнить",
  collage: [
    { src: "./media/photos/photo-01.webp", alt: "Поцелуй в отражении" },
    { src: "./media/photos/photo-04.webp", alt: "Улыбаемся в камеру" },
    { src: "./media/photos/photo-08.webp", alt: "Селфи плечом к плечу" },
    { src: "./media/photos/photo-06.webp", alt: "Селфи в тёплом свете" },
  ],
  letterTitle: "Для Полюшки",
  letterParagraphs: [
    "Киса, с тобой даже тишина становится уютной.",
    "Здесь будет моё письмо тебе.",
  ],
  seriesTitle: "Из маленьких радостей",
  series: [
    { src: "./media/photos/photo-03.webp", alt: "Вместе смешно щуримся", caption: "Синхронно", doodle: "✧" },
    { src: "./media/photos/photo-02.webp", alt: "Обнимаемся перед круглым зеркалом", caption: "В отражении", doodle: "♡" },
    { src: "./media/photos/photo-07.webp", alt: "Селфи снизу, жест победы и улыбка", caption: "Поймали момент", doodle: "✦" },
    { src: "./media/photos/photo-05.webp", alt: "Дурачимся перед зеркалом", caption: "Дурачимся" },
    { src: "./media/photos/photo-09.webp", alt: "Поля смеётся на совместном селфи", caption: "Этот смех" },
    { src: "./media/photos/photo-10.webp", alt: "Портрет Поли в полумраке", caption: "Тихий вечер" },
  ],

  playlistTitle: "Любимая моя, я рядом",
  playlistDescription: "Я собрал песни, в которых слышу то, что чувствую к тебе.",
  playlistMissing: "Ссылка на наш плейлист появится здесь.",
  playlist: {
    url: "https://music.yandex.ru/playlists/b6236bfb-32fa-0513-af0c-b25ec4afa291",
    cover: "./media/playlist.webp",
  },
  closing: "Дорожу тобой, замечательная моя.",
};
