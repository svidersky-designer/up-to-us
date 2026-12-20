# 04 · Матриця конкурентів

> Етап Research. Дата: 20 грудня 2026. Основа — список із [03-competitors.md](03-competitors.md); нового пошуку конкурентів не було.
> Ключова задача з брифу (розділ 3): **«Краще розуміти партнера і вчасно приділяти увагу»**.

## Кого взяв і чому

| # | Продукт | Група | Чому саме він |
|---|---|---|---|
| 1 | **Paired** (Better Half Limited) | ХАРД | Лідер категорії: 213K оцінок і 18+, як у нас. Має окрему сторінку для пар на відстані. Механіка «відповів — побачив відповідь партнера» — основа нашого питання дня. |
| 2 | **Lovewick** | ХАРД | Прямо говорить про пари на відстані. Має налаштування часового поясу, нагадування про вподобання партнера (аналог наших Fun facts), а партнеру не обов'язково ставити застосунок. |
| 3 | **PillowTalk: Розмови для пар** (Nikita Krasun) | ХАРД | Єдиний із ХАРД-списку з українським інтерфейсом, який вдалося підтвердити. Показує, що є на нашому ринку зараз. |
| 4 | **How We Feel** (The How We Feel Project, Inc.) | СОФТ | Найчистіший чек-ін настрою, яким діляться з близькими. Це ядро нашого щоденного чек-іну. |
| 5 | **Flo for Partners** (Flo Health) | АСПІРАЦІЙНІ | Еталон дозованого обміну з партнером: показує, що партнер бачить і чого не бачить, обмін можна зупинити. Окремо: щоденна підказка партнеру «зверни увагу, як вона почувається» — майже наш м'який сигнал. |

**Кого не взяв:** **Amorly** з 03 замінено на PillowTalk. Сайт amorly.app виявився застосунком для **планування весілля**, а сторінку в App Store не знайдено [A1]. Застосунок, описаний у 03 («Duolingo для стосунків»), або має іншу назву, або інший сайт. У 03 це позначено, перевірити руками.

## Обмеження збору

- **Що використано:**
  - публічні сайти;
  - help-центр Flo;
  - сторінки App Store: опис, перші скриншоти, мови, відгуки, історія версій.
- **Що закрито:**
  - **Екрани в самих застосунках — доступ обмежений:** потрібна реєстрація, а в Paired, Flo for Partners і How We Feel (друзі) ще й зв'язка з другою людиною. Туди не заходив.
  - Для How We Feel і Flo є справжні екрани застосунку з бібліотеки **Mobbin** [M1, M2]. Mobbin — сторонній сервіс, потрібен акаунт Mobbin, а не акаунт продукту.
- **Що не зібрано:**
  - **Google Play:** гаданий URL Paired дав 404, інші сторінки не відкривав. Мови й опис узяті з App Store, бо продукт тільки для iPhone.
  - **Демо-відео** не переглянуто.
- **Тека `research/screens/own/`** відсутня, власних скринів немає, перевірку персональних даних пропущено.
- Скрини знято Playwright 20.12.2026 (1280×900, перший екран без прокрутки) у `research/screens/`, файли `04-*.png`.

---

## Матриця

Осі названо під наш продукт. Біля кожної клітинки — джерело в квадратних дужках, список джерел нижче.

