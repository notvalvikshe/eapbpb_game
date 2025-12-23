import type { Step } from "./types";
import it3img from "./assets/it3.png";
import show1img from "./assets/show-1.png";
import show2img from "./assets/show-2.png";
import ny1img from "./assets/ny-1.png";
import ny2img from "./assets/ny-2.png";
import ny3img from "./assets/ny-3.jpeg";
import ny4img from "./assets/ny-4.png";
import ny32img from "./assets/ny-3-2.png";

import poster1 from "./assets/1.png";
import poster2 from "./assets/2.png";
import poster3 from "./assets/3.png";
import poster4 from "./assets/4.png";
import poster5 from "./assets/5.png";
import poster6 from "./assets/6.png";
import poster7 from "./assets/7.png";
import poster8 from "./assets/8.png";
import poster9 from "./assets/9.png";
import poster10 from "./assets/10.png";
import poster11 from "./assets/11.png";

import ex1img from "./assets/ex-1.webp";

export const STEPS: Step[] = [
  {
    id: "ex-1",
    question:
      "Учителя объединяются со школьниками что бы победить бывшего узника конц лагеря",
    dificulty: "easy",
    answer: { title: "Люди Икс", img: poster1 },
    tips: [
      { type: "text", title: "Киновселенная", cost: 1, content: "Marvel" },
      {
        type: "image",
        title: "Фото школы",
        cost: 2,
        content: ex1img,
      },
    ],
  },
  {
    id: "it-1",
    question:
      "Айтишники пускается во все тяжкие: заводит опасные знакомства в клубе, принимает непонятные таблетки и прыгает с крыши  ",
    dificulty: "easy",
    answer: { title: "Матрица", img: poster2 },
    tips: [
      { type: "text", title: "Год выхода", cost: 1, content: "1999" },
      {
        type: "text",
        title: "Цитата",
        cost: 1,
        content: "Я даже воздухом не дышу",
      },
    ],
  },
  {
    id: "it-2",
    question:
      "Молодой хаккер проходит путь от взлома банкоматов до уничтожения передовых наработок крупной корпорации",
    dificulty: "medium",
    answer: { title: "Терминатор - 2", img: poster3 },
    tips: [
      {
        type: "text",
        title: "Fun fact",
        cost: 2,
        content:
          "Готовясь к сьемкам, актер играющий главного злодея пришел в настолько хорошую форму что в первом дубле случайно догнал уезжающего на мопеде ГГ пешком",
      },
      {
        type: "text",
        title: "Название корпорации",
        cost: 3,
        content: "Cyberdyne Systems",
      },
    ],
  },
  {
    id: "it-3",
    question:
      "Вайбкодер не пишет ни одной строчки без ии, но на выходе все равно получается уникальный продукт, который не может повторить целая команда профи",
    dificulty: "medium",
    answer: { title: "Железный человек", img: poster4 },
    tips: [
      {
        type: "text",
        title: "Цитата",
        cost: 2,
        content: "Это крутомобиль, отстоймобиль сзади",
      },
      {
        type: "image",
        title: "Кадр из фильма",
        cost: 3,
        content: it3img,
      },
    ],
  },

  {
    id: "show-1",
    question:
      "Каждый раз когда у девочки идет кровь ее друзья-ботаны попадают в беду",
    dificulty: "easy",
    answer: { title: "Очень странные дела", img: poster5 },
    tips: [
      {
        type: "text",
        title: "Сколько сезонов в сериале",
        cost: 1,
        content: "5",
      },
      {
        type: "image",
        title: "Кадр из фильма",
        cost: 2,
        content: show1img,
      },
    ],
  },
  {
    id: "show-2",
    question:
      "ГГ увольняется с работы, подбивает друзей на такой же шаг ради мечты. В финале они вместе уничтожают плод своих усилий ради спасения человечества",
    dificulty: "medium",
    answer: { title: "Кремниевая долина", img: poster6 },
    tips: [
      {
        type: "text",
        title: "Подсказка",
        cost: 1,
        content: "Название совпадает с местом действия",
      },
      {
        type: "image",
        title: "Кадр из фильма",
        cost: 2,
        content: show2img,
      },
    ],
  },
  {
    id: "show-3",
    question:
      "Русский мужчина работает в Германии и всеми силами старается скрыть свое происхождение",
    dificulty: "hard",
    answer: { title: "17 мгновений весны", img: poster7 },
    tips: [
      {
        type: "text",
        title: "Цитата",
        cost: 2,
        content:
          "Он спал глубоко и спокойно, но ровно через 20 минут он проснётся. Это тоже одна из привычек, выработанная годами.",
      },
      {
        type: "text",
        title: "Fun fact",
        cost: 2,
        content:
          "ГГ является одним из самых популярных героев анекдотов в России",
      },
    ],
  },

  {
    id: "ny-1",
    question:
      "Семья нечаянно устанавливает в своем доме самую эффективную охранную систему",
    dificulty: "easy",
    answer: { title: "Один дома", img: poster8 },
    tips: [
      {
        type: "text",
        title: "Fun fact",
        cost: 1,
        content:
          "Одного из родственников ГГ сыграл его родной брат, который не только доставлял ему неудобства по сюжету, но и стал более успешным актером в будущем",
      },
      {
        type: "image",
        title: "Елка",
        cost: 2,
        content: ny1img,
      },
    ],
  },
  {
    id: "ny-2",
    question:
      "Главный герой заявляется на новогодний банкет в офисе жены и разносит его в щепки",
    dificulty: "medium",
    answer: { title: "Крепкий орешек", img: poster9 },
    tips: [
      {
        type: "text",
        title: "Цитата",
        cost: 3,
        content: "Yippee Ki-Yay!",
      },
      {
        type: "image",
        title: "Елка",
        cost: 2,
        content: ny2img,
      },
    ],
  },
  {
    id: "ny-3",
    question:
      "Неудавщийся жених дрифтит на улицах Питера пока его невеста знакомит нового возлюбленного с семьей и друзьями",
    dificulty: "hard",
    answer: { title: "Ирония судьбы", img: poster10 },
    tips: [
      {
        type: "image",
        title: "Кадр с дрифтом",
        cost: 3,
        content: ny32img,
      },
      {
        type: "image",
        title: "Елка",
        cost: 3,
        content: ny3img,
      },
    ],
  },
  {
    id: "ny-1",
    question:
      "Выпускник школы безуспешно пытается забрать из нее дорогие ему вещи",
    dificulty: "medium",
    answer: { title: "Гарри Поттер", img: poster11 },
    tips: [
      {
        type: "text",
        title: "Fun fact",
        cost: 2,
        content:
          "Это зарубежный фильм и в нем празнуют Рождество, что странно учитывая что главные герои не посчитали бы Иисуса каким-то особенным после его чудес",
      },
      {
        type: "image",
        title: "Елка",
        cost: 2,
        content: ny4img,
      },
    ],
  },
];
