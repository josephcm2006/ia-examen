const QUESTIONS = [
  // TANDA 1 (Base 1 - Base 10)
  {
    id: "t1-b1",
    section: "Bloque 1 · Base 1",
    type: "multiple",
    prompt: "¿Cuál o cuáles de las siguientes afirmaciones es o son correctas?",
    options: [
      { key: "A", text: "El acrónimo REAS para especificar un entorno de trabajo representa: Rendimiento, Entorno, Actuadores y Sensores." },
      { key: "B", text: "Un entorno de trabajo es totalmente observable si los sensores del agente detectan todos los aspectos relevantes del estado completo del medio en cada momento para la toma de decisiones." },
      { key: "C", text: "Un entorno es estocástico si el siguiente estado del medio está totalmente determinado por el estado actual y la acción ejecutada por el agente." },
      { key: "D", text: "En un entorno episódico, la elección de la acción en el episodio actual depende directamente de las decisiones y acciones tomadas en episodios previos." }
    ],
    correct: ["A", "B"],
    explanation: "Tanto A como B son correctas: en español (Russell & Norvig), PEAS se traduce como REAS (Rendimiento, Entorno, Actuadores y Sensores), y B define exactamente un entorno totalmente observable. C es falsa porque describe un entorno determinista (no estocástico), y D es falsa porque en un entorno episódico cada episodio es independiente."
  },
  {
    id: "t1-b2",
    section: "Bloque 1 · Base 2",
    type: "multiple",
    prompt: "¿Cuál o cuáles de las siguientes afirmaciones es o son correctas?",
    options: [
      { key: "A", text: "Los silogismos de Aristóteles son esquemas que siempre llegan a conclusiones correctas si se parte de premisas correctas." },
      { key: "B", text: "Visión computacional es la acción de ver y manipular objetos." },
      { key: "C", text: "Un micromundo es un programa capaz de encontrar una solución nueva." },
      { key: "D", text: "La inteligencia artificial es una ciencia nueva que empezó poco después de la Segunda Guerra Mundial." }
    ],
    correct: ["A", "D"],
    explanation: "A y D son correctas según el capítulo 1 de Russell & Norvig: los silogismos válidos llevan a conclusiones correctas si parten de premisas correctas, y la IA es una ciencia nueva cuyo trabajo formal empezó poco después de la Segunda Guerra Mundial. B es falsa (manipular objetos corresponde a la robótica, no a visión computacional) y C es falsa (un micromundo es un entorno simplificado o restringido)."
  },
  {
    id: "t1-b3",
    section: "Bloque 1 · Base 3",
    type: "multiple",
    prompt: "Seleccione los tipos básicos de programas para agentes:",
    options: [
      { key: "A", text: "Agentes reactivos simples" },
      { key: "B", text: "Agentes reactivos compuestos" },
      { key: "C", text: "Agentes reactivos mixtos" },
      { key: "D", text: "Agentes reactivos basados en modelos" },
      { key: "E", text: "Agentes reactivos basados en creatividad" },
      { key: "F", text: "Agentes basados en utilidad" }
    ],
    correct: ["A", "D", "F"],
    explanation: "Entre las opciones figuran agentes reactivos simples (A), basados en modelos (D) y basados en utilidad (F) (junto con los basados en objetivos)."
  },
  {
    id: "t1-b4",
    section: "Bloque 1 · Base 4",
    type: "single",
    prompt: "En términos matemáticos se puede decir que el comportamiento del agente viene dado por ________ que proyecta una percepción dada en una acción.",
    options: [
      { key: "A", text: "La racionalidad" },
      { key: "B", text: "Los actuadores" },
      { key: "C", text: "El programa del agente" },
      { key: "D", text: "La función del agente" },
      { key: "E", text: "Las medidas de rendimiento" }
    ],
    correct: ["D"],
    explanation: "Matemáticamente, la función del agente mapea/proyecta percepciones o secuencias de percepción en acciones."
  },
  {
    id: "t1-b5",
    section: "Bloque 1 · Base 5",
    type: "text",
    prompt: "Defina la Inteligencia Artificial.",
    keywords: [
      "inteligencia", "ciencia", "computacion", "informatica", "maquina", "sistema",
      "programa", "software", "agente", "aprender", "razonar", "pensar", "actuar",
      "percibir", "decidir", "entorno", "problema", "tarea", "autonoma", "racional",
      "humano", "simular", "conocimiento", "capacidad"
    ],
    modelAnswer: "Rama de la informática y ciencias de la computación enfocada en construir sistemas o agentes capaces de percibir su entorno, razonar, aprender de la experiencia, resolver problemas y actuar de forma racional o autónoma para alcanzar objetivos."
  },
  {
    id: "t1-b6",
    section: "Bloque 1 · Base 6",
    type: "multiple",
    prompt: "Seleccione la o las verdaderas:",
    options: [
      { key: "A", text: "Un agente es aquel que actúa con la intención de alcanzar el mejor resultado o, cuando hay incertidumbre, el mejor resultado esperado." },
      { key: "B", text: "La inteligencia artificial tiene inicios en ciertas ciencias o disciplinas que contribuyeron en el desarrollo de la IA; entre ellas está la contabilidad." },
      { key: "C", text: "La neurociencia es el estudio del sistema neurológico y en especial del cerebro." },
      { key: "D", text: "El programa DENDRAL es un sistema basado en conocimiento." }
    ],
    correct: ["A", "C", "D"],
    explanation: "A define la racionalidad bajo incertidumbre, C define la neurociencia y D identifica a DENDRAL como sistema basado en conocimiento."
  },
  {
    id: "t1-b7",
    section: "Bloque 1 · Base 7",
    type: "single",
    prompt: "La función del agente para un agente artificial se implementará mediante ________.",
    options: [
      { key: "A", text: "Los sensores" },
      { key: "B", text: "La percepción" },
      { key: "C", text: "El programa del agente" },
      { key: "D", text: "La función del agente" },
      { key: "E", text: "El entorno" },
      { key: "F", text: "Las medidas de rendimiento" }
    ],
    correct: ["C"],
    explanation: "El programa del agente es la implementación concreta de la función del agente sobre una arquitectura."
  },
  {
    id: "t1-b8",
    section: "Bloque 1 · Base 8",
    type: "single",
    prompt: "¿Los agentes que actúan con la intención de alcanzar sus metas sin importar el tiempo que le tome es el agente basado en utilidad?",
    options: [
      { key: "A", text: "Verdadero" },
      { key: "B", text: "Falso" }
    ],
    correct: ["B"],
    explanation: "Falso. El agente basado en utilidad busca maximizar su medida de utilidad/preferencia; actuar por metas corresponde al agente basado en objetivos."
  },
  {
    id: "t1-b9",
    section: "Bloque 1 · Base 9",
    type: "peas",
    prompt: "Complete la tabla de descripción PEAS según los tipos de agentes:",
    agents: [
      { id: "huella", label: "Sistema de detección de huella digital" },
      { id: "dron", label: "Drone detector de plagas en hojas" }
    ],
    modelAnswer: "Huella digital -> Rendimiento: precisión y rapidez de identificación; Entorno: lector biométrico, dedo, luz/humedad/suciedad; Actuadores: LED/pantalla/señal de acceso; Sensores: sensor óptico, capacitivo o ultrasónico. Dron -> Rendimiento: detección de plagas, cobertura y autonomía; Entorno: cultivos, hojas, viento, luz y obstáculos; Actuadores: motores/hélices, gimbal, alertas/pulverización; Sensores: cámaras, GPS/IMU y sensores de proximidad."
  },
  {
    id: "t1-b10",
    section: "Bloque 1 · Base 10",
    type: "single",
    prompt: "En Inteligencia Artificial, para definir un problema necesitamos:",
    options: [
      { key: "A", text: "PROBLEMA: MODELO, ANÁLISIS, EVOLUCIÓN." },
      { key: "B", text: "PROBLEMA: MODELO, ANALISIS, FACTIBILIDAD." },
      { key: "C", text: "PROBLEMA: MODELO, OBJETIVO, FUNCIÓN DE EVALUACIÓN." },
      { key: "D", text: "PROBLEMA: MODELO, ANÁLISIS, EVOLUCIÓN, RECONOCIMIENTO." }
    ],
    correct: ["C"],
    explanation: "Para formular un problema se consideran el modelo, el objetivo y la función de evaluación."
  },

  // TANDA 2 (Base 1 - Base 4)
  {
    id: "t2-b1",
    section: "Bloque 2 · Base 1",
    type: "multiple",
    prompt: "¿Cuál o cuáles de las siguientes afirmaciones es o son verdaderas?",
    options: [
      { key: "A", text: "El lenguaje PROLOG (acrónimo de programación lógica) se creó en la década del 60 por Alain Colmerauer." },
      { key: "B", text: "La base de conocimiento tiene los procedimientos y reglas para trabajar solución del problema." },
      { key: "C", text: "La parte fundamental de cualquier sistema que utiliza Inteligencia Artificial es el conocimiento." },
      { key: "D", text: "En 1957 John McCarthy crea el lenguaje LISP que es un lenguaje propio de IA." },
      { key: "E", text: "El FORTRAN es el segundo entre los lenguajes de programación." },
      { key: "F", text: "De 1970 a 1974 John McCarthy crea el lenguaje PROLOG (Programación Lógica)." }
    ],
    correct: ["B", "C", "D"],
    explanation: "B y C corresponden a sistemas basados en conocimiento, y D es correcto sobre LISP y John McCarthy. PROLOG fue creado en los años 70 por Alain Colmerauer y Philippe Roussel."
  },
  {
    id: "t2-b2",
    section: "Bloque 2 · Base 2",
    type: "multiple",
    prompt: "¿Cuál o cuáles de las siguientes afirmaciones es o son verdaderas?",
    options: [
      { key: "A", text: "El motor de inferencia consta de dos elementos: los datos (hechos o evidencia) y el conocimiento (el conjunto de reglas almacenado en la base de conocimiento)." },
      { key: "B", text: "El control de reglas debe hacerse controlando la coherencia de las reglas y la de los hechos." },
      { key: "C", text: "La base de conocimiento contiene las variables y el conjunto de reglas que definen el problema, y el motor de inferencia obtiene las conclusiones aplicando la lógica clásica a estas reglas." },
      { key: "D", text: "El Modus Tollens es quizás la regla de inferencia más comúnmente utilizada. Se utiliza para obtener conclusiones simples. En ella, se examina la premisa de la regla, y si es cierta, la conclusión pasa a formar parte del conocimiento." },
      { key: "E", text: "Cuando las premisas de ciertas reglas coinciden con las conclusiones de otras, se conoce como encadenamiento de reglas." }
    ],
    correct: ["B", "C", "E"],
    explanation: "B, C y E son correctas. La descripción de D corresponde a Modus Ponens, no a Modus Tollens."
  },
  {
    id: "t2-b3",
    section: "Bloque 2 · Base 3",
    type: "single",
    prompt: "¿Cuáles son los tres componentes principales de la arquitectura de un Sistema Basado en Conocimiento (SBC)?",
    options: [
      { key: "A", text: "CPU, memoria RAM e interfaz de red." },
      { key: "B", text: "Entrada de datos, hechos o reglas de producción y salida de información." },
      { key: "C", text: "Base de conocimiento, motor de inferencia e interfaz de usuario." },
      { key: "D", text: "Hechos, metadatos y sensores." }
    ],
    correct: ["C"],
    explanation: "Los tres componentes clásicos de un SBC son: base de conocimiento, motor de inferencia e interfaz de usuario."
  },
  {
    id: "t2-b4",
    section: "Bloque 2 · Base 4",
    type: "single",
    prompt: "¿Dónde se guarda el \"conocimiento\" adquirido en una red neuronal?",
    options: [
      { key: "A", text: "En los pesos sinápticos de las conexiones." },
      { key: "B", text: "En la función de activación no lineal." },
      { key: "C", text: "En la capa de salida (axón)." },
      { key: "D", text: "En la memoria de trabajo del sistema experto." }
    ],
    correct: ["A"],
    explanation: "El conocimiento aprendido por una red neuronal se almacena en los pesos sinápticos de sus conexiones."
  }
];