| Вісь | Paired | Lovewick | PillowTalk | How We Feel | Flo for Partners |
|---|---|---|---|---|---|
| **1. Перший екран** — що бачить людина, яка ще не зареєструвалася | **Сайт:** «Feel closer as a couple», «Daily conversations to stay connected.», кнопка «Try for free», «4.7 · 300k+ reviews», фото усміхненої пари [P1]. **App Store, перший скрин:** «#1 Couples App», домашній екран пари з «Special Dates» [P3]. **У застосунку:** доступ обмежений. | **Сайт:** «Make Time Together / *Quality Time*», «free relationship app for couples», кнопки App Store і Google Play, «4.9 · 1,755+ reviews». На макеті телефона: «22 days until our Anniversary trip!» і «Coming up soon» [L1]. **App Store:** «Where Couples Go To Grow» [L2]. **У застосунку:** доступ обмежений. | **App Store:** «Get closer starting today — Questions that bring couples closer», мітка «for two», маскоти-персонажі [T1]. Сайт не перевірено. **У застосунку:** доступ обмежений. | **Сайт:** «A journal for your wellbeing», кнопка «Download the app», персонажі-емоції на чорному тлі [H1]. **App Store:** «A free journal for your wellbeing», сітка слів-емоцій [H2]. **У застосунку** (Mobbin): «Tap the color that best describes how you feel right now» — чотири кольорові квадранти [M1]. | **Сайт:** «How to share the Flo app with your partner», кнопки сторів, «Try Flo today» [F1]. **App Store:** Flo for Partners — лише четвертий скрин, «Maximize your connection» [F4]. **У застосунку** (Mobbin): вкладка Partner, «Share your pairing code», «Your personal data is important. Only share it with a trusted, responsible partner.» [M2]. |
| **2. Ключова задача: «Краще розуміти партнера і вчасно приділяти увагу»** — як вона проходить | Щодня нове питання: «Every day, we'll send you something new to answer together. Answer it to unlock your partner's response.» [P2]. Відповідь партнера закрита, доки не відповіси сам: скрин «Unlock your partner's answer» [P3]. Окремо — Love Notes і Moods на домашньому екрані партнера через віджет [P4]. | Людина обирає картку-питання (1000+), відповідає «in person, over video call, or through typed notes if paired» [L2]. Partner «doesn't have to be paired with you on the app in order to answer» [L2]. **Forget-me-nots** — що любить партнер (кава, квіти, розміри одягу) + «Relationship Reminders» [L2, скрин]. | «It starts with one question — One reads, the other answers» [T1, скрин]. Категорії: «Getting to know you», «Long-term love», «Together through hard times» [T1, скрин]. «Question of the Day» — «the same one for couples everywhere» [T1, історія версій]. Формат — розмова поруч, по черзі. | Чек-ін: квадрант → слово-емоція → теги «What are you doing? / Who are you with? / Where are you?» → «Complete check-in» [M1]. Поділитися: «share how you feel with the people you trust most in real time» [H2]. Запит у друзі треба прийняти [H2, історія версій]. | Partner tab → «Link your partner» → код → партнер ставить Flo, обирає «I am a partner» і вводить код [F2]. Партнер бачить «a view-only version of your cycle calendar» і «tailored daily insights» [F3]. Скрин підказки партнеру: «New phase alert! It's a key time — pay attention to how she's feeling» [F4]. |
| **3. Різні часові пояси — «типовий випадок, а не виняток»** (так записано в брифі, розділ 4) — чи видно одразу | **Ні.** Є лише в маркетингу: «Stay close, even when you're miles apart» [P4]; питання «designed to fit around different work schedules and time zones» [P4]; підзаголовок «Long Distance Games» [P3]. Часу партнера, різниці в годинах і відліку до зустрічі на публічних екранах не знайдено [P1–P4]. | **Частково, не одразу.** «Long distance relationship? … distance-friendly date ideas» [L2]. Версія 1.74: «improvements related to timezone shifts… refresh your timezone» у налаштуваннях [L2, історія версій]. Відлік на першому екрані — до річниці чи події, не до зустрічі [L1]. Часу партнера не видно. | **Ні.** Не згадано. «Question of the Day» однаковий для всіх, без урахування поясу [T1]. | **Ні.** Не згадано [H1, H2, M1]. Ділитися можна лише чек-інами за останні 24 години [H2, версія 1.15.6]. | **Ні.** Не згадано [F1–F4]. |
| **4. Як задача завершується** | Відкривається відповідь партнера → «unlock your partners responses to start a discussion» [P3]. В App Store вказано «Contains: Messaging and Chat» [P3], тож обговорення, ймовірно, всередині застосунку (перевірити). Явного «готово» на публічних сторінках немає. | На картці кнопка «Mark as played» [L2, скрин]. Сповіщення про дії партнера, наприклад Wishlist [L2, історія версій]. Відгук: «it would be nice to explore some of our answers deeper» [L2, 30.01.2023]. Безкоштовно — ліміт питань на день; відгук: «I no longer feel inclined to put them into our nightly routine» [L2, 16.12.2024]. | Картку змахують — з'являється наступна [T1]. Завершення немає, розмова закінчується, коли пара вирішить. | Картка-підсумок «I'm feeling proud & good» з датою, тегами, фото і голосовою нотаткою [M1]. Друзі можуть відреагувати чи відповісти [H2]. Пізніше — патерни за місяць і «Export … Check-ins» [M1, H2]. | Не завершується: це постійний потік щоденних підказок для партнера [F3]. Вихід під контролем автора: «You can stop sharing at any time by tapping the "Stop sharing" option» [F3]. |
| **5. Мова інтерфейсу** (нам потрібні українська + англійська) | English, French, German. **Української немає** [P3]. | Тільки English [L2]. | English, Polish, Spanish, **Ukrainian** [T1]. | English, Spanish. **Української немає** [H2]. | English + 20, **зокрема українська** [F4]. Тексти для партнера гендеровані: «videos just for him» [F1], «how she's feeling» [F4]. |

