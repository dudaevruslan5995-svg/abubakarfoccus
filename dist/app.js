const STORAGE_KEY = "focus-platform-state-v1";
const LEGACY_STORAGE_KEY = "kadr-platform-state-v1";

const modules = [
  {
    id: "module-1",
    index: "01",
    week: "Неделя 1",
    title: "Идеи и сценарии",
    description: "Определяем направление, аудиторию и превращаем опыт в понятные темы и сценарии.",
    image: "./assets/modules/content-ideas-v3.png",
    imagePosition: "68% 50%",
    unlockDate: "1 декабря",
    lessons: [
      {
        id: "m1-l1",
        title: "Распаковка: экспертность, личность, жизнь",
        duration: "18 мин",
        description: "Находим темы не в чужих блогах, а в знаниях, характере и реальных событиях твоей жизни.",
        points: ["Экспертные темы", "Личные истории", "Жизненные наблюдения"],
        homework: "Пройди аудит идей и выбери по три сильных ответа из каждой категории."
      },
      {
        id: "m1-l2",
        title: "Кому и о чём вы говорите",
        duration: "16 мин",
        description: "Определяем аудиторию и выбираем темы, которые связаны с вашей профессией или бизнесом.",
        points: ["Аудитория без сложных таблиц", "Проблемы и желания", "Три смысловые линии"],
        homework: "Опишите одного конкретного человека, для которого вы будете создавать контент."
      },
      {
        id: "m1-l3",
        title: "Как находить идеи каждый день",
        duration: "19 мин",
        description: "Собираем личный банк идей из вопросов клиентов, рабочих процессов и собственного опыта.",
        points: ["Наблюдение вместо копирования", "Банк вопросов", "Формула одной идеи"],
        homework: "Соберите 20 идей, используя рабочие ситуации и вопросы ваших клиентов."
      },
      {
        id: "m1-l4",
        title: "Хук: первые две секунды",
        duration: "17 мин",
        description: "Учимся начинать ролик так, чтобы зритель сразу понял тему и захотел досмотреть.",
        points: ["Обещание результата", "Конфликт", "Вопрос", "Визуальный хук"],
        homework: "Напиши по три варианта начала для пяти идей из своего банка."
      },
      {
        id: "m1-l5",
        title: "Сценарий Reels: от мысли до финала",
        duration: "24 мин",
        description: "Собираем короткий сценарий: хук, одна мысль, доказательство, пример и ясный финал.",
        points: ["Скелет сценария", "Разговорный текст", "Доказательство", "Призыв к действию"],
        homework: "Напиши три сценария: экспертный, личный и жизненный."
      },
      {
        id: "m1-l6",
        title: "Практика: 10 идей и 3 сценария",
        duration: "Разбор",
        description: "Фиксируем личный банк тем и доводим три выбранные идеи до готовности к съёмке.",
        points: ["Отбор идей", "Проверка на конкретику", "Упрощение текста", "Подготовка к съёмке"],
        homework: "Отправь наставнику 10 идей и 3 готовых сценария на проверку."
      }
    ]
  },
  {
    id: "module-2",
    index: "02",
    week: "Неделя 2",
    title: "Съёмка",
    description: "Учимся управлять кадром, светом, звуком и движением без лишней техники.",
    image: "./assets/modules/shooting-v3.png",
    imagePosition: "70% 50%",
    unlockDate: "8 декабря",
    lessons: [
      {
        id: "m2-l1",
        title: "Настройки телефона и камеры",
        duration: "18 мин",
        description: "Готовим технику так, чтобы изображение было чистым, стабильным и готовым к монтажу.",
        points: ["Разрешение и частота кадров", "Экспозиция", "Фокус", "Баланс белого"],
        homework: "Настройте устройство по чек-листу и пришлите тестовый фрагмент без обработки."
      },
      {
        id: "m2-l2",
        title: "Композиция и крупность планов",
        duration: "21 мин",
        description: "Разбираем общий, средний и крупный планы и собираем из них цельную сцену.",
        points: ["Центр внимания", "Воздух в кадре", "Общий, средний, крупный", "Перебивки"],
        homework: "Снимите одну рабочую сцену минимум в пяти разных планах."
      },
      {
        id: "m2-l3",
        title: "Свет и объём",
        duration: "24 мин",
        description: "Ставим человека и предметы относительно окна или источника света.",
        points: ["Направление света", "Фон", "Контраст", "Съёмка в сложном помещении"],
        homework: "Снимите два одинаковых кадра с разным направлением света и сравните результат."
      },
      {
        id: "m2-l4",
        title: "Звук и человек в кадре",
        duration: "20 мин",
        description: "Ставим речь, взгляд и микрофон так, чтобы герой звучал уверенно и естественно.",
        points: ["Чистая речь", "Положение микрофона", "Взгляд", "Несколько дублей"],
        homework: "Запиши три коротких дубля речи и выбери лучший по звуку и подаче."
      },
      {
        id: "m2-l5",
        title: "Движение и B-roll",
        duration: "21 мин",
        description: "Снимаем действия и детали, которые раскрывают процесс и помогают склеить ролик.",
        points: ["Движение камеры", "Перебивки", "Детали", "Связка кадров"],
        homework: "Сними один процесс в десяти кадрах: общий, средние, крупные и детали."
      },
      {
        id: "m2-l6",
        title: "Практика: съёмочный маршрут",
        duration: "Офлайн",
        description: "На встрече проходим полный путь от подготовки сцены до готового материала.",
        points: ["Подготовка", "Съёмочный лист", "Работа с героем", "Контроль материала"],
        homework: "Сними материал для первого полноценного ролика и загрузи исходники или ссылку."
      }
    ]
  },
  {
    id: "module-3",
    index: "03",
    week: "Неделя 3",
    title: "Монтаж",
    description: "Собираем материал в законченный ролик и убираем всё, что мешает основной мысли.",
    image: "./assets/modules/editing-v3.png",
    imagePosition: "68% 50%",
    unlockDate: "15 декабря",
    lessons: [
      {
        id: "m3-l1",
        title: "Порядок в исходниках и отбор",
        duration: "16 мин",
        description: "Переносим материал, раскладываем его по папкам и быстро выбираем сильные дубли.",
        points: ["Структура папок", "Просмотр", "Метки", "Резервная копия"],
        homework: "Разложи съёмку по папкам и оставь только выбранные дубли."
      },
      {
        id: "m3-l2",
        title: "Черновая сборка по смыслу",
        duration: "19 мин",
        description: "Сначала собираем понятную историю без музыки, эффектов и лишнего оформления.",
        points: ["Главная мысль", "Порядок фраз", "Удаление повторов", "Черновой тайминг"],
        homework: "Собери черновик, в котором смысл понятен даже без оформления."
      },
      {
        id: "m3-l3",
        title: "Ритм и чистые склейки",
        duration: "23 мин",
        description: "Ускоряем восприятие, сохраняя естественность речи и действий.",
        points: ["Темп", "Склейка по движению", "Паузы", "Смена планов"],
        homework: "Сделай две версии одной сцены с разным темпом и выбери лучшую."
      },
      {
        id: "m3-l4",
        title: "B-roll и визуальные акценты",
        duration: "18 мин",
        description: "Добавляем перебивки только там, где они помогают понять действие или скрывают склейку.",
        points: ["Перебивки по смыслу", "Крупные детали", "Склейка по движению", "Мера"],
        homework: "Добавь B-roll в черновик и убери все кадры, которые ничего не объясняют."
      },
      {
        id: "m3-l5",
        title: "Звук, субтитры и цвет",
        duration: "26 мин",
        description: "Доводим ролик до аккуратного результата без перегруженных эффектов.",
        points: ["Чистый голос", "Естественный звук", "Читаемые субтитры", "Базовый цвет"],
        homework: "Заверши оформление и проверь ролик на телефоне со звуком и без него."
      },
      {
        id: "m3-l6",
        title: "Экспорт и финальная проверка",
        duration: "13 мин",
        description: "Выбираем параметры экспорта и проверяем готовый файл перед публикацией.",
        points: ["Формат", "Разрешение", "Битрейт", "Контрольный просмотр"],
        homework: "Экспортируй финальный ролик и отправь его наставнику на проверку."
      }
    ]
  },
  {
    id: "module-4",
    index: "04",
    week: "Неделя 4",
    title: "Система контента",
    description: "Собираем устойчивый процесс: планирование, пакетная съёмка, публикация и разбор результата.",
    image: "./assets/modules/system-v3.png",
    imagePosition: "70% 50%",
    unlockDate: "22 декабря",
    lessons: [
      {
        id: "m4-l1",
        title: "Три линии: экспертность, личность, жизнь",
        duration: "18 мин",
        description: "Собираем постоянные рубрики, которые одновременно дают пользу, раскрывают автора и показывают реальность.",
        points: ["Экспертные рубрики", "Личные смыслы", "Жизненные сюжеты", "Баланс"],
        homework: "Собери по три постоянные рубрики для каждой линии."
      },
      {
        id: "m4-l2",
        title: "Контент-матрица на 30 дней",
        duration: "22 мин",
        description: "Распределяем темы и форматы, чтобы не придумывать новый ролик в день публикации.",
        points: ["Цель месяца", "Темы", "Форматы", "Ритм публикаций"],
        homework: "Собери календарь контента на 30 дней с резервом из пяти идей."
      },
      {
        id: "m4-l3",
        title: "Пакетная съёмка без перегруза",
        duration: "20 мин",
        description: "Планируем один съёмочный день и получаем несколько роликов без потери качества.",
        points: ["Пакет сценариев", "Локации", "Одежда и реквизит", "Очередность кадров"],
        homework: "Подготовь съёмочный лист минимум для четырёх роликов."
      },
      {
        id: "m4-l4",
        title: "Упаковка и публикация",
        duration: "17 мин",
        description: "Готовим обложку, подпись и призыв так, чтобы публикация продолжала идею ролика.",
        points: ["Обложка", "Подпись", "Первый комментарий", "Призыв"],
        homework: "Подготовь ролик к публикации и проверь его по чек-листу."
      },
      {
        id: "m4-l5",
        title: "Аналитика и журнал выводов",
        duration: "19 мин",
        description: "Смотрим на удержание, реакции и обращения как на подсказки для следующего контента.",
        points: ["Удержание", "Сохранения", "Обращения", "Следующий тест"],
        homework: "Через 48 часов после публикации запиши три вывода и одно изменение для следующего ролика."
      },
      {
        id: "m4-l6",
        title: "Финальная система контента",
        duration: "Практика",
        description: "Соединяем идеи, сценарии, съёмку, монтаж и анализ в повторяемый рабочий процесс.",
        points: ["Роли", "Сроки", "Шаблоны", "Контроль качества"],
        homework: "Отправь итоговый ролик и систему, по которой продолжишь работу после программы."
      }
    ]
  }
];