const LOCAL_SCORES_KEY = "examen_ia_scores_v1";

let currentIndex = 0;
const answers = {};
const checkedQuestions = {};

const examScreen = document.getElementById("exam-screen");
const resultScreen = document.getElementById("result-screen");
const liveScorePill = document.getElementById("live-score-pill");
const answeredPill = document.getElementById("answered-pill");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const questionContainer = document.getElementById("question-container");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const retryBtn = document.getElementById("retry-btn");
const scoresTbody = document.getElementById("scores-tbody");
const refreshScoresBtn = document.getElementById("refresh-scores-btn");
const storageModeHint = document.getElementById("storage-mode-hint");

function initAnswer(q) {
  if (answers[q.id] !== undefined) return;
  if (q.type === "multiple") answers[q.id] = [];
  else if (q.type === "text") answers[q.id] = "";
  else if (q.type === "peas") {
    answers[q.id] = {
      huella: { rendimiento: "", entorno: "", actuadores: "", sensores: "" },
      dron: { rendimiento: "", entorno: "", actuadores: "", sensores: "" }
    };
  } else answers[q.id] = null;
}

function updateLiveStats() {
  let verifiedCount = 0;
  let correctCount = 0;

  for (const q of QUESTIONS) {
    if (checkedQuestions[q.id]) {
      verifiedCount++;
      const res = evaluateQuestion(q);
      if (res.status === "ok") correctCount++;
    }
  }

  liveScorePill.textContent = `Aciertos: ${correctCount}`;
  answeredPill.textContent = `Verificadas: ${verifiedCount} / ${QUESTIONS.length}`;
}

