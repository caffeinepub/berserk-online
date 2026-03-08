export type Lang = "pl" | "ru" | "uk" | "en";

export interface Translation {
  // Header
  nav: {
    program: string;
    instructors: string;
    reviews: string;
    pricing: string;
    faq: string;
    contact: string;
    cta: string;
  };
  // Hero
  hero: {
    h1: string;
    subtitle: string;
    cta: string;
    badge1: string;
    badge2: string;
    badge3: string;
    countdownLabel: string;
    countdownDays: string;
    countdownHours: string;
    countdownMins: string;
    countdownSecs: string;
    earlyBird: string;
  };
  // Problem/Solution
  problems: {
    title: string;
    pain1: string;
    pain2: string;
    pain3: string;
    sol1: string;
    sol2: string;
    sol3: string;
  };
  // Program
  program: {
    title: string;
    stats: string;
    modules: {
      title: string;
      lessons: string[];
      format: string;
    }[];
    completion: string;
  };
  // Instructors
  instructors: {
    title: string;
    placeholder: string;
    roles: string[];
    exp: string;
  };
  // Testimonials
  testimonials: {
    title: string;
    ratingLabel: string;
  };
  // Pricing
  pricing: {
    title: string;
    standard: {
      name: string;
      badge: string;
      cta: string;
    };
    vip: {
      name: string;
      badge: string;
      cta: string;
    };
    earlyBirdLabel: string;
    guarantee: string;
  };
  // Form
  form: {
    title: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    emailPlaceholder: string;
    tariffLabel: string;
    rodoLabel: string;
    marketingLabel: string;
    submitBtn: string;
    successMessage: string;
    errorMessage: string;
    loading: string;
  };
  // FAQ
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  // Footer
  footer: {
    legal: {
      privacy: string;
      terms: string;
      weapons: string;
    };
    copyright: string;
    follow: string;
  };
  // Legal modals
  legal: {
    weaponsTitle: string;
    weaponsText: string;
    privacyTitle: string;
    privacyText: string;
    termsTitle: string;
    termsText: string;
  };
  // Mobile CTA
  mobileCta: string;
}

