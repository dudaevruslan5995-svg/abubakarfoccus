const slides = [
  {
    theme: "black",
    section: "Модуль 1",
    html: `
      <div class="slide-grid">
        <div>
          <span class="eyebrow">Презентация к уроку</span>
          <h1>Фундамент<br />контента</h1>
          <p class="lead accent-lead">Что показывать, кому говорить и к какому действию вести</p>
        </div>
        <div class="word-stack">
          <span>Личность</span>
          <span>Экспертность</span>
          <span>Аудитория</span>
          <span>Цель</span>
        </div>
      </div>`,
  },
  {
    theme: "cream",
    section: "Урок 1",
    html: `
      <div class="slide-grid">
        <div>
          <span class="eyebrow">Смысл урока</span>
          <h2>Фундамент задаёт логику контента</h2>
          <p class="lead">До съёмки автор понимает тему, зрителя и нужный следующий шаг. Это сокращает лишние идеи и делает публикации последовательными.</p>
        </div>
        <div class="item-list">
          <div class="item"><span class="item-number">01</span><div><h3>Что?</h3><p>Какую мысль или историю показываем</p></div></div>
          <div class="item"><span class="item-number">02</span><div><h3>Кому?</h3><p>Какому человеку это должно помочь</p></div></div>
          <div class="item"><span class="item-number">03</span><div><h3>Зачем?</h3><p>Какое действие ждём после просмотра</p></div></div>
        </div>
      </div>`,
  },
  {
    theme: "espresso",
    section: "Структура",
    html: `
      <div class="slide-grid single">
        <div><span class="eyebrow">Структура</span><h2>Четыре опоры</h2></div>
        <div class="slide-grid equal">
          <div class="item-list">
            <div class="item"><span class="item-number">01</span><div><h3>Личность</h3><p>Почему вас запомнят</p></div></div>
            <div class="item"><span class="item-number">03</span><div><h3>Аудитория</h3><p>Кому помогает контент</p></div></div>
          </div>
          <div class="item-list">
            <div class="item"><span class="item-number">02</span><div><h3>Экспертность</h3><p>Почему вам можно доверять</p></div></div>
            <div class="item"><span class="item-number">04</span><div><h3>Цель</h3><p>Куда ведёт публикация</p></div></div>
          </div>
        </div>
      </div>`,
  },
  {
    theme: "black",
    section: "Опора 01",
    html: `
      <div class="slide-grid">
        <div>
          <span class="eyebrow">Личность</span>
          <h2>Аудитория запоминает ваш способ смотреть на мир</h2>
          <p class="lead accent-lead">Личность проявляется в историях, выборе тем, интонации и отношении к работе.</p>
        </div>
        <div class="detail-list">
          <div class="detail"><strong>История</strong><p>Как вы пришли к своему делу</p></div>
          <div class="detail"><strong>Ценности</strong><p>Что влияет на ваши решения</p></div>
          <div class="detail"><strong>Мнение</strong><p>Как вы оцениваете события и работу</p></div>
          <div class="detail"><strong>Жизнь</strong><p>Что показывает вас за пределами профессии</p></div>
        </div>
      </div>`,
  },
  {
    theme: "cream",
    section: "Аудит",
    html: `
      <div class="slide-grid single">
        <div><span class="eyebrow">Вопросы к себе</span><h2>Три группы идей</h2><p class="lead">Ответы станут основой для личных и экспертных Reels.</p></div>
        <div class="question-columns">
          <div class="question-column"><h3>Экспертные</h3><p>01&nbsp; Что я умею лучше начинающего?</p><p>02&nbsp; Какую ошибку часто вижу?</p><p>03&nbsp; Как я принимаю решение?</p></div>
          <div class="question-column"><h3>Личные</h3><p>01&nbsp; Какой опыт меня изменил?</p><p>02&nbsp; Какие принципы я защищаю?</p><p>03&nbsp; В чём моя позиция?</p></div>
          <div class="question-column"><h3>Жизненные</h3><p>01&nbsp; Что происходит между проектами?</p><p>02&nbsp; Какие моменты показывают мой характер?</p><p>03&nbsp; Что из обычного дня даёт историю?</p></div>
        </div>
      </div>`,
  },
  {
    theme: "espresso",
    section: "Опора 02",
    html: `
      <div class="slide-grid">
        <div>
          <span class="eyebrow">Экспертность</span>
          <h2>Экспертность видна в решениях</h2>
          <p class="lead accent-lead">Зритель доверяет, когда видит ход мысли. Показывайте, как вы анализируете задачу и оцениваете результат.</p>
          <div class="detail-list" style="margin-top: 34px">
            <div class="detail"><strong>Объяснение</strong><p>Почему вы делаете именно так</p></div>
            <div class="detail"><strong>Процесс</strong><p>Что происходит внутри работы</p></div>
            <div class="detail"><strong>Разбор</strong><p>Что можно улучшить и почему</p></div>
          </div>
        </div>
        <a class="video-example" href="https://www.instagram.com/abubakarsakaev/" target="_blank" rel="noreferrer"><span>Смотреть</span><span><strong>Видео пример</strong><small>@abubakarsakaev</small></span></a>
      </div>`,
  },
  {
    theme: "graphite",
    section: "Опора 03",
    html: `
      <div class="slide-grid single">
        <div><span class="eyebrow">Аудитория</span><h2>Контент обращается к конкретному человеку</h2><p class="lead accent-lead">Точное понимание аудитории помогает выбрать язык, пример и уровень объяснения.</p></div>
        <div class="slide-grid equal">
          <div class="item-list"><div class="item"><span class="item-number">01</span><div><h3>Кто это?</h3><p>Сфера, уровень опыта, текущая ситуация</p></div></div><div class="item"><span class="item-number">03</span><div><h3>Чего он хочет?</h3><p>Конкретный результат, который можно увидеть</p></div></div></div>
          <div class="item-list"><div class="item"><span class="item-number">02</span><div><h3>Где он застрял?</h3><p>Ошибка, страх, нехватка навыка или плана</p></div></div><div class="item"><span class="item-number">04</span><div><h3>Как он говорит?</h3><p>Слова и вопросы, которые он использует сам</p></div></div></div>
        </div>
      </div>`,
  },
  {
    theme: "cream",
    section: "Опора 04",
    html: `
      <div class="slide-grid">
        <div><span class="eyebrow">Цель</span><h2>Каждая публикация выполняет одну задачу</h2><p class="lead">Цель определяет начало ролика, объём объяснения и призыв. Один материал может привести к одному понятному шагу.</p></div>
        <div class="item-list">
          <div class="item"><span class="item-number">01</span><div><h3>Остановить</h3><p>Первые секунды и понятный заголовок</p></div></div>
          <div class="item"><span class="item-number">02</span><div><h3>Объяснить</h3><p>Одна мысль, которую легко повторить</p></div></div>
          <div class="item"><span class="item-number">03</span><div><h3>Укрепить доверие</h3><p>Пример, процесс, разбор или кейс</p></div></div>
          <div class="item"><span class="item-number">04</span><div><h3>Получить действие</h3><p>Сохранение, подписка, сообщение или заявка</p></div></div>
        </div>
      </div>`,
  },
  {
    theme: "black",
    section: "Баланс",
    html: `
      <div class="slide-grid single">
        <div><span class="eyebrow">Три направления</span><h2>Контент отвечает на три вопроса</h2></div>
        <div class="slide-grid three">
          <div class="direction"><span>Личный</span><h3>Кто вы?</h3><p>Истории, ценности, мнение и жизнь</p></div>
          <div class="direction"><span>Полезный</span><h3>Почему вам доверять?</h3><p>Объяснения, разборы, процесс и кейсы</p></div>
          <div class="direction"><span>Продающий</span><h3>Что вы предлагаете?</h3><p>Продукт, результат и понятный следующий шаг</p></div>
        </div>
      </div>`,
  },
  {
    theme: "brown",
    section: "Направление 01",
    html: `
      <div class="slide-grid">
        <div><span class="eyebrow">Личный контент</span><h2>Зритель понимает, какой вы человек</h2><p class="lead accent-lead">Личный формат связывает вашу работу с опытом, выборами и жизнью.</p><div class="detail-list" style="margin-top:34px"><div class="detail"><strong>История</strong><p>Переломный момент или вывод</p></div><div class="detail"><strong>Позиция</strong><p>Мнение о теме или событии</p></div><div class="detail"><strong>За кадром</strong><p>Дорога, подготовка и общение</p></div><div class="detail"><strong>Жизнь</strong><p>Деталь дня, которая раскрывает характер</p></div></div></div>
        <a class="video-example" href="https://www.instagram.com/dudaev.junior/" target="_blank" rel="noreferrer"><span>Смотреть</span><span><strong>Видео пример</strong><small>@dudaev.junior</small></span></a>
      </div>`,
  },
  {
    theme: "graphite",
    section: "Направление 02",
    html: `
      <div class="slide-grid">
        <div><span class="eyebrow">Полезный контент</span><h2>Зритель видит, как вы мыслите</h2><p class="lead accent-lead">Польза работает сильнее, когда связана с реальной задачей, примером и выводом.</p><div class="detail-list" style="margin-top:34px"><div class="detail"><strong>Разбор</strong><p>Одна ошибка и одно улучшение</p></div><div class="detail"><strong>Инструкция</strong><p>Конкретная последовательность действий</p></div><div class="detail"><strong>Кейс</strong><p>Задача, решение и изменение</p></div><div class="detail"><strong>Миф</strong><p>Распространённая мысль и ваш аргумент</p></div></div></div>
        <a class="video-example" href="https://www.instagram.com/abubakarsakaev/" target="_blank" rel="noreferrer"><span>Смотреть</span><span><strong>Видео пример</strong><small>@abubakarsakaev</small></span></a>
      </div>`,
  },
  {
    theme: "espresso",
    section: "Направление 03",
    html: `
      <div class="slide-grid">
        <div><span class="eyebrow">Продающий контент</span><h2>Зритель понимает, как вы можете помочь</h2><p class="lead accent-lead">Продающий ролик связывает проблему зрителя с вашим продуктом и объясняет следующий шаг.</p><div class="detail-list" style="margin-top:34px"><div class="detail"><strong>Ситуация</strong><p>Что уже происходит у зрителя</p></div><div class="detail"><strong>Решение</strong><p>Как работает ваш продукт или услуга</p></div><div class="detail"><strong>Доказательство</strong><p>Кейс, фрагмент процесса или результат</p></div><div class="detail"><strong>Действие</strong><p>Что нужно сделать после просмотра</p></div></div></div>
        <a class="video-example" href="https://www.instagram.com/ismailov_amkhad/" target="_blank" rel="noreferrer"><span>Смотреть</span><span><strong>Продающий формат</strong><small>@ismailov_amkhad</small></span></a>
      </div>`,
  },
  {
    theme: "cream",
    section: "Примеры",
    html: `
      <div class="slide-grid single">
        <div><span class="eyebrow">Один фундамент</span><h2>Личный блог и бизнес</h2><p class="lead">В обоих случаях зрителю нужны лицо, компетентность, точный адресат и цель.</p></div>
        <div class="slide-grid equal">
          <div class="comparison"><span class="comparison-label">Личный блог</span><h3>Автор</h3><p>Путь, мнение и рабочая жизнь</p><h3>Тема</h3><p>Съёмка, монтаж, идеи и разборы</p></div>
          <div class="comparison"><span class="comparison-label">Бизнес аккаунт</span><h3>Люди</h3><p>Основатель, сотрудник или клиент</p><h3>Процесс</h3><p>Как команда создаёт и проверяет результат</p></div>
        </div>
      </div>`,
  },
  {
    theme: "black",
    section: "Проверка",
    html: `
      <div class="slide-grid single">
        <div><span class="eyebrow">Перед публикацией</span><h2>Четыре вопроса</h2></div>
        <div class="slide-grid equal">
          <div class="item-list"><div class="item"><span class="item-number">01</span><div><h3>Что я показываю?</h3><p>Одна точная мысль или история</p></div></div><div class="item"><span class="item-number">03</span><div><h3>Зачем я публикую?</h3><p>Понятная задача материала</p></div></div></div>
          <div class="item-list"><div class="item"><span class="item-number">02</span><div><h3>Для кого это?</h3><p>Конкретный зритель и его ситуация</p></div></div><div class="item"><span class="item-number">04</span><div><h3>Какой шаг дальше?</h3><p>Одно действие после просмотра</p></div></div></div>
        </div>
      </div>`,
  },
  {
    theme: "espresso",
    section: "Практика",
    html: `
      <div class="slide-grid single">
        <div><span class="eyebrow">Результат урока</span><h2>Одна страница с вашим фундаментом</h2><p class="lead accent-lead">Заполните пять пунктов. Они станут основой для идей и сценариев в следующих уроках.</p></div>
        <div class="practice-list">
          <div class="practice-item"><span>01</span><span>Одно предложение: кто я</span></div>
          <div class="practice-item"><span>04</span><span>Одна главная цель контента</span></div>
          <div class="practice-item"><span>02</span><span>Три темы, в которых я силён</span></div>
          <div class="practice-item"><span>05</span><span>Три идеи: личная, полезная и продающая</span></div>
          <div class="practice-item"><span>03</span><span>Один конкретный зритель</span></div>
        </div>
      </div>`,
  },
];

