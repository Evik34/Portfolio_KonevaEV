function Stack() {
  const categories = [
  {
    name: "Тестирование & QA Инструменты",
    items: [
      "Функциональное тестирование", 
      "Регрессионное тестирование", 
      "Тестирование API", 
      "Chrome DevTools", 
      "Postman", 
      "Составление тест-кейсов и чек-листов", 
      "Локализация и документирование багов"
    ],
  },
  {
    name: "Frontend & Окружение (база для QA)",
    items: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Axios"],
  },
  {
    name: "Backend, Базы данных & Инструменты",
    items: ["REST API", "PostgreSQL (базовые запросы)", "Git", "Node.js (basics)", "npm/yarn", "VS Code"],
  },
  {
    name: "Дополнительные технологии",
    isInline: true, // флаг для горизонтального расположения
    items: ["Java", "JavaFX", "Maven", "OpenCV", "Telegram Bot API", "Yandex GPT", "Google Vision"],
  },
  {
    name: "Soft Skills (Сильные стороны QA)",
    isFullWidth: true,
    items: [
      "Тщательно прорабатываю детали, нацелена на предупреждение ошибок и багов",
      "Анализирую информацию, структурирую задачи и локализую сложные дефекты[cite: 1]",
      "Выстраиваю эффективную техническую коммуникацию с разработчиками[cite: 1]",
      "Сохраняю ясность мышления и эффективность в условиях многозадачности и жестких дедлайнов[cite: 1]",
      "Быстро осваиваю сложные технические инструменты и новые технологии на практике[cite: 1]",
      "Отвечаю за качество конечного продукта, выполняю задачи точно и в срок[cite: 1]",
    ],
  },
];

  return (
    <section id="stack" className="stack">
      <h2 className="section-title">Навыки</h2>
      <div className="stack-categories">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className={`stack-category ${cat.isFullWidth ? "full-width-category" : ""}`}
          >
            <h3>{cat.name}</h3>
            <div
              className={`tech-list ${
                cat.name === "Soft Skills" ? "soft-skills-grid" : ""
              } ${cat.isInline ? "tech-list-inline" : ""}`}
            >
              {cat.items.map((item) => (
                <span key={item} className="tech-item">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stack;