const pl: Translation = {
  nav: {
    program: "Program kursu",
    instructors: "Instruktorzy",
    reviews: "Opinie",
    pricing: "Cennik",
    faq: "FAQ",
    contact: "Kontakt",
    cta: "Zapisz się",
  },
  hero: {
    h1: "Przygotuj się do startu — zanim oddasz pierwszy strzał",
    subtitle:
      "Kurs online od instruktorów BERSERK z 7-letnim doświadczeniem. Teoria, bezpieczeństwo, przygotowanie mentalne i trening w domu.",
    cta: "Zapisz się na kurs →",
    badge1: "7+ lat doświadczenia",
    badge2: "500+ uczniów",
    badge3: "Certyfikowani instruktorzy PZSS",
    countdownLabel: "Pierwsza edycja startuje za:",
    countdownDays: "dni",
    countdownHours: "godz",
    countdownMins: "min",
    countdownSecs: "sek",
    earlyBird: "-30% dla pierwszych 50 uczniów",
  },
  problems: {
    title: "Czy to brzmi znajomo?",
    pain1: "Nie wiesz od czego zacząć?",
    pain2: "Boisz się egzaminu?",
    pain3: "Brak bazy teoretycznej?",
    sol1: "Jasna ścieżka od zera do pewnego startu",
    sol2: "Kompletne przygotowanie z testami",
    sol3: "7 modułów pokrywających całą teorię",
  },
  program: {
    title: "Program kursu",
    stats:
      "7 modułów | 35–40 lekcji | 6–8 godzin wideo | PDF | Testy | Zadania domowe",
    modules: [
      {
        title:
          "Moduł 1: Podstawy bezpieczeństwa i kultury obchodzenia się ze sprzętem",
        lessons: [
          "Cztery podstawowe zasady bezpieczeństwa",
          "Typowe błędy początkujących",
          "Bezpieczeństwo w domu i na strzelnicy",
          "Odpowiedzialność sportowca",
          "Zachowanie na zawodach",
        ],
        format: "Wideo + checklist + test",
      },
      {
        title: "Moduł 2: Budowa sprzętu sportowego i balistyka",
        lessons: [
          "Główne części sprzętu",
          "Zasada działania mechanizmu",
          "Typy wyposażenia",
          "Balistyka wewnętrzna i zewnętrzna",
          "Czynniki wpływające na celność",
        ],
        format: "Wideo + schematy + mini-test",
      },
      {
        title: "Moduł 3: Podstawy techniki",
        lessons: [
          "Postawa",
          "Chwyt",
          "Celowanie",
          "Praca ze spustem",
          "Kontrola odrzutu",
        ],
        format: "Wideo + ćwiczenia + zadanie domowe (dry-fire)",
      },
      {
        title: "Moduł 4: Trening na sucho w domu",
        lessons: [
          "Czym jest dry-fire",
          "Bezpieczna organizacja treningu domowego",
          "Podstawowe ćwiczenia",
          "Praca z timerem",
          "Plan treningów na 4 tygodnie",
        ],
        format: "Wideo + PDF plan treningów",
      },
      {
        title: "Moduł 5: Przygotowanie mentalne",
        lessons: [
          "Stres i adrenalina",
          "Koncentracja i fokus",
          "Wizualizacja",
          "Praca z błędami",
          "Psychologia zawodów",
        ],
        format: "Wideo + ćwiczenia praktyczne",
      },
      {
        title: "Moduł 6: Podstawy IPSC / strzelectwa sportowego",
        lessons: [
          "Zasady IPSC",
          "Struktura ćwiczenia",
          "Kary i dyskwalifikacje",
          "Strategia przejścia stage'u",
          "Analiza błędów",
        ],
        format: "Wideo + regulamin",
      },
      {
        title: "Moduł 7 (BONUS): Prawo w Polsce — pozwolenie na broń",
        lessons: [
          "Podstawy prawne",
          "Procedura uzyskania pozwolenia",
          "Egzamin PZSS",
          "Typowe pytania egzaminacyjne",
          "Częste błędy",
        ],
        format: "Wideo + materiały szkoleniowe",
      },
    ],
    completion:
      "Po ukończeniu kursu: Test końcowy | Certyfikat BERSERK Online | Zaproszenie na trening stacjonarny | Oferta VIP",
  },
  instructors: {
    title: "Twoi instruktorzy",
    placeholder: "Placeholder — będzie zaktualizowane",
    roles: ["Główny instruktor", "Instruktor techniki", "Instruktor mentalny"],
    exp: "7 lat doświadczenia | 300+ uczniów",
  },
  testimonials: {
    title: "Co mówią nasi uczniowie",
    ratingLabel: "Google Reviews",
  },
  pricing: {
    title: "Wybierz swój plan",
    standard: {
      name: "STANDARD",
      badge: "Kurs online",
      cta: "Zapisz się",
    },
    vip: {
      name: "VIP",
      badge: "Najpopularniejszy",
      cta: "Zapisz się na VIP",
    },
    earlyBirdLabel: "Oferta Early Bird kończy się za:",
    guarantee:
      "🛡️ Gwarancja satysfakcji — jeśli kurs Ci nie odpowiada, zwrot 100% w ciągu 14 dni",
  },
  form: {
    title: "Zapisz się na kurs — liczba miejsc ograniczona",
    namePlaceholder: "Imię",
    phonePlaceholder: "+48 ___ ___ ___",
    emailPlaceholder: "Twój email",
    tariffLabel: "Wybierz taryfę",
    rodoLabel:
      "Wyrażam zgodę na przetwarzanie moich danych osobowych przez BERSERK Online zgodnie z RODO",
    marketingLabel: "Chcę otrzymywać informacje o ofertach i promocjach",
    submitBtn: "Rezerwuję miejsce →",
    successMessage:
      "Dziękujemy! Twoje zgłoszenie zostało przyjęte. Skontaktujemy się z Tobą w ciągu 24 godzin.",
    errorMessage:
      "Wystąpił błąd podczas wysyłania. Spróbuj ponownie lub skontaktuj się z nami bezpośrednio.",
    loading: "Wysyłanie...",
  },
  faq: {
    title: "Często zadawane pytania",
    items: [
      {
        q: "Czy kurs jest w pełni online?",
        a: "Tak, dostęp 24/7 z dowolnego urządzenia — komputer, tablet, telefon.",
      },
      {
        q: "Czy potrzebuję pozwolenia na sprzęt?",
        a: "Nie, kurs jest czysto teoretyczny i przygotowawczy. Możesz zacząć od razu.",
      },
      {
        q: "Czy kurs przygotuje mnie do egzaminu PZSS?",
        a: "Tak, Moduł 7 pokrywa cały zakres egzaminu PZSS z pytaniami ćwiczebnymi.",
      },
      {
        q: "Jak długo mam dostęp do kursu?",
        a: "Dostęp bezterminowy po zakupie — wracaj kiedy chcesz.",
      },
      {
        q: "Czy mogę zwrócić kurs?",
        a: "Tak, 14-dniowa gwarancja zwrotu — bez pytań.",
      },
      {
        q: "W jakim języku jest kurs?",
        a: "Głównie po polsku, z napisami w języku rosyjskim, ukraińskim i angielskim.",
      },
      {
        q: "Kiedy startuje kurs?",
        a: "Pierwsza edycja startuje 6 kwietnia 2026 — zapisz się teraz, żeby nie przegapić.",
      },
      {
        q: "Czy jest taryfa VIP?",
        a: "Tak — VIP zawiera trening stacjonarny w centrum BERSERK w Nowym Dworze Mazowieckim oraz konsultację personalną z instruktorem.",
      },
    ],
  },
  footer: {
    legal: {
      privacy: "Polityka prywatności",
      terms: "Regulamin",
      weapons: "Weapons Policy",
    },
    copyright: `© ${new Date().getFullYear()} BERSERK Online. Wszelkie prawa zastrzeżone.`,
    follow: "Obserwuj nas",
  },
  legal: {
    weaponsTitle: "Weapons Policy",
    weaponsText:
      "BERSERK Online nie sprzedaje sprzętu sportowego, materiałów szkoleniowych ani produktów fizycznych. Jesteśmy wyłącznie platformą edukacyjną oferującą kursy online z zakresu bezpieczeństwa i sportu strzeleckiego.",
    privacyTitle: "Polityka Prywatności",
    privacyText: `Administrator danych: BERSERK Online, Generała Wiktora Thommée 1A, 05-102 Nowy Dwór Mazowiecki. Kontakt: kontakt@berserkonline.pl

Dane przetwarzamy w celach: rejestracji na kurs (podstawa: art. 6 ust. 1 lit. b RODO), marketingowych (podstawa: zgoda – art. 6 ust. 1 lit. a RODO).

Dane przechowujemy przez czas świadczenia usługi + 5 lat dla celów podatkowych/rachunkowych.

Masz prawo do: dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz wniesienia sprzeciwu. Przysługuje Ci prawo do skargi do Prezesa UODO.

Dane mogą być przekazywane podmiotom przetwarzającym (hosting, narzędzia marketingowe) na podstawie umów powierzenia.

W sprawach danych osobowych kontaktuj się: kontakt@berserkonline.pl`,
    termsTitle: "Regulamin",
    termsText: `Usługodawca: BERSERK Online, Generała Wiktora Thommée 1A, 05-102 Nowy Dwór Mazowiecki. E-mail: kontakt@berserkonline.pl

1. Opis usługi: Kurs online z zakresu teorii sportu strzeleckiego, bezpieczeństwa i przygotowania do egzaminu PZSS.

2. Rejestracja: Wypełnienie formularza zgłoszeniowego stanowi rezerwację miejsca. Potwierdzenie rejestracji wysyłane jest e-mailem w ciągu 24 godzin.

3. Dostęp do kursu: Dostęp aktywowany po zaksięgowaniu płatności. Dostęp bezterminowy.

4. Polityka zwrotów: Zwrot 100% ceny kursu możliwy w ciągu 14 dni od zakupu, pod warunkiem niezrealizowania więcej niż 20% materiałów kursu. Wniosek o zwrot kieruj na: kontakt@berserkonline.pl

5. Odpowiedzialność: Usługodawca nie ponosi odpowiedzialności za szkody wynikłe z nieprawidłowego zastosowania wiedzy zdobytej na kursie.

6. Reklamacje: Reklamacje przyjmowane na adres kontakt@berserkonline.pl, rozpatrywane w ciągu 14 dni roboczych.`,
  },
  mobileCta: "Zapisz się teraz →",
};