---

## Три спільні патерни ринку

1. **Маленька щоденна дія для двох.**
   - Ядро в усіх — одне питання або один чек-ін на день: Paired [P2], PillowTalk [T1], How We Feel [M1], щоденні підказки Flo [F3].
   - Безкоштовний рівень обмежують саме кількістю на день: Lovewick [L2], раніше PillowTalk [T1].
2. **Друга людина має бути в застосунку.**
   - Зв'язка кодом чи запрошенням: Paired [P4], Flo [F2]; у How We Feel треба прийняти запит у друзі [H2].
   - Без партнера продукт майже порожній. Виняток — Lovewick [L2].
3. **Відстань — тема маркетингу, а не механіка.**
   - Сторінки й підзаголовки про пари на відстані є [P3, P4, L2].
   - Але **жоден із п'яти** не показує на першому екрані час партнера чи різницю в годинах.
   - Максимум — налаштування часового поясу в Lovewick [L2].

## Три відмінності

1. **Що доходить до партнера.**
   - Paired відкриває всю відповідь, але тільки після своєї [P2].
   - How We Feel відправляє весь чек-ін довіреним людям у реальному часі [H2].
   - Flo дає партнеру **дозований, тільки для перегляду** зріз. Явно сказано, чого партнер не побачить: «They won't see any symptoms that you have personally logged» [F3]. Обмін можна зупинити [F3].
   - Наш «Показати партнеру» + приватна нотатка ближчі до Flo.
2. **Синхронно чи асинхронно.**
   - PillowTalk і картки Lovewick розраховані на розмову поруч або по відеозв'язку: «One reads, the other answers» [T1], «over video call» [L2].
   - Paired і How We Feel асинхронні: відповів зараз, партнер — коли зможе [P2, H2].
   - Для різних поясів працює тільки асинхронний формат.
3. **Мова і тон.**
   - Українську мають лише PillowTalk (з маскотами, ігровий тон) [T1] і Flo, де тексти для партнера гендеровані [F1, F4].
   - Paired, Lovewick і How We Feel української не мають [P3, L2, H2].
   - Ніша «українською, спокійно, гендерно нейтрально» на цих п'яти не зайнята.

## Три відкриті питання до PM

