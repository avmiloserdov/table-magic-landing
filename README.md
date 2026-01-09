# TableMagic Landing Page

Современный лендинг для сервиса автоматического извлечения данных из договоров в Excel для риелторов и агентств недвижимости.

## Технологии

- **HTML5** — семантическая разметка
- **CSS3** — Grid, Flexbox, Custom Properties, Animations
- **Vanilla JavaScript** — ES6+, Intersection Observer API
- **БЕЗ фреймворков** — чистый код без Tailwind, Bootstrap, jQuery

## Возможности

- ✅ Полностью адаптивный дизайн (desktop, tablet, mobile)
- ✅ Интерактивная Hero-анимация документ → таблица
- ✅ Карусель кейсов с автопрокруткой и touch-свайпами
- ✅ FAQ-аккордеон
- ✅ Scroll-анимации с Intersection Observer
- ✅ Count-up анимация метрик
- ✅ Мобильное меню
- ✅ Плавная прокрутка

## Запуск локально

### Вариант 1: Python HTTP Server (рекомендуется)

```bash
python3 -m http.server 8000
```

Затем откройте: http://localhost:8000

### Вариант 2: Прямое открытие

```bash
open index.html
```

## Структура проекта

```
Table Magic/
├── index.html          # Основная HTML-разметка (547 строк)
├── style.css           # Все стили + адаптивность (1158 строк)
├── script.js           # JavaScript-интерактивность (397 строк)
├── assets/             # Папка для изображений и анимаций
│   ├── images/
│   │   ├── logos/
│   │   ├── cases/
│   │   ├── avatars/
│   │   └── icons/
│   └── animations/
└── README.md
```

## Статистика

- **2102 строки кода** (HTML + CSS + JS)
- **60KB** общий размер
- **11 секций** лендинга
- **9 интерактивных элементов**
- **0 зависимостей** — чистый код

## Дизайн-система

- Основной цвет: `#0066FF` (синий)
- Шрифт: Inter (Google Fonts)
- Брейкпоинты: mobile (<640px), tablet (640-1024px), desktop (>1024px)
- БЭМ-нейминг для CSS-классов

## Автор

Создано с использованием [Claude Code](https://claude.com/claude-code)

## Лицензия

MIT
