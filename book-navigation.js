(() => {
  const text = {
    es: {
      choice: 'Elegir libro', teacher: 'Libro del profesor', student: 'Libro del alumno',
      index: 'Índice del libro', start: 'Inicio', mission: 'Tu misión',
      missionTitle: 'Tu misión: detectives de la IA',
      challenge: 'Investigad los fallos de la inteligencia artificial y cread una Guía antitrampas para el alumnado de 1.º de ESO y sus familias. Usad pruebas, capturas y fuentes fiables para explicar cuándo y por qué una respuesta puede ser engañosa.',
      steps: 'Vuestro recorrido',
      journey: ['Activación: comparad las elecciones de la clase con las de una IA.', 'Comprensión: aprended cómo se generan las respuestas y qué son los sesgos.', 'Investigación: realizad los experimentos y anotad hipótesis, datos y conclusiones.', 'Verificación: contrastad las respuestas y referencias en fuentes independientes.', 'Debate: analizad los casos y reflexionad sobre el uso responsable.', 'Producto final: cread y presentad vuestra guía y un decálogo.'],
      assessment: 'Cómo se valora', weights: 'Cuaderno del detective: 30 % · Guía antitrampas: 40 % · Cuestionarios: 15 % · Autoevaluación y coevaluación: 15 %.',
      safety: 'Usad únicamente herramientas autorizadas y bajo supervisión docente. No introduzcáis datos personales. Verificad siempre las respuestas.'
    },
    va: {
      choice: 'Tria el llibre', teacher: 'Llibre del professorat', student: "Llibre de l'alumnat",
      index: 'Índex del llibre', start: 'Inici', mission: 'La teua missió',
      missionTitle: 'La teua missió: detectius de la IA',
      challenge: "Investigueu les errades de la intel·ligència artificial i creeu una Guia antitrampes per a l'alumnat de 1r d'ESO i les famílies. Utilitzeu proves, captures i fonts fiables per a explicar quan i per què una resposta pot ser enganyosa.",
      steps: 'El vostre recorregut',
      journey: ["Activació: compareu les eleccions de la classe amb les d'una IA.", 'Comprensió: apreneu com es generen les respostes i què són els biaixos.', 'Investigació: feu els experiments i anoteu hipòtesis, dades i conclusions.', 'Verificació: contrasteu les respostes i referències en fonts independents.', "Debat: analitzeu els casos i reflexioneu sobre l'ús responsable.", 'Producte final: creeu i presenteu la guia i un decàleg.'],
      assessment: "Com s'avalua", weights: "Quadern del detectiu: 30 % · Guia antitrampes: 40 % · Qüestionaris: 15 % · Autoavaluació i coavaluació: 15 %.",
      safety: 'Utilitzeu només ferramentes autoritzades i amb supervisió docent. No introduïu dades personals. Verifiqueu sempre les respostes.'
    },
    en: {
      choice: 'Choose a book', teacher: "Teacher's book", student: "Student's book",
      index: 'Book contents', start: 'Home', mission: 'Your mission',
      missionTitle: 'Your mission: AI detectives',
      challenge: 'Investigate AI errors and create an AI trap-busting guide for younger students and their families. Use evidence, screenshots and reliable sources to explain when and why an answer can be misleading.',
      steps: 'Your learning journey',
      journey: ["Warm-up: compare the class's choices with an AI's.", 'Understanding: learn how responses are generated and what biases are.', 'Investigation: conduct the experiments and record hypotheses, data and conclusions.', 'Verification: check answers and references against independent sources.', 'Debate: analyse cases and discuss responsible use.', 'Final product: create and present your guide and ten-point code.'],
      assessment: 'Assessment', weights: 'Detective notebook: 30% · Guide: 40% · Quizzes: 15% · Self and peer assessment: 15%.',
      safety: 'Use only approved tools under teacher supervision. Do not enter personal data. Always verify answers.'
    }
  };
  const languages = Object.keys(text);
  const app = Object.fromEntries(languages.map(lang => [lang, document.getElementById(`app-${lang}`)]));
  const switcher = document.createElement('div');
  switcher.className = 'book-switcher noprint';
  const switchLabel = document.createElement('span');
  const studentButton = document.createElement('button');
  const teacherButton = document.createElement('button');
  [studentButton, teacherButton].forEach(button => { button.type = 'button'; });
  switcher.append(switchLabel, studentButton, teacherButton);

  const layout = document.createElement('div');
  layout.className = 'book-layout';
  const sidebar = document.createElement('aside');
  sidebar.className = 'book-sidebar noprint';
  const sideHeading = document.createElement('strong');
  const nav = document.createElement('nav');
  sidebar.append(sideHeading, nav);
  const content = document.createElement('div');
  content.className = 'books-content';
  app.es.before(switcher, layout);
  layout.append(sidebar, content);
  languages.forEach(lang => content.append(app[lang]));

  function add(tag, parent, value) {
    const element = document.createElement(tag);
    if (value) element.textContent = value;
    parent.append(element);
    return element;
  }

  languages.forEach(lang => {
    const t = text[lang];
    const root = app[lang];
    const teaching = root.querySelector(`#sa-${lang}`);
    teaching.classList.add('book-teacher-only');
    const prompts = root.querySelector(`#prompts-${lang}`);
    const firstHeading = prompts.querySelector('h3');
    for (let node = firstHeading; node && (node === firstHeading || node.tagName !== 'H3'); node = node.nextElementSibling) {
      node.classList.add('book-teacher-only');
    }
    const lab = root.querySelector(`#lab-${lang}`);
    const firstPrompt = lab.querySelector('[data-k="e4a"]');
    const note = firstPrompt && firstPrompt.closest('div[style*="margin-top:20px"]').nextElementSibling;
    if (note && note.tagName === 'P') note.classList.add('book-teacher-only');

    const mission = document.createElement('section');
    mission.id = `mission-${lang}`;
    mission.className = 'book-mission book-student-only';
    mission.style.cssText = 'max-width:1240px;margin:0 auto;padding:80px 40px 0';
    add('h2', mission, t.missionTitle);
    const box = add('div', mission);
    box.className = 'mission-box';
    add('p', box, t.challenge);
    add('h3', box, t.steps);
    const list = add('ol', box);
    t.journey.forEach(step => add('li', list, step));
    add('h3', box, t.assessment);
    add('p', box, t.weights);
    add('p', box, t.safety);
    root.querySelector(`#inicio-${lang}`).after(mission);
  });

  let role = 'student';
  function currentLanguage() {
    return languages.find(lang => !app[lang].hidden) || 'es';
  }
  function render() {
    const lang = currentLanguage();
    const t = text[lang];
    switchLabel.textContent = t.choice;
    studentButton.textContent = t.student;
    teacherButton.textContent = t.teacher;
    studentButton.setAttribute('aria-pressed', String(role === 'student'));
    teacherButton.setAttribute('aria-pressed', String(role === 'teacher'));
    sideHeading.textContent = t.index;
    nav.setAttribute('aria-label', t.index);
    languages.forEach(lg => {
      app[lg].querySelectorAll('.book-teacher-only').forEach(el => { el.hidden = role !== 'teacher'; });
      app[lg].querySelectorAll('.book-student-only').forEach(el => { el.hidden = role !== 'student'; });
    });
    nav.replaceChildren();
    function link(id, label) {
      const a = add('a', nav, label);
      a.href = `#${id}`;
    }
    link(`inicio-${lang}`, t.start);
    if (role === 'student') link(`mission-${lang}`, t.mission);
    app[lang].querySelectorAll('header nav a').forEach(a => {
      const id = a.getAttribute('href').slice(1);
      if (role === 'teacher' || id !== `sa-${lang}`) link(id, a.textContent);
    });
  }
  studentButton.addEventListener('click', () => { role = 'student'; render(); });
  teacherButton.addEventListener('click', () => { role = 'teacher'; render(); });
  document.querySelectorAll('.langbar [data-lang]').forEach(button => button.addEventListener('click', render));
  render();
})();