const courseModulesV9 = [
  {
    id: "module-1", index: "01", week: "Неделя 1", title: "Идеи и упаковка",
    description: "Выстраиваем фундамент контента, оформляем аккаунт и превращаем идеи в готовые сценарии.",
    image: "./assets/modules/content-ideas-v3.png", imagePosition: "68% 50%", unlockDate: "1 декабря",
    lessons: [
      { id: "m1-l1", title: "Фундамент контента", duration: "20 мин", videoId: "5qfkBdxcYuEHosC5ZaMyNA", coverTitle: "Фундамент блога", poster: "./assets/foundation-cover.jpg", description: "Шесть опор блога: личность, тема, аудитория, ценность, позиционирование и цель. Разберём, как собрать понятную основу аккаунта, чтобы зритель понимал, кто ты и зачем на тебя подписываться.", points: ["Личность", "Тема", "Аудитория", "Ценность", "Позиционирование", "Цель"], homework: "Собери фундамент своего блога: пропиши все шесть опор и отправь ответы текстом или приложи фотографию записей.", homeworkTasks: ["Личность: твои ценности, принципы и 3–5 личных историй.", "Тема: о чём ты будешь говорить регулярно — одной фразой.", "Аудитория: кто эти люди, где они живут и какую их проблему ты решаешь.", "Ценность: какую пользу или эмоцию человек получает от твоего блога.", "Позиционирование: за что тебя должны запомнить и какой свой элемент ты используешь.", "Цель: один конкретный результат, на котором сосредоточишься в ближайший месяц."] },
      { id: "m1-l2", title: "Упаковка аккаунта", duration: "20 мин", description: "Аватар, имя, описание профиля, актуальные Stories и закреплённые публикации.", points: ["Аватар и имя", "Описание профиля", "Актуальные Stories", "Закреплённые публикации"], homework: "Проведи аудит аккаунта и составь список изменений по каждому элементу упаковки." },
      { id: "m1-l3", title: "Три направления контента", duration: "18 мин", description: "Полезный, личный и продающий контент. Как правильно их чередовать.", points: ["Полезный контент", "Личный контент", "Продающий контент", "Чередование"], homework: "Подготовь по три темы для полезного, личного и продающего контента." },
      { id: "m1-l4", title: "Откуда брать идеи", duration: "19 мин", description: "Конкуренты, комментарии, вопросы клиентов, личный опыт, тренды и обычная жизнь.", points: ["Конкуренты", "Комментарии", "Вопросы клиентов", "Личный опыт", "Тренды", "Обычная жизнь"], homework: "Собери банк из 30 идей и подпиши источник каждой идеи." },
      { id: "m1-l5", title: "Формула сценария", duration: "22 мин", description: "Первый кадр → проблема → основная мысль → пример → призыв.", points: ["Первый кадр", "Проблема", "Основная мысль", "Пример", "Призыв"], homework: "Напиши пять сценариев по формуле урока." },
      { id: "m1-l6", title: "Топ-8 форматов Reels", duration: "25 мин", description: "Выбираем формат, который лучше всего раскрывает конкретную идею.", points: ["Говорящая голова", "Вопрос за кадром", "История", "Разбор", "До и после", "Пошаговая инструкция", "Кейс клиента", "Сериал или эксперимент"], homework: "Распредели пять сценариев по подходящим форматам и объясни свой выбор." },
      { id: "m1-l7", title: "Что повышает шанс попасть в рекомендации", duration: "17 мин", description: "Первый кадр, понятный заголовок, короткое начало, удержание внимания, сохранения и пересылки.", points: ["Первый кадр", "Понятный заголовок", "Короткое начало", "Удержание", "Сохранения и пересылки"], homework: "Подготовь один Reels к съёмке и проверь его по чек-листу удержания." }
    ],
    practice: ["Полностью оформить аккаунт", "Собрать 30 идей", "Написать пять сценариев", "Подготовить один Reels к съёмке"],
    result: "Ученик понимает, что снимать, для кого и как превратить идею в сценарий."
  },
  {
    id: "module-2", index: "02", week: "Неделя 2", title: "Съёмка",
    description: "Готовимся к съёмке и учимся уверенно работать на телефон или профессиональную камеру.",
    image: "./assets/modules/shooting-v3.png", imagePosition: "70% 50%", unlockDate: "8 декабря",
    lessons: [
      { id: "m2-l1", title: "Телефон или камера", duration: "14 мин", description: "Что выбрать под задачи ученика и когда дорогая техника не нужна.", points: ["Задача съёмки", "Преимущества телефона", "Преимущества камеры", "Разумный выбор техники"], homework: "Определи, на что будешь снимать ближайшие четыре недели, и объясни выбор." },
      { id: "m2-l2", title: "Настройки камеры телефона", duration: "19 мин", description: "Разрешение, частота кадров, экспозиция, фокус и качество изображения.", points: ["Разрешение", "Частота кадров", "Экспозиция", "Фокус", "Качество изображения"], homework: "Настрой телефон и сними три тестовых фрагмента в разных условиях." },
      { id: "m2-l3", title: "Настройки профессиональной камеры", duration: "26 мин", description: "Выдержка, диафрагма, ISO, баланс белого, фокус и профиль изображения.", points: ["Выдержка", "Диафрагма", "ISO", "Баланс белого", "Фокус", "Профиль изображения"], homework: "Собери базовый набор настроек для помещения и улицы." },
      { id: "m2-l4", title: "Подготовка перед съёмкой", duration: "18 мин", description: "Сценарий, раскадровка, список кадров, проверка техники, локации и внешнего вида.", points: ["Сценарий", "Раскадровка", "Список кадров", "Проверка техники", "Локация и внешний вид"], homework: "Подготовь съёмочный лист для одного Reels." },
      { id: "m2-l5", title: "Композиция и планы", duration: "23 мин", description: "Общий, средний и крупный план. Ракурсы, движения камеры и чередование кадров.", points: ["Общий план", "Средний план", "Крупный план", "Ракурсы", "Движение камеры", "Чередование кадров"], homework: "Сними одну сцену тремя планами и с двух разных ракурсов." },
      { id: "m2-l6", title: "Свет и звук", duration: "24 мин", description: "Как поставить человека у окна, использовать один источник света и записать чистый голос.", points: ["Свет от окна", "Один источник света", "Положение героя", "Чистый голос"], homework: "Запиши один и тот же фрагмент с двумя схемами света и проверь звук." },
      { id: "m2-l7", title: "Как снимать в помещении", duration: "18 мин", description: "Работа с маленьким пространством, плохим светом и фоном.", points: ["Маленькое пространство", "Слабый свет", "Выбор фона", "Глубина кадра"], homework: "Найди в помещении две рабочие точки и сними тестовые кадры." },
      { id: "m2-l8", title: "Как снимать на улице", duration: "17 мин", description: "Выбор времени, места, направления света и защита звука от ветра.", points: ["Время съёмки", "Выбор места", "Направление света", "Защита от ветра"], homework: "Сними короткую уличную сцену с чистым лицом и разборчивым звуком." },
      { id: "m2-l9", title: "Работа с человеком в кадре", duration: "21 мин", description: "Как объяснить действия, убрать зажатость и получить живые эмоции.", points: ["Понятная задача", "Работа с зажатостью", "Живые эмоции", "Повтор дублей"], homework: "Проведи короткую съёмку с человеком и получи три естественных дубля." }
    ],
    practice: ["Снять говорящую голову", "Снять динамичный Reels", "Собрать минимум 15 дополнительных кадров", "Использовать три разных плана"],
    result: "Ученик умеет подготовить и самостоятельно провести съёмку на телефон или камеру."
  },
  {
    id: "module-3", index: "03", week: "Неделя 3", title: "Монтаж",
    description: "Собираем понятные и динамичные Reels, осваиваем оформление и анимацию в Alight Motion.",
    image: "./assets/modules/editing-v3.png", imagePosition: "68% 50%", unlockDate: "15 декабря",
    lessons: [
      { id: "m3-l1", title: "Подготовка материала и склейка", duration: "19 мин", description: "Как отбирать кадры, удалять лишнее и собирать понятную последовательность.", points: ["Отбор кадров", "Удаление лишнего", "Порядок сцен", "Черновая склейка"], homework: "Отбери исходники и собери черновую версию без оформления." },
      { id: "m3-l2", title: "Темп и динамика", duration: "21 мин", description: "Где сокращать паузы, когда менять кадры и как не перегружать ролик.", points: ["Сокращение пауз", "Смена кадров", "Ритм", "Чувство меры"], homework: "Сделай две версии одной сцены с разным темпом." },
      { id: "m3-l3", title: "Субтитры", duration: "18 мин", description: "Размер, расположение, выделение главных слов и удобство чтения.", points: ["Размер", "Расположение", "Выделение слов", "Удобство чтения"], homework: "Добавь субтитры в говорящую голову и проверь их на маленьком экране." },
      { id: "m3-l4", title: "Наложения и переходы", duration: "22 мин", description: "Дополнительные кадры, фотографии, скриншоты, приближения и простые переходы.", points: ["Дополнительные кадры", "Фотографии", "Скриншоты", "Приближения", "Простые переходы"], homework: "Добавь в ролик три осмысленных наложения и два простых перехода." },
      { id: "m3-l5", title: "Финальная обработка", duration: "24 мин", description: "Цветокоррекция, громкость, звуковые эффекты и правильный экспорт без потери качества.", points: ["Цветокоррекция", "Громкость", "Звуковые эффекты", "Экспорт"], homework: "Подготовь финальную версию и экспортируй её в правильном качестве." },
      { id: "m3-l6", title: "Alight Motion: основа", duration: "27 мин", description: "Интерфейс, слои, ключевые кадры и графики движения.", points: ["Интерфейс", "Слои", "Ключевые кадры", "Графики движения"], homework: "Создай короткую сцену со слоями и двумя анимированными параметрами." },
      { id: "m3-l7", title: "Alight Motion: анимация", duration: "29 мин", description: "Анимация текста, маски, движения объектов и эффекты.", points: ["Анимация текста", "Маски", "Движение объектов", "Эффекты"], homework: "Собери анимированную заставку или смысловой фрагмент для Reels." },
      { id: "m3-l8", title: "Alight Motion: полный Reels", duration: "Практика", description: "Создание одного динамичного ролика с нуля до готового результата.", points: ["Сборка", "Динамика", "Анимация", "Звук", "Экспорт"], homework: "Создай один полный динамичный Reels в Alight Motion и отправь на проверку." }
    ],
    practice: ["Смонтировать говорящую голову", "Смонтировать динамичный Reels", "Добавить субтитры, наложения, цвет и звук", "Экспортировать видео в правильном качестве"],
    result: "У ученика есть два законченных Reels, которые можно опубликовать или добавить в портфолио."
  },
  {
    id: "module-4", index: "04", week: "Неделя 4", title: "Стратегия и автоматизация контента",
    description: "Собираем контент на месяц в понятную систему: от задач и форматов до команды и аналитики.",
    image: "./assets/modules/system-v4.png", imagePosition: "62% 50%", unlockDate: "22 декабря",
    lessons: [
      { id: "m4-l1", title: "Какую задачу выполняет контент", duration: "16 мин", description: "Как Reels приводит к подписке, доверию, сообщению и покупке.", points: ["Подписка", "Доверие", "Сообщение", "Покупка"], homework: "Определи главную задачу для каждого из пяти будущих Reels." },
      { id: "m4-l2", title: "Направления контента", duration: "18 мин", description: "Контент для просмотров, доверия, демонстрации результата и продажи.", points: ["Просмотры", "Доверие", "Демонстрация результата", "Продажа"], homework: "Распредели идеи из банка по четырём направлениям." },
      { id: "m4-l3", title: "Контент-план на месяц", duration: "24 мин", description: "Как распределить темы и заранее понимать, что публиковать.", points: ["Цель месяца", "Рубрики", "Темы", "Календарь"], homework: "Составь план из 12 Reels и 4 постов-каруселей." },
      { id: "m4-l4", title: "Одна съёмка — несколько Reels", duration: "20 мин", description: "Как за одну встречу снять 5–10 роликов и дополнительные материалы.", points: ["Пакет сценариев", "Порядок съёмки", "Смена образов", "Дополнительные кадры"], homework: "Подготовь план съёмочного дня минимум для пяти Reels." },
      { id: "m4-l5", title: "Посты-карусели", duration: "19 мин", description: "Как выбирать тему, строить слайды и делать публикации, которые сохраняют.", points: ["Тема", "Первый слайд", "Структура", "Польза", "Призыв"], homework: "Подготовь структуру одной карусели и текст для каждого слайда." },
      { id: "m4-l6", title: "Автоматизация контента", duration: "22 мин", description: "Банк идей, шаблоны сценариев, готовые оформления, папки, календарь и отложенная публикация.", points: ["Банк идей", "Шаблоны сценариев", "Оформления", "Папки", "Календарь", "Отложенная публикация"], homework: "Собери рабочие папки, календарь и три шаблона сценариев." },
      { id: "m4-l7", title: "Команда в контенте", duration: "17 мин", description: "Кто отвечает за идеи, съёмку, монтаж, публикацию и проверку результата.", points: ["Идеи", "Съёмка", "Монтаж", "Публикация", "Проверка результата"], homework: "Распиши роли: что делаешь сам, а что можно передать другому человеку." },
      { id: "m4-l8", title: "Инфоповоды и сериалы", duration: "21 мин", description: "Как создать событие вокруг себя, показывать продолжение и заставлять ждать новую часть.", points: ["Событие", "Конфликт", "Продолжение", "Ожидание новой части"], homework: "Придумай сериал или эксперимент минимум из трёх выпусков." },
      { id: "m4-l9", title: "Разбор результатов", duration: "20 мин", description: "Какие Reels принесли просмотры, подписчиков, сообщения и заявки. Что менять в следующем месяце.", points: ["Просмотры", "Подписчики", "Сообщения", "Заявки", "Следующий месяц"], homework: "Создай таблицу результатов и запиши три решения на следующий месяц." }
    ],
    practice: ["Подготовить 12 Reels", "Подготовить 4 поста-карусели", "Составить план съёмочных дней", "Собрать банк идей", "Создать шаблоны сценариев", "Подготовить таблицу результатов"],
    result: "Ученик не придумывает контент каждый день, а работает по готовой системе."
  },
  {
    id: "module-bonus", index: "05", week: "Бонус", title: "Stories",
    description: "Учимся быстро собирать живые и понятные Stories, которые поддерживают доверие и приводят к действию.",
    image: "./assets/modules/stories-v4.png", imagePosition: "65% 50%", unlockDate: "после модуля 4",
    lessons: [
      { id: "mb-l1", title: "Форматы Stories", duration: "16 мин", description: "Личные, рабочие, полезные, вовлекающие, отзывы, кейсы и предложения.", points: ["Личные", "Рабочие", "Полезные", "Вовлекающие", "Отзывы", "Кейсы", "Предложения"], homework: "Подготовь по одной идее для каждого формата Stories." },
      { id: "mb-l2", title: "Как оформлять Stories", duration: "18 мин", description: "Текст, фон, размер шрифта, расположение элементов и единый стиль.", points: ["Текст", "Фон", "Размер шрифта", "Расположение", "Единый стиль"], homework: "Создай три шаблона оформления для разных задач." },
      { id: "mb-l3", title: "Как строить серию Stories", duration: "19 мин", description: "Первый кадр → ситуация → подробности → вывод → действие.", points: ["Первый кадр", "Ситуация", "Подробности", "Вывод", "Действие"], homework: "Запиши одну законченную историю из пяти кадров." },
      { id: "mb-l4", title: "Как быстро снимать Stories", duration: "15 мин", description: "Что можно подготовить заранее, какие сделать шаблоны и как не тратить весь день.", points: ["Подготовка заранее", "Шаблоны", "Быстрая съёмка", "Ритм публикации"], homework: "Составь простой план Stories на семь дней." },
      { id: "mb-l5", title: "Главные ошибки и план на неделю", duration: "17 мин", description: "Слишком много текста, отсутствие смысла, длинные серии и отсутствие призыва.", points: ["Много текста", "Нет смысла", "Длинные серии", "Нет призыва", "План на неделю"], homework: "Проверь недельный план, сократи лишнее и добавь один призыв написать в директ." }
    ],
    practice: ["Подготовить семь дней Stories", "Сделать три шаблона оформления", "Записать одну историю из пяти кадров", "Добавить один призыв написать в директ"],
    result: "Ученик знает, что показывать каждый день и как через Stories приводить людей к заявке."
  }
];

