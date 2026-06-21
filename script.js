/* =========================================================
   MINUTOS DE ORO · interacciones
   ========================================================= */
(function () {
  "use strict";

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Año en el pie ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Barra de progreso de lectura ---------- */
  const progress = $(".progress__fill");
  const onScrollProgress = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    if (progress) progress.style.width = pct + "%";
  };

  /* ---------- Cabecera con sombra al hacer scroll ---------- */
  const header = $(".site-header");
  const onScrollHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        onScrollProgress();
        onScrollHeader();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
  onScrollProgress();
  onScrollHeader();

  /* ---------- Navegación móvil ---------- */
  const nav = $(".nav");
  const toggle = $(".nav__toggle");
  const menu = $("#menu");
  if (toggle && nav && menu) {
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    $$(".nav__link", menu).forEach((link) =>
      link.addEventListener("click", () => setOpen(false))
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ---------- Revelado al hacer scroll ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Botiquín (checklist con guardado) ---------- */
  $$(".checklist").forEach((list) => {
    const key = "moro:" + (list.dataset.storage || "checklist");
    const boxes = $$('input[type="checkbox"]', list);
    const fill = $(".checklist__fill", list);
    const done = $(".checklist__done", list);
    const total = $(".checklist__total", list);
    if (total) total.textContent = boxes.length;

    const update = () => {
      const checked = boxes.filter((b) => b.checked).length;
      if (done) done.textContent = checked;
      if (fill) fill.style.width = (boxes.length ? (checked / boxes.length) * 100 : 0) + "%";
      try {
        localStorage.setItem(key, JSON.stringify(boxes.map((b) => b.checked)));
      } catch (e) { /* almacenamiento no disponible */ }
    };

    // restaurar estado
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      if (Array.isArray(saved)) boxes.forEach((b, i) => (b.checked = !!saved[i]));
    } catch (e) { /* ignorar */ }

    boxes.forEach((b) => b.addEventListener("change", update));
    update();
  });

  /* ---------- Encuesta ---------- */
  const survey = $("#survey");
  if (survey) {
    const thanks = $(".survey__thanks", survey);
    survey.addEventListener("submit", (e) => {
      e.preventDefault();
      const q1 = survey.querySelector('input[name="q1"]:checked');
      const q2 = survey.querySelector('input[name="q2"]:checked');
      if (!q1 || !q2) return;

      let msg = "¡Gracias por participar! ";
      if (q1.value === "si") {
        msg += "Saber actuar es un superpoder: mantén tu formación al día.";
      } else if (q1.value === "masomenos") {
        msg += "Estás a un repaso de tener la seguridad para actuar. Revisa la guía y considera un curso.";
      } else {
        msg += "No pasa nada: hoy has dado el primer paso al informarte. Un curso de primeros auxilios cambiará tu respuesta.";
      }
      if (q2.value === "nunca" || q2.value === "hace-tiempo") {
        msg += " Cruz Roja y muchos centros ofrecen cursos básicos cortos y accesibles.";
      }

      if (thanks) {
        thanks.textContent = msg;
        thanks.hidden = false;
      }
      $$('input, button', survey).forEach((el) => {
        if (el.type !== "submit") return;
        el.disabled = true;
        el.textContent = "Respuesta enviada ✓";
      });
    });
  }

  /* ---------- QUIZ ---------- */
  const quizData = [
    {
      q: "Encuentras a una persona tendida e inmóvil en la calle. ¿Qué es lo PRIMERO que debes hacer?",
      options: [
        "Empezar las compresiones de inmediato",
        "Asegurarte de que el entorno es seguro antes de acercarte",
        "Darle agua para reanimarla",
        "Moverla a un lugar más cómodo"
      ],
      correct: 1,
      feedback: "La conducta PAS empieza por <strong>Proteger</strong>. Si el lugar no es seguro (tráfico, cables, fuego…), puedes convertirte en una segunda víctima."
    },
    {
      q: "La persona no responde y no respira con normalidad. ¿A qué ritmo debes comprimir el pecho?",
      options: [
        "Lo más rápido posible, sin contar",
        "Unas 60 compresiones por minuto",
        "Entre 100 y 120 compresiones por minuto",
        "Una compresión cada dos segundos"
      ],
      correct: 2,
      feedback: "<strong>100–120 por minuto</strong> y a una profundidad de 5–6 cm. Es el ritmo que recomiendan las guías de la AHA y el ERC (2025)."
    },
    {
      q: "No te ves capaz de dar respiraciones boca a boca. ¿Qué haces?",
      options: [
        "Nada: mejor esperar a la ambulancia",
        "Solo las 2 respiraciones, sin comprimir",
        "Compresiones continuas, solo con las manos",
        "Esperar a que llegue alguien con formación"
      ],
      correct: 2,
      feedback: "La <strong>RCP solo con las manos</strong> es eficaz y está recomendada cuando no puedes o no te sientes seguro de ventilar. Lo vital es no dejar de comprimir."
    },
    {
      q: "Alguien se atraganta y no puede toser, hablar ni respirar. ¿Cómo actúas?",
      options: [
        "Le das agua para que lo trague",
        "Le metes los dedos en la boca a ciegas",
        "5 golpes entre los omóplatos y 5 compresiones abdominales",
        "Esperas a ver si se le pasa solo"
      ],
      correct: 2,
      feedback: "Alterna <strong>5 golpes interescapulares y 5 compresiones abdominales</strong> (maniobra de Heimlich) hasta que expulse el objeto. Si pierde el conocimiento, inicia RCP."
    },
    {
      q: "Una persona se ha quemado la mano con aceite caliente. ¿Qué haces?",
      options: [
        "Le aplicas hielo o pasta de dientes",
        "Enfrías con agua corriente templada 10–20 minutos",
        "Revientas las ampollas para que cure antes",
        "La cubres con algodón"
      ],
      correct: 1,
      feedback: "<strong>Agua corriente templada 10–20 min.</strong> Nunca hielo, pasta de dientes ni reventar ampollas; y el algodón se pega a la herida."
    },
    {
      q: "Tu compañero se ha clavado un trozo de metal en la pierna y está sangrando. ¿Qué haces?",
      options: [
        "Lo retiras rápido para poder limpiar la herida",
        "Lo dejas clavado, inmovilizas alrededor y vais a urgencias",
        "Mueves el metal para ver qué tan profundo está",
        "Aprietas la herida con algodón"
      ],
      correct: 1,
      feedback: "<strong>Nunca retires un objeto clavado:</strong> puede estar taponando la hemorragia y sacarlo la empeoraría. Inmovilízalo con gasas alrededor y acude a urgencias."
    },
    {
      q: "Alguien se cae y su antebrazo queda en un ángulo extraño, con mucho dolor. ¿Qué haces?",
      options: [
        "Intentas recolocar el hueso en su sitio",
        "Le das algo de comer para que se reponga",
        "Inmovilizas el brazo tal como está y aplicas frío",
        "Le pides que mueva la mano para comprobar si es grave"
      ],
      correct: 2,
      feedback: "<strong>No recoloques nunca un hueso.</strong> Inmoviliza en la posición en que lo encuentres, aplica frío (no directo) y no le des de comer por si necesita cirugía."
    },
    {
      q: "Una persona sufre una convulsión y cae al suelo. ¿Qué haces?",
      options: [
        "La sujetas con fuerza para que pare de moverse",
        "Le pones algo en la boca para que no se muerda la lengua",
        "Proteges su cabeza, apartas objetos peligrosos y cronometras",
        "La levantas y la sientas en una silla"
      ],
      correct: 2,
      feedback: "<strong>No la sujetes ni le metas nada en la boca.</strong> Protege su cabeza, retira peligros y cronometra; al terminar, ponla de lado. Llama al 141 si dura más de 5 minutos."
    }
  ];

  const quizEl = $("#quiz");
  if (quizEl) {
    let current = 0;
    let score = 0;
    let answered = false;

    const verdict = (s) => {
      if (s === quizData.length) return ["Impecable.", "Actuarías rápido y con criterio. Aun así, un curso presencial te dará la práctica que el papel no puede ofrecer."];
      if (s >= Math.ceil(quizData.length * 0.6)) return ["Vas por buen camino.", "Repasa los puntos que fallaste: en una emergencia real, esos detalles marcan la diferencia."];
      return ["Hoy te ha costado, y está bien.", "Por algo existe esta guía. Vuelve a leerla con calma y plantéate hacer un curso de primeros auxilios."];
    };

    function renderQuestion() {
      answered = false;
      const item = quizData[current];
      const pct = (current / quizData.length) * 100;
      quizEl.innerHTML = `
        <div class="quiz__top">
          <span class="quiz__count">Pregunta ${current + 1} / ${quizData.length}</span>
          <span class="quiz__bar"><span style="width:${pct}%"></span></span>
        </div>
        <p class="quiz__q">${item.q}</p>
        <div class="quiz__options" role="group" aria-label="Opciones de respuesta"></div>
        <div class="quiz__controls"></div>
      `;
      const opts = $(".quiz__options", quizEl);
      const letters = ["A", "B", "C", "D"];
      item.options.forEach((text, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz__option";
        btn.innerHTML = `<span class="mark">${letters[i]}</span><span>${text}</span>`;
        btn.addEventListener("click", () => choose(i, btn, item));
        opts.appendChild(btn);
      });
    }

    function choose(i, btn, item) {
      if (answered) return;
      answered = true;
      const buttons = $$(".quiz__option", quizEl);
      buttons.forEach((b, idx) => {
        b.disabled = true;
        if (idx === item.correct) b.classList.add("correct");
      });
      if (i === item.correct) {
        score++;
        btn.querySelector(".mark").textContent = "✓";
      } else {
        btn.classList.add("wrong");
        btn.querySelector(".mark").textContent = "✕";
      }

      const fb = document.createElement("div");
      fb.className = "quiz__feedback";
      const ok = i === item.correct;
      fb.innerHTML = `<strong>${ok ? "Correcto. " : "No exactamente. "}</strong>${item.feedback}`;
      $(".quiz__q", quizEl).insertAdjacentElement("afterend", fb);

      const controls = $(".quiz__controls", quizEl);
      const next = document.createElement("button");
      next.type = "button";
      next.className = "btn btn--primary";
      next.textContent = current < quizData.length - 1 ? "Siguiente pregunta" : "Ver mi resultado";
      next.addEventListener("click", () => {
        current++;
        if (current < quizData.length) renderQuestion();
        else renderResult();
      });
      controls.appendChild(next);
      next.focus();
    }

    function renderResult() {
      const [title, msg] = verdict(score);
      quizEl.innerHTML = `
        <div class="quiz__result">
          <div class="quiz__score">${score}<span>/${quizData.length}</span></div>
          <h3 class="quiz__verdict">${title}</h3>
          <p class="quiz__msg">${msg}</p>
          <button type="button" class="btn btn--ghost" id="quiz-retry">Volver a intentarlo</button>
        </div>
      `;
      $("#quiz-retry", quizEl).addEventListener("click", () => {
        current = 0; score = 0;
        renderQuestion();
      });
    }

    renderQuestion();
  }
})();
