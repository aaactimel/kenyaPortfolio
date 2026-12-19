
// Находим HTML-шаблон с id="card".
// <template> хранит HTML-разметку, которая сама по себе не отображается.
// Позже мы будем копировать её для каждого видео.
const template = document.querySelector("#card");


// Объявляем функцию воспроизведения видео.
// button — кнопка с обложкой, на которую нажал пользователь.
// video — объект с информацией о конкретном видео из videos.js.
function playVideo(button, video) {

  // createElement() создаёт новый HTML-элемент указанного типа.
  // iframe позволяет встроить другую веб-страницу в нашу.
  // Пока что элемент существует только в памяти.
  const player = document.createElement("iframe");

  // Задаём атрибут title нашего iframe.
  // video.title — обращаемся к свойству title объекта video.
  // Это также помогает программам экранного чтения.
  player.title = video.title;

  // Указываем, какие возможности разрешены встроенному плееру.
  // autoplay — автоматическое воспроизведение.
  // encrypted-media — воспроизведение защищённого контента.
  // picture-in-picture — режим «картинка в картинке».
  // fullscreen — полноэкранный режим.
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";

  // Определяем, какую информацию об адресе нашей страницы передавать.
  // При обращении к другому HTTPS-сайту передаётся только источник
  // (протокол, домен и порт), без полного пути страницы.
  player.referrerPolicy = "strict-origin-when-cross-origin";

  // src — адрес страницы, которую загрузит iframe.
  // Оператор + объединяет строки.
  // video.id — уникальный идентификатор ролика на YouTube.
  // ?autoplay=1 — параметр, запрашивающий автоматический запуск видео.
  // youtube-nocookie.com — домен YouTube с расширенной конфиденциальностью.
  player.src = "https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=1";

  // replaceWith() заменяет один HTML-элемент другим.
  // Убираем кнопку вместе с обложкой и ставим на её место плеер.
  button.replaceWith(player);

  // Переводим фокус на плеер.
  // Это нужно в том числе для управления с клавиатуры.
  player.focus();

} // Конец функции playVideo.


// Объявляем функцию создания одной карточки видео.
// В качестве аргумента она принимает объект video.
function createCard(video) {

  // template.content — содержимое HTML-шаблона.
  // firstElementChild — первый HTML-элемент внутри шаблона.
  // cloneNode() — создаёт независимую копию элемента.
  // true — копируем также все вложенные элементы.
  // false — скопировали бы только сам внешний элемент.
  const card = template.content.firstElementChild.cloneNode(true);

  // Ищем первую кнопку <button> ВНУТРИ созданной карточки.
  // Используем card вместо document, чтобы не искать по всей странице.
  const button = card.querySelector("button");

  // Находим изображение <img>, которое будет обложкой видео.
  const cover = card.querySelector("img");

  // Находим параграф <p>, предназначенный для описания видео.
  const description = card.querySelector("p");
  const selfcreated = card.querySelector("p.selfcreated");


  // Находим заголовок <h3> внутри карточки.
  // textContent позволяет читать или изменять текст элемента.
  // Присваиваем ему название видео из videos.js.
  // HTML-теги внутри названия будут отображаться как обычный текст.
  card.querySelector("h3").textContent = video.title;

  // if — условие. Код внутри выполнится, если значение истинное.
  // Если description отсутствует (undefined) или содержит пустую
  // строку (""), условие не выполнится.
  if (video.description) {

    // Записываем описание видео в найденный ранее параграф.
    description.textContent = video.description;

  } else { // Если условие не выполнилось, выполняем этот блок.

    // remove() полностью удаляет элемент из карточки.
    // Благодаря этому пустой параграф не будет занимать место.
    description.remove();

  } // Конец условия.
  
  if (video.selfcreated) {
    selfcreated.innerHTML = 'Создано для ' + '<a class="customa" href=" ' + video.channel + ' ">' + video.selfcreated + '</a>';
  } else {
    selfcreated.remove();
  } 


  // Создаём базовую часть ссылки на обложку YouTube.
  // Например: https://i.ytimg.com/vi/dQw4w9WgXcQ
  // В конце ссылки позже добавим название файла изображения.
  const base = "https://i.ytimg.com/vi/" + video.id;

  // addEventListener() подписывается на определённое событие.
  // "error" — событие ошибки загрузки изображения.
  // () => {} — стрелочная функция без аргументов.
  // Она выполнится только тогда, когда произойдёт ошибка.
  cover.addEventListener("error", () => {

    // Если большая обложка не загрузилась, запрашиваем запасную.
    // hqdefault.jpg — обложка стандартного размера 480×360.
    cover.src = base + "/hqdefault.jpg";

  }, { once: true }); // once: true — обработчик сработает только один раз.
                      // Если запасная обложка тоже не загрузится,
                      // бесконечных повторных попыток не будет.

  // Запрашиваем обложку максимального разрешения.
  // Обычно это изображение размером 1280×720.
  // Обработчик ошибки мы специально создали ДО начала загрузки.
  cover.src = base + "/maxresdefault.jpg";

  // setAttribute() устанавливает HTML-атрибут элемента.
  // Первый аргумент — название атрибута.
  // Второй аргумент — его значение.
  // aria-label задаёт доступное название кнопки для экранных дикторов.
  button.setAttribute("aria-label", "Смотреть " + video.title);

  // Подписываемся на событие нажатия кнопки.
  // "click" — событие клика.
  // () => playVideo(...) — функция, которая вызовет playVideo при клике.
  // Передаём ей конкретную кнопку и соответствующее видео.
  button.addEventListener("click", () => playVideo(button, video));

  // append() добавляет элемент в конец другого элемента.
  // Помещаем готовую карточку внутрь контейнера #gallery.
  // Именно здесь карточка появляется на HTML-странице.
  // Находим раздел по категории видео
  const gallery = document.getElementById(video.category);

  // Добавляем карточку в соответствующий раздел
  gallery.append(card);

} // Конец функции createCard.


