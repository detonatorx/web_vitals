# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# Web Vitals Playground

## Назначение

Пет-проект демонстрирует практики Web Performance и работу Core Web Vitals в приложении на React + Vite:

- сбор метрик FCP, LCP, CLS, INP, TTFB в реальном времени
- ленивую загрузку UI-блоков
- tree-shaking на уровне утилит
- анализ чанков сборки через bundle analyzer

## Описание метрик Core Web Vitals

### FCP (First Contentful Paint)
Время от начала загрузки страницы до момента, когда браузер отрисовал первый элемент DOM-контента (текст, изображение, canvas). Показывает, насколько быстро пользователь увидел хоть что-то на экране.

**Хорошее значение:** < 1.8 секунд

### LCP (Largest Contentful Paint)
Время до отрисовки самого крупного видимого элемента контента в viewport (изображение, видео, текстовый блок). Ключевая метрика воспринимаемой скорости загрузки основного контента страницы.

**Хорошее значение:** < 2.5 секунд

### CLS (Cumulative Layout Shift)
Совокупное смещение макета — сумма всех неожиданных сдвигов видимых элементов в процессе загрузки. Измеряет визуальную стабильность страницы. Чем ниже значение, тем лучше.

**Хорошее значение:** < 0.1

### INP (Interaction to Next Paint)
Время от взаимодействия пользователя (клик, нажатие клавиши, тап) до следующей отрисовки кадра. Показывает отзывчивость интерфейса на действия пользователя.

**Хорошее значение:** < 200 мс

### TTFB (Time to First Byte)
Время от начала запроса до получения первого байта ответа от сервера. Отражает производительность сети и серверной части.

**Хорошее значение:** < 800 мс

## Как работает

1. На старте приложения подключается сбор метрик через web-vitals.
2. Метрики отображаются в интерфейсе и обновляются по мере поступления.
3. Ленивый блок подгружается отдельным чанком при открытии панели.
4. Тяжёлая логика загружается динамически по кнопке, чтобы не увеличивать основной бандл.
5. В режиме analyze формируется HTML-отчёт по размеру чанков.

## Функциональные блоки

- Core Web Vitals: сбор и показ метрик в карточке
- Lazy-панель: ленивый компонент, демонстрация code splitting
- Тяжёлая задача: динамический импорт heavy-модуля
- Tree-shaking: утилиты с неиспользуемыми экспортами не попадают в бандл
- Bundle analyzer: визуальная карта чанков после сборки

## Команды

- npm run dev — запуск в режиме разработки
- npm run build — production-сборка
- npm run build:analyze — сборка с отчётом bundle analyzer
- npm run preview — предпросмотр production-сборки

## Проверка сценариев

1. Запустите приложение и дождитесь появления метрик в разделе «Метрики в реальном времени».
2. Нажмите «Показать lazy-панель» и убедитесь, что загрузился отдельный chunk.
3. Нажмите «Запустить тяжёлую задачу» и проверьте появление результата.
4. Запустите build:analyze и откройте отчет dist/bundle-report.html.

## Структура ключевых файлов

- src/webVitals.ts — подключение Core Web Vitals
- src/components/LazyPanel.tsx — ленивый компонент
- src/utils/format.ts — утилиты для демонстрации tree-shaking
- src/utils/heavy.ts — модуль для динамической загрузки
- vite.config.ts — включение bundle analyzer в режиме analyze

## Ограничения

- Метрики отображаются в среде браузера, точность зависит от условий устройства и сети.
- Отчёт bundle analyzer формируется после сборки build:analyze.
