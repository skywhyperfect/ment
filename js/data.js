// ===== MENTORIA HUB — MOCK DATABASE =====

const DB = {
  opportunities: [
    {
      id: 1,
      title: "NIS Hackathon 2025",
      titleEn: "NIS Hackathon 2025",
      titleKz: "NIS Хакатоны 2025",
      category: "hackathon",
      format: "offline",
      deadline: "2025-08-15",
      description: "Ежегодный хакатон Назарбаев Интеллектуальных школ для учеников 8–11 классов. Создайте инновационное решение за 48 часов.",
      descriptionEn: "Annual hackathon by Nazarbayev Intellectual Schools for grades 8–11. Build an innovative solution in 48 hours.",
      tags: ["STEM", "Программирование", "Инновации"],
      location: "Астана",
      prize: "500 000 тг",
      image: "🏆",
      grade: "8-11",
      link: "#"
    },
    {
      id: 2,
      title: "Олимпиада Дарын — Математика",
      titleEn: "Daryn Olympiad — Mathematics",
      titleKz: "Дарын олимпиадасы — Математика",
      category: "olympiad",
      format: "offline",
      deadline: "2025-09-01",
      description: "Республиканская олимпиада по математике для учеников 9–11 классов. Победители получают льготы при поступлении.",
      descriptionEn: "National mathematics olympiad for grades 9–11. Winners receive admission benefits.",
      tags: ["Математика", "STEM", "Наука"],
      location: "По всему Казахстану",
      prize: "Диплом + льготы при поступлении",
      image: "📐",
      grade: "9-11",
      link: "#"
    },
    {
      id: 3,
      title: "BOLT Summer Program",
      titleEn: "BOLT Summer Program",
      titleKz: "BOLT Жазғы бағдарламасы",
      category: "summer",
      format: "offline",
      deadline: "2025-05-30",
      description: "Двухнедельная летняя школа предпринимательства и лидерства в Алматы. Менторы из топ-компаний Казахстана.",
      descriptionEn: "Two-week summer entrepreneurship and leadership school in Almaty. Mentors from top Kazakhstan companies.",
      tags: ["Бизнес", "Лидерство", "Предпринимательство"],
      location: "Алматы",
      prize: "Сертификат + нетворкинг",
      image: "☀️",
      grade: "9-12",
      link: "#"
    },
    {
      id: 4,
      title: "Стипендия Болашак",
      titleEn: "Bolashak Scholarship",
      titleKz: "Болашақ стипендиясы",
      category: "scholarship",
      format: "online",
      deadline: "2025-10-15",
      description: "Государственная стипендия для обучения за рубежом. Полное финансирование бакалавриата или магистратуры в ведущих университетах мира.",
      descriptionEn: "State scholarship for overseas education. Full funding for bachelor's or master's at top world universities.",
      tags: ["Стипендия", "Поступление в университет", "Международное образование"],
      location: "Весь мир",
      prize: "Полное финансирование",
      image: "🎓",
      grade: "11-12",
      link: "#"
    },
    {
      id: 5,
      title: "Astana Hub Startup Battle",
      titleEn: "Astana Hub Startup Battle",
      titleKz: "Astana Hub Стартап Батлы",
      category: "hackathon",
      format: "offline",
      deadline: "2025-07-20",
      description: "Соревнование стартапов для молодых предпринимателей 14–25 лет. Питч перед венчурными инвесторами.",
      descriptionEn: "Startup competition for young entrepreneurs aged 14–25. Pitch to venture investors.",
      tags: ["Бизнес", "Стартап", "Инновации"],
      location: "Астана",
      prize: "1 000 000 тг + инвестиции",
      image: "🚀",
      grade: "9-12",
      link: "#"
    },
    {
      id: 6,
      title: "ISEF — Международная ярмарка науки",
      titleEn: "ISEF — International Science Fair",
      titleKz: "ISEF — Халықаралық ғылым жәрмеңкесі",
      category: "competition",
      format: "offline",
      deadline: "2025-11-30",
      description: "Крупнейшая в мире научная ярмарка для школьников. Представьте свой исследовательский проект перед мировым жюри.",
      descriptionEn: "World's largest science fair for high school students. Present your research project to a global jury.",
      tags: ["Наука", "STEM", "Исследования"],
      location: "Международный",
      prize: "$75,000 + признание",
      image: "🔬",
      grade: "9-12",
      link: "#"
    },
    {
      id: 7,
      title: "Chevening Scholarship",
      titleEn: "Chevening Scholarship",
      titleKz: "Chevening стипендиясы",
      category: "scholarship",
      format: "online",
      deadline: "2025-11-01",
      description: "Правительственная стипендия Великобритании для будущих лидеров. Обучение в Великобритании на 1 год.",
      descriptionEn: "UK government scholarship for future leaders. One-year study in the United Kingdom.",
      tags: ["Стипендия", "Великобритания", "Лидерство"],
      location: "Великобритания",
      prize: "Полное финансирование",
      image: "🇬🇧",
      grade: "12+",
      link: "#"
    },
    {
      id: 8,
      title: "NU Pre-University Camp",
      titleEn: "NU Pre-University Camp",
      titleKz: "NU университетке дайындық кемпі",
      category: "summer",
      format: "offline",
      deadline: "2025-06-01",
      description: "Летний лагерь Назарбаев Университета для учеников 11 классов. Академические курсы + экскурсии в лаборатории.",
      descriptionEn: "Nazarbayev University summer camp for 11th graders. Academic courses + lab tours.",
      tags: ["Поступление в университет", "STEM", "Наука"],
      location: "Астана",
      prize: "Сертификат NU",
      image: "🏛️",
      grade: "11",
      link: "#"
    },
    {
      id: 9,
      title: "Олимпиада Менделеев — Химия",
      titleEn: "Mendeleev Olympiad — Chemistry",
      titleKz: "Менделеев олимпиадасы — Химия",
      category: "olympiad",
      format: "offline",
      deadline: "2025-09-15",
      description: "Международная химическая олимпиада имени Менделеева. Один из самых престижных конкурсов для химиков.",
      descriptionEn: "International Mendeleev Chemistry Olympiad. One of the most prestigious competitions for chemists.",
      tags: ["Химия", "STEM", "Наука"],
      location: "Международный",
      prize: "Золотая медаль",
      image: "⚗️",
      grade: "9-11",
      link: "#"
    },
    {
      id: 10,
      title: "Young Scientists Kazakhstan",
      titleEn: "Young Scientists Kazakhstan",
      titleKz: "Жас ғалымдар Қазақстан",
      category: "competition",
      format: "online",
      deadline: "2025-08-30",
      description: "Республиканский конкурс молодых учёных. Категории: естественные науки, технологии, социальные науки.",
      descriptionEn: "National competition for young scientists. Categories: natural sciences, technology, social sciences.",
      tags: ["Наука", "Исследования", "STEM"],
      location: "Казахстан",
      prize: "250 000 тг",
      image: "🧪",
      grade: "7-12",
      link: "#"
    },
    {
      id: 11,
      title: "English Debate Championship",
      titleEn: "English Debate Championship",
      titleKz: "Ағылшын тілінде пікірсайыс чемпионаты",
      category: "competition",
      format: "offline",
      deadline: "2025-07-10",
      description: "Казахстанский чемпионат по дебатам на английском языке. Развивайте критическое мышление и навыки публичных выступлений.",
      descriptionEn: "Kazakhstan English debate championship. Develop critical thinking and public speaking skills.",
      tags: ["Английский язык", "Лидерство", "Коммуникация"],
      location: "Алматы",
      prize: "Кубок + сертификат",
      image: "🗣️",
      grade: "8-12",
      link: "#"
    },
    {
      id: 12,
      title: "Бизнес-олимпиада Junior MBA",
      titleEn: "Business Olympiad Junior MBA",
      titleKz: "Бизнес олимпиада Junior MBA",
      category: "olympiad",
      format: "online",
      deadline: "2025-10-01",
      description: "Онлайн-олимпиада по основам бизнеса и экономики для школьников. Кейс-задания от реальных компаний.",
      descriptionEn: "Online business and economics olympiad for school students. Case tasks from real companies.",
      tags: ["Бизнес", "Экономика", "Предпринимательство"],
      location: "Онлайн",
      prize: "Сертификат + призы",
      image: "💼",
      grade: "9-12",
      link: "#"
    }
  ],

  courses: [
    {
      id: 1,
      title: "Английский для академического успеха",
      titleEn: "English for Academic Success",
      titleKz: "Академиялық табысқа арналған ағылшын тілі",
      category: "english",
      level: "Средний",
      duration: "5 уроков",
      description: "Научитесь писать академические эссе, читать научные статьи и уверенно говорить на английском в академической среде.",
      descriptionEn: "Learn to write academic essays, read scientific articles, and speak English confidently in academic settings.",
      tags: ["Английский язык", "Академическое письмо", "IELTS"],
      image: "📚",
      color: "#4f46e5",
      instructor: "Айгерим Сейткали",
      rating: 4.8,
      students: 234,
      lessons: [
        {
          id: 1,
          title: "Структура академического эссе",
          titleEn: "Academic Essay Structure",
          duration: "15 мин",
          type: "video",
          content: `
            <h3>Структура академического эссе</h3>
            <p>Академическое эссе — один из ключевых форматов письма в университете. Оно состоит из трёх основных частей:</p>
            <div class="lesson-block">
              <h4>1. Введение (Introduction)</h4>
              <p>Начните с <strong>hook</strong> — зацепляющего предложения. Затем предоставьте контекст и завершите <strong>thesis statement</strong> — главным утверждением эссе.</p>
              <div class="example-box">
                <strong>Пример thesis:</strong> "Online education provides greater flexibility and accessibility than traditional classrooms, making it the future of learning for students worldwide."
              </div>
            </div>
            <div class="lesson-block">
              <h4>2. Основная часть (Body Paragraphs)</h4>
              <p>Каждый абзац должен содержать:</p>
              <ul>
                <li><strong>Topic sentence</strong> — главная идея абзаца</li>
                <li><strong>Evidence</strong> — факты, примеры, цитаты</li>
                <li><strong>Analysis</strong> — ваш анализ доказательства</li>
                <li><strong>Transition</strong> — связь с следующим абзацем</li>
              </ul>
            </div>
            <div class="lesson-block">
              <h4>3. Заключение (Conclusion)</h4>
              <p>Перефразируйте thesis, подведите итоги и предложите взгляд в будущее или призыв к действию.</p>
            </div>
          `,
          quiz: {
            question: "Что такое thesis statement в академическом эссе?",
            options: ["Первое предложение эссе", "Главное утверждение эссе", "Список источников", "Заключительный абзац"],
            correct: 1
          }
        },
        {
          id: 2,
          title: "Академический словарный запас",
          titleEn: "Academic Vocabulary",
          duration: "20 мин",
          type: "text",
          content: `
            <h3>Академический словарный запас (Academic Word List)</h3>
            <p>Academic Word List (AWL) содержит 570 слов, наиболее часто встречающихся в академических текстах. Знание этих слов повысит ваш балл в IELTS/SAT.</p>
            <div class="lesson-block">
              <h4>Топ слова AWL с примерами:</h4>
              <div class="vocab-grid">
                <div class="vocab-item"><span class="word">analyze</span> <span class="def">— анализировать</span><div class="example">"We need to analyze the data carefully."</div></div>
                <div class="vocab-item"><span class="word">approach</span> <span class="def">— подход</span><div class="example">"A new approach to solving the problem."</div></div>
                <div class="vocab-item"><span class="word">assess</span> <span class="def">— оценивать</span><div class="example">"Assess the impact of climate change."</div></div>
                <div class="vocab-item"><span class="word">concept</span> <span class="def">— концепция</span><div class="example">"The concept of sustainability is crucial."</div></div>
                <div class="vocab-item"><span class="word">constitute</span> <span class="def">— составлять</span><div class="example">"This constitutes a major breakthrough."</div></div>
                <div class="vocab-item"><span class="word">context</span> <span class="def">— контекст</span><div class="example">"In the context of global development..."</div></div>
              </div>
            </div>
            <div class="lesson-block">
              <h4>Стратегия изучения:</h4>
              <p>Изучайте слова <strong>в контексте</strong>, а не изолированно. Читайте академические статьи на BBC, The Guardian, Scientific American.</p>
            </div>
          `,
          quiz: {
            question: "Что такое Academic Word List (AWL)?",
            options: ["Список из 100 простых слов", "570 слов, часто встречающихся в академических текстах", "Словарь научных терминов", "Список слов для TOEFL"],
            correct: 1
          }
        },
        {
          id: 3,
          title: "Навыки чтения и анализа текста",
          titleEn: "Reading and Text Analysis Skills",
          duration: "25 мин",
          type: "text",
          content: `
            <h3>Стратегии академического чтения</h3>
            <p>Эффективное чтение — это не просто понимание слов, а умение извлекать ключевые идеи быстро и точно.</p>
            <div class="lesson-block">
              <h4>SQ3R Метод</h4>
              <ul>
                <li><strong>S</strong>urvey — просмотрите заголовки, подзаголовки, выводы (2-3 мин)</li>
                <li><strong>Q</strong>uestion — сформулируйте вопросы к тексту</li>
                <li><strong>R</strong>ead — читайте активно, ища ответы</li>
                <li><strong>R</strong>ecite — пересказывайте своими словами</li>
                <li><strong>R</strong>eview — повторите ключевые моменты</li>
              </ul>
            </div>
            <div class="lesson-block">
              <h4>Типы вопросов в IELTS Reading</h4>
              <p>Тренируйтесь отвечать на: multiple choice, true/false/not given, matching headings, gap fill.</p>
              <div class="example-box">
                <strong>Совет:</strong> Всегда ищите ключевые слова вопроса в тексте. Ответ обычно рядом с ними.
              </div>
            </div>
          `,
          quiz: {
            question: "Что означает буква 'S' в методе SQ3R?",
            options: ["Study — изучить", "Survey — просмотреть", "Summarize — суммировать", "Select — выбрать"],
            correct: 1
          }
        },
        {
          id: 4,
          title: "Академическое письмо: Task 2 IELTS",
          titleEn: "Academic Writing: IELTS Task 2",
          duration: "30 мин",
          type: "text",
          content: `
            <h3>IELTS Writing Task 2 — Полное руководство</h3>
            <p>Task 2 — это эссе на 250+ слов за 40 минут. Оценивается по 4 критериям по шкале 0-9.</p>
            <div class="lesson-block">
              <h4>4 Критерия оценки:</h4>
              <ul>
                <li><strong>Task Response (TR)</strong> — ответили ли вы на вопрос? 25%</li>
                <li><strong>Coherence & Cohesion (CC)</strong> — логичность и связность 25%</li>
                <li><strong>Lexical Resource (LR)</strong> — словарный запас 25%</li>
                <li><strong>Grammatical Range (GRA)</strong> — грамматика 25%</li>
              </ul>
            </div>
            <div class="lesson-block">
              <h4>Шаблон эссе Opinion (60 мин план на 40 мин):</h4>
              <div class="example-box">
                <strong>Para 1 (Introduction, 3-4 sentences):</strong><br>
                Hook → Background → Paraphrase → Thesis<br><br>
                <strong>Para 2 (Main argument, 5-6 sentences):</strong><br>
                Topic sentence → Point → Explain → Example → Link<br><br>
                <strong>Para 3 (Counter or 2nd argument):</strong><br>
                Same structure<br><br>
                <strong>Para 4 (Conclusion, 2-3 sentences):</strong><br>
                Restate thesis → Summary → Final thought
              </div>
            </div>
          `,
          quiz: {
            question: "Сколько слов минимум нужно написать в IELTS Task 2?",
            options: ["150 слов", "200 слов", "250 слов", "300 слов"],
            correct: 2
          }
        },
        {
          id: 5,
          title: "Презентации и устная речь",
          titleEn: "Presentations and Oral Skills",
          duration: "20 мин",
          type: "text",
          content: `
            <h3>Академические презентации и Speaking</h3>
            <p>IELTS Speaking оценивается по тем же 4 критериям, что и Writing. Главное — говорить уверенно и структурировано.</p>
            <div class="lesson-block">
              <h4>IELTS Speaking Part 2 — Long Turn</h4>
              <p>У вас 1 минута на подготовку и 1-2 минуты на речь. Используйте карточку с bullet points.</p>
              <div class="example-box">
                <strong>Формула PEEL для каждого пункта:</strong><br>
                Point → Evidence → Explanation → Link
              </div>
            </div>
            <div class="lesson-block">
              <h4>Полезные фразы для связности:</h4>
              <ul>
                <li>Adding: Furthermore, In addition, Moreover</li>
                <li>Contrasting: However, On the other hand, Nevertheless</li>
                <li>Concluding: In conclusion, To sum up, Overall</li>
                <li>Exemplifying: For instance, For example, Such as</li>
              </ul>
            </div>
          `,
          quiz: {
            question: "Что означает аббревиатура PEEL в структуре ответа?",
            options: ["Point, Example, Evidence, Link", "Point, Evidence, Explanation, Link", "Paragraph, Evidence, Explain, Long-turn", "Purpose, Evidence, Example, Logic"],
            correct: 1
          }
        }
      ]
    },
    {
      id: 2,
      title: "Основы предпринимательства",
      titleEn: "Entrepreneurship Fundamentals",
      titleKz: "Кәсіпкерлік негіздері",
      category: "business",
      level: "Начальный",
      duration: "4 урока",
      description: "Узнайте, как превратить идею в бизнес. Lean Startup, Business Model Canvas, питч инвесторам.",
      descriptionEn: "Learn how to turn an idea into a business. Lean Startup, Business Model Canvas, investor pitching.",
      tags: ["Бизнес", "Стартап", "Предпринимательство"],
      image: "🚀",
      color: "#059669",
      instructor: "Алишер Нурланов",
      rating: 4.9,
      students: 189,
      lessons: [
        {
          id: 1,
          title: "Что такое предпринимательство?",
          titleEn: "What is Entrepreneurship?",
          duration: "15 мин",
          type: "text",
          content: `
            <h3>Предпринимательство: основы</h3>
            <p>Предприниматель — это человек, который создаёт ценность, решая проблемы других людей. Главное качество — умение видеть возможности там, где другие видят проблемы.</p>
            <div class="lesson-block">
              <h4>Типы предпринимательства:</h4>
              <ul>
                <li><strong>Малый бизнес</strong> — локальные сервисы, магазины</li>
                <li><strong>Стартап</strong> — масштабируемый инновационный бизнес</li>
                <li><strong>Социальное предпринимательство</strong> — решение социальных проблем</li>
                <li><strong>Intrapreneurship</strong> — инновации внутри большой компании</li>
              </ul>
            </div>
            <div class="lesson-block">
              <h4>Ключевые качества предпринимателя:</h4>
              <div class="example-box">
                Любопытство → Настойчивость → Адаптивность → Лидерство → Финансовая грамотность
              </div>
            </div>
          `,
          quiz: {
            question: "Что отличает стартап от обычного малого бизнеса?",
            options: ["Размер команды", "Масштабируемость и инновационность", "Объём инвестиций", "Возраст компании"],
            correct: 1
          }
        },
        {
          id: 2,
          title: "Business Model Canvas",
          titleEn: "Business Model Canvas",
          duration: "25 мин",
          type: "text",
          content: `
            <h3>Business Model Canvas (BMC)</h3>
            <p>BMC — инструмент для визуализации бизнес-модели на одной странице. Создан Александром Остервальдером.</p>
            <div class="lesson-block">
              <h4>9 блоков BMC:</h4>
              <div class="bmc-grid">
                <div class="bmc-block"><strong>1. Customer Segments</strong><br>Кто ваши клиенты?</div>
                <div class="bmc-block"><strong>2. Value Proposition</strong><br>Какую ценность вы создаёте?</div>
                <div class="bmc-block"><strong>3. Channels</strong><br>Как вы достигаете клиентов?</div>
                <div class="bmc-block"><strong>4. Customer Relations</strong><br>Как вы взаимодействуете?</div>
                <div class="bmc-block"><strong>5. Revenue Streams</strong><br>Как вы зарабатываете?</div>
                <div class="bmc-block"><strong>6. Key Resources</strong><br>Что вам нужно?</div>
                <div class="bmc-block"><strong>7. Key Activities</strong><br>Что вы делаете?</div>
                <div class="bmc-block"><strong>8. Key Partners</strong><br>Кто ваши партнёры?</div>
                <div class="bmc-block"><strong>9. Cost Structure</strong><br>Каковы ваши расходы?</div>
              </div>
            </div>
          `,
          quiz: {
            question: "Сколько блоков содержит Business Model Canvas?",
            options: ["7", "8", "9", "10"],
            correct: 2
          }
        },
        {
          id: 3,
          title: "Lean Startup Method",
          titleEn: "Lean Startup Method",
          duration: "20 мин",
          type: "text",
          content: `
            <h3>Методология Lean Startup</h3>
            <p>Lean Startup — подход Эрика Риса, основанный на быстрой проверке гипотез вместо долгого планирования.</p>
            <div class="lesson-block">
              <h4>Цикл Build-Measure-Learn:</h4>
              <div class="example-box">
                <strong>Идея</strong> → <strong>Build MVP</strong> → <strong>Measure</strong> → <strong>Learn</strong> → <strong>Pivot or Persevere</strong>
              </div>
            </div>
            <div class="lesson-block">
              <h4>Что такое MVP?</h4>
              <p><strong>Minimum Viable Product</strong> — минимальная версия продукта, достаточная для получения обратной связи от реальных пользователей. MVP — это не плохой продукт, а самый быстрый способ учиться.</p>
              <div class="example-box">
                <strong>Пример:</strong> Первый MVP Dropbox — просто видео с объяснением идеи. 75,000 пользователей подписались до создания продукта.
              </div>
            </div>
          `,
          quiz: {
            question: "Что означает MVP в Lean Startup?",
            options: ["Most Valuable Player", "Minimum Viable Product", "Maximum Value Proposition", "Minimum Value Project"],
            correct: 1
          }
        },
        {
          id: 4,
          title: "Питч для инвесторов",
          titleEn: "Investor Pitch",
          duration: "25 мин",
          type: "text",
          content: `
            <h3>Как питчить инвесторам</h3>
            <p>Elevator pitch — презентация за 60 секунд. Инвесторы слушают сотни питчей в год, ваша задача — запомниться.</p>
            <div class="lesson-block">
              <h4>Структура питча (10 слайдов Гая Кавасаки):</h4>
              <ol>
                <li>Проблема</li>
                <li>Решение</li>
                <li>Бизнес-модель</li>
                <li>Технология/особенность</li>
                <li>Маркетинг и продажи</li>
                <li>Конкуренция</li>
                <li>Команда</li>
                <li>Финансовые прогнозы</li>
                <li>Текущий статус</li>
                <li>Запрос (сколько денег нужно и на что)</li>
              </ol>
            </div>
            <div class="lesson-block">
              <h4>Правило Питча:</h4>
              <div class="example-box">
                <strong>"Problem first, solution second."</strong><br>
                Инвесторы вкладывают в <em>команды</em>, а не только в идеи. Покажите, что вы понимаете рынок лучше всех.
              </div>
            </div>
          `,
          quiz: {
            question: "Согласно правилу питча, с чего нужно начинать презентацию?",
            options: ["С решения", "С команды", "С проблемы", "С финансов"],
            correct: 2
          }
        }
      ]
    },
    {
      id: 3,
      title: "Подготовка к SAT/IELTS",
      titleEn: "SAT/IELTS Preparation",
      titleKz: "SAT/IELTS-ке дайындық",
      category: "test-prep",
      level: "Продвинутый",
      duration: "4 урока",
      description: "Стратегии для высоких баллов на SAT и IELTS. Разбор типовых заданий, тайм-менеджмент, психология экзамена.",
      descriptionEn: "Strategies for high scores on SAT and IELTS. Practice questions, time management, exam psychology.",
      tags: ["SAT", "IELTS", "Поступление в университет"],
      image: "📝",
      color: "#dc2626",
      instructor: "Дана Бекова",
      rating: 4.7,
      students: 312,
      lessons: [
        {
          id: 1,
          title: "Обзор SAT: структура и стратегии",
          titleEn: "SAT Overview: Structure and Strategies",
          duration: "20 мин",
          type: "text",
          content: `
            <h3>SAT 2024: Новый Digital SAT</h3>
            <p>С 2024 года SAT полностью переведён в цифровой формат. Тест стал короче — 2 часа 14 минут.</p>
            <div class="lesson-block">
              <h4>Структура Digital SAT:</h4>
              <ul>
                <li><strong>Reading & Writing</strong>: 64 минуты, 54 вопроса (2 модуля)</li>
                <li><strong>Math</strong>: 70 минут, 44 вопроса (2 модуля)</li>
                <li><strong>Максимальный балл</strong>: 1600 (800+800)</li>
              </ul>
            </div>
            <div class="lesson-block">
              <h4>Ключевые изменения 2024:</h4>
              <ul>
                <li>Адаптивный тест (сложность зависит от ответов)</li>
                <li>Можно использовать Desmos калькулятор</li>
                <li>Короткие тексты вместо длинных пассажей</li>
                <li>Результаты через несколько дней</li>
              </ul>
            </div>
          `,
          quiz: {
            question: "Какой максимальный балл на Digital SAT 2024?",
            options: ["2400", "1600", "1200", "800"],
            correct: 1
          }
        },
        {
          id: 2,
          title: "SAT Math: Стратегии и типы задач",
          titleEn: "SAT Math: Strategies and Question Types",
          duration: "30 мин",
          type: "text",
          content: `
            <h3>SAT Math — Топ темы</h3>
            <div class="lesson-block">
              <h4>Распределение тем (по частоте):</h4>
              <ul>
                <li><strong>Algebra (35%)</strong> — линейные уравнения, системы уравнений</li>
                <li><strong>Advanced Math (35%)</strong> — квадратные уравнения, функции</li>
                <li><strong>Problem Solving (15%)</strong> — проценты, пропорции, статистика</li>
                <li><strong>Geometry (15%)</strong> — площади, объёмы, тригонометрия</li>
              </ul>
            </div>
            <div class="lesson-block">
              <h4>Стратегия решения задач:</h4>
              <div class="example-box">
                1. Прочитайте задание до конца<br>
                2. Определите, что ищете<br>
                3. Используйте backsolving (подставляйте ответы)<br>
                4. Проверьте на крайних значениях<br>
                5. Если застряли — пропустите и вернитесь
              </div>
            </div>
          `,
          quiz: {
            question: "Какой раздел математики SAT имеет наибольший вес?",
            options: ["Geometry", "Statistics", "Algebra + Advanced Math", "Trigonometry"],
            correct: 2
          }
        },
        {
          id: 3,
          title: "IELTS 7.0+: Полная стратегия",
          titleEn: "IELTS 7.0+: Complete Strategy",
          duration: "25 мин",
          type: "text",
          content: `
            <h3>Как получить IELTS 7.0 и выше</h3>
            <div class="lesson-block">
              <h4>4 компонента IELTS:</h4>
              <ul>
                <li><strong>Listening</strong> (30 мин): 40 вопросов, 4 части</li>
                <li><strong>Reading</strong> (60 мин): 40 вопросов, 3 текста</li>
                <li><strong>Writing</strong> (60 мин): Task 1 (150 слов) + Task 2 (250 слов)</li>
                <li><strong>Speaking</strong> (11-14 мин): 3 части</li>
              </ul>
            </div>
            <div class="lesson-block">
              <h4>Секреты высокого балла:</h4>
              <div class="example-box">
                <strong>Listening:</strong> Читайте вопросы до прослушивания<br>
                <strong>Reading:</strong> Skimming + scanning, не читайте весь текст<br>
                <strong>Writing:</strong> Используйте разнообразную лексику и грамматику<br>
                <strong>Speaking:</strong> Говорите уверенно, не молчите
              </div>
            </div>
          `,
          quiz: {
            question: "Сколько слов нужно написать минимум в IELTS Task 1?",
            options: ["100 слов", "150 слов", "200 слов", "250 слов"],
            correct: 1
          }
        },
        {
          id: 4,
          title: "Тайм-менеджмент и стресс-менеджмент",
          titleEn: "Time and Stress Management",
          duration: "15 мин",
          type: "text",
          content: `
            <h3>Психология экзамена</h3>
            <p>80% успеха на экзамене — это подготовка, 20% — управление стрессом в день экзамена.</p>
            <div class="lesson-block">
              <h4>За неделю до экзамена:</h4>
              <ul>
                <li>Перестаньте учить новое — только повторение</li>
                <li>Нормализуйте сон (8 часов)</li>
                <li>Лёгкие физические упражнения</li>
                <li>Проведите mock exam в реальных условиях</li>
              </ul>
            </div>
            <div class="lesson-block">
              <h4>В день экзамена:</h4>
              <div class="example-box">
                Хороший завтрак → Приехать заранее → Дыхательные упражнения (4-7-8) → Позитивный настрой
              </div>
              <p>Техника 4-7-8: вдох 4 секунды, задержка 7, выдох 8. Снижает кортизол.</p>
            </div>
          `,
          quiz: {
            question: "Что рекомендуется делать за неделю до экзамена?",
            options: ["Учить как можно больше нового", "Перестать готовиться", "Повторять изученное и нормализовать сон", "Проходить как можно больше новых тестов"],
            correct: 2
          }
        }
      ]
    }
  ],

  // Переводы интерфейса
  i18n: {
    ru: {
      nav_home: "Главная",
      nav_opportunities: "Возможности",
      nav_courses: "Курсы",
      nav_dashboard: "Личный кабинет",
      nav_admin: "Админ",
      nav_login: "Войти",
      nav_logout: "Выйти",
      hero_title: "Открой свои возможности",
      hero_subtitle: "Mentoria Hub — платформа для учеников, которые хотят расти: находи хакатоны, олимпиады, курсы и стипендии в одном месте.",
      hero_cta: "Начать бесплатно",
      hero_cta2: "Смотреть курсы",
      filter_all: "Все",
      filter_hackathon: "Хакатоны",
      filter_olympiad: "Олимпиады",
      filter_summer: "Летние программы",
      filter_scholarship: "Стипендии",
      filter_competition: "Конкурсы",
      save: "Сохранить",
      saved: "Сохранено",
      deadline: "Дедлайн",
      learn_more: "Подробнее",
      start_course: "Начать курс",
      continue_course: "Продолжить",
      lessons: "уроков",
      students: "учеников",
      completed: "Завершено",
      in_progress: "В процессе",
      not_started: "Не начато",
      dashboard_welcome: "Добро пожаловать",
      dashboard_progress: "Мой прогресс",
      dashboard_saved: "Сохранённые возможности",
      dashboard_recommendations: "Рекомендации для вас",
      search_placeholder: "Поиск возможностей...",
      register: "Зарегистрироваться",
      login: "Войти",
      email: "Email",
      password: "Пароль",
      name: "Имя",
      interests: "Ваши интересы",
      select_interests: "Выберите интересы (до 3)",
      admin_panel: "Панель администратора",
      add_opportunity: "Добавить возможность",
      add_course: "Добавить курс",
      next_lesson: "Следующий урок",
      finish_lesson: "Завершить урок",
      quiz_title: "Мини-тест",
      quiz_check: "Проверить ответ",
      quiz_correct: "Верно! 🎉",
      quiz_wrong: "Попробуйте ещё раз",
      certificate: "Сертификат получен! 🏆",
    },
    en: {
      nav_home: "Home",
      nav_opportunities: "Opportunities",
      nav_courses: "Courses",
      nav_dashboard: "Dashboard",
      nav_admin: "Admin",
      nav_login: "Login",
      nav_logout: "Logout",
      hero_title: "Unlock Your Potential",
      hero_subtitle: "Mentoria Hub — your platform to discover hackathons, olympiads, courses, and scholarships all in one place.",
      hero_cta: "Get Started Free",
      hero_cta2: "Browse Courses",
      filter_all: "All",
      filter_hackathon: "Hackathons",
      filter_olympiad: "Olympiads",
      filter_summer: "Summer Programs",
      filter_scholarship: "Scholarships",
      filter_competition: "Competitions",
      save: "Save",
      saved: "Saved",
      deadline: "Deadline",
      learn_more: "Learn More",
      start_course: "Start Course",
      continue_course: "Continue",
      lessons: "lessons",
      students: "students",
      completed: "Completed",
      in_progress: "In Progress",
      not_started: "Not Started",
      dashboard_welcome: "Welcome",
      dashboard_progress: "My Progress",
      dashboard_saved: "Saved Opportunities",
      dashboard_recommendations: "Recommendations for You",
      search_placeholder: "Search opportunities...",
      register: "Register",
      login: "Login",
      email: "Email",
      password: "Password",
      name: "Name",
      interests: "Your Interests",
      select_interests: "Select interests (up to 3)",
      admin_panel: "Admin Panel",
      add_opportunity: "Add Opportunity",
      add_course: "Add Course",
      next_lesson: "Next Lesson",
      finish_lesson: "Complete Lesson",
      quiz_title: "Mini Quiz",
      quiz_check: "Check Answer",
      quiz_correct: "Correct! 🎉",
      quiz_wrong: "Try Again",
      certificate: "Certificate Earned! 🏆",
    },
    kz: {
      nav_home: "Басты бет",
      nav_opportunities: "Мүмкіндіктер",
      nav_courses: "Курстар",
      nav_dashboard: "Жеке кабинет",
      nav_admin: "Әкімші",
      nav_login: "Кіру",
      nav_logout: "Шығу",
      hero_title: "Мүмкіндіктеріңді ашыңыз",
      hero_subtitle: "Mentoria Hub — хакатондар, олимпиадалар, курстар мен стипендияларды бір жерден табуға арналған платформа.",
      hero_cta: "Тегін бастау",
      hero_cta2: "Курстарды қарау",
      filter_all: "Барлығы",
      filter_hackathon: "Хакатондар",
      filter_olympiad: "Олимпиадалар",
      filter_summer: "Жазғы бағдарламалар",
      filter_scholarship: "Стипендиялар",
      filter_competition: "Байқаулар",
      save: "Сақтау",
      saved: "Сақталды",
      deadline: "Мерзім",
      learn_more: "Толығырақ",
      start_course: "Курсты бастау",
      continue_course: "Жалғастыру",
      lessons: "сабақ",
      students: "оқушы",
      completed: "Аяқталды",
      in_progress: "Үдерісте",
      not_started: "Басталмаған",
      dashboard_welcome: "Қош келдіңіз",
      dashboard_progress: "Менің үдерісім",
      dashboard_saved: "Сақталған мүмкіндіктер",
      dashboard_recommendations: "Сізге ұсынылады",
      search_placeholder: "Мүмкіндіктерді іздеу...",
      register: "Тіркелу",
      login: "Кіру",
      email: "Email",
      password: "Құпия сөз",
      name: "Аты",
      interests: "Қызығушылықтарыңыз",
      select_interests: "Қызығушылықтарды таңдаңыз (3-ке дейін)",
      admin_panel: "Әкімші панелі",
      add_opportunity: "Мүмкіндік қосу",
      add_course: "Курс қосу",
      next_lesson: "Келесі сабақ",
      finish_lesson: "Сабақты аяқтау",
      quiz_title: "Мини-тест",
      quiz_check: "Жауапты тексеру",
      quiz_correct: "Дұрыс! 🎉",
      quiz_wrong: "Қайтадан көріңіз",
      certificate: "Сертификат алынды! 🏆",
    }
  },

  interests: ["STEM", "Бизнес", "Английский язык", "Математика", "Химия", "Поступление в университет", "Программирование", "Наука", "Лидерство", "Предпринимательство"]
};