courseModulesV9[0].lessons.push({
  "id": "m1-ideas-30",
  "title": "300 готовых идей для Reels",
  "description": "Урок скоро выйдет.",
  "points": [],
  "homework": "Домашнее задание появится после выхода урока."
});

modules.splice(0, modules.length, ...courseModulesV9);

const introLesson = {
  id: "intro",
  title: "Как пройти обучение и получить результат",
  duration: "8 мин",
  description: "Вводный урок о ритме программы, домашних заданиях, обратной связи и личной ответственности ученика.",
  points: ["Смотрите урок и сразу применяйте", "Сдавайте работу, даже если она не идеальна", "Используйте свой реальный проект", "Не копите вопросы до конца программы"],
  homework: "Расскажите о себе, своей сфере и результате, который хотите получить за четыре недели."
};

const allLessons = modules.flatMap((module) => module.lessons);

const moduleOutcomes = Object.fromEntries(modules.map((module) => [module.id, module.result]));

const navByRole = {
  student: [
    { id: "home", label: "Мой маршрут", icon: "⌂" },
    { id: "learning", label: "Программа", icon: "▦" },
    { id: "homework", label: "Практика", icon: "✓" },
    { id: "audit", label: "Аудит идей", icon: "◎" },
    { id: "library", label: "Материалы", icon: "★" }
  ],
  mentor: [
    { id: "admin", label: "Обзор", icon: "⌂" },
    { id: "students", label: "Ученики", icon: "●" },
    { id: "profile", label: "Профиль", icon: "○" }
  ]
};

const pageMeta = {
  home: ["FOCUS", "Мой маршрут"],
  learning: ["Личный план", "Программа"],
  module: ["Программа", "Модуль"],
  lesson: ["Обучение", "Урок"],
  homework: ["Мои работы", "Практика"],
  audit: ["FOCUS AUDIT", "Аудит идей"],
  progress: ["FOCUS", "Прогресс"],
  library: ["Материалы", "Библиотека"],
  profile: ["Настройки", "Профиль"],
  admin: ["Панель наставника", "Обзор потока"],
  students: ["Панель наставника", "Ученики"],
  review: ["Панель наставника", "Проверка работ"],
  program: ["Панель наставника", "Программа обучения"]
};

