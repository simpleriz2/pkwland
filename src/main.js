import './styles.css';

const projects = [
  {
    id: 'p1',
    title: 'Crystal Cleaning',
    type: 'Коммерческий сайт услуг',
    description:
      'Демо-пример сайта для сервисного бизнеса: структура услуг, коммерческие блоки, формы, адаптивная верстка и аккуратная подача.',
    url: 'https://p1.hare.ge',
    screenshot: '/screenshots/p1.png',
    status: 'Vite MPA',
    stack: ['HTML', 'CSS', 'Vanilla JS', 'Vite'],
    accent: '#0f9f8f'
  },
  {
    id: 'p2',
    title: 'FlowPilot',
    type: 'SaaS-маркетинг',
    description:
      'Демо-пример SaaS-лендинга: продуктовая подача, тарифы, документация, сложные интерфейсные блоки и многостраничная структура.',
    url: 'https://p2.hare.ge',
    screenshot: '/screenshots/p2.png',
    status: 'Vite MPA',
    stack: ['HTML', 'CSS', 'Docs', 'Vite'],
    accent: '#5267df'
  },
  {
    id: 'p3',
    title: 'Forma Studio',
    type: 'Премиальный имиджевый сайт',
    description:
      'Демо-пример премиального сайта студии: React SPA, крупная типографика, проектные страницы и редакционная композиция.',
    url: 'https://p3.hare.ge',
    screenshot: '/screenshots/p3.png',
    status: 'React SPA',
    stack: ['React', 'Router', 'Lucide', 'Vite'],
    accent: '#a07855'
  },
  {
    id: 'p4',
    title: 'NovaTech Academy',
    type: 'Образовательная платформа',
    description:
      'Демо-пример большого контентного сайта: каталоги курсов, программы, преподаватели, фильтрация и детальные страницы.',
    url: 'https://p4.hare.ge',
    screenshot: '/screenshots/p4.png',
    status: 'Vite MPA',
    stack: ['HTML', 'CSS Modules', 'Data JS', 'Vite'],
    accent: '#e35f3b'
  },
  {
    id: 'p5',
    title: 'Aurelia Furniture',
    type: 'Брендовый каталог',
    description:
      'Демо-пример брендового каталога: React, коллекции, карточки товаров, страницы товара, журнал, поиск и фильтры.',
    url: 'https://p5.hare.ge',
    screenshot: '/screenshots/p5.png',
    status: 'React SPA',
    stack: ['React 19', 'Router', 'JSON Data', 'Vite'],
    accent: '#c0a46b'
  }
];

const app = document.querySelector('#app');

app.innerHTML = `
  <header class="site-header">
    <a class="brand" href="#top" aria-label="На главную">
      <span class="brand-mark">P</span>
      <span>Портфолио</span>
    </a>
    <nav class="nav" aria-label="Основная навигация">
      <a href="#projects">Демо-сайты</a>
      <a href="#about">Что показано</a>
      <a href="https://p.hare.ge">p.hare.ge</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">Фриланс-портфолио</p>
        <h1 id="hero-title">Демо-сайты, по которым можно оценить мой frontend и дизайн</h1>
        <p class="hero-lead">
          Здесь собраны не реальные клиентские работы, а специально подготовленные примеры.
          Все бренды, тексты, компании и продукты вымышлены. Эти проекты показывают, какие сайты
          я могу собрать для похожих задач: от сайта услуг до каталога на React.
        </p>
        <div class="hero-actions">
          <a class="primary-link" href="#projects">Смотреть примеры</a>
          <a class="secondary-link" href="#about">Как читать портфолио</a>
        </div>
      </div>

      <aside class="notice-card" aria-label="Важное уточнение">
        <span class="notice-label">Важно</span>
        <h2>Это демо, не реальные клиенты</h2>
        <p>
          Проекты сделаны как витрина навыков: структура страниц, визуальный стиль,
          адаптивная верстка, интерактивные элементы и сборка на Vite/React.
        </p>
        <dl class="facts">
          <div><dt>Что это</dt><dd>демо-проекты для портфолио</dd></div>
          <div><dt>Формат</dt><dd>готовые сайты, открытые в браузере</dd></div>
          <div><dt>Стек</dt><dd>HTML, CSS, JavaScript и React</dd></div>
        </dl>
      </aside>
    </section>

    <section id="projects" class="section">
      <div class="section-heading">
        <p class="eyebrow">Демо-сайты</p>
        <h2>Примеры под разные бизнес-задачи</h2>
        <p>
          Откройте любой проект, чтобы посмотреть готовую страницу в браузере.
          Каждый сайт находится на отдельном поддомене.
        </p>
      </div>

      <div class="project-list">
        ${projects
          .map(
            (project) => `
              <article class="project-card" style="--accent: ${project.accent}">
                <a class="project-media" href="${project.url}" aria-label="Открыть демо ${project.title}">
                  <img src="${project.screenshot}" alt="Скриншот демо-сайта ${project.title}" loading="lazy" />
                </a>
                <div class="project-body">
                  <div class="project-kicker">
                    <span>${project.id.toUpperCase()}</span>
                    <span>${project.status}</span>
                  </div>
                  <h3>${project.title}</h3>
                  <p class="project-type">${project.type}</p>
                  <p class="project-description">${project.description}</p>
                  <div class="tags">
                    ${project.stack.map((tag) => `<span>${tag}</span>`).join('')}
                  </div>
                  <div class="project-footer">
                    <span>Демо-проект</span>
                    <a href="${project.url}">Открыть демо</a>
                  </div>
                </div>
              </article>
            `
          )
          .join('')}
      </div>
    </section>

    <section id="about" class="section about-section">
      <div class="section-heading compact">
        <p class="eyebrow">Что здесь оценивать</p>
        <h2>Портфолио сделано для быстрых решений</h2>
      </div>
      <div class="about-grid">
        <div class="about-item">
          <h3>Визуальный уровень</h3>
          <p>Композиция, типографика, отступы, карточки, первые экраны и общий стиль под разные ниши.</p>
        </div>
        <div class="about-item">
          <h3>Frontend-реализация</h3>
          <p>Адаптивная верстка, многостраничные сайты, React-интерфейсы, фильтры, формы и интерактивные состояния.</p>
        </div>
        <div class="about-item">
          <h3>Подача бизнеса</h3>
          <p>Структура страниц, понятные блоки, демонстрационные CTA и сценарии, которые можно адаптировать под реальный проект.</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <span>Фриланс-портфолио: демонстрационные сайты</span>
    <span>p.hare.ge</span>
  </footer>
`;