function getTrueAnswerText(q) {
  if (q.type === "single" || q.type === "multiple") {
    const matched = q.options
      .filter((o) => q.correct.includes(o.key))
      .map((o) => `${o.key}) ${o.text}`);
    return matched.join(" | ");
  }
  return q.modelAnswer || "";
}

function renderInstantFeedback(q) {
  if (!checkedQuestions[q.id]) return "";

  const res = evaluateQuestion(q);
  const isOk = res.status === "ok";

  if (q.type === "single" || q.type === "multiple") {
    const title = isOk
      ? "✓ ¡Bien! Marcaste la respuesta correcta."
      : "✗ Marcaste mal esta pregunta.";
    const trueLine = !isOk
      ? `<p class="feedback-true"><strong>Verdadera:</strong> ${escapeHtml(getTrueAnswerText(q))}</p>`
      : "";
    const expLine = q.explanation
      ? `<p class="feedback-exp">${escapeHtml(q.explanation)}</p>`
      : "";

    return `
      <div class="instant-feedback ${res.status}">
        <div class="feedback-title">${title}</div>
        ${trueLine}
        ${expLine}
      </div>
    `;
  }

  const title = isOk
    ? "✓ ¡Bien! Tu respuesta cumple con los criterios."
    : "✗ Tu respuesta está incompleta o incorrecta.";
  const trueLabel = isOk ? "Respuesta de referencia:" : "Respuesta verdadera / esperada:";

  return `
    <div class="instant-feedback ${res.status}">
      <div class="feedback-title">${title}</div>
      <p class="feedback-true"><strong>${trueLabel}</strong> ${escapeHtml(q.modelAnswer)}</p>
    </div>
  `;
}