const ru: Translation = {
  nav: {
    program: "Программа",
    instructors: "Инструкторы",
    reviews: "Отзывы",
    pricing: "Цена",
    faq: "FAQ",
    contact: "Контакт",
    cta: "Записаться",
  },
  hero: {
    h1: "Подготовься к старту — ещё до первого выстрела",
    subtitle:
      "Онлайн-курс от инструкторов BERSERK с 7-летним опытом. Теория, безопасность, ментальная подготовка и тренировка дома.",
    cta: "Записаться на курс →",
    badge1: "7+ лет опыта",
    badge2: "500+ учеников",
    badge3: "Сертифицированные инструкторы PZSS",
    countdownLabel: "Первый набор стартует через:",
    countdownDays: "дн",
    countdownHours: "ч",
    countdownMins: "мин",
    countdownSecs: "сек",
    earlyBird: "-30% для первых 50 учеников",
  },
  problems: {
    title: "Узнаёшь себя?",
    pain1: "Не знаешь с чего начать?",
    pain2: "Боишься экзамена?",
    pain3: "Нет теоретической базы?",
    sol1: "Чёткий путь от нуля до уверенного старта",
    sol2: "Полная подготовка с тестами",
    sol3: "7 модулей, покрывающих всю теорию",
  },
  program: {
    title: "Программа курса",
    stats:
      "7 модулей | 35–40 уроков | 6–8 часов видео | PDF | Тесты | Домашние задания",
    modules: [
      {
        title: "Модуль 1: Основы безопасности и культуры обращения",
        lessons: [
          "Четыре основных правила безопасности",
          "Типичные ошибки новичков",
          "Безопасность дома и на стрельбище",
          "Ответственность спортсмена",
          "Поведение на соревнованиях",
        ],
        format: "Видео + чек-лист + тест",
      },
      {
        title: "Модуль 2: Устройство спортивного инвентаря и баллистика",
        lessons: [
          "Основные части снаряжения",
          "Принцип работы механизма",
          "Типы снаряжения",
          "Внутренняя и внешняя баллистика",
          "Факторы точности",
        ],
        format: "Видео + схемы + мини-тест",
      },
      {
        title: "Модуль 3: Основы техники",
        lessons: [
          "Стойка",
          "Хват",
          "Прицеливание",
          "Работа со спуском",
          "Контроль отдачи",
        ],
        format: "Видео + упражнения + домашнее задание (dry-fire)",
      },
      {
        title: "Модуль 4: Dry-fire тренировки дома",
        lessons: [
          "Что такое dry-fire",
          "Безопасная организация домашней тренировки",
          "Базовые упражнения",
          "Работа с таймером",
          "План тренировок на 4 недели",
        ],
        format: "Видео + PDF план тренировок",
      },
      {
        title: "Модуль 5: Ментальная подготовка",
        lessons: [
          "Стресс и адреналин",
          "Концентрация и фокус",
          "Визуализация",
          "Работа с ошибками",
          "Психология соревнований",
        ],
        format: "Видео + практические упражнения",
      },
      {
        title: "Модуль 6: Основы IPSC / спортивной стрельбы",
        lessons: [
          "Правила IPSC",
          "Структура упражнения",
          "Штрафы и дисквалификации",
          "Стратегия прохождения стейджа",
          "Анализ ошибок",
        ],
        format: "Видео + регламент",
      },
      {
        title: "Модуль 7 (БОНУС): Законодательство Польши",
        lessons: [
          "Основы законодательства",
          "Процедура получения разрешения",
          "Экзамен PZSS",
          "Типовые экзаменационные вопросы",
          "Частые ошибки",
        ],
        format: "Видео + учебные материалы",
      },
    ],
    completion:
      "После завершения курса: Итоговый тест | Сертификат BERSERK Online | Приглашение на офлайн-тренировку | Предложение VIP",
  },
  instructors: {
    title: "Ваши инструкторы",
    placeholder: "Placeholder — будет обновлено",
    roles: [
      "Главный инструктор",
      "Инструктор техники",
      "Ментальный инструктор",
    ],
    exp: "7 лет опыта | 300+ учеников",
  },
  testimonials: {
    title: "Что говорят наши студенты",
    ratingLabel: "Google Отзывы",
  },
  pricing: {
    title: "Выберите свой план",
    standard: {
      name: "STANDARD",
      badge: "Онлайн-курс",
      cta: "Записаться",
    },
    vip: {
      name: "VIP",
      badge: "Самый популярный",
      cta: "Записаться на VIP",
    },
    earlyBirdLabel: "Предложение Early Bird заканчивается через:",
    guarantee:
      "🛡️ Гарантия удовлетворения — если курс не подойдёт, возврат 100% в течение 14 дней",
  },
  form: {
    title: "Запишись на курс — количество мест ограничено",
    namePlaceholder: "Имя",
    phonePlaceholder: "+48 ___ ___ ___",
    emailPlaceholder: "Ваш email",
    tariffLabel: "Выберите тариф",
    rodoLabel:
      "Я согласен на обработку моих персональных данных BERSERK Online согласно GDPR",
    marketingLabel: "Хочу получать информацию об акциях и скидках",
    submitBtn: "Резервирую место →",
    successMessage:
      "Спасибо! Ваша заявка принята. Мы свяжемся с вами в течение 24 часов.",
    errorMessage:
      "Произошла ошибка при отправке. Попробуйте снова или свяжитесь с нами напрямую.",
    loading: "Отправка...",
  },
  faq: {
    title: "Частые вопросы",
    items: [
      {
        q: "Курс полностью онлайн?",
        a: "Да, доступ 24/7 с любого устройства.",
      },
      {
        q: "Нужно ли специальное разрешение?",
        a: "Нет, курс чисто теоретический и подготовительный.",
      },
      {
        q: "Подготовит ли курс к экзамену PZSS?",
        a: "Да, Модуль 7 покрывает весь объём экзамена PZSS.",
      },
      {
        q: "Как долго есть доступ к курсу?",
        a: "Бессрочный доступ после покупки.",
      },
      {
        q: "Можно ли вернуть деньги?",
        a: "Да, 14-дневная гарантия возврата — без вопросов.",
      },
      {
        q: "На каком языке курс?",
        a: "В основном на польском, с субтитрами на русском, украинском и английском.",
      },
      {
        q: "Когда стартует курс?",
        a: "Первый набор стартует 6 апреля 2026 — записывайтесь сейчас.",
      },
      {
        q: "Есть ли тариф VIP?",
        a: "Да — VIP включает очную тренировку в центре BERSERK и личную консультацию с инструктором.",
      },
    ],
  },
  footer: {
    legal: {
      privacy: "Политика конфиденциальности",
      terms: "Правила",
      weapons: "Weapons Policy",
    },
    copyright: `© ${new Date().getFullYear()} BERSERK Online. Все права защищены.`,
    follow: "Следите за нами",
  },
  legal: {
    weaponsTitle: "Weapons Policy",
    weaponsText:
      "BERSERK Online не продаёт спортивный инвентарь, учебные материалы и физические товары. Мы являемся исключительно образовательной платформой, предлагающей онлайн-курсы по безопасности и стрелковому спорту.",
    privacyTitle: "Политика конфиденциальности",
    privacyText: `Администратор данных: BERSERK Online, Generała Wiktora Thommée 1A, 05-102 Nowy Dwór Mazowiecki. Контакт: kontakt@berserkonline.pl

Данные обрабатываются в целях: регистрации на курс (основание: ст. 6(1)(b) GDPR), маркетинга (основание: согласие – ст. 6(1)(a) GDPR).

Данные хранятся в течение периода оказания услуг + 5 лет для налоговых/бухгалтерских целей.

У вас есть право на: доступ к данным, их исправление, удаление, ограничение обработки, переносимость и возражение против обработки.

По вопросам персональных данных: kontakt@berserkonline.pl`,
    termsTitle: "Правила",
    termsText: `Поставщик услуг: BERSERK Online, Generała Wiktora Thommée 1A, 05-102 Nowy Dwór Mazowiecki. E-mail: kontakt@berserkonline.pl

1. Описание услуги: Онлайн-курс по теории стрелкового спорта, безопасности и подготовке к экзамену PZSS.

2. Регистрация: Заполнение формы заявки является бронированием места. Подтверждение отправляется по email в течение 24 часов.

3. Возврат: Возврат 100% цены курса возможен в течение 14 дней с момента покупки.

4. Контакт: kontakt@berserkonline.pl`,
  },
  mobileCta: "Записаться →",
};

