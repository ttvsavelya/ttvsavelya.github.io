document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  // Multi-step survey
  const survey = document.getElementById("survey-form");
  if (survey) {
    const questions = [...survey.querySelectorAll(".question")];
    const prev = document.getElementById("prev-step");
    const next = document.getElementById("next-step");
    const submit = document.getElementById("submit-survey");
    const progress = document.getElementById("progress-bar");
    const label = document.getElementById("step-label");
    const complete = document.getElementById("survey-complete");
    let step = 1;
    const show = () => {
      questions.forEach(q => q.classList.toggle("active", Number(q.dataset.step) === step));
      prev.disabled = step === 1;
      next.hidden = step === questions.length;
      submit.hidden = step !== questions.length;
      progress.style.width = `${step / questions.length * 100}%`;
      label.textContent = `ВОПРОС ${step} ИЗ ${questions.length}`;
    };

    const valid = () => {
      const current = questions[step - 1];
      const checked = current.querySelector('input[type="radio"]:checked');

      if (!checked) {
        current.animate(
          [
            { transform: "translateX(0)" },
            { transform: "translateX(-5px)" },
            { transform: "translateX(5px)" },
            { transform: "translateX(0)" },
          ],
          { duration: 220 },
        );
        return false;
      }

      return true;
    };

    next.addEventListener("click", () => {
      if (!valid()) return;
      step++;
      show();
    });
    prev.addEventListener("click", () => {
      step = Math.max(1, step - 1);
      show();
    });
    survey.addEventListener("submit", e => {
      e.preventDefault();
      if (!valid()) return;
      survey.hidden = true;
      complete.hidden = false;
    });
    show();
  }

  // Demo financing calculator. Illustrative rates only, not a financial offer.
  const amount = document.getElementById("amount");
  const range = document.getElementById("amount-range");
  const term = document.getElementById("term");
  if (amount && range && term) {
    const rates = { "1": 6, "3": 8, "6": 10 };
    const money = n => new Intl.NumberFormat("ru-RU").format(n) + " ₽";
    const update = () => {
      let value = Math.min(100000, Math.max(1000, Number(amount.value) || 1000));
      amount.value = value;
      range.value = value;
      const months = Number(term.value);
      const rate = rates[term.value];
      const income = Math.round(value * rate / 100 * months / 12);
      document.getElementById("rate").textContent = rate + "%";
      document.getElementById("income").textContent = money(income);
      document.getElementById("contract-amount").textContent = money(value);
      document.getElementById("contract-term").textContent =
        months + (months === 1 ? " месяц" : months < 5 ? " месяца" : " месяцев");
      document.getElementById("contract-rate").textContent = rate + "% годовых";
    };
    amount.addEventListener("input", update);
    range.addEventListener("input", () => {
      amount.value = range.value;
      update();
    });
    term.addEventListener("change", update);
    update();
  }

  const demoButton = document.getElementById("demo-transfer");
  const modal = document.getElementById("demo-modal");
  if (demoButton && modal) {
    demoButton.addEventListener("click", () => (modal.hidden = false));
  }
  const close = document.getElementById("close-modal");
  if (close && modal) {
    close.addEventListener("click", () => (modal.hidden = true));
  }
  if (modal) {
    modal.addEventListener("click", e => {
      if (e.target === modal) modal.hidden = true;
    });
  }

  // Concept query string content
  const params = new URLSearchParams(location.search);
  const concept = params.get("concept");
  const concepts = {
    "coffee-point": [
      "Coffee Point",
      "Кофе на каждый день.",
      "Удобное место, где можно быстро взять привычный напиток по пути домой, на работу или на прогулку.",
      "image-point",
    ],
    "coffee-bakery": [
      "Coffee Bakery",
      "Кофе и выпечка.",
      "Ароматная выпечка, неспешные завтраки и место для маленьких пауз в течение дня.",
      "image-bakery",
    ],
    "coffee-lab": [
      "Coffee Lab",
      "Кофе как искусство.",
      "Необычные сорта, альтернативные способы заваривания и возможность открывать новые вкусы.",
      "image-lab",
    ],
  };
  if (concept && concepts[concept]) {
    const [name, title, desc, image] = concepts[concept];
    const n = document.getElementById("cafe-name");
    const t = document.getElementById("cafe-title");
    const d = document.getElementById("cafe-desc");
    const v = document.querySelector(".cafe-visual");

    if (n) n.textContent = name;
    if (t) t.textContent = title;
    if (d) d.textContent = desc;
    if (v) {
      v.classList.remove("image-point", "image-bakery", "image-lab");
      v.classList.add(image);
    }
  }

  // Demo-only auth form feedback
  document.querySelectorAll("[data-demo-form]").forEach(form =>
    form.addEventListener("submit", e => {
      e.preventDefault();
      alert("Это демонстрационная форма. Авторизация пока не подключена.");
    }),
  );
});