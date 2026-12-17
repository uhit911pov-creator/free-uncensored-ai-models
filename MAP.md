# Ментальна карта проєкту `free-uncensored-ai-models`

Клон каталогу безцензурних AI-моделей `filterless` (`https://free-uncensored-ai-models.vercel.app/`).

## Структура та модулі
- `index.html`: Точка входу, SEO-метатеги, SVG-фавіконка, Google Fonts (`Bricolage Grotesque`, `DM Sans`, `DM Mono`) та ранній скрипт відновлення теми (`fl-theme`).
- `src/index.css`: Дизайн-токени світлої (`#FFF6E6`) та темної (`#1B1830`) тем, крапкова сітка фону, стилі нео-бруталістичних карток, кнопок, дверей, модального листа та гейту підписки; локальні `@font-face` фолбеки.
- `src/data/models.ts`: Типізований каталог усіх 69 моделей (`FL_DATA.items`), 5 категорій (`web`, `api`, `local`, `image`, `hosted`), рівні GPU VRAM та терміни словника (`GLOSSARY_WORDS`).
- `src/App.tsx`: Головний оркестратор стану (фільтри категорії/GPU/пошуку, сортування `mine`/`cheap`/`az`, роутинг `#m/<id>` та `/<id>/`, перемикач теми, буфер обміну).
- `src/components/Header.tsx`: Липка скляна шапка з логотипом `filterless`, навігацією `Browse` / `Words`, кнопкою теми та CTA підписки.
- `src/components/HeroSection.tsx`: Головний екран із похилим стікером, заголовком із рожевим маркером та 3-картковим стеком (Framer Motion).
- `src/components/CategoryDoors.tsx`: 5 кольорових плиток «Pick your lane» із динамічним підрахунком активних позицій і бейджами `FREE`.
- `src/components/BrowseSection.tsx`: Липка панель пошуку (гаряча клавіша `/`), чіпси категорій, умовний фільтр `My GPU`, сортування, груповані підсеції (`GPU`, `Cheapest on ...`) та згорнута секція `Older picks`.
- `src/components/ModelCard.tsx`: Картка моделі з кольоровою шапкою, бейджами `FREE`/`NEW`/`18+`, тегом і кнопкою переходу.
- `src/components/ModelSheetModal.tsx`: Детальний модал / bottom-sheet із клавіатурною навігацією (`Escape`, `ArrowLeft`, `ArrowRight`), характеристиками, хостами, інструкціями, кодом з копіюванням та кнопками `Prev / Next`.
- `src/components/FollowGateModal.tsx`: Двохетапний гейт-попап підписки на `@reijjb` з `localStorage`/`sessionStorage` (`fl-follow-at`), 3-секундною перевіркою та аварійним розблокуванням.
- `src/components/GlossarySection.tsx` & `FooterCta.tsx`: Секція словника термінів, синій фінальний CTA-банер та підвал.
- `public/`: Локальні шрифти (`fonts/*.woff2`), аватар/логотип (`images/reijjb-avatar.jpg`), фон (`images/cyberpunk-city.webp`), `robots.txt`, `sitemap.xml`.
- `vercel.json`: SPA rewrite для прямих маршрутів моделей `/<id>/`.