const uk: Translation = {
  nav: {
    program: "Програма",
    instructors: "Інструктори",
    reviews: "Відгуки",
    pricing: "Ціна",
    faq: "FAQ",
    contact: "Контакт",
    cta: "Записатися",
  },
  hero: {
    h1: "Підготуйся до старту — ще до першого пострілу",
    subtitle:
      "Онлайн-курс від інструкторів BERSERK із 7-річним досвідом. Теорія, безпека, ментальна підготовка та тренування вдома.",
    cta: "Записатися на курс →",
    badge1: "7+ років досвіду",
    badge2: "500+ студентів",
    badge3: "Сертифіковані інструктори PZSS",
    countdownLabel: "Перший набір стартує за:",
    countdownDays: "дн",
    countdownHours: "год",
    countdownMins: "хв",
    countdownSecs: "сек",
    earlyBird: "-30% для перших 50 студентів",
  },
  problems: {
    title: "Впізнаєш себе?",
    pain1: "Не знаєш з чого почати?",
    pain2: "Боїшся іспиту?",
    pain3: "Немає теоретичної бази?",
    sol1: "Чіткий шлях від нуля до впевненого старту",
    sol2: "Повна підготовка з тестами",
    sol3: "7 модулів, що покривають всю теорію",
  },
  program: {
    title: "Програма курсу",
    stats:
      "7 модулів | 35–40 уроків | 6–8 годин відео | PDF | Тести | Домашні завдання",
    modules: [
      {
        title: "Модуль 1: Основи безпеки та культури поводження",
        lessons: [
          "Чотири основні правила безпеки",
          "Типові помилки новачків",
          "Безпека вдома та на стрільбищі",
          "Відповідальність спортсмена",
          "Поведінка на змаганнях",
        ],
        format: "Відео + чек-лист + тест",
      },
      {
        title: "Модуль 2: Будова спортивного інвентарю та балістика",
        lessons: [
          "Основні частини спорядження",
          "Принцип роботи механізму",
          "Типи спорядження",
          "Внутрішня та зовнішня балістика",
          "Фактори точності",
        ],
        format: "Відео + схеми + міні-тест",
      },
      {
        title: "Модуль 3: Основи техніки",
        lessons: [
          "Стійка",
          "Хват",
          "Прицілювання",
          "Робота з курком",
          "Контроль відбою",
        ],
        format: "Відео + вправи + домашнє завдання (dry-fire)",
      },
      {
        title: "Модуль 4: Dry-fire тренування вдома",
        lessons: [
          "Що таке dry-fire",
          "Безпечна організація домашнього тренування",
          "Базові вправи",
          "Робота з таймером",
          "План тренувань на 4 тижні",
        ],
        format: "Відео + PDF план тренувань",
      },
      {
        title: "Модуль 5: Ментальна підготовка",
        lessons: [
          "Стрес та адреналін",
          "Концентрація та фокус",
          "Візуалізація",
          "Робота з помилками",
          "Психологія змагань",
        ],
        format: "Відео + практичні вправи",
      },
      {
        title: "Модуль 6: Основи IPSC / спортивного стрільництва",
        lessons: [
          "Правила IPSC",
          "Структура вправи",
          "Штрафи та дискваліфікації",
          "Стратегія проходження стейджу",
          "Аналіз помилок",
        ],
        format: "Відео + регламент",
      },
      {
        title: "Модуль 7 (БОНУС): Законодавство Польщі",
        lessons: [
          "Основи законодавства",
          "Процедура отримання дозволу",
          "Іспит PZSS",
          "Типові екзаменаційні питання",
          "Часті помилки",
        ],
        format: "Відео + навчальні матеріали",
      },
    ],
    completion:
      "Після завершення курсу: Підсумковий тест | Сертифікат BERSERK Online | Запрошення на офлайн-тренування | Пропозиція VIP",
  },
  instructors: {
    title: "Ваші інструктори",
    placeholder: "Placeholder — буде оновлено",
    roles: [
      "Головний інструктор",
      "Інструктор техніки",
      "Ментальний інструктор",
    ],
    exp: "7 років досвіду | 300+ студентів",
  },
  testimonials: {
    title: "Що кажуть наші студенти",
    ratingLabel: "Google Відгуки",
  },
  pricing: {
    title: "Оберіть свій план",
    standard: {
      name: "STANDARD",
      badge: "Онлайн-курс",
      cta: "Записатися",
    },
    vip: {
      name: "VIP",
      badge: "Найпопулярніший",
      cta: "Записатися на VIP",
    },
    earlyBirdLabel: "Пропозиція Early Bird закінчується за:",
    guarantee:
      "🛡️ Гарантія задоволення — якщо курс не підійде, повернення 100% протягом 14 днів",
  },
  form: {
    title: "Запишись на курс — кількість місць обмежена",
    namePlaceholder: "Ім'я",
    phonePlaceholder: "+48 ___ ___ ___",
    emailPlaceholder: "Ваш email",
    tariffLabel: "Оберіть тариф",
    rodoLabel:
      "Я погоджуюсь на обробку моїх персональних даних BERSERK Online відповідно до GDPR",
    marketingLabel: "Хочу отримувати інформацію про акції та знижки",
    submitBtn: "Резервую місце →",
    successMessage:
      "Дякуємо! Вашу заявку прийнято. Ми зв'яжемося з вами протягом 24 годин.",
    errorMessage:
      "Виникла помилка при відправці. Спробуйте ще раз або зв'яжіться з нами напряму.",
    loading: "Відправка...",
  },
  faq: {
    title: "Часті запитання",
    items: [
      {
        q: "Курс повністю онлайн?",
        a: "Так, доступ 24/7 з будь-якого пристрою.",
      },
      {
        q: "Потрібен спеціальний дозвіл?",
        a: "Ні, курс суто теоретичний і підготовчий.",
      },
      {
        q: "Чи підготує курс до іспиту PZSS?",
        a: "Так, Модуль 7 охоплює весь обсяг іспиту PZSS.",
      },
      {
        q: "Скільки часу є доступ до курсу?",
        a: "Безстроковий доступ після купівлі.",
      },
      {
        q: "Чи можна повернути кошти?",
        a: "Так, 14-денна гарантія повернення — без питань.",
      },
      {
        q: "Якою мовою курс?",
        a: "Переважно польською, з субтитрами українською, російською та англійською.",
      },
      {
        q: "Коли стартує курс?",
        a: "Перший набір стартує 6 квітня 2026 — записуйтесь зараз.",
      },
      {
        q: "Є тариф VIP?",
        a: "Так — VIP включає очне тренування в центрі BERSERK та особисту консультацію з інструктором.",
      },
    ],
  },
  footer: {
    legal: {
      privacy: "Політика конфіденційності",
      terms: "Правила",
      weapons: "Weapons Policy",
    },
    copyright: `© ${new Date().getFullYear()} BERSERK Online. Усі права захищені.`,
    follow: "Слідкуйте за нами",
  },
  legal: {
    weaponsTitle: "Weapons Policy",
    weaponsText:
      "BERSERK Online не продає спортивний інвентар, навчальні матеріали та фізичні товари. Ми є виключно освітньою платформою, що пропонує онлайн-курси з безпеки та стрілецького спорту.",
    privacyTitle: "Політика конфіденційності",
    privacyText: `Адміністратор даних: BERSERK Online, Generała Wiktora Thommée 1A, 05-102 Nowy Dwór Mazowiecki. Контакт: kontakt@berserkonline.pl

Дані обробляються з метою: реєстрації на курс (підстава: ст. 6(1)(b) GDPR), маркетингу (підстава: згода – ст. 6(1)(a) GDPR).

Дані зберігаються протягом часу надання послуг + 5 років для податкових/бухгалтерських цілей.

Ви маєте право на: доступ до даних, їх виправлення, видалення, обмеження обробки, переносимість та заперечення проти обробки.

З питань персональних даних: kontakt@berserkonline.pl`,
    termsTitle: "Правила",
    termsText: `Постачальник послуг: BERSERK Online, Generała Wiktora Thommée 1A, 05-102 Nowy Dwór Mazowiecki. E-mail: kontakt@berserkonline.pl

1. Опис послуги: Онлайн-курс з теорії стрілецького спорту, безпеки та підготовки до іспиту PZSS.

2. Реєстрація: Заповнення форми заявки є бронюванням місця. Підтвердження надсилається на email протягом 24 годин.

3. Повернення: Повернення 100% вартості курсу можливе протягом 14 днів з моменту купівлі.

4. Контакт: kontakt@berserkonline.pl`,
  },
  mobileCta: "Записатися →",
};