function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  initAnswer(q);
  const isChecked = Boolean(checkedQuestions[q.id]);

  progressText.textContent = `Pregunta ${currentIndex + 1} de ${QUESTIONS.length}`;
  progressFill.style.width = `${((currentIndex + 1) / QUESTIONS.length) * 100}%`;

  let bodyHtml = `<div class="q-meta">${q.section}</div><div class="q-text">${q.prompt}</div>`;

  if (q.type === "single" || q.type === "multiple") {
    const inputType = q.type === "single" ? "radio" : "checkbox";
    const currentVal = q.type === "single" ? [answers[q.id]] : answers[q.id];

    bodyHtml += `<div class="options-list">`;
    for (const opt of q.options) {
      const isSelected = currentVal.includes(opt.key);
      const isTrueOpt = q.correct.includes(opt.key);
      const checked = isSelected ? "checked" : "";
      const disabled = isChecked ? "disabled" : "";

      let stateClass = isChecked ? "is-locked" : "";
      let badgeHtml = "";

      if (isChecked) {
        if (isSelected && isTrueOpt) {
          stateClass += " is-selected-correct";
          badgeHtml = `<span class="opt-badge ok">✓ Correcta</span>`;
        } else if (isSelected && !isTrueOpt) {
          stateClass += " is-selected-wrong";
          badgeHtml = `<span class="opt-badge bad">✗ Incorrecta</span>`;
        } else if (!isSelected && isTrueOpt) {
          stateClass += " is-true-answer";
          badgeHtml = `<span class="opt-badge true-ans">✓ Verdadera</span>`;
        }
      }

      bodyHtml += `
        <label class="option-item ${stateClass}">
          <div class="option-main">
            <input type="${inputType}" name="q_${q.id}" value="${opt.key}" ${checked} ${disabled} />
            <span><strong>${opt.key})</strong> ${opt.text}</span>
          </div>
          ${badgeHtml}
        </label>
      `;
    }
    bodyHtml += `</div>`;
  } else if (q.type === "text") {
    const disabled = isChecked ? "disabled" : "";
    bodyHtml += `
      <textarea id="text-ans" placeholder="Escribe tu definición aquí..." ${disabled}>${escapeHtml(answers[q.id] || "")}</textarea>
    `;
  } else if (q.type === "peas") {
    const disabled = isChecked ? "disabled" : "";
    bodyHtml += `<div class="peas-grid">`;
    for (const agent of q.agents) {
      const data = answers[q.id][agent.id];
      bodyHtml += `
        <div class="peas-card">
          <h4>${agent.label}</h4>
          <div class="peas-fields">
            <label>Medidas de rendimiento
              <input type="text" data-agent="${agent.id}" data-field="rendimiento" value="${escapeAttr(data.rendimiento)}" ${disabled} />
            </label>
            <label>Entorno
              <input type="text" data-agent="${agent.id}" data-field="entorno" value="${escapeAttr(data.entorno)}" ${disabled} />
            </label>
            <label>Actuadores
              <input type="text" data-agent="${agent.id}" data-field="actuadores" value="${escapeAttr(data.actuadores)}" ${disabled} />
            </label>
            <label>Sensores
              <input type="text" data-agent="${agent.id}" data-field="sensores" value="${escapeAttr(data.sensores)}" ${disabled} />
            </label>
          </div>
        </div>
      `;
    }
    bodyHtml += `</div>`;
  }

  if (!isChecked && q.type !== "single") {
    bodyHtml += `
      <div class="verify-row">
        <button type="button" id="verify-btn" class="btn btn-primary btn-small">Verificar respuesta</button>
        <span id="verify-msg" class="validation-msg hidden"></span>
      </div>
    `;
  }

  bodyHtml += renderInstantFeedback(q);

  questionContainer.innerHTML = bodyHtml;
  bindQuestionEvents(q);

  prevBtn.disabled = currentIndex === 0;
  const isLast = currentIndex === QUESTIONS.length - 1;
  nextBtn.classList.toggle("hidden", isLast);
  submitBtn.classList.toggle("hidden", !isLast);
}