const lesson = document.querySelector("#lesson");
const stage = document.querySelector("#stage");
const progressBar = document.querySelector("#progress-bar");
const lessonSection = document.querySelector("#lesson-section");
const currentNumber = document.querySelector("#current-number");
const totalNumber = document.querySelector("#total-number");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const tapPrevious = document.querySelector("#tap-previous");
const tapNext = document.querySelector("#tap-next");
const fullscreenButton = document.querySelector("#fullscreen-button");
const gestureHint = document.querySelector("#gesture-hint");

let currentIndex = Math.min(Math.max(Number(location.hash.slice(1)) - 1 || 0, 0), slides.length - 1);
let touchStartX = 0;
let touchStartY = 0;

totalNumber.textContent = String(slides.length).padStart(2, "0");

slides.forEach((slide, index) => {
  const element = document.createElement("article");
  element.className = "slide";
  element.dataset.index = String(index);
  element.setAttribute("aria-hidden", "true");
  element.innerHTML = slide.html;
  stage.append(element);
});

const slideElements = [...stage.querySelectorAll(".slide")];

function render() {
  const slide = slides[currentIndex];
  lesson.dataset.theme = slide.theme;
  lessonSection.textContent = slide.section;
  currentNumber.textContent = String(currentIndex + 1).padStart(2, "0");
  progressBar.style.width = `${((currentIndex + 1) / slides.length) * 100}%`;
  previousButton.disabled = currentIndex === 0;
  previousButton.hidden = currentIndex === 0;
  nextButton.textContent = currentIndex === slides.length - 1 ? "Начать заново" : "Дальше";

  slideElements.forEach((element, index) => {
    element.classList.toggle("is-active", index === currentIndex);
    element.classList.toggle("is-before", index < currentIndex);
    element.setAttribute("aria-hidden", String(index !== currentIndex));
    if (index !== currentIndex) element.scrollTop = 0;
  });

  history.replaceState(null, "", `#${currentIndex + 1}`);
}