// Находим HTML-элемент с id="count", в котором отображается счётчик.
//
// videos.length — количество элементов массива videos.
// String() — преобразует число в строку.
// padStart(2, "0") — дополняет строку нулями слева до длины 2.
//
// Примеры:
// 3   → "03"
// 9   → "09"
// 15  → "15"
// 120 → "120"


// forEach() перебирает каждый элемент массива.
// Для каждого объекта из массива videos вызывается функция createCard.
// Скобки после createCard не ставим, потому что передаём саму функцию,
// а её вызовом с нужными аргументами занимается forEach.
videos.forEach(createCard);

document.querySelectorAll(".gallery").forEach(gallery => {

  // Получаем предыдущий HTML-элемент — наш h2
  const heading = gallery.previousElementSibling;

  // Находим счётчик внутри заголовка
  const count = heading.querySelector(".count");

  // Считаем количество карточек внутри раздела
  count.textContent = String(gallery.children.length).padStart(2, "0");

});

// querySelectorAll() находит ВСЕ элементы по CSS-селектору.
// .fade — все элементы, имеющие класс fade.
// forEach() перебирает найденные элементы.
//
// element — текущий HTML-элемент.
// index — его порядковый номер, начиная с нуля.
document.querySelectorAll(".fade").forEach((element, index) => {

  // element.style — позволяет изменять CSS-свойства через JavaScript.
  // animationDelay — аналог CSS-свойства animation-delay.
  //
  // index * 90 — умножаем порядковый номер элемента на 90.
  // Math.min() — выбирает наименьшее из переданных чисел.
  // Таким образом ограничиваем максимальную задержку до 720 мс.
  // + "ms" — добавляем единицу измерения для CSS.
  //
  // Первый элемент   → 0ms
  // Второй элемент   → 90ms
  // Третий элемент   → 180ms
  // Четвёртый        → 270ms
  // Девятый          → 720ms
  // Десятый          → 720ms
  //
  // Благодаря этому элементы появляются последовательно.
  element.style.animationDelay = Math.min(index * 90, 720) + "ms";

}); // Конец перебора элементов.