function hasUserInput(q) {
  const ans = answers[q.id];
  if (q.type === "multiple") return Array.isArray(ans) && ans.length > 0;
  if (q.type === "text") return typeof ans === "string" && ans.trim().length > 0;
  if (q.type === "peas") {
    for (const agentKey of ["huella", "dron"]) {
      for (const fieldKey of ["rendimiento", "entorno", "actuadores", "sensores"]) {
        if ((ans?.[agentKey]?.[fieldKey] || "").trim().length > 0) return true;
      }
    }
    return false;
  }
  return Boolean(ans);
}

function bindQuestionEvents(q) {
  if (checkedQuestions[q.id]) return;

  if (q.type === "single") {
    questionContainer.querySelectorAll(`input[name="q_${q.id}"]`).forEach((el) => {
      el.addEventListener("change", () => {
        answers[q.id] = el.value;
        checkedQuestions[q.id] = true;
        updateLiveStats();
        renderQuestion();
      });
    });
  } else if (q.type === "multiple") {
    questionContainer.querySelectorAll(`input[name="q_${q.id}"]`).forEach((el) => {
      el.addEventListener("change", () => {
        const selected = Array.from(
          questionContainer.querySelectorAll(`input[name="q_${q.id}"]:checked`)
        ).map((i) => i.value);
        answers[q.id] = selected;
      });
    });
  } else if (q.type === "text") {
    const ta = document.getElementById("text-ans");
    ta.addEventListener("input", () => {
      answers[q.id] = ta.value;
    });
  } else if (q.type === "peas") {
    questionContainer.querySelectorAll("input[data-agent]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const { agent, field } = inp.dataset;
        answers[q.id][agent][field] = inp.value;
      });
    });
  }

  const verifyBtn = document.getElementById("verify-btn");
  if (verifyBtn) {
    verifyBtn.addEventListener("click", () => {
      const verifyMsg = document.getElementById("verify-msg");
      if (!hasUserInput(q)) {
        verifyMsg.textContent =
          q.type === "multiple"
            ? "Selecciona al menos una opción antes de verificar."
            : "Escribe tu respuesta antes de verificar.";
        verifyMsg.classList.remove("hidden");
        return;
      }
      checkedQuestions[q.id] = true;
      updateLiveStats();
      renderQuestion();
    });
  }
}