const en: Translation = {
  nav: {
    program: "Course",
    instructors: "Instructors",
    reviews: "Reviews",
    pricing: "Pricing",
    faq: "FAQ",
    contact: "Contact",
    cta: "Enroll Now",
  },
  hero: {
    h1: "Get Ready to Compete — Before Your First Shot",
    subtitle:
      "Online course from BERSERK instructors with 7+ years of experience. Theory, safety, mental prep, and home training.",
    cta: "Enroll in the Course →",
    badge1: "7+ years experience",
    badge2: "500+ students",
    badge3: "PZSS Certified Instructors",
    countdownLabel: "First cohort starts in:",
    countdownDays: "days",
    countdownHours: "hrs",
    countdownMins: "min",
    countdownSecs: "sec",
    earlyBird: "-30% for first 50 students",
  },
  problems: {
    title: "Does This Sound Familiar?",
    pain1: "Don't know where to start?",
    pain2: "Afraid of the exam?",
    pain3: "Lacking theory foundation?",
    sol1: "Clear path from zero to confident start",
    sol2: "Complete prep with practice tests",
    sol3: "7 modules covering full theory",
  },
  program: {
    title: "Course Program",
    stats:
      "7 modules | 35–40 lessons | 6–8 hours video | PDF | Tests | Assignments",
    modules: [
      {
        title: "Module 1: Safety Fundamentals and Equipment Culture",
        lessons: [
          "Four basic safety rules",
          "Common beginner mistakes",
          "Safety at home and at the range",
          "Athlete responsibility",
          "Competition behavior",
        ],
        format: "Video + checklist + test",
      },
      {
        title: "Module 2: Sports Equipment and Ballistics",
        lessons: [
          "Main equipment parts",
          "Mechanism operating principle",
          "Equipment types",
          "Internal and external ballistics",
          "Accuracy factors",
        ],
        format: "Video + diagrams + mini-test",
      },
      {
        title: "Module 3: Technical Fundamentals",
        lessons: ["Stance", "Grip", "Aiming", "Trigger work", "Recoil control"],
        format: "Video + exercises + homework (dry-fire)",
      },
      {
        title: "Module 4: Dry-Fire Home Training",
        lessons: [
          "What is dry-fire",
          "Safe home training setup",
          "Basic exercises",
          "Timer work",
          "4-week training plan",
        ],
        format: "Video + PDF training plan",
      },
      {
        title: "Module 5: Mental Preparation",
        lessons: [
          "Stress and adrenaline",
          "Concentration and focus",
          "Visualization",
          "Working with mistakes",
          "Competition psychology",
        ],
        format: "Video + practical exercises",
      },
      {
        title: "Module 6: IPSC / Shooting Sports Fundamentals",
        lessons: [
          "IPSC rules",
          "Stage structure",
          "Penalties and disqualifications",
          "Stage strategy",
          "Error analysis",
        ],
        format: "Video + rulebook",
      },
      {
        title: "Module 7 (BONUS): Polish Law & Licensing",
        lessons: [
          "Legal fundamentals",
          "License application procedure",
          "PZSS exam",
          "Practice exam questions",
          "Common mistakes",
        ],
        format: "Video + training materials",
      },
    ],
    completion:
      "After completing the course: Final test | BERSERK Online Certificate | Invitation to in-person training | VIP offer",
  },
  instructors: {
    title: "Your Instructors",
    placeholder: "Placeholder — will be updated",
    roles: ["Head Instructor", "Technique Instructor", "Mental Coach"],
    exp: "7 years experience | 300+ students",
  },
  testimonials: {
    title: "What Our Students Say",
    ratingLabel: "Google Reviews",
  },
  pricing: {
    title: "Choose Your Plan",
    standard: {
      name: "STANDARD",
      badge: "Online Course",
      cta: "Enroll",
    },
    vip: {
      name: "VIP",
      badge: "Most Popular",
      cta: "Enroll VIP",
    },
    earlyBirdLabel: "Early Bird offer ends in:",
    guarantee:
      "🛡️ Satisfaction guarantee — if the course doesn't suit you, full 100% refund within 14 days",
  },
  form: {
    title: "Enroll Now — Limited Spots Available",
    namePlaceholder: "First Name",
    phonePlaceholder: "+48 ___ ___ ___",
    emailPlaceholder: "Your email",
    tariffLabel: "Choose tariff",
    rodoLabel:
      "I consent to the processing of my personal data by BERSERK Online in accordance with GDPR",
    marketingLabel: "I want to receive information about offers and promotions",
    submitBtn: "Reserve My Spot →",
    successMessage:
      "Thank you! Your application has been received. We'll contact you within 24 hours.",
    errorMessage:
      "An error occurred during submission. Please try again or contact us directly.",
    loading: "Sending...",
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "Is the course fully online?",
        a: "Yes, 24/7 access from any device — computer, tablet, phone.",
      },
      {
        q: "Do I need any special permit?",
        a: "No, the course is purely theoretical and preparatory. You can start immediately.",
      },
      {
        q: "Will the course prepare me for the PZSS exam?",
        a: "Yes, Module 7 covers the full PZSS exam scope with practice questions.",
      },
      {
        q: "How long do I have access to the course?",
        a: "Lifetime access after purchase — come back whenever you want.",
      },
      {
        q: "Can I get a refund?",
        a: "Yes, 14-day money-back guarantee — no questions asked.",
      },
      {
        q: "What language is the course in?",
        a: "Mainly in Polish, with subtitles in Russian, Ukrainian, and English.",
      },
      {
        q: "When does the course start?",
        a: "First cohort starts April 6, 2026 — sign up now to secure your spot.",
      },
      {
        q: "Is there a VIP tier?",
        a: "Yes — VIP includes in-person training at BERSERK center and a personal consultation with an instructor.",
      },
    ],
  },
  footer: {
    legal: {
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      weapons: "Weapons Policy",
    },
    copyright: `© ${new Date().getFullYear()} BERSERK Online. All rights reserved.`,
    follow: "Follow us",
  },
  legal: {
    weaponsTitle: "Weapons Policy",
    weaponsText:
      "BERSERK Online does not sell sports equipment, training materials, or physical products. We are exclusively an educational platform offering online courses in safety and shooting sports.",
    privacyTitle: "Privacy Policy",
    privacyText: `Data administrator: BERSERK Online, Generała Wiktora Thommée 1A, 05-102 Nowy Dwór Mazowiecki. Contact: kontakt@berserkonline.pl

Data is processed for: course registration (legal basis: Art. 6(1)(b) GDPR), marketing (legal basis: consent – Art. 6(1)(a) GDPR).

Data is stored for the duration of services + 5 years for tax/accounting purposes.

You have the right to: access, rectification, deletion, restriction of processing, data portability, and objection.

For data matters: kontakt@berserkonline.pl`,
    termsTitle: "Terms of Service",
    termsText: `Service provider: BERSERK Online, Generała Wiktora Thommée 1A, 05-102 Nowy Dwór Mazowiecki. E-mail: kontakt@berserkonline.pl

1. Service description: Online course covering shooting sports theory, safety, and PZSS exam preparation.

2. Registration: Submitting the enrollment form constitutes a spot reservation. Confirmation sent via email within 24 hours.

3. Refund policy: 100% refund available within 14 days of purchase.

4. Contact: kontakt@berserkonline.pl`,
  },
  mobileCta: "Enroll Now →",
};

export const translations: Record<Lang, Translation> = { pl, ru, uk, en };