function createDefaultState() {
  return {
    role: "student",
    route: "home",
    selectedModule: "module-1",
    selectedLesson: "m1-l1",
    libraryFilter: "all",
    completedLessons: [],
    favorites: [],
    moduleStatus: {
      "module-1": "open",
      "module-2": "locked",
      "module-3": "locked",
      "module-4": "locked",
      "module-bonus": "locked"
    },
    submissions: [],
    comments: {},
    audit: null,
    students: [
      { id: "s1", name: "Участник 1", direction: "Поставки из Китая", format: "Группа", progress: 24, lastSeen: "Сегодня, 18:10", deadline: "31 декабря" },
      { id: "s2", name: "Участник 2", direction: "Avito", format: "Группа", progress: 18, lastSeen: "Сегодня, 16:42", deadline: "31 декабря" },
      { id: "s3", name: "Участник 3", direction: "Искусственный интеллект", format: "Группа", progress: 12, lastSeen: "Вчера, 21:05", deadline: "31 декабря" },
      { id: "s4", name: "Участник 4", direction: "Контент для стройки", format: "Личное", progress: 31, lastSeen: "Сегодня, 12:20", deadline: "31 декабря" }
    ],
    reviewItems: [
      { id: "r1", owner: "Участник 2", direction: "Avito", lessonId: "m1-l1", text: "Цель — показывать разборы объявлений и приводить клиентов на сопровождение.", fileName: "цель-контента.pdf", status: "review", submittedAt: "Сегодня, 15:40" },
      { id: "r2", owner: "Участник 3", direction: "Искусственный интеллект", lessonId: "m1-l2", text: "Аудитория — предприниматели, которые хотят внедрять ИИ без сложных терминов.", fileName: "аудитория.txt", status: "review", submittedAt: "Сегодня, 12:15" },
      { id: "r3", owner: "Участник 4", direction: "Строительство", lessonId: "intro", text: "Хочу научиться показывать процессы стройки и результат работы команды.", fileName: "знакомство.mov", status: "review", submittedAt: "Вчера, 20:05" }
    ]
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY));
    if (!saved) return createDefaultState();
    const defaults = createDefaultState();
    return {
      ...defaults,
      ...saved,
      moduleStatus: { ...defaults.moduleStatus, ...(saved.moduleStatus || {}) }
    };
  } catch {
    return createDefaultState();
  }
}

let state = loadState();
state.role = window.focusUser.role;
if (state.role === 'mentor' && !['admin','students','review','program','profile'].includes(state.route)) state.route = 'admin';
if (state.role === 'student' && ['admin','students','review','program'].includes(state.route)) state.route = 'home';
let serverStudents = [];
// Apply the new light palette once, while preserving subsequent theme choices.
if (state.paletteVersion !== 14) {
  state.theme = "light";
  state.paletteVersion = 14;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const view = document.getElementById("app-view");
const mainNav = document.getElementById("main-nav");
const mobileNav = document.getElementById("mobile-nav");
const pageTitle = document.getElementById("page-title");
const pageKicker = document.getElementById("page-kicker");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalContent = document.getElementById("modal-content");
const toastElement = document.getElementById("toast");
let toastTimer;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHTML(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getLesson(id) {
  return allLessons.find((lesson) => lesson.id === id) || allLessons[0];
}

function getModule(id) {
  return modules.find((module) => module.id === id) || modules[0];
}

function getLessonModule(lessonId) {
  return modules.find((module) => module.lessons.some((lesson) => lesson.id === lessonId));
}

function completionPercent() {
  return Math.round((allLessons.filter((lesson) => state.completedLessons.includes(lesson.id)).length / allLessons.length) * 100);
}

function getPersonalContext() {
  const audit = state.audit;
  const name = window.focusUser?.name || audit?.name?.trim() || "Участник";
  const sphere = audit?.sphere?.trim() || "твоём проекте";
  const goal = audit?.goal?.trim() || "создать узнаваемый и системный контент";
  return {
    name,
    firstName: name.split(/\s+/)[0],
    initial: name.charAt(0).toUpperCase() || "У",
    sphere,
    goal,
    audience: audit?.audience?.trim() || "твоих будущих зрителей и клиентов",
    isConfigured: Boolean(audit)
  };
}

function getCurrentModule() {
  const nextLesson = getContinueLesson();
  return getLessonModule(nextLesson.id) || modules.find((module) => state.moduleStatus[module.id] === "open") || modules[0];
}

function statusLabel(status) {
  return {
    review: "На проверке",
    success: "Принято",
    revision: "На доработку"
  }[status] || "Черновик";
}

function showToast(message) {
  clearTimeout(toastTimer);
  toastElement.textContent = message;
  toastElement.classList.add("is-visible");
  toastTimer = setTimeout(() => toastElement.classList.remove("is-visible"), 2600);
}

function navigationSnapshot() {
  return { focusNavigation: true, role: state.role, route: state.route, selectedModule: state.selectedModule, selectedLesson: state.selectedLesson };
}
function saveNavigation() {
  const snapshot = navigationSnapshot();
  const previous = history.state;
  if (!previous?.focusNavigation || previous.role !== snapshot.role || previous.route !== snapshot.route ||
      previous.selectedModule !== snapshot.selectedModule || previous.selectedLesson !== snapshot.selectedLesson) {
    history.pushState(snapshot, "");
  }
}
function setRoute(route, extras = {}) {
  if (state.role !== 'mentor' && ['admin','students','review','program'].includes(route)) return;
  if (route === "lesson" && state.route !== "lesson") state.lessonFocus = true;
  state.route = route;
  Object.assign(state, extras);
  saveState();
  saveNavigation();
  document.body.classList.remove("menu-open");
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setRole(role) {
  if (window.focusUser.role !== 'mentor' || !['student', 'mentor'].includes(role)) return;
  state.role = role;
  state.route = role === "mentor" ? "admin" : "home";
  saveState();
  saveNavigation();
  render();
}

window.addEventListener("popstate", (event) => {
  const target = event.state;
  if (!target?.focusNavigation || !pageMeta[target.route]) return;
  const role = window.focusUser.role === 'mentor' && target.role === 'student' ? 'student' : window.focusUser.role;
  if (role !== 'mentor' && ['admin','students','review','program'].includes(target.route)) return;
  state.role = role;
  state.route = target.route;
  if (modules.some(module => module.id === target.selectedModule)) state.selectedModule = target.selectedModule;
  if (allLessons.some(lesson => lesson.id === target.selectedLesson)) state.selectedLesson = target.selectedLesson;
  document.body.classList.remove("menu-open");
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "auto" });
});
history.replaceState(navigationSnapshot(), "");

function renderNavigation() {
  const items = navByRole[state.role];
  const personal = getPersonalContext();
  const progress = completionPercent();
  const markup = items.map((item) => {
    const parentRoute = state.route === "module" || state.route === "lesson" ? "learning" : state.route;
    const active = parentRoute === item.id;
    return `
      <button class="nav-item ${active ? "is-active" : ""}" type="button" data-route="${item.id}">
        <i class="nav-icon" aria-hidden="true">${item.icon}</i>
        <span>${item.label}</span>
      </button>`;
  }).join("");

  mainNav.innerHTML = markup;
  const mobileItems = state.role === "student"
    ? [{ id: "home", label: "Маршрут", icon: "⌂" }, { id: "progress", label: "Прогресс", icon: "◔" }, { id: "audit", label: "Аудит идей", icon: "◎" }]
    : items;
  mobileNav.innerHTML = mobileItems.map(item => {
    const active = item.id === state.route || (item.id === "home" && ["learning", "module", "lesson"].includes(state.route));
    return `<button class="nav-item ${active ? "is-active" : ""}" type="button" data-route="${item.id}"><i class="nav-icon" aria-hidden="true">${item.icon}</i><span>${item.label}</span></button>`;
  }).join("");

  document.querySelectorAll("[data-role]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.role === state.role);
  });

  const isMentor = state.role === "mentor";
  document.getElementById("profile-name").textContent = isMentor ? "Абубакар" : personal.firstName;
  document.getElementById("profile-role").textContent = isMentor ? "Наставник" : (window.focusUser.format === 'Личное' ? 'Личное наставничество' : 'Групповое наставничество');
  document.getElementById("compact-name").textContent = isMentor ? "Абубакар" : personal.firstName;
  document.querySelectorAll(".avatar").forEach((avatar) => { avatar.textContent = isMentor ? "А" : personal.initial; });
}

function render() {
  document.documentElement.dataset.theme = state.theme || "light";
  document.body.classList.toggle("lesson-focus", state.route === "lesson" && state.lessonFocus !== false);
  renderNavigation();
  const [kicker, title] = pageMeta[state.route] || pageMeta.home;
  pageKicker.textContent = kicker;
  pageTitle.textContent = title;

  const renderers = {
    home: renderStudentHome,
    learning: renderLearning,
    module: renderModule,
    lesson: renderLesson,
    homework: renderHomework,
    audit: renderAudit,
    progress: renderProgress,
    library: renderLibrary,
    profile: renderProfile,
    admin: renderAdmin,
    students: renderStudents,
    review: renderReview,
    program: renderProgram
  };
  const switcher = window.focusUser.role === 'mentor' ? `<div class="panel panel-inner" style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px;flex-wrap:wrap"><strong>${state.role === 'mentor' ? 'Панель наставника' : 'Просмотр как ученик'}</strong><button class="button button-secondary" type="button" data-role="${state.role === 'mentor' ? 'student' : 'mentor'}">${state.role === 'mentor' ? 'Посмотреть как ученик' : 'Вернуться к наставнику'}</button></div>` : '';
  view.innerHTML = switcher + (renderers[state.route] || renderStudentHome)();
}

function getContinueLesson() {
  const availableLessons = allLessons.filter((lesson) => {
    const parent = getLessonModule(lesson.id);
    return !parent || state.moduleStatus[parent.id] === "open";
  });
  return availableLessons.find((lesson) => {
    if (state.completedLessons.includes(lesson.id)) return false;
    return true;
  }) || availableLessons.at(-1) || allLessons[0];
}

function getModuleStartLesson(module) {
  return module.lessons.find((lesson) => !state.completedLessons.includes(lesson.id)) || module.lessons[0];
}