function next() {
  if (currentIndex === slides.length - 1) {
    currentIndex = 0;
  } else {
    currentIndex += 1;
  }
  render();
}

function previous() {
  if (currentIndex === 0) return;
  currentIndex -= 1;
  render();
}

previousButton.addEventListener("click", previous);
nextButton.addEventListener("click", next);
tapPrevious.addEventListener("click", previous);
tapNext.addEventListener("click", next);

document.addEventListener("keydown", (event) => {
  if (["ArrowRight", "PageDown", " "].includes(event.key)) {
    event.preventDefault();
    next();
  }
  if (["ArrowLeft", "PageUp"].includes(event.key)) {
    event.preventDefault();
    previous();
  }
  if (event.key === "Home") {
    currentIndex = 0;
    render();
  }
  if (event.key === "End") {
    currentIndex = slides.length - 1;
    render();
  }
});

stage.addEventListener("touchstart", (event) => {
  const touch = event.changedTouches[0];
  touchStartX = touch.clientX;
  touchStartY = touch.clientY;
}, { passive: true });

stage.addEventListener("touchend", (event) => {
  const touch = event.changedTouches[0];
  const deltaX = touch.clientX - touchStartX;
  const deltaY = touch.clientY - touchStartY;
  if (Math.abs(deltaX) < 54 || Math.abs(deltaX) < Math.abs(deltaY)) return;
  if (deltaX < 0) next();
  else previous();
}, { passive: true });

fullscreenButton.addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
      fullscreenButton.textContent = "Уменьшить";
    } else {
      await document.exitFullscreen();
    }
  } catch {
    fullscreenButton.hidden = true;
  }
});

document.addEventListener("fullscreenchange", () => {
  fullscreenButton.textContent = document.fullscreenElement ? "Уменьшить" : "На весь экран";
});

window.addEventListener("hashchange", () => {
  const value = Number(location.hash.slice(1));
  if (!Number.isInteger(value) || value < 1 || value > slides.length) return;
  currentIndex = value - 1;
  render();
});

render();

if (!localStorage.getItem("focus-foundation-hint-seen")) {
  setTimeout(() => gestureHint.classList.add("is-visible"), 500);
  setTimeout(() => gestureHint.classList.remove("is-visible"), 3900);
  localStorage.setItem("focus-foundation-hint-seen", "1");
}