function evaluateQuestion(q) {
  const ans = answers[q.id];
  if (q.type === "single") {
    const isCorrect = ans === q.correct[0];
    return {
      points: isCorrect ? 1 : 0,
      status: isCorrect ? "ok" : "bad",
      userSummary: ans ? `Opción ${ans}` : "Sin responder",
      expectedSummary: `Opción ${q.correct.join(", ")} — ${q.explanation}`
    };
  }

  if (q.type === "multiple") {
    const sortedAns = [...(ans || [])].sort();
    const sortedCor = [...q.correct].sort();
    const isCorrect =
      sortedAns.length === sortedCor.length &&
      sortedAns.every((val, idx) => val === sortedCor[idx]);
    return {
      points: isCorrect ? 1 : 0,
      status: isCorrect ? "ok" : "bad",
      userSummary: sortedAns.length ? `Opciones ${sortedAns.join(", ")}` : "Sin responder",
      expectedSummary: `Opciones ${sortedCor.join(", ")} — ${q.explanation}`
    };
  }

  if (q.type === "text") {
    const clean = (ans || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const hits = q.keywords.filter((kw) => clean.includes(kw)).length;
    const isCorrect = clean.trim().length >= 25 && hits >= 2;
    return {
      points: isCorrect ? 1 : 0,
      status: isCorrect ? "ok" : "bad",
      userSummary: ans && ans.trim() ? ans.trim() : "Sin responder",
      expectedSummary: q.modelAnswer
    };
  }

  if (q.type === "peas") {
    const allFields = [];
    for (const agentKey of ["huella", "dron"]) {
      for (const fieldKey of ["rendimiento", "entorno", "actuadores", "sensores"]) {
        allFields.push((ans?.[agentKey]?.[fieldKey] || "").trim());
      }
    }
    const filledCount = allFields.filter((f) => f.length >= 3).length;
    const isCorrect = filledCount >= 6;
    return {
      points: isCorrect ? 1 : 0,
      status: isCorrect ? "ok" : "bad",
      userSummary: `${filledCount}/8 campos completados`,
      expectedSummary: q.modelAnswer
    };
  }

  return { points: 0, status: "bad", userSummary: "", expectedSummary: "" };
}

async function saveScoreRecord(record) {
  try {
    const res = await fetch("/api/scores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record)
    });
    if (res.ok) {
      storageModeHint.textContent = "Conectado al servidor: las puntuaciones son visibles para todos los usuarios.";
      await loadScores();
      return;
    }
  } catch (_) {
    // Si no hay backend activo, usa localStorage
  }

  const existing = JSON.parse(localStorage.getItem(LOCAL_SCORES_KEY) || "[]");
  existing.unshift(record);
  localStorage.setItem(LOCAL_SCORES_KEY, JSON.stringify(existing.slice(0, 50)));
  storageModeHint.textContent = "Modo local (sin servidor): guardado en este navegador. Despliega server.js para compartir con otros usuarios.";
  renderScoresTable(existing);
}

async function loadScores() {
  try {
    const res = await fetch("/api/scores");
    if (res.ok) {
      const data = await res.json();
      storageModeHint.textContent = "Conectado al servidor: las puntuaciones son visibles para todos los usuarios.";
      renderScoresTable(data);
      return;
    }
  } catch (_) {
    // Fallback local
  }

  const localData = JSON.parse(localStorage.getItem(LOCAL_SCORES_KEY) || "[]");
  storageModeHint.textContent = "Modo local (sin servidor): guardado en este navegador. Despliega server.js para compartir con otros usuarios.";
  renderScoresTable(localData);
}