// ===== STATE MANAGEMENT =====
const State = {
  get lang() { return localStorage.getItem('lang') || 'ru'; },
  set lang(v) { localStorage.setItem('lang', v); },
  get theme() { return localStorage.getItem('theme') || 'dark'; },
  set theme(v) { localStorage.setItem('theme', v); },
  get user() {
    const u = localStorage.getItem('currentUser');
    return u ? JSON.parse(u) : null;
  },
  set user(v) { localStorage.setItem('currentUser', v ? JSON.stringify(v) : null); },
  get users() {
    const u = localStorage.getItem('users');
    return u ? JSON.parse(u) : [];
  },
  set users(v) { localStorage.setItem('users', JSON.stringify(v)); },
  get savedOpps() {
    const u = State.user;
    if (!u) return [];
    const s = localStorage.getItem('saved_' + u.email);
    return s ? JSON.parse(s) : [];
  },
  saveopp(id) {
    const u = State.user;
    if (!u) return;
    let saved = State.savedOpps;
    const idx = saved.indexOf(id);
    if (idx === -1) saved.push(id);
    else saved.splice(idx, 1);
    localStorage.setItem('saved_' + u.email, JSON.stringify(saved));
    return idx === -1;
  },
  get progress() {
    const u = State.user;
    if (!u) return {};
    const p = localStorage.getItem('progress_' + u.email);
    return p ? JSON.parse(p) : {};
  },
  setProgress(courseId, lessonId, done) {
    const u = State.user;
    if (!u) return;
    let prog = State.progress;
    if (!prog[courseId]) prog[courseId] = {};
    prog[courseId][lessonId] = done;
    localStorage.setItem('progress_' + u.email, JSON.stringify(prog));
  },
  get opportunities() {
    const o = localStorage.getItem('opportunities');
    return o ? JSON.parse(o) : DB.opportunities;
  },
  set opportunities(v) { localStorage.setItem('opportunities', JSON.stringify(v)); },
  get courses() {
    const c = localStorage.getItem('courses_meta');
    if (!c) return DB.courses;
    const meta = JSON.parse(c);
    return [...DB.courses, ...meta];
  },
  t(key) {
    return DB.i18n[State.lang]?.[key] || DB.i18n['ru'][key] || key;
  }
};

// Apply theme immediately
(function() {
  const theme = State.theme;
  document.documentElement.setAttribute('data-theme', theme);
})();
