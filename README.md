# 🧠 Memoization Demo (React + TypeScript + Vite)

Цей проєкт демонструє використання **мемоізації** в React для підвищення продуктивності компонентів.

---

## 🔍 Що реалізовано:

- ✅ `useMemo` — для запобігання повторного обчислення «важкого» факторіалу.
- ✅ `useCallback` — для стабілізації колбек-функцій при передачі в дочірні компоненти.
- ✅ `React.memo` — для запобігання зайвим ререндерам.

---

## 📁 Структура проєкту

```bash
my-react-app/
├── public/                         # Статичні ресурси (favicon, index.html тощо)
├── src/
│   ├── components/                 # Повторно використовувані компоненти
│   │   ├── HeavyComputation.tsx   # Компонент, який показує факторіал
│   │   └── MemoizedChild.tsx      # Мемоїзована кнопка запуску обчислення
│   ├── assets/                    # (Порожньо, можна видалити або додати зображення тощо)
│   ├── App.tsx                    # Головний компонент додатку
│   ├── index.css                  # Глобальні стилі проєкту
│   ├── main.tsx                   # Точка входу в застосунок (ReactDOM.createRoot)
│   └── vite-env.d.ts              # Типи для Vite/TypeScript
├── index.html                     # HTML-шаблон для Vite
├── package.json                   # Залежності та скрипти
├── README.md                      # Документація проєкту
├── tsconfig.json                  # Налаштування TypeScript
├── tsconfig.app.json              # Додаткові TS-конфігурації
├── tsconfig.node.json             # TS-конфіг для Node середовища
├── vite.config.ts                 # Конфігурація для Vite
└── .gitignore                     # Ігноровані файли Git
```
