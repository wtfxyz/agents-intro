// ВСЁ содержимое в одном файле. Переводы рядом с оригиналом.
// Добавить урок = добавить объект в массив. Ни HTML, ни CSS не трогаем.

export const ui = {
  ru: {
    level: "Уровень", xp: "Опыт", streak: "Серия дней",
    achievements: "Значки", dailyGoal: "Цель дня",
    dailyDone: "Выполнено!", reset: "Сбросить прогресс",
    resetConfirm: "Удалить весь прогресс? Это нельзя отменить.",
    quiz: "Мини-тест", checkAnswer: "Проверить", next: "Дальше",
    prev: "Назад", correct: "Верно! +{xp} XP",
    wrong: "Не совсем. Попробуй ещё.", tryAgain: "Ответить заново",
    levelUp: "🎉 Уровень {n}!", badgeUnlocked: "🏅 Значок: {name}",
    streakUp: "🔥 Серия {n} дней!",
    lessonDone: "Пройдено", courseDone: "Курс завершён!",
    simulator: "Симулятор оркестратора",
    simSend: "▶ Отправить запрос", simForce: "💥 Ошибка 429",
    simReset: "↺ Сброс", simReady: "Готов", simCool: "429 Кулдаун",
    simLogEmpty: "Нажми кнопку, чтобы запустить симулятор.",
    done: "Пройдено", notDone: "Не пройдено",
  },
  en: {
    level: "Level", xp: "XP", streak: "Day streak",
    achievements: "Achievements", dailyGoal: "Daily goal",
    dailyDone: "Done!", reset: "Reset progress",
    resetConfirm: "Delete all progress? This cannot be undone.",
    quiz: "Mini quiz", checkAnswer: "Check", next: "Next",
    prev: "Back", correct: "Correct! +{xp} XP",
    wrong: "Not quite. Try again.", tryAgain: "Try again",
    levelUp: "🎉 Level {n}!", badgeUnlocked: "🏅 Badge: {name}",
    streakUp: "🔥 {n}-day streak!",
    lessonDone: "Completed", courseDone: "Course complete!",
    simulator: "Orchestrator simulator",
    simSend: "▶ Send request", simForce: "💥 Force 429",
    simReset: "↺ Reset", simReady: "Ready", simCool: "429 cooldown",
    simLogEmpty: "Click a button to start the simulator.",
    done: "Done", notDone: "Not done",
  },
  kr: {
    level: "레벨", xp: "경험치", streak: "연속 일수",
    achievements: "업적", dailyGoal: "오늘의 목표",
    dailyDone: "완료!", reset: "진행 초기화",
    resetConfirm: "모든 진행 상황을 삭제할까요? 되돌릴 수 없습니다.",
    quiz: "미니 퀴즈", checkAnswer: "확인", next: "다음",
    prev: "이전", correct: "정답! +{xp} XP",
    wrong: "틀렸어요. 다시 시도하세요.", tryAgain: "다시 시도",
    levelUp: "🎉 레벨 {n}!", badgeUnlocked: "🏅 업적: {name}",
    streakUp: "🔥 {n}일 연속!",
    lessonDone: "완료", courseDone: "코스 완료!",
    simulator: "오케스트레이터 시뮬레이터",
    simSend: "▶ 요청 보내기", simForce: "💥 429 에러",
    simReset: "↺ 초기화", simReady: "준비", simCool: "429 쿨다운",
    simLogEmpty: "버튼을 눌러 시뮬레이터를 시작하세요.",
    done: "완료", notDone: "미완료",
  },
};

export const badges = {
  firstStep:  { icon: "🎯", ru: "Первый шаг",        en: "First Step",       kr: "첫 걸음" },
  explorer:   { icon: "🧭", ru: "Все уроки открыты", en: "Explorer",         kr: "탐험가" },
  quizMaster: { icon: "🏆", ru: "Все тесты верно",   en: "Quiz Master",      kr: "퀴즈 마스터" },
  coder:      { icon: "💻", ru: "Дошёл до кода",     en: "Coder",            kr: "코더" },
  finisher:   { icon: "🎓", ru: "Курс пройден",      en: "Course Complete",  kr: "코스 완료" },
  streak3:    { icon: "🔥", ru: "3 дня подряд",      en: "3-Day Streak",     kr: "3일 연속" },
  streak7:    { icon: "⚡", ru: "Неделя подряд",      en: "Week Streak",      kr: "7일 연속" },
};