1. **Беремо «відповів — побачив відповідь партнера» (Paired [P2])?**
   - Це природний привід повернутися, що відповідає новому підпункту принципу 6.
   - Але закрита відповідь може перетворитися на «ти ще не відповів».
   - Що бачить людина, коли партнер на службі й не відповідає кілька днів? Відповідь відкривається сама через N годин чи чекає без докорів?
2. **Час партнера і різниця в годинах на першому екрані — наша головна відмінність?**
   - Вісь 3 показує, що цього не робить ніхто з п'яти.
   - Як «головне для аудиторії» я взяв «різні часові пояси — типовий випадок», бо так записано в брифі (розділ 4).
   - Для пар військових головним може бути інше — нерегулярний зв'язок і безпека. Підтвердити на інтерв'ю, що ставимо першим на головному екрані.
3. **М'який сигнал партнеру: формат Flo — наш орієнтир чи ризик?**
   - Flo вже надсилає партнеру «pay attention to how she's feeling» [F4]. Це майже наш платний ШІ-сигнал, і він зроблений без ШІ, на даних циклу.
   - Чи лишаємо м'який сигнал у платному плані, якщо базову версію (сигнал з чек-іну «мені зараз потрібно…») можна дати безкоштовно?
   - Чи показуємо до першого чек-іну екран «що бачить партнер», як у Flo [M2]?

---

## Джерела

| Код | Джерело | Скрин |
|---|---|---|
| P1 | https://www.paired.com/ | [04-paired-home.png](../screens/04-paired-home.png) |
| P2 | https://www.paired.com/improve-communication | — |
| P3 | https://apps.apple.com/us/app/paired-couples-relationship/id1469609343 — опис, мови, відгуки | [04-paired-appstore.png](../screens/04-paired-appstore.png) |
| P4 | https://www.paired.com/make-long-distance-work — включно з FAQ | [04-paired-long-distance.png](../screens/04-paired-long-distance.png) |
| L1 | https://www.lovewick.com/ | [04-lovewick-home.png](../screens/04-lovewick-home.png) |
| L2 | https://apps.apple.com/us/app/id1516199115 — опис, мови, історія версій, відгуки | [04-lovewick-appstore.png](../screens/04-lovewick-appstore.png) |
| T1 | https://apps.apple.com/ua/app/id6740539774 — опис, мови, історія версій, відгуки | [04-pillowtalk-appstore.png](../screens/04-pillowtalk-appstore.png) |
| H1 | https://howwefeel.org/ — текст рендериться JavaScript, зміст узято зі скрина | [04-howwefeel-home.png](../screens/04-howwefeel-home.png) |
| H2 | https://apps.apple.com/us/app/how-we-feel/id1562706384 — опис, мови, історія версій, відгуки | [04-howwefeel-appstore.png](../screens/04-howwefeel-appstore.png) |
| F1 | https://flo.health/product-tour/flo-for-partners | [04-flo-partners-tour.png](../screens/04-flo-partners-tour.png) |
| F2 | https://help.flo.health/hc/en-us/articles/19871976024596-How-do-I-set-up-Flo-for-Partners | — |
| F3 | https://help.flo.health/hc/en-us/articles/19872048333972-What-data-will-be-shared-with-my-partner | [04-flo-partners-help-shared-data.png](../screens/04-flo-partners-help-shared-data.png) |
| F4 | https://apps.apple.com/us/app/flo-period-pregnancy-tracker/id1038369065 — мови, скрини | [04-flo-appstore.png](../screens/04-flo-appstore.png) |
| M1 | Mobbin, екрани How We Feel (iOS): чек-ін, картка-підсумок, історія. Потрібен акаунт Mobbin | — |
| M2 | Mobbin, екрани Flo for Partners (iOS): зв'язка кодом, «What your partner can see». Потрібен акаунт Mobbin | — |
| A1 | https://amorly.app/ (застосунок для весіль); пошук «Amorly» в App Store US / UA — 404 | — |

Цитати — дослівно з публічних сторінок станом на 20.12.2026. Рейтинги й ціни змінюються, перед презентацією звірити.