function renderScoresTable(list) {
  if (!Array.isArray(list) || list.length === 0) {
    scoresTbody.innerHTML = `<tr><td colspan="5" class="empty-row">Aún no hay puntuaciones registradas.</td></tr>`;
    return;
  }

  scoresTbody.innerHTML = list
    .map((item, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${escapeHtml(item.name || "Anónimo")}</td>
        <td><strong>${item.score} / ${item.total}</strong></td>
        <td>${item.percent}%</td>
        <td>${escapeHtml(item.date)}</td>
      </tr>
    `)
    .join("");
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML;
}

function escapeAttr(str) {
  return escapeHtml(str)
    .replaceAll("\u0022", "&quot;")
    .replaceAll("\u0027", "&#39;");
}

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex++;
    renderQuestion();
  }
});

submitBtn.addEventListener("click", async () => {
  let totalPoints = 0;
  let reviewHtml = "";

  QUESTIONS.forEach((q, i) => {
    const res = evaluateQuestion(q);
    totalPoints += res.points;
    reviewHtml += `
      <div class="review-item ${res.status}">
        <div class="q-meta">${i + 1}. ${q.section} — ${res.points} pt</div>
        <p><strong>Pregunta:</strong> ${escapeHtml(q.prompt)}</p>
        <p><strong>Tu respuesta:</strong> ${escapeHtml(res.userSummary)}</p>
        <p><strong>Respuesta esperada:</strong> ${escapeHtml(res.expectedSummary)}</p>
      </div>
    `;
  });

  const total = QUESTIONS.length;
  const percent = Math.round((totalPoints / total) * 100);

  document.getElementById("result-student").textContent = "Evaluación completada";
  document.getElementById("result-score").textContent = `${totalPoints} / ${total}`;
  document.getElementById("result-percent").textContent = `Porcentaje obtenido: ${percent}%`;
  document.getElementById("review-container").innerHTML = reviewHtml;

  examScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  await saveScoreRecord({
    name: "Anónimo",
    score: totalPoints,
    total,
    percent,
    date: new Date().toLocaleString("es-EC")
  });
});

retryBtn.addEventListener("click", () => {
  currentIndex = 0;
  for (const key of Object.keys(answers)) delete answers[key];
  for (const key of Object.keys(checkedQuestions)) delete checkedQuestions[key];

  resultScreen.classList.add("hidden");
  examScreen.classList.remove("hidden");
  updateLiveStats();
  renderQuestion();
});

refreshScoresBtn.addEventListener("click", loadScores);

function initTechBackground() {
  const canvas = document.getElementById("tech-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let nodes = [];
  let pulses = [];
  const mouse = { x: null, y: null };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(90, Math.max(38, Math.floor((width * height) / 18000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.48,
      vy: (Math.random() - 0.5) * 0.48,
      r: 1.3 + Math.random() * 2.1,
      phase: Math.random() * Math.PI * 2
    }));
    pulses = [];
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  function drawFrame(time) {
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, width, height);

    // Sutil resplandor tecnológico azul en el fondo negro
    const glow = ctx.createRadialGradient(
      width * 0.5,
      height * 0.25,
      20,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.72
    );
    glow.addColorStop(0, "rgba(0, 120, 255, 0.13)");
    glow.addColorStop(0.45, "rgba(0, 55, 140, 0.05)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    const maxDist = 155;

    for (const n of nodes) {
      if (!reduceMotion) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }
      n.phase += 0.025;
    }

    // Conexiones neuronales azules
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.36;
          ctx.strokeStyle = `rgba(0, 174, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          if (!reduceMotion && pulses.length < 24 && Math.random() < 0.0014) {
            pulses.push({ a, b, t: 0, speed: 0.015 + Math.random() * 0.02 });
          }
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        const md = Math.hypot(mouse.x - a.x, mouse.y - a.y);
        if (md < 185) {
          const alpha = (1 - md / 185) * 0.55;
          ctx.strokeStyle = `rgba(56, 224, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    // Pulsos de datos viajando por las conexiones
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.t += p.speed;
      if (p.t >= 1) {
        pulses.splice(i, 1);
        continue;
      }
      const px = p.a.x + (p.b.x - p.a.x) * p.t;
      const py = p.a.y + (p.b.y - p.a.y) * p.t;
      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "#7dd3fc";
      ctx.shadowColor = "#00d4ff";
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Nodos brillantes
    for (const n of nodes) {
      const pulseR = n.r + Math.sin(n.phase + time * 0.001) * 0.45;
      ctx.beginPath();
      ctx.arc(n.x, n.y, Math.max(0.8, pulseR), 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 189, 248, 0.85)";
      ctx.shadowColor = "#00a8ff";
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    if (!reduceMotion) {
      requestAnimationFrame(drawFrame);
    }
  }

  resize();
  if (reduceMotion) {
    drawFrame(0);
  } else {
    requestAnimationFrame(drawFrame);
  }
}

initTechBackground();
updateLiveStats();
renderQuestion();
loadScores();