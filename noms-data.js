'use strict';
/* =====================================================
   ЕДИНЫЙ ФАЙЛ АРХИВА SABL. Правь только его.
   year — год; done — прошла ли церемония (true = есть победители).
   main / dop — массивы номинаций года.
   Номинация: { title, winner?, img?, logo?, frame? }
     winner — ФИО/название победителя (учитывается только при done:true). Нет → NONE.
     img    — фото победителя (путь). Нет → NONE.png.
     logo   — герб (путь). Нет → берётся из SABL_NOM_PICS по title, иначе общий логотип.
     frame:false — убрать рамку у фото (как у Событие/Фейл года).
   ДОБАВИТЬ ГОД = добавить объект в SABL_YEARS. HTML не трогаем.
   ===================================================== */
const SABL_NONE = 'вспомогательные_объекты/NONE.png';
const SABL_LOGO_DEFAULT = 'вспомогательные_объекты/Logo_sabl_2026_2027.png';
const SABL_NOM_PICS = {
  'sabl king': 'nom_pic_2027/sabl-king.png',
  'sabl queen': 'nom_pic_2027/sabl-queen.png',
  'человек-мем года': 'nom_pic_2027/sabl-mem.png',
  'учителя года': 'nom_pic_2027/sabl-teachers.png',
  'учитель года': 'nom_pic_2027/sabl-teachers.png',
  'лучший завозёр': 'nom_pic_2027/sabl-zavoz.png',
  'лучший завозер': 'nom_pic_2027/sabl-zavoz.png',
  'прайм года': 'nom_pic_2027/sabl-praim.png',
  'воздухан года': 'nom_pic_2027/sabl-vozdyx.png',
  'событие года': 'nom_pic_2027/sabl-sobutia.png',
  'харизма года': 'nom_pic_2027/sabl-xarizma.png',
  'стиль года': 'nom_pic_2027/sabl-style.png',
  'пара года': 'nom_pic_2027/sabl-para-goda.png',
  'партия года': 'nom_pic_2027/sabl-partia-goda.png',
};

const SABL_YEARS = [
  {
    year: 2027, done: false,
    main: [
      { title: 'SABL KING' },
      { title: 'SABL QUEEN' },
      { title: 'Человек-мем года' },
      { title: 'Учителя года' },
      { title: 'Лучший завозёр' },
      { title: 'Прайм года' },
    ],
    dop: [
      { title: 'Воздухан года' },
      { title: 'Событие года' },
      { title: 'Харизма года' },
      { title: 'Пара года' },
      { title: 'ПАРТИЯ ГОДА' },
      { title: 'Стиль года' },
    ],
  },
  {
    year: 2026, done: true,
    main: [
      { title: 'SABL KING', winner: 'Иван Копылов', img: 'основные_номинации_2026/ivan_kop.png' },
      { title: 'SABL QUEEN', winner: 'Алексей Ахмадулин', img: 'основные_номинации_2026/axmadulin_alex.png' },
      { title: 'Человек-мем года', winner: 'Антон Плаксин', img: 'основные_номинации_2026/anton_plaxin.png' },
      { title: 'Учитель года', winner: 'Самородов Максим Андреевич', img: 'основные_номинации_2026/camorodov_maksim.jpg' },
      { title: 'Bomboclat года', winner: 'Егор Скрипчак', img: 'основные_номинации_2026/egor_chak.png' },
      { title: 'Лучший завозёр', winner: 'Артём Корниенко', img: 'основные_номинации_2026/artem_kopneenko.png' },
      { title: 'Прайм года', winner: 'Иван Копылов', img: 'основные_номинации_2026/ivan_kop.png' },
    ],
    dop: [
      { title: 'Событие года', winner: 'Стена в чём-то перед НВЛ', img: 'дополнительные_номинации_2026/sobutia_goda.png', frame: false },
      { title: 'Фейл года', winner: 'Перенос НВЛ на 2 месяца', img: 'дополнительные_номинации_2026/feil_goda.png', frame: false },
      { title: 'Гений года', winner: 'Максим Толмачёв', img: 'дополнительные_номинации_2026/maksim_tolmochov.png' },
      { title: 'Человек-сюрприз года', winner: 'Пак Анатолий', img: 'дополнительные_номинации_2026/pak_anotolia.png' },
      { title: 'Стиль года', winner: 'Олег Бондаренко', img: 'дополнительные_номинации_2026/oleg_bondarenko.png' },
      { title: 'Харизма года', winner: 'Илья Перов', img: 'дополнительные_номинации_2026/ilay_perov.png' },
    ],
  },
  {
    year: 2025, done: true,
    main: [
      { title: 'SABL KING', winner: 'Егор Насолдин Потрошитель2000', img: 'основные_номинации_2025/king.jpg' },
      { title: 'SABL QUEEN', winner: 'Алексей Ахмадулин', img: 'основные_номинации_2025/queen.jpeg' },
      { title: 'Человек-мем года', winner: 'ЛенскийZe', img: 'основные_номинации_2025/mem.jpeg' },
      { title: 'Bomboclat года', winner: 'Чак', img: 'основные_номинации_2025/bomboclat.jpeg' },
      { title: 'Лучший завозёр', winner: 'Иван Седов', img: 'основные_номинации_2025/zavozer.png' },
      { title: 'Прайм года', winner: 'Егор Насолдин Потрошитель2000', img: 'основные_номинации_2025/praim.jpg' },
    ],
    dop: [
      { title: 'Учитель года', winner: 'Андрей Анатольевич Крылов', img: 'дополнительные_номинации_2025/teacher.jpg' },
      { title: 'Лучший майнкрафтер года', winner: 'Егор Насолдин Потрошитель2000', img: 'дополнительные_номинации_2025/minecraft.jpg' },
      { title: 'Фейл года', winner: 'Сочинение Антона Плаксинав', img: 'дополнительные_номинации_2025/feil.png' },
      { title: 'Событие года', winner: 'Арсений на заключительном этапе ВСОШ', img: 'дополнительные_номинации_2025/event.jpg' },
      { title: 'Пара года', winner: 'Арсений + Вика', img: 'дополнительные_номинации_2025/ParaGoda.jpg' },
    ],
  },
];