function renderProgress() {
  const count = allLessons.filter(lesson => state.completedLessons.includes(lesson.id)).length;
  const percent = completionPercent();
  const icons = {
    "module-1": '<path d="M12 3a6 6 0 0 0-3.5 10.9c.7.5 1 1.1 1 1.8h5c0-.7.3-1.3 1-1.8A6 6 0 0 0 12 3Z"/><path d="M9.5 19h5M10 16.7h4"/>',
    "module-2": '<rect x="3" y="6" width="18" height="13" rx="3"/><circle cx="12" cy="12.5" r="3.3"/><path d="M8 6l1-2h6l1 2"/>',
    "module-3": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 5v14M16 5v14M3 9h5M16 9h5M3 15h5M16 15h5"/>',
    "module-4": '<path d="M4 19h16M6 16v-4M11 16V9M16 16V5M5 8l5-3 4 2 5-4"/>',
    "module-bonus": '<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M10 6h4M11 18h2"/>'
  };
  return `<section class="section" style="margin-top:0"><div class="section-heading"><div><span class="eyebrow">Обучение</span><h2>Твой прогресс</h2></div></div>
    <div class="panel panel-inner progress-overview"><div class="progress-ring" style="--progress:${percent}%" role="img" aria-label="Пройдено ${percent}% уроков"><div class="progress-ring-inner"><strong>${percent}%</strong><span>пройдено</span></div></div><div class="progress-overview-copy"><h3>Продолжай в своём темпе</h3><p>Просмотрено ${count} из ${allLessons.length} уроков</p></div></div>
    <div class="panel panel-inner" style="margin-top:16px"><div class="progress-modules">${modules.map(module => {
      const completed = module.lessons.filter(lesson => state.completedLessons.includes(lesson.id)).length;
      return `<div class="progress-module"><span class="progress-module-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[module.id] || icons["module-bonus"]}</svg></span><strong>${escapeHTML(module.title)}</strong><span class="progress-module-count">${completed} из ${module.lessons.length}</span></div>`;
    }).join("")}</div></div>
    <p style="color:var(--muted);margin-top:16px">Отметки сохраняются в этом браузере.</p>
    <button class="button button-primary" type="button" data-route="home">К модулям</button>
    </section>`;
}

function renderStudentHome() {
  return `
    <section class="section" style="margin-top:0">
      <section class="intro-lesson" aria-labelledby="intro-lesson-title">
        <h2 id="intro-lesson-title">Вводный урок</h2>
        <div class="intro-video">
          <iframe src="https://kinescope.io/embed/vAfys9NyhR65EeGgSazgjT" title="Вводный урок" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>
        </div>
      </section>
      <div class="section-heading">
        <div><span class="eyebrow">Программа</span><h2>Модули FOCUS</h2></div>
      </div>
      <div class="module-grid">${modules.map(renderModuleCard).join("")}</div>
    </section>`;
}

function renderModuleCard(module) {
  const isOpen = state.moduleStatus[module.id] === "open";
  return `
    <article class="module-card ${isOpen ? "is-open" : "is-locked"}" data-index="${module.index}" data-module-card="${module.id}" tabindex="0" role="button" aria-label="${isOpen ? `Открыть модуль ${module.title}` : `Модуль ${module.title} откроется скоро`}">
      <div class="module-card-media" aria-hidden="true">
        <img src="${module.image}" alt="" loading="lazy" decoding="async" style="object-position:${module.imagePosition}" />
      </div>
      <h3>${module.title}</h3>
    </article>`;
}

function renderLearning() {
  const personal = getPersonalContext();
  const progress = completionPercent();
  const nextLesson = getContinueLesson();
  return `
    <section class="hero" style="min-height:300px">
      <div class="hero-copy">
        <span class="eyebrow">Программа для сферы «${escapeHTML(personal.sphere)}»</span>
        <h2 style="font-size:clamp(2.4rem,5vw,4.8rem)">Не смотри уроки. <em>Собирай результат.</em></h2>
        <p>Твоя цель — ${escapeHTML(personal.goal)}. Поэтому каждый модуль заканчивается конкретной работой, которую можно показать аудитории или клиенту.</p>
        <button class="button button-primary" type="button" data-lesson="${nextLesson.id}">Продолжить с моего места</button>
      </div>
      <div class="hero-panel">
        <span class="eyebrow">Личный прогресс</span>
        <div>
          <div class="hero-panel-number">${progress}%</div>
          <h3 style="font-size:1.35rem;margin:12px 0 8px">${escapeHTML(nextLesson.title)}</h3>
          <p>Следующий материал</p>
        </div>
        <div class="progress-track"><span style="width:${progress}%"></span></div>
      </div>
    </section>
    <section class="section">
      <div class="section-heading">
        <div><span class="eyebrow">4 модуля + бонус</span><h2>Твоя программа FOCUS</h2></div>
        <p>Закрытые модули открываются по мере готовности, чтобы ты не распылялся и доводил работу до результата.</p>
      </div>
      <div class="module-grid">${modules.map(renderModuleCard).join("")}</div>
    </section>`;
}

function renderModule() {
  const module = getModule(state.selectedModule);
  const isOpen = state.moduleStatus[module.id] === "open";
  if (!isOpen) {
    return `
      <section class="empty-state panel">
        <div><span class="eyebrow">${module.week}</span><strong>${module.title}</strong><p>Откроется скоро.</p><div class="button-row" style="justify-content:center;margin-top:20px"><button class="button button-primary" type="button" data-route="learning">Вернуться к программе</button></div></div>
      </section>`;
  }
  const completed = module.lessons.filter((lesson) => state.completedLessons.includes(lesson.id)).length;
  return `
    <section class="lesson-header">
      <div><span class="eyebrow">${module.week} · ${completed}/${module.lessons.length} завершено</span><h2>${module.title}</h2></div>
      <button class="button button-secondary" type="button" data-route="learning">Все модули</button>
    </section>
    <section class="split-layout">
      <div class="panel">
        <div class="panel-header"><h3>Уроки модуля</h3><span class="tag green">${module.lessons.length} уроков</span></div>
        <div class="lesson-list">${module.lessons.map((lesson, index) => renderLessonRow(lesson, index + 1)).join("")}</div>
      </div>
      <aside class="panel panel-inner">
        <span class="eyebrow">Результат модуля</span>
        <h3 style="font-size:1.6rem">${module.result}</h3>
        <p style="color:var(--muted)">${module.description}</p>
        <div class="module-practice-block">
          <span class="eyebrow">Практика</span>
          <ul class="checklist">${module.practice.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
        <div class="progress-track" style="margin-top:24px"><span style="width:${Math.round(completed / module.lessons.length * 100)}%"></span></div>
      </aside>
    </section>`;
}

function renderLessonRow(lesson, index) {
  const done = state.completedLessons.includes(lesson.id);
  return `
    <article class="lesson-row" data-lesson="${lesson.id}" tabindex="0">
      <span class="lesson-check ${done ? "is-done" : ""}">${done ? "✓" : String(index).padStart(2, "0")}</span>
      <div><strong>${lesson.title}</strong><small>${lesson.description}</small></div>
      <div class="lesson-meta"><span>${done ? "Пройден" : "Урок"}</span></div>
    </article>`;
}

function renderLesson() {
  const lesson = getLesson(state.selectedLesson);
  const parent = getLessonModule(lesson.id);
  const lessons = parent ? parent.lessons : [introLesson];
  const index = lessons.findIndex(item => item.id === lesson.id);
  const next = lessons[index + 1];
  const done = state.completedLessons.includes(lesson.id);
  const comments = state.comments[lesson.id] || [];
  const completed = lessons.filter(item => state.completedLessons.includes(item.id)).length;
  return `
    <section class="simple-lesson">
      <div class="lesson-controls"><button class="button button-secondary button-small" type="button" data-focus-toggle aria-label="Показать или скрыть меню">☰</button><button class="button button-secondary button-small" type="button" data-theme-toggle>◐ Тема</button><button class="text-link" type="button" data-route="learning">К программе</button></div>
      <div class="lesson-columns"><div class="lesson-content">
      <span class="eyebrow">${parent ? parent.title : 'Вводный урок'}</span><h2>${lesson.title}</h2>
      ${lesson.videoId ? `<div class="video-stage" style="position:relative;display:block;aspect-ratio:16/9;min-height:0;overflow:hidden"><button type="button" data-play-lesson-video="${escapeHTML(lesson.videoId)}" data-video-title="${escapeHTML(lesson.title)}" aria-label="Смотреть урок: ${escapeHTML(lesson.coverTitle || lesson.title)}" style="position:absolute;inset:0;width:100%;height:100%;display:block;overflow:hidden;margin:0;padding:0;border:0;border-radius:inherit;background:#131210;color:#f4f0e8;cursor:pointer;font:inherit">${lesson.poster ? `<img src="${escapeHTML(lesson.poster)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" />` : ""}<span aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,9,.64),rgba(10,10,9,.48) 45%,rgba(10,10,9,.7))"></span><span style="position:absolute;top:11%;left:5%;right:5%;font-size:clamp(20px,3.8vw,60px);font-weight:700;letter-spacing:-.04em;line-height:1.08;text-align:center">${escapeHTML(lesson.coverTitle || lesson.title)}</span><span aria-hidden="true" style="position:absolute;left:50%;top:55%;transform:translate(-50%,-50%);display:grid;place-items:center;width:clamp(48px,7vw,88px);height:clamp(48px,7vw,88px);border-radius:50%;background:#d4bea0;color:#131210;box-shadow:0 6px 30px rgba(0,0,0,.25)"><svg viewBox="0 0 24 24" fill="currentColor" style="width:42%;height:42%;margin-left:5%"><path d="M7 4.5v15L20 12Z"/></svg></span><span style="position:absolute;left:5%;right:5%;bottom:10%;font-size:clamp(12px,1.4vw,20px);font-weight:600;text-align:center">Смотреть урок</span></button></div><p style="color:var(--muted);margin:18px 0 24px">${escapeHTML(lesson.description)}</p>` : `<div class="video-stage"><span class="video-label">Видео будет добавлено наставником</span></div>`}
      <div class="lesson-forms"><section class="panel panel-inner"><h3>Комментарий</h3>${comments.map(c => `<p>${escapeHTML(c.text)}</p>`).join('')}<form id="comment-form" class="form-grid"><input type="hidden" name="lessonId" value="${lesson.id}"><div class="field full"><textarea name="text" required placeholder="Напиши комментарий"></textarea></div><button class="button button-secondary" type="submit">Отправить</button></form></section>
      <section class="panel panel-inner"><h3>Домашнее задание</h3><p>${escapeHTML(lesson.homework)}</p>${lesson.homeworkTasks ? `<ol style="padding-left:22px;line-height:1.6">${lesson.homeworkTasks.map(task => `<li style="margin-bottom:8px">${escapeHTML(task)}</li>`).join("")}</ol>` : ""}<form id="assignment-form" class="form-grid"><input type="hidden" name="lessonId" value="${lesson.id}"><div class="field full"><textarea name="text" required placeholder="Что ты сделал?"></textarea></div><div class="field full"><input name="file" type="file" aria-label="Прикрепить файл"></div><button class="button button-primary" type="submit">Отправить</button></form></section></div>
      <div class="lesson-bottom"><button class="button button-secondary" data-complete="${lesson.id}" type="button">${done ? '✓ Урок просмотрен' : 'Отметить урок как просмотрено'}</button>${next ? `<button class="button button-primary" type="button" data-lesson="${next.id}">Перейти к следующему уроку</button>` : '<button class="button button-primary" type="button" data-route="learning">К программе</button>'}</div>
      </div><aside class="lesson-roadmap" aria-label="Уроки модуля"><div class="roadmap-summary"><span class="eyebrow">Уроки модуля</span><div><h3>${parent ? parent.title : 'Обучение'}</h3></div><small>${completed} из ${lessons.length} просмотрено</small></div><nav class="roadmap-list">${lessons.map((item, i) => { const active = item.id === lesson.id; const itemDone = state.completedLessons.includes(item.id); return `<button class="roadmap-step ${active ? 'is-active' : ''} ${itemDone ? 'is-done' : ''}" type="button" data-lesson="${item.id}" ${active ? 'aria-current="step"' : ''}><span class="roadmap-step-marker">${itemDone ? '✓' : i + 1}</span><span class="roadmap-step-copy"><strong>${item.title}</strong></span></button>`; }).join('')}</nav></aside></div>
    </section>`;
}

function renderHomework() {
  const submissions = state.submissions;
  return `
    <section class="section-heading" style="margin-top:0">
      <div><span class="eyebrow">Практика</span><h2>Мои домашние задания</h2></div>
      <p>Здесь собраны отправленные работы, статус проверки и замечания наставника.</p>
    </section>
    <section class="panel">
      ${submissions.length ? `<div class="submission-list">${submissions.map((item) => {
        const lesson = getLesson(item.lessonId);
        return `<article class="submission-row"><span class="lesson-check ${item.status === "success" ? "is-done" : ""}">${item.status === "success" ? "✓" : "●"}</span><div><strong>${lesson.title}</strong><small>${escapeHTML(item.fileName || "Без файла")} · ${escapeHTML(item.submittedAt)}</small><p>${escapeHTML(item.text)}</p>${item.feedback ? `<p style="color:var(--green-soft)">Ответ наставника: ${escapeHTML(item.feedback)}</p>` : ""}</div><span class="status-badge ${item.status}">${statusLabel(item.status)}</span></article>`;
      }).join("")}</div>` : `<div class="empty-state"><div><strong>Ты ещё не отправлял работы</strong><p>Открой первый урок, выполни задание и отправь результат наставнику.</p><div class="button-row" style="justify-content:center;margin-top:20px"><button class="button button-primary" type="button" data-lesson="m1-l1">Открыть первый урок</button></div></div></div>`}
    </section>`;
}

function renderAudit() {
  if (state.audit) return renderAuditResult();
  return `
    <section class="audit-hero">
      <article class="audit-intro">
        <span class="eyebrow">FOCUS AUDIT</span>
        <h2>Найдём идеи <span style="color:var(--green)">в тебе, а не у конкурентов</span></h2>
        <p>Экспертные ответы покажут твою компетентность, личные раскроют характер, а жизненные превратят обычные события в сюжеты для Reels.</p>
      </article>
      <aside class="audit-score">
        <span class="eyebrow">Вопросов</span>
        <strong>13</strong>
        <p>Примерно 12 минут. В конце ты получишь 15 идей в трёх направлениях.</p>
      </aside>
    </section>
    <form id="audit-form" class="audit-form">
      <section class="audit-section audit-section-base">
        <div class="audit-section-head"><span class="audit-section-icon">00</span><div><span class="eyebrow">Основа</span><h3>О тебе и задаче</h3><p>Чтобы идеи были связаны с твоей сферой и нужной аудиторией.</p></div></div>
        <div class="form-grid">
          <div class="field"><label for="audit-name">Как тебя зовут?</label><input id="audit-name" name="name" required placeholder="Имя" /></div>
          <div class="field"><label for="audit-sphere">Твоя сфера</label><input id="audit-sphere" name="sphere" required placeholder="Например, поставки из Китая" /></div>
          <div class="field full"><label for="audit-goal">Какой результат должен дать тебе контент?</label><textarea id="audit-goal" name="goal" required placeholder="Например, получать обращения на услугу и стать узнаваемым специалистом"></textarea></div>
          <div class="field full"><label for="audit-audience">Для кого ты хочешь снимать?</label><textarea id="audit-audience" name="audience" required placeholder="Опиши конкретного человека, клиента или бизнес"></textarea></div>
        </div>
      </section>
      <section class="audit-section is-expert">
        <div class="audit-section-head"><span class="audit-section-icon">01</span><div><span class="eyebrow">Экспертность</span><h3>Что ты знаешь и умеешь</h3><p>Эти ответы превратятся в полезные ролики, разборы и доказательства опыта.</p></div></div>
        <div class="form-grid">
          <div class="field full"><label for="audit-expert-result">Какой результат ты умеешь получать для себя или клиентов?</label><textarea id="audit-expert-result" name="expert_result" required placeholder="Конкретный результат, цифра, изменение до и после"></textarea></div>
          <div class="field full"><label for="audit-client-question">Какой вопрос тебе задают чаще всего?</label><textarea id="audit-client-question" name="client_question" required placeholder="Запиши вопрос словами клиента"></textarea></div>
          <div class="field full"><label for="audit-expert-process">Какой рабочий процесс ты можешь показать изнутри?</label><textarea id="audit-expert-process" name="expert_process" required placeholder="Подготовка, проверка, поиск решения, работа на объекте..."></textarea></div>
        </div>
      </section>
      <section class="audit-section is-personal">
        <div class="audit-section-head"><span class="audit-section-icon">02</span><div><span class="eyebrow">Личность</span><h3>Почему аудитории запомнить именно тебя</h3><p>Истории, ценности и позиция создают связь сильнее, чем сухая польза.</p></div></div>
        <div class="form-grid">
          <div class="field full"><label for="audit-personal-story">Как ты пришёл в свою сферу?</label><textarea id="audit-personal-story" name="personal_story" required placeholder="С чего всё началось, что повлияло на выбор"></textarea></div>
          <div class="field full"><label for="audit-personal-value">Какой принцип ты не готов нарушать в работе и жизни?</label><textarea id="audit-personal-value" name="personal_value" required placeholder="Правило, ценность или граница, которой ты придерживаешься"></textarea></div>
          <div class="field full"><label for="audit-personal-opinion">С чем в своей сфере ты не согласен?</label><textarea id="audit-personal-opinion" name="personal_opinion" required placeholder="Популярное мнение или подход, который ты считаешь неправильным"></textarea></div>
        </div>
      </section>
      <section class="audit-section is-life">
        <div class="audit-section-head"><span class="audit-section-icon">03</span><div><span class="eyebrow">Жизнь</span><h3>Что уже происходит вокруг тебя</h3><p>Не нужно придумывать образ — покажем настоящие моменты, которые поддерживают твою историю.</p></div></div>
        <div class="form-grid">
          <div class="field full"><label for="audit-life-routine">Что регулярно происходит в твоём дне?</label><textarea id="audit-life-routine" name="life_routine" required placeholder="Дорога, встречи, тренировки, работа, учёба, семья, подготовка"></textarea></div>
          <div class="field full"><label for="audit-life-people">Какие люди или места часто рядом с тобой?</label><textarea id="audit-life-people" name="life_people" required placeholder="Команда, клиенты, офис, город, любимое место"></textarea></div>
          <div class="field full"><label for="audit-life-event">Что произошло с тобой за последнюю неделю?</label><textarea id="audit-life-event" name="life_event" required placeholder="Новая задача, ошибка, победа, разговор, покупка или неожиданное наблюдение"></textarea></div>
        </div>
      </section>
      <button class="button button-primary audit-submit" type="submit">Получить 15 идей для Reels</button>
    </form>`;
}

function renderAuditResult() {
  const audit = state.audit;
  const name = audit.name || "Участник";
  const sphere = audit.sphere || "твоя сфера";
  const goal = audit.goal || "развивать контент и привлекать свою аудиторию";
  const audience = audit.audience || "твои будущие клиенты и зрители";
  const expertResult = audit.expert_result || audit.strength || "результат, который ты уже умеешь получать";
  const clientQuestion = audit.client_question || "Как понять, что мне это подходит?";
  const expertProcess = audit.expert_process || "один рабочий процесс от подготовки до результата";
  const personalStory = audit.personal_story || "путь, который привёл тебя в эту сферу";
  const personalValue = audit.personal_value || "принцип, на котором ты строишь свою работу";
  const personalOpinion = audit.personal_opinion || "подход, с которым ты не согласен";
  const lifeRoutine = audit.life_routine || "обычный рабочий день";
  const lifePeople = audit.life_people || "люди и места, которые окружают тебя каждый день";
  const lifeEvent = audit.life_event || "одно событие этой недели";
  const ideaGroups = [
    {
      className: "is-expert",
      index: "01",
      title: "Экспертные идеи",
      description: "Раскрывают знания, опыт и способ мышления.",
      ideas: [
        `Ответь на вопрос клиента: «${clientQuestion}» — коротко, конкретно и на одном примере.`,
        `Покажи изнутри: ${expertProcess}. Объясни три решения, которые зритель обычно не замечает.`,
        `Разбери путь к результату «${expertResult}»: что было в начале, что ты сделал и что изменилось.`,
        `Назови три ошибки, которые чаще всего мешают людям получить результат в сфере «${sphere}».`,
        `Сними мини-кейс для аудитории «${audience}»: проблема, твоё решение и итог без лишней рекламы.`
      ]
    },
    {
      className: "is-personal",
      index: "02",
      title: "Личные идеи",
      description: "Помогают запомнить тебя и почувствовать твою позицию.",
      ideas: [
        `Расскажи историю «Как я пришёл в ${sphere}»: ${personalStory}.`,
        `Объясни принцип, который влияет на твою работу: ${personalValue}. Покажи его на реальной ситуации.`,
        `Сними честное мнение: «Почему я не согласен с этим подходом» — ${personalOpinion}.`,
        `Расскажи о решении, которое было страшно принять, но оно изменило твой путь как специалиста.`,
        `Назови одну вещь, которую люди неверно понимают о тебе, и покажи, как всё обстоит на самом деле.`
      ]
    },
    {
      className: "is-life",
      index: "03",
      title: "Идеи из жизни",
      description: "Показывают настоящую среду, ритм и контекст твоей работы.",
      ideas: [
        `Сними один обычный фрагмент дня — ${lifeRoutine} — и добавь одну мысль, которая связана с твоей целью.`,
        `Покажи, что обычно остаётся за кадром до начала основной работы в сфере «${sphere}».`,
        `Сделай короткий портрет места или человека: ${lifePeople}. Объясни, почему это часть твоего пути.`,
        `Преврати событие недели в историю: ${lifeEvent}. Начни с момента, который тебя удивил.`,
        `Запиши одно маленькое наблюдение дня и свяжи его с тем, чему оно научило тебя в работе.`
      ]
    }
  ];
  return `
    <section class="audit-result">
      <div class="audit-result-heading"><span class="eyebrow">FOCUS AUDIT · готово</span><span class="audit-result-count">15 идей</span></div>
      <h2>${escapeHTML(name)}, вот твои три линии контента</h2>
      <p>Сфера: <strong>${escapeHTML(sphere)}</strong>. Цель: ${escapeHTML(goal)}. Выбери три идеи на неделю и преврати их в сценарии в первом модуле.</p>
      <div class="audit-result-groups">
        ${ideaGroups.map((group) => `<section class="audit-result-group ${group.className}"><div class="audit-result-group-head"><span>${group.index}</span><div><h3>${group.title}</h3><p>${group.description}</p></div></div><ol class="audit-idea-list">${group.ideas.map((idea) => `<li class="audit-idea-item"><span>Идея</span><p>${escapeHTML(idea)}</p></li>`).join("")}</ol></section>`).join("")}
      </div>
      <div class="button-row" style="margin-top:24px">
        <button class="button button-primary" type="button" data-lesson="m1-l5">Перейти к сценариям</button>
        <button class="button button-secondary" type="button" data-reset-audit>Пройти аудит заново</button>
      </div>
    </section>`;
}

function renderLibrary() {
  let lessons = allLessons;
  if (state.libraryFilter === "completed") lessons = lessons.filter((lesson) => state.completedLessons.includes(lesson.id));
  if (state.libraryFilter === "favorites") lessons = lessons.filter((lesson) => state.favorites.includes(lesson.id));
  return `
    <section class="section-heading" style="margin-top:0">
      <div><span class="eyebrow">Все материалы</span><h2>Библиотека</h2></div>
      <p>Возвращайся к завершённым урокам и сохраняй важные материалы в избранное.</p>
    </section>
    <div class="filter-row">
      ${[["all", "Все уроки"], ["completed", "Пройденные"], ["favorites", "Избранное"]].map(([id, label]) => `<button class="filter-button ${state.libraryFilter === id ? "is-active" : ""}" type="button" data-filter="${id}">${label}</button>`).join("")}
    </div>
    ${lessons.length ? `<section class="library-grid">${lessons.map((lesson) => {
      const parent = getLessonModule(lesson.id);
      const favorite = state.favorites.includes(lesson.id);
      return `<article class="library-card"><div class="library-card-top"><span class="tag ${state.completedLessons.includes(lesson.id) ? "green" : ""}">${parent ? parent.week : "Старт"}</span><button class="favorite-button ${favorite ? "is-active" : ""}" type="button" data-favorite="${lesson.id}" aria-label="Добавить в избранное">★</button></div><h3>${lesson.title}</h3><p>${lesson.description}</p><div class="library-card-footer"><span></span><button class="text-link" type="button" data-lesson="${lesson.id}">Открыть урок</button></div></article>`;
    }).join("")}</section>` : `<section class="empty-state panel"><div><strong>Здесь пока пусто</strong><p>Материалы появятся после прохождения уроков или добавления в избранное.</p></div></section>`}`;
}

function renderProfile() {
  const isMentor = state.role === "mentor";
  const personal = getPersonalContext();
  return `
    <section class="profile-layout">
      <article class="profile-card">
        <span class="avatar">${isMentor ? "А" : personal.initial}</span>
        <h2>${isMentor ? "Абубакар" : escapeHTML(personal.name)}</h2>
        <p>${isMentor ? "Наставник по съёмке и контенту" : `${escapeHTML(personal.sphere)} · личный маршрут FOCUS`}</p>
        <div class="detail-list">
          <div class="detail-row"><span>Роль</span><strong>${isMentor ? "Наставник" : "Ученик"}</strong></div>
          <div class="detail-row"><span>Старт</span><strong>1 декабря</strong></div>
          <div class="detail-row"><span>Финиш</span><strong>31 декабря</strong></div>
          <div class="detail-row"><span>Прогресс</span><strong>${isMentor ? `${state.students.length} ученика` : `${completionPercent()}%`}</strong></div>
        </div>
      </article>
      <article class="panel panel-inner">
        <span class="eyebrow">О платформе</span>
        <h2 style="font-size:clamp(1.8rem,4vw,3.2rem);letter-spacing:-.05em">Практика на реальном проекте</h2>
        <p style="color:var(--muted);max-width:720px">Здесь нет отдельных упражнений ради упражнения. Каждый урок помогает создать контент для профессии, бизнеса или личного направления ученика.</p>
        <div class="admin-card-grid" style="margin-top:28px">
          <div class="admin-card"><span class="tag green">Уроки</span><h3>Коротко и по делу</h3><p>Смотри материал и сразу переходи к практике.</p></div>
          <div class="admin-card"><span class="tag green">Обратная связь</span><h3>Разбор каждой работы</h3><p>Работа принимается или возвращается с конкретным замечанием.</p></div>
          <div class="admin-card"><span class="tag green">Офлайн</span><h3>Встречи в Грозном</h3><p>Закрепляем съёмку и работу с кадром на практике.</p></div>
        </div>
      </article>
    </section>`;
}

function renderAdmin() { return renderStudents(); }
function renderStudents() {
  return `<section class="section-heading" style="margin-top:0"><div><span class="eyebrow">Панель наставника</span><h2>Ученики FOCUS</h2></div></section>
    <section class="panel panel-inner"><div class="lesson-list">${serverStudents.length ? serverStudents.map(s => `<div class="lesson-row" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><strong style="overflow-wrap:anywhere">${escapeHTML(s.email)}</strong><small>${s.revoked ? 'Доступ закрыт' : s.entered ? 'Входил в обучение' : 'Доступ открыт · ещё не входил'}</small></div>${s.revoked ? '' : `<button class="button button-secondary" type="button" data-revoke-student="${escapeHTML(s.email)}">Закрыть доступ</button>`}</div>`).join('') : '<p>Загружаем список учеников…</p>'}</div></section>`;
}
function renderReviewRow(item) {
  const lesson = getLesson(item.lessonId);
  return `<article class="submission-row"><span class="avatar">${escapeHTML(item.owner.at(-1))}</span><div><strong>${escapeHTML(item.owner)} · ${lesson.title}</strong><small>${escapeHTML(item.direction)} · ${escapeHTML(item.submittedAt)}</small><p>${escapeHTML(item.text)}</p><small>Файл: ${escapeHTML(item.fileName || "не приложен")}</small></div><span class="status-badge ${item.status}">${statusLabel(item.status)}</span></article>`;
}

function renderReview() {
  return `
    <section class="section-heading" style="margin-top:0">
      <div><span class="eyebrow">Обратная связь</span><h2>Проверка работ</h2></div>
      <p>Принимай результат или возвращай его на доработку с коротким пояснением.</p>
    </section>
    <section class="panel">
      ${state.reviewItems.length ? `<div class="submission-list">${state.reviewItems.map((item) => {
        const lesson = getLesson(item.lessonId);
        return `<article class="submission-row" style="align-items:start"><span class="avatar">${escapeHTML(item.owner.at(-1))}</span><div><strong>${escapeHTML(item.owner)} · ${lesson.title}</strong><small>${escapeHTML(item.direction)} · ${escapeHTML(item.submittedAt)}</small><p>${escapeHTML(item.text)}</p><small>Файл: ${escapeHTML(item.fileName || "не приложен")}</small>${item.feedback ? `<p style="color:var(--green-soft)">Комментарий: ${escapeHTML(item.feedback)}</p>` : ""}<div class="button-row" style="margin-top:14px"><button class="button button-primary button-small" type="button" data-review-action="success" data-review-id="${item.id}">Принять</button><button class="button button-secondary button-small" type="button" data-review-action="revision" data-review-id="${item.id}">На доработку</button></div></div><span class="status-badge ${item.status}">${statusLabel(item.status)}</span></article>`;
      }).join("")}</div>` : `<div class="empty-state"><div><strong>Работ пока нет</strong><p>Здесь появятся домашние задания учеников.</p></div></div>`}
    </section>`;
}

function renderProgram() {
  return `
    <section class="section-heading" style="margin-top:0">
      <div><span class="eyebrow">Четыре недели</span><h2>Программа обучения</h2></div>
      <p>Открывай модули по расписанию. Изменение сразу отражается в режиме ученика этого браузера.</p>
    </section>
    <section class="admin-card-grid">
      ${modules.map((module) => {
        const open = state.moduleStatus[module.id] === "open";
        return `<article class="admin-card"><div style="display:flex;justify-content:space-between;gap:12px"><span class="tag ${open ? "green" : ""}">${module.week}</span><span class="status-badge ${open ? "open" : ""}">${open ? "Открыт" : "Закрыт"}</span></div><h3>${module.title}</h3><p>${module.lessons.length} уроков · ${open ? "Открыт" : "Откроется скоро"}</p><div class="button-row"><button class="button ${open ? "button-secondary" : "button-primary"} button-small" type="button" data-module-action="${open ? "lock" : "open"}" data-module-id="${module.id}">${open ? "Закрыть модуль" : "Открыть модуль"}</button><button class="button button-secondary button-small" type="button" data-module="${module.id}">Посмотреть</button></div></article>`;
      }).join("")}
    </section>
    <section class="section panel panel-inner">
      <span class="eyebrow">Материалы</span>
      <h3 style="font-size:1.7rem">Видео ещё не добавлены</h3>
      <p style="color:var(--muted);max-width:760px">Структура уроков уже готова. Следующим этапом подключим настоящие видео, файлы и управление содержанием без редактирования кода.</p>
    </section>`;
}

function openModal(content) {
  modalContent.innerHTML = content;
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function openStudentModal() {
  return openModal(`<h2 id="modal-title">Пригласить ученика</h2><form id="invite-student-form" class="form-grid"><div class="field full"><label for="student-name">Имя ученика</label><input id="student-name" name="name" minlength="2" maxlength="80" required></div><div class="field full"><label for="student-format">Формат</label><select id="student-format" name="format"><option>Групповое</option><option>Личное</option></select></div><div class="field full"><button class="button button-primary" type="submit">Создать ссылку</button></div><p class="field full" id="invite-error" role="alert"></p></form>`);
  openModal(`
    <h2 id="modal-title">Добавить ученика</h2>
    <form id="add-student-form" class="form-grid">
      <div class="field full"><label for="student-name">Имя</label><input id="student-name" name="name" required placeholder="Имя ученика" /></div>
      <div class="field full"><label for="student-direction">Сфера</label><input id="student-direction" name="direction" required placeholder="Например, поставки из Китая" /></div>
      <div class="field"><label for="student-format">Формат</label><select id="student-format" name="format"><option>Группа</option><option>Личное</option></select></div>
      <div class="field"><label for="student-deadline">Дедлайн</label><input id="student-deadline" name="deadline" value="31 декабря" /></div>
      <div class="field full"><button class="button button-primary" type="submit">Добавить в поток</button></div>
    </form>`);
}

document.addEventListener("click", async (event) => {
  if (document.body.classList.contains("menu-open") &&
      !document.getElementById("sidebar").contains(event.target) &&
      !document.getElementById("mobile-menu").contains(event.target)) {
    document.body.classList.remove("menu-open");
    return;
  }
  const videoCover = event.target.closest("[data-play-lesson-video]");
  if (videoCover) {
    const frame = document.createElement('iframe');
    frame.src = 'https://kinescope.io/embed/' + encodeURIComponent(videoCover.dataset.playLessonVideo) + '?autoplay=1';
    frame.title = videoCover.dataset.videoTitle;
    frame.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    frame.allowFullscreen = true;
    frame.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
    videoCover.replaceWith(frame);
    return;
  }
  const revoke = event.target.closest("[data-revoke-student]");
  if (revoke && window.focusUser.role === 'mentor') {
    const email = revoke.dataset.revokeStudent;
    if (!window.confirm(`Закрыть доступ для ${email}?`)) return;
    revoke.disabled = true;
    try {
      const response = await fetch('/api/access?action=revoke-student', { method:'POST', credentials:'same-origin', headers:{'Content-Type':'application/json'}, body:JSON.stringify({email}) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Ошибка');
      showToast('Доступ закрыт'); await refreshStudents();
    } catch (error) { revoke.disabled = false; showToast(error.message || 'Не удалось закрыть доступ'); }
    return;
  }
  if (event.target.closest("[data-theme-toggle]")) { state.theme = (state.theme || "light") === "dark" ? "light" : "dark"; saveState(); return render(); }
  if (event.target.closest("[data-focus-toggle]")) { state.lessonFocus = state.lessonFocus === false; saveState(); return render(); }
  const roleButton = event.target.closest("[data-role]");
  if (roleButton) return setRole(roleButton.dataset.role);

  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    event.preventDefault();
    return setRoute(routeButton.dataset.route);
  }

  const moduleButton = event.target.closest("[data-module], [data-module-card]");
  if (moduleButton) {
    const module = getModule(moduleButton.dataset.module || moduleButton.dataset.moduleCard);
    if (state.role === "student" && state.moduleStatus[module.id] !== "open") {
      return showToast(`Откроется скоро`);
    }
    const lesson = getModuleStartLesson(module);
    return setRoute("lesson", { selectedModule: module.id, selectedLesson: lesson.id });
  }

  const lessonButton = event.target.closest("[data-lesson]");
  if (lessonButton) {
    const lesson = getLesson(lessonButton.dataset.lesson);
    const parent = getLessonModule(lesson.id);
    if (state.role === "student" && parent && state.moduleStatus[parent.id] !== "open") {
      return showToast(`Откроется скоро`);
    }
    return setRoute("lesson", { selectedLesson: lesson.id });
  }

  const completeButton = event.target.closest("[data-complete]");
  if (completeButton) {
    const id = completeButton.dataset.complete;
    state.completedLessons = state.completedLessons.includes(id)
      ? state.completedLessons.filter((lessonId) => lessonId !== id)
      : [...state.completedLessons, id];
    saveState();
    showToast(state.completedLessons.includes(id) ? "Урок отмечен как пройденный" : "Отметка снята");
    return render();
  }

  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    state.favorites = state.favorites.includes(id)
      ? state.favorites.filter((lessonId) => lessonId !== id)
      : [...state.favorites, id];
    saveState();
    showToast(state.favorites.includes(id) ? "Урок добавлен в избранное" : "Урок удалён из избранного");
    return render();
  }

  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    state.libraryFilter = filterButton.dataset.filter;
    saveState();
    return render();
  }

  const reviewButton = event.target.closest("[data-review-action]");
  if (reviewButton) {
    const action = reviewButton.dataset.reviewAction;
    const item = state.reviewItems.find((review) => review.id === reviewButton.dataset.reviewId);
    if (!item) return;
    item.status = action;
    item.feedback = action === "success" ? "Работа принята. Переходи к следующему уроку." : "Доработай работу с учётом основной мысли урока и отправь повторно.";
    saveState();
    showToast(action === "success" ? "Работа принята" : "Работа возвращена на доработку");
    return render();
  }

  const moduleAction = event.target.closest("[data-module-action]");
  if (moduleAction) {
    const id = moduleAction.dataset.moduleId;
    state.moduleStatus[id] = moduleAction.dataset.moduleAction === "open" ? "open" : "locked";
    saveState();
    showToast(state.moduleStatus[id] === "open" ? "Модуль открыт ученикам" : "Модуль закрыт");
    return render();
  }

  if (event.target.closest("[data-open-student-modal]")) return openStudentModal();

  if (event.target.closest("[data-video-placeholder]")) return showToast("Сюда будет подключено настоящее видео урока");

  if (event.target.closest("[data-reset-audit]")) {
    state.audit = null;
    saveState();
    return render();
  }
});

document.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);

  if (form.id === 'invite-student-form') {
    const button = form.querySelector('button'); button.disabled = true;
    try { const response = await fetch('/api/access?action=invite', { method:'POST', credentials:'same-origin', headers:{'Content-Type':'application/json'}, body:JSON.stringify({name:data.get('name'),format:data.get('format')}) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Ошибка'); openModal(`<h2 id="modal-title">Ссылка для ученика</h2><p>Действует 7 дней и активируется один раз на одном браузере.</p><div class="field"><label for="invite-link">Ссылка</label><input id="invite-link" readonly></div><div class="button-row" style="margin-top:16px"><button class="button button-primary" type="button" id="copy-invite">Скопировать ссылку</button></div><p>Отправь её лично ученику.</p>`); document.getElementById('invite-link').value = result.url; document.getElementById('copy-invite').addEventListener('click', async () => { try { await navigator.clipboard.writeText(result.url); showToast('Ссылка скопирована'); } catch { document.getElementById('invite-link').select(); showToast('Выдели и скопируй ссылку'); } }); refreshStudents(); }
    catch (error) { form.querySelector('#invite-error').textContent = error.message; button.disabled = false; }
    return;
  }

  if (form.id === "assignment-form") {
    const file = data.get("file");
    const lessonId = data.get("lessonId");
    const item = {
      id: `sub-${Date.now()}`,
      lessonId,
      text: data.get("text"),
      fileName: file?.name || "Без файла",
      status: "review",
      submittedAt: "Только что"
    };
    state.submissions.unshift(item);
    state.reviewItems.unshift({ ...item, owner: "Участник", direction: "Текущий ученик" });
    saveState();
    form.reset();
    showToast("Домашнее задание отправлено на проверку");
    return;
  }

  if (form.id === "comment-form") {
    const lessonId = data.get("lessonId");
    state.comments[lessonId] ||= [];
    state.comments[lessonId].push({ text: data.get("text"), date: "Только что" });
    saveState();
    showToast("Комментарий отправлен");
    return render();
  }

  if (form.id === "audit-form") {
    state.audit = Object.fromEntries(data.entries());
    saveState();
    showToast("15 идей для Reels готовы");
    return render();
  }

  if (form.id === "add-student-form") {
    state.students.push({
      id: `s-${Date.now()}`,
      name: data.get("name"),
      direction: data.get("direction"),
      format: data.get("format"),
      progress: 0,
      lastSeen: "Доступ ещё не получен",
      deadline: data.get("deadline") || "31 декабря"
    });
    saveState();
    closeModal();
    showToast("Ученик добавлен в поток");
    return render();
  }
});

document.getElementById("mobile-menu").addEventListener("click", () => document.body.classList.toggle("menu-open"));
document.getElementById("notifications-button").addEventListener("click", () => showToast("Новых уведомлений пока нет"));
document.getElementById("modal-close").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (event) => { if (event.target === modalBackdrop) closeModal(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".lesson-row[data-lesson]")) {
    event.preventDefault();
    event.target.click();
  }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".module-card[data-module-card]")) {
    event.preventDefault();
    event.target.click();
  }
});

async function refreshStudents() {
  if (window.focusUser.role !== 'mentor') return;
  try { const response = await fetch('/api/access?action=students', { credentials:'same-origin' }); if (response.ok) { serverStudents = (await response.json()).students; if (['admin','students'].includes(state.route)) render(); } } catch { showToast('Не удалось загрузить список учеников'); }
}
render();
refreshStudents();