// Структура урока: блоки рендерятся по type в app.js
// Добавить урок = добавить объект. Никакого HTML руками.
export const lessons = [
  {
    id: "intro", icon: "🧠", xp: 100,
    i18n: {
      ru: {
        tag: "Урок 1 • База",
        title: "Что такое AI-агент?",
        blocks: [
          { type: "text", md: "Чат-бот <b>советует</b>. Агент — <b>делает</b>. Он получает задачу, сам вызывает инструменты (API, поиск, файлы), смотрит результаты и повторяет цикл, пока не решит задачу. Этот цикл называется ReAct:" },
          { type: "grid", items: [
            { icon: "🧠", title: "Мозг", desc: "LLM решает, что делать" },
            { icon: "🛠️", title: "Инструменты", desc: "API, поиск, файлы" },
            { icon: "📝", title: "Память", desc: "История шагов" },
            { icon: "🔄", title: "Цикл", desc: "Повтор, пока не готово" },
          ]},
          { type: "analogy", title: "💡 Пример",
            md: "«Что надеть?» → агент смотрит погоду → твой календарь → «Возьми зонт, у тебя встреча в 14:00»." },
        ],
        quiz: {
          q: "Чем агент отличается от чат-бота?",
          options: ["Он всегда быстрее", "Сам вызывает инструменты и решает задачу", "Никогда не ошибается"],
          correct: 1,
        },
      },
      en: {
        tag: "Lesson 1 • Basics",
        title: "What is an AI Agent?",
        blocks: [
          { type: "text", md: "A chatbot <b>advises</b>. An agent <b>acts</b>. It receives a task, calls tools (APIs, search, files) on its own, checks results, and repeats the loop until done. That loop is called ReAct:" },
          { type: "grid", items: [
            { icon: "🧠", title: "Brain", desc: "LLM decides what's next" },
            { icon: "🛠️", title: "Tools", desc: "API, search, files" },
            { icon: "📝", title: "Memory", desc: "History of steps" },
            { icon: "🔄", title: "Loop", desc: "Repeat until done" },
          ]},
          { type: "analogy", title: "💡 Example",
            md: "\"What should I wear?\" → agent checks weather → your calendar → \"Take an umbrella, meeting at 2 PM\"." },
        ],
        quiz: {
          q: "How does an agent differ from a chatbot?",
          options: ["It's always faster", "It calls tools and solves the task itself", "It never makes mistakes"],
          correct: 1,
        },
      },
      kr: {
        tag: "레슨 1 • 기초",
        title: "AI 에이전트란?",
        blocks: [
          { type: "text", md: "챗봇은 <b>조언</b>합니다. 에이전트는 <b>행동</b>합니다. 작업을 받아 직접 도구(API, 검색, 파일)를 호출하고, 결과를 확인한 뒤 완료될 때까지 반복합니다. 이 사이클을 ReAct라 합니다:" },
          { type: "grid", items: [
            { icon: "🧠", title: "두뇌", desc: "LLM이 다음 행동 결정" },
            { icon: "🛠️", title: "도구", desc: "API, 검색, 파일" },
            { icon: "📝", title: "기억", desc: "단계 기록" },
            { icon: "🔄", title: "반복", desc: "완료까지 계속" },
          ]},
          { type: "analogy", title: "💡 예시",
            md: "\"뭐 입지?\" → 에이전트가 날씨 확인 → 캘린더 확인 → \"우산 챙겨요, 2시 미팅\"." },
        ],
        quiz: {
          q: "에이전트와 챗봇의 차이는?",
          options: ["항상 더 빠르다", "도구를 스스로 호출해 작업을 해결한다", "절대 실수하지 않는다"],
          correct: 1,
        },
      },
    },
  },

  {
    id: "apis", icon: "🔌", xp: 100,
    i18n: {
      ru: {
        tag: "Урок 2 • Стек 2026",
        title: "Бесплатные API без карты",
        blocks: [
          { type: "text", md: "Нужны постоянные Free Tier, а не 7-дневные триалы. Все совместимы с OpenAI SDK — меняешь <code>base_url</code>, <code>api_key</code>, <code>model</code>." },
          { type: "table",
            headers: ["Провайдер", "Модель", "Лимит", "Роль"],
            rows: [
              ["Google AI Studio", "gemini-2.5-flash", "1M контекст", "Tier 1: главный мозг"],
              ["Groq Cloud", "gpt-oss-120b", "~30 RPM / 1000 RPD", "Tier 2: скорость"],
              ["OpenRouter :free", "deepseek/qwen", "20 RPM / 50 RPD", "Tier 2: резерв"],
              ["Cloudflare AI", "llama-3.3-70b", "10K Neurons/день", "Tier 3: парашют"],
              ["NVIDIA NIM / Z.ai", "glm-4.7-flash", "128k–200k окно", "Tier 3: запас"],
            ]},
        ],
        quiz: {
          q: "У какого провайдера 1M контекста бесплатно?",
          options: ["Groq Cloud", "Google AI Studio", "Cloudflare"],
          correct: 1,
        },
      },
      en: {
        tag: "Lesson 2 • 2026 Stack",
        title: "Free APIs, no credit card",
        blocks: [
          { type: "text", md: "You want permanent Free Tiers, not 7-day trials. All are compatible with the OpenAI SDK — swap <code>base_url</code>, <code>api_key</code>, <code>model</code>." },
          { type: "table",
            headers: ["Provider", "Model", "Limit", "Role"],
            rows: [
              ["Google AI Studio", "gemini-2.5-flash", "1M context", "Tier 1: main brain"],
              ["Groq Cloud", "gpt-oss-120b", "~30 RPM / 1000 RPD", "Tier 2: speed"],
              ["OpenRouter :free", "deepseek/qwen", "20 RPM / 50 RPD", "Tier 2: backup"],
              ["Cloudflare AI", "llama-3.3-70b", "10K Neurons/day", "Tier 3: parachute"],
              ["NVIDIA NIM / Z.ai", "glm-4.7-flash", "128k–200k context", "Tier 3: spare"],
            ]},
        ],
        quiz: {
          q: "Which provider offers 1M context for free?",
          options: ["Groq Cloud", "Google AI Studio", "Cloudflare"],
          correct: 1,
        },
      },
      kr: {
        tag: "레슨 2 • 2026 스택",
        title: "카드 없는 무료 API",
        blocks: [
          { type: "text", md: "7일 체험이 아닌 영구 무료 티어가 필요합니다. 모두 OpenAI SDK와 호환 — <code>base_url</code>, <code>api_key</code>, <code>model</code>만 바꾸면 됩니다." },
          { type: "table",
            headers: ["제공자", "모델", "한도", "역할"],
            rows: [
              ["Google AI Studio", "gemini-2.5-flash", "1M 컨텍스트", "Tier 1: 메인 두뇌"],
              ["Groq Cloud", "gpt-oss-120b", "~30 RPM / 1000 RPD", "Tier 2: 속도"],
              ["OpenRouter :free", "deepseek/qwen", "20 RPM / 50 RPD", "Tier 2: 백업"],
              ["Cloudflare AI", "llama-3.3-70b", "10K Neurons/일", "Tier 3: 낙하산"],
              ["NVIDIA NIM / Z.ai", "glm-4.7-flash", "128k–200k", "Tier 3: 예비"],
            ]},
        ],
        quiz: {
          q: "1M 컨텍스트를 무료로 제공하는 곳은?",
          options: ["Groq Cloud", "Google AI Studio", "Cloudflare"],
          correct: 1,
        },
      },
    },
  },

  {
    id: "orchestrator", icon: "🎛️", xp: 150,
    i18n: {
      ru: {
        tag: "Урок 3 • Архитектура",
        title: "Оркестратор и лимиты",
        blocks: [
          { type: "text", md: "У всех бесплатных API есть лимиты (RPM / RPD / TPM). Когда лимит исчерпан, сервер возвращает <code>HTTP 429</code>. Оркестратор ловит это и переключается на следующую модель — каскадом." },
          { type: "list", items: [
            "<b>Проактивно:</b> считает RPM сам и заранее берёт следующую модель",
            "<b>Реактивно:</b> на 429 ставит модель на 60-секундный кулдаун и повторяет тот же запрос ниже",
          ]},
          { type: "simulator" },
        ],
        quiz: {
          q: "Что делает оркестратор при 429?",
          options: ["Ждёт 1 час", "Ставит модель на кулдаун и переключается на следующую", "Падает с ошибкой"],
          correct: 1,
        },
      },
      en: {
        tag: "Lesson 3 • Architecture",
        title: "Orchestrator & rate limits",
        blocks: [
          { type: "text", md: "Every free API has limits (RPM / RPD / TPM). When you hit one, the server returns <code>HTTP 429</code>. The orchestrator catches it and cascades to the next model." },
          { type: "list", items: [
            "<b>Proactive:</b> counts RPM itself, switches early",
            "<b>Reactive:</b> on 429, cools the model for 60s and retries below",
          ]},
          { type: "simulator" },
        ],
        quiz: {
          q: "What does the orchestrator do on 429?",
          options: ["Waits 1 hour", "Puts the model on cooldown, switches to the next", "Crashes"],
          correct: 1,
        },
      },
      kr: {
        tag: "레슨 3 • 아키텍처",
        title: "오케스트레이터와 한도",
        blocks: [
          { type: "text", md: "모든 무료 API에는 한도(RPM / RPD / TPM)가 있습니다. 초과하면 서버가 <code>HTTP 429</code>를 반환합니다. 오케스트레이터가 이를 잡고 다음 모델로 넘어갑니다." },
          { type: "list", items: [
            "<b>사전:</b> RPM을 직접 계산해 미리 다음 모델로",
            "<b>사후:</b> 429 발생 시 60초 쿨다운 후 아래 모델로 재시도",
          ]},
          { type: "simulator" },
        ],
        quiz: {
          q: "429가 나면 오케스트레이터는?",
          options: ["1시간 대기", "모델을 쿨다운 후 다음 모델로 전환", "오류로 중단"],
          correct: 1,
        },
      },
    },
  },

  {
    id: "memory", icon: "🧩", xp: 100,
    i18n: {
      ru: {
        tag: "Урок 4 • Память",
        title: "Контекст при смене модели",
        blocks: [
          { type: "text", md: "Главная ошибка новичков: хранить историю внутри одного провайдера. Когда модель №1 уходит в лимит, модель №2 ничего не знает о диалоге." },
          { type: "analogy", title: "Правило 1 — единый список",
            md: "Держи <code>messages[]</code> в оркестраторе. Переключаешь модель — передаёшь список целиком." },
          { type: "analogy", title: "Правило 2 — скользящее окно",
            md: "System prompt + сжатая выжимка старых шагов + последние 6–8 сообщений. Всё старше — в 3–4 предложения summary." },
          { type: "analogy", title: "Правило 3 — не пихай гигантские ответы",
            md: "Скачал 50 000 символов? Сохрани в переменную/файл, в историю — только вывод." },
        ],
        quiz: {
          q: "Где должна жить история диалога?",
          options: ["В каждом провайдере отдельно", "В оркестраторе одним списком", "В localStorage браузера"],
          correct: 1,
        },
      },
      en: {
        tag: "Lesson 4 • Memory",
        title: "Context across model switches",
        blocks: [
          { type: "text", md: "Rookie mistake: storing history inside one provider. When model #1 hits its limit, model #2 knows nothing about the conversation." },
          { type: "analogy", title: "Rule 1 — one canonical list",
            md: "Keep <code>messages[]</code> in the orchestrator. Switching models = passing the whole list." },
          { type: "analogy", title: "Rule 2 — sliding window",
            md: "System prompt + summary of old steps + last 6–8 messages. Older ones → 3–4 sentence summary." },
          { type: "analogy", title: "Rule 3 — don't stuff huge responses",
            md: "Downloaded 50,000 chars? Save to a variable/file, keep only the conclusion in history." },
        ],
        quiz: {
          q: "Where should the conversation history live?",
          options: ["Inside each provider separately", "In the orchestrator as one list", "In the browser's localStorage"],
          correct: 1,
        },
      },
      kr: {
        tag: "레슨 4 • 기억",
        title: "모델 전환 시 컨텍스트",
        blocks: [
          { type: "text", md: "초보자의 실수: 대화 기록을 한 제공자 안에 저장. 모델 #1이 한도에 걸리면 모델 #2는 대화를 전혀 모릅니다." },
          { type: "analogy", title: "규칙 1 — 단일 리스트",
            md: "<code>messages[]</code>를 오케스트레이터에 보관. 모델을 바꿔도 리스트 전체를 전달." },
          { type: "analogy", title: "규칙 2 — 슬라이딩 윈도우",
            md: "시스템 프롬프트 + 오래된 단계 요약 + 최근 6–8개 메시지. 그 이전은 3–4문장 요약으로." },
          { type: "analogy", title: "규칙 3 — 거대한 응답 금지",
            md: "50,000자를 받았다면 변수/파일에 저장하고, 기록에는 결론만." },
        ],
        quiz: {
          q: "대화 기록은 어디에 있어야 할까?",
          options: ["각 제공자에 따로", "오케스트레이터에 하나의 리스트로", "브라우저 localStorage에"],
          correct: 1,
        },
      },
    },
  },

  {
    id: "safety", icon: "🛡️", xp: 100,
    i18n: {
      ru: {
        tag: "Урок 5 • Безопасность",
        title: "5 предохранителей",
        blocks: [
          { type: "list", items: [
            "<b>Max Steps.</b> Жёсткий лимит шагов (max_steps = 8). Три одинаковых вызова подряд — стоп.",
            "<b>Никогда не пушь ключи.</b> Только <code>.env</code> + <code>.gitignore</code>. Включи GitHub Secret Protection.",
            "<b>Приватность.</b> На Free Tier Google AI Studio (вне EU/UK) запросы могут идти в обучение. Не отправляй пароли, паспорта.",
            "<b>Self-Correction.</b> Кривой JSON → «исправь формат, верни только валидный JSON» — модель сама поправится в 90%.",
            "<b>Key Rotation.</b> 2–3 ключа одного провайдера в списке — лимиты умножаются.",
          ]},
        ],
        quiz: {
          q: "Куда НИКОГДА нельзя коммитить API-ключи?",
          options: ["В .env", "В публичный GitHub-репозиторий", "В локальный файл"],
          correct: 1,
        },
      },
      en: {
        tag: "Lesson 5 • Safety",
        title: "5 safety valves",
        blocks: [
          { type: "list", items: [
            "<b>Max Steps.</b> Hard limit (max_steps = 8). Three identical calls in a row → stop.",
            "<b>Never push keys.</b> Only <code>.env</code> + <code>.gitignore</code>. Enable GitHub Secret Protection.",
            "<b>Privacy.</b> On Google AI Studio Free Tier (outside EU/UK), requests may train models. Don't send passwords, IDs.",
            "<b>Self-Correction.</b> Bad JSON → \"fix the format, return valid JSON only\" — model fixes itself 90% of the time.",
            "<b>Key Rotation.</b> 2–3 keys per provider in a list multiply your limits.",
          ]},
        ],
        quiz: {
          q: "Where must you NEVER commit API keys?",
          options: ["In .env", "In a public GitHub repo", "In a local file"],
          correct: 1,
        },
      },
      kr: {
        tag: "레슨 5 • 안전",
        title: "5가지 안전장치",
        blocks: [
          { type: "list", items: [
            "<b>Max Steps.</b> 단계 제한 (max_steps = 8). 같은 호출 3회 연속이면 중단.",
            "<b>키를 절대 푸시하지 마세요.</b> <code>.env</code> + <code>.gitignore</code>만. GitHub Secret Protection 활성화.",
            "<b>개인정보.</b> Google AI Studio 무료 티어(EU/UK 외)는 요청이 학습에 쓰일 수 있음. 비밀번호·신분증 금지.",
            "<b>Self-Correction.</b> 잘못된 JSON → \"형식을 고쳐 유효한 JSON만 반환\" — 90%는 스스로 수정.",
            "<b>Key Rotation.</b> 한 제공자의 2–3개 키를 리스트로 → 한도가 배수로.",
          ]},
        ],
        quiz: {
          q: "API 키를 절대 커밋하면 안 되는 곳은?",
          options: [".env 안", "공개 GitHub 저장소", "로컬 파일"],
          correct: 1,
        },
      },
    },
  },

  {
    id: "code", icon: "⌨️", xp: 200,
    i18n: {
      ru: {
        tag: "Урок 6 • Практика",
        title: "Готовый оркестратор",
        blocks: [
          { type: "text", md: "Файл <code>examples/orchestrator.py</code> в проекте — рабочий код. Установи зависимости, положи ключи в <code>.env</code>:" },
          { type: "code", code: "pip install openai python-dotenv\n# .env:\n# GEMINI_API_KEY=...\n# GROQ_API_KEY=...\n# OPENROUTER_API_KEY=...\npython examples/orchestrator.py" },
          { type: "analogy", title: "🚀 Что дальше",
            md: "Добавь функцию <code>get_crypto_price()</code> или <code>search_news()</code>, разреши модели возвращать <code>{\"action\": \"news\"}</code>, запусти цикл — первый автономный агент за 0 ₽." },
        ],
        quiz: {
          q: "Какие пакеты нужны для orchestrator.py?",
          options: ["requests + numpy", "openai + python-dotenv", "flask + sqlalchemy"],
          correct: 1,
        },
      },
      en: {
        tag: "Lesson 6 • Practice",
        title: "Working orchestrator",
        blocks: [
          { type: "text", md: "<code>examples/orchestrator.py</code> — runnable code. Install deps, put keys into <code>.env</code>:" },
          { type: "code", code: "pip install openai python-dotenv\n# .env:\n# GEMINI_API_KEY=...\n# GROQ_API_KEY=...\n# OPENROUTER_API_KEY=...\npython examples/orchestrator.py" },
          { type: "analogy", title: "🚀 Next step",
            md: "Add <code>get_crypto_price()</code> or <code>search_news()</code>, let the model return <code>{\"action\": \"news\"}</code>, run a loop — your first autonomous agent for $0." },
        ],
        quiz: {
          q: "Which packages does orchestrator.py need?",
          options: ["requests + numpy", "openai + python-dotenv", "flask + sqlalchemy"],
          correct: 1,
        },
      },
      kr: {
        tag: "레슨 6 • 실습",
        title: "완성된 오케스트레이터",
        blocks: [
          { type: "text", md: "프로젝트의 <code>examples/orchestrator.py</code>는 실행 가능한 코드입니다. 의존성 설치, <code>.env</code>에 키 입력:" },
          { type: "code", code: "pip install openai python-dotenv\n# .env:\n# GEMINI_API_KEY=...\n# GROQ_API_KEY=...\n# OPENROUTER_API_KEY=...\npython examples/orchestrator.py" },
          { type: "analogy", title: "🚀 다음 단계",
            md: "<code>get_crypto_price()</code> 또는 <code>search_news()</code>를 추가하고 모델이 <code>{\"action\": \"news\"}</code>를 반환하게 한 뒤 루프를 돌려보세요 — 0원으로 첫 자율 에이전트 완성." },
        ],
        quiz: {
          q: "orchestrator.py에 필요한 패키지는?",
          options: ["requests + numpy", "openai + python-dotenv", "flask + sqlalchemy"],
          correct: 1,
        },
      },
    },
  },
];

export const getText = (lang, key, vars = {}) => {
  let s = ui[lang]?.[key] ?? ui.en[key] ?? key;
  Object.entries(vars).forEach(([k, v]) => (s = s.replace(`{${k}}`, v)));
  return s;
};

export const getBadgeName = (lang, badgeKey) =>
  badges[badgeKey]?.[lang] ?? badges[badgeKey]?.en ?? badgeKey;
