const lessons = [
  {
    title: "Recasting solids: conserve volume",
    category: "Surface area & volume",
    subtitle: "When a solid is reshaped without losing material, its total volume stays the same.",
    question: "A metal sphere of radius 6 cm is made into cones with radius 2 cm and height 3 cm. How many cones are formed?",
    steps: [
      {
        title: "Write the two volume formulas",
        text: "A sphere uses the cube of its radius. One cone uses its base area and height.",
        math: `<math display="block">
          <mrow><msub><mi>V</mi><mi>sphere</mi></msub><mo>=</mo><mfrac><mn>4</mn><mn>3</mn></mfrac><mi>π</mi><msup><mi>R</mi><mn>3</mn></msup></mrow>
          <mspace width="1.5em"></mspace>
          <mrow><msub><mi>V</mi><mi>cone</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mi>π</mi><msup><mi>r</mi><mn>2</mn></msup><mi>h</mi></mrow>
        </math>`
      },
      {
        title: "Set sphere volume equal to all cone volumes",
        text: "Let n be the number of cones. The total cone volume is n times the volume of one cone.",
        math: `<math display="block">
          <mrow><mfrac><mn>4</mn><mn>3</mn></mfrac><mi>π</mi><msup><mn>6</mn><mn>3</mn></msup><mo>=</mo><mi>n</mi><mo>×</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mi>π</mi><msup><mn>2</mn><mn>2</mn></msup><mo>×</mo><mn>3</mn></mrow>
        </math>`
      },
      {
        title: "Cancel common factors, then simplify",
        text: "π cancels, as do the one-third and height 3. The sphere volume is 288π and each cone is 4π.",
        math: `<math display="block">
          <mrow><mi>n</mi><mo>=</mo><mfrac><mrow><mn>288</mn><mi>π</mi></mrow><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mrow>
          <mspace width="0.7em"></mspace>
          <mrow><mo>=</mo><mn>72</mn></mrow>
        </math>`
      }
    ],
    result: "72 cones",
    resultNote: "A count has no cm³ unit.",
    takeaway: "Volume uses a cubed length. Keep π symbolic so it cancels cleanly.",
    practice: {
      prompt: "A sphere of radius 4 cm is recast into cones of radius 2 cm and height 4 cm. How many cones?",
      expected: 16,
      tolerance: 0,
      hint: "Set n × (one cone's volume) equal to the sphere's volume. Keep π in the equation until it cancels.",
      solution: "The volumes give n × (1/3)π × 2² × 4 = (4/3)π × 4³. Cancel π and simplify: n × 16/3 = 256/3, so n = 16."
    }
  },
  {
    title: "Compare volumes with subtraction",
    category: "Surface area & volume",
    subtitle: "Translate the question's wording into the final operation before calculating.",
    question: "A solid has a hemispherical base of radius 3 cm and a cone of height 4 cm above it. A cylinder encloses the solid. Find the cylinder's volume minus the solid's volume.",
    steps: [
      {
        title: "Find the cylinder's dimensions",
        text: "Its radius is 3 cm. Its height is the hemisphere radius plus the cone height: 3 + 4 = 7 cm.",
        math: `<math display="block"><mrow><mi>H</mi><mo>=</mo><mn>3</mn><mo>+</mo><mn>4</mn><mo>=</mo><mn>7</mn><mspace width="1em"></mspace><mi>cm</mi></mrow></math>`
      },
      {
        title: "Add the two parts of the toy",
        text: "Use a hemisphere plus a cone. Both parts have radius 3 cm.",
        math: `<math display="block">
          <mrow><msub><mi>V</mi><mi>solid</mi></msub><mo>=</mo><mfrac><mn>2</mn><mn>3</mn></mfrac><mi>π</mi><msup><mn>3</mn><mn>3</mn></msup><mo>+</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mi>π</mi><msup><mn>3</mn><mn>2</mn></msup><mo>×</mo><mn>4</mn><mo>=</mo><mn>30</mn><mi>π</mi></mrow>
        </math>`
      },
      {
        title: "Subtract in the order asked",
        text: "The cylinder volume is 63π cm³. Subtract the solid's 30π cm³.",
        math: `<math display="block">
          <mrow><msub><mi>V</mi><mi>cylinder</mi></msub><mo>=</mo><mi>π</mi><msup><mn>3</mn><mn>2</mn></msup><mo>×</mo><mn>7</mn><mo>=</mo><mn>63</mn><mi>π</mi></mrow>
          <mspace width="0.8em"></mspace>
          <mrow><mn>63</mn><mi>π</mi><mo>−</mo><mn>30</mn><mi>π</mi><mo>=</mo><mn>33</mn><mi>π</mi><mo>≈</mo><mn>103.62</mn><mspace width="0.25em"></mspace><msup><mi>cm</mi><mn>3</mn></msup></mrow>
        </math>`
      }
    ],
    result: "≈ 103.62 cm³",
    resultNote: "Using π = 3.14.",
    takeaway: "Translate the command word: difference → subtraction; ratio → division.",
    practice: {
      prompt: "A container holds 58 litres and currently has 34 litres. How many litres remain to be added?",
      expected: 24,
      tolerance: 0,
      hint: "Find the difference between the container's capacity and its current amount.",
      solution: "58 − 34 = 24 litres."
    }
  },
  {
    title: "Tangent meets chord",
    category: "Circles",
    subtitle: "Separate the angle inside the isosceles triangle from the angle between the chord and tangent.",
    question: "The central angle ∠AOB is 100°. A tangent touches the circle at B. Find the acute angle between chord AB and the tangent.",
    steps: [
      {
        title: "Use the two equal radii",
        text: "OA and OB are radii, so triangle AOB is isosceles. Its two base angles are equal.",
        math: `<math display="block"><mrow><mi>∠ABO</mi><mo>=</mo><mfrac><mrow><mn>180</mn><mo>°</mo><mo>−</mo><mn>100</mn><mo>°</mo></mrow><mn>2</mn></mfrac><mo>=</mo><mn>40</mn><mo>°</mo></mrow></math>`
      },
      {
        title: "Use the tangent-radius right angle",
        text: "The radius to the point of contact is perpendicular to the tangent, making a 90° angle at B.",
        math: `<math display="block"><mrow><mi>∠ABQ</mi><mo>=</mo><mn>90</mn><mo>°</mo><mo>−</mo><mn>40</mn><mo>°</mo></mrow></math>`
      },
      {
        title: "Finish the requested angle",
        text: "The base angle is between the chord and radius; the requested angle is between the chord and tangent.",
        math: `<math display="block"><mrow><mi>∠ABQ</mi><mo>=</mo><mn>50</mn><mo>°</mo></mrow></math>`
      }
    ],
    result: "50°",
    resultNote: "The angle with the tangent.",
    takeaway: "Name the two lines forming the requested angle before choosing a theorem.",
    practice: {
      prompt: "If the central angle is 120°, what is the acute angle between the chord and tangent?",
      expected: 60,
      tolerance: 0,
      hint: "First find a base angle in the isosceles triangle, then subtract it from 90°.",
      solution: "The base angle is (180° − 120°) ÷ 2 = 30°. The tangent-chord angle is 90° − 30° = 60°."
    }
  },
  {
    title: "Sector area with a clear setup",
    category: "Areas related to circles",
    subtitle: "Find the fraction of the full circle first, then multiply by the number of equal sectors.",
    question: "Two non-overlapping rotating arms each sweep a 75° sector of radius 12 cm. Find the combined area using π = 3.14.",
    steps: [
      {
        title: "Write the area of one sector",
        text: "A sector is the same fraction of the full circle as its angle is of 360°.",
        math: `<math display="block"><mrow><msub><mi>A</mi><mi>one</mi></msub><mo>=</mo><mfrac><mn>75</mn><mn>360</mn></mfrac><mo>×</mo><mi>π</mi><mo>×</mo><msup><mn>12</mn><mn>2</mn></msup></mrow></math>`
      },
      {
        title: "Add the two equal sectors",
        text: "Since the areas do not overlap, multiply one sector's area by 2.",
        math: `<math display="block"><mrow><msub><mi>A</mi><mi>total</mi></msub><mo>=</mo><mn>2</mn><mo>×</mo><mfrac><mn>75</mn><mn>360</mn></mfrac><mo>×</mo><mi>π</mi><mo>×</mo><msup><mn>12</mn><mn>2</mn></msup><mo>=</mo><mn>60</mn><mi>π</mi></mrow></math>`
      },
      {
        title: "Evaluate once the setup is complete",
        text: "Keep the exact value until the final step.",
        math: `<math display="block"><mrow><mn>60</mn><mi>π</mi><mo>≈</mo><mn>188.4</mn><mspace width="0.25em"></mspace><msup><mi>cm</mi><mn>2</mn></msup></mrow></math>`
      }
    ],
    result: "188.4 cm²",
    resultNote: "Using π = 3.14.",
    takeaway: "Write the complete expression first. Do not round midway.",
    practice: {
      prompt: "Two non-overlapping quarter-circles each have radius 4 cm. Find their total area using π = 3.14.",
      expected: 25.12,
      tolerance: 0.01,
      hint: "One sector is one quarter of a circle. Add two sector areas.",
      solution: "2 × ¼ × 3.14 × 4² = 25.12 cm²."
    }
  },
  {
    title: "Segment area: finish both parts",
    category: "Areas related to circles",
    subtitle: "A minor segment is sector area minus triangle area; the major segment is what's left of the circle.",
    question: "A chord in a circle of radius 12 cm subtends 90° at the centre. Find the minor and major segment areas using π = 3.14.",
    steps: [
      {
        title: "Find the sector area",
        text: "A 90° sector is one-quarter of the circle.",
        math: `<math display="block"><mrow><msub><mi>A</mi><mi>sector</mi></msub><mo>=</mo><mfrac><mn>90</mn><mn>360</mn></mfrac><mo>×</mo><mn>3.14</mn><mo>×</mo><msup><mn>12</mn><mn>2</mn></msup><mo>=</mo><mn>113.04</mn></mrow></math>`
      },
      {
        title: "Subtract the triangle",
        text: "The triangle formed by the two radii is right-angled because its central angle is 90°.",
        math: `<math display="block"><mrow><msub><mi>A</mi><mi>triangle</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>×</mo><mn>12</mn><mo>×</mo><mn>12</mn><mo>=</mo><mn>72</mn></mrow></math>
          <math display="block"><mrow><msub><mi>A</mi><mi>minor</mi></msub><mo>=</mo><mn>113.04</mn><mo>−</mo><mn>72</mn><mo>=</mo><mn>41.04</mn><mspace width="0.25em"></mspace><msup><mi>cm</mi><mn>2</mn></msup></mrow></math>`
      },
      {
        title: "Find the remaining segment",
        text: "The whole circle has area 3.14 × 12² = 452.16 cm².",
        math: `<math display="block"><mrow><msub><mi>A</mi><mi>major</mi></msub><mo>=</mo><mn>452.16</mn><mo>−</mo><mn>41.04</mn><mo>=</mo><mn>411.12</mn><mspace width="0.25em"></mspace><msup><mi>cm</mi><mn>2</mn></msup></mrow></math>`
      }
    ],
    result: "Minor 41.04 cm² · Major 411.12 cm²",
    resultNote: "Using π = 3.14.",
    takeaway: "When a question asks for two results, label and finish both.",
    practice: {
      prompt: "A circle has area 180 cm². A minor segment has area 29 cm². What is the major segment area?",
      expected: 151,
      tolerance: 0,
      hint: "The minor and major segments together equal the whole circle.",
      solution: "180 − 29 = 151 cm²."
    }
  },
  {
    title: "Calculate a grouped-data mean",
    category: "Statistics",
    subtitle: "The direct method uses each class mark weighted by its frequency.",
    question: "A grouped dataset has class marks 10, 20, and 30 with frequencies 3, 4, and 3. Find the mean.",
    steps: [
      {
        title: "Find each class mark",
        text: "For every interval, take the midpoint: add its lower and upper limits, then divide by 2.",
        math: `<math display="block"><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>=</mo><mfrac><mrow><mtext>lower limit</mtext><mo>+</mo><mtext>upper limit</mtext></mrow><mn>2</mn></mfrac></mrow></math>`
      },
      {
        title: "Show the weighted mean",
        text: "Multiply each class mark by its frequency, add those products, then divide by the total frequency.",
        math: `<math display="block"><mrow><mover><mi>x</mi><mo>¯</mo></mover><mo>=</mo><mfrac><mrow><mo>Σ</mo><msub><mi>f</mi><mi>i</mi></msub><msub><mi>x</mi><mi>i</mi></msub></mrow><mrow><mo>Σ</mo><msub><mi>f</mi><mi>i</mi></msub></mrow></mfrac></mrow></math>`
      },
      {
        title: "Finish with context and units",
        text: "Substitute the class marks and frequencies, then divide by the total frequency.",
        math: `<math display="block"><mrow><mover><mi>x</mi><mo>¯</mo></mover><mo>=</mo><mfrac><mrow><mn>3</mn><mo>×</mo><mn>10</mn><mo>+</mo><mn>4</mn><mo>×</mo><mn>20</mn><mo>+</mo><mn>3</mn><mo>×</mo><mn>30</mn></mrow><mrow><mn>3</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>3</mn></mrow></mfrac><mo>=</mo><mn>20</mn></mrow></math>`
      }
    ],
    result: "20",
    resultNote: "Same unit as the data.",
    takeaway: "Show the weighted sum and total frequency, then attach the data unit.",
    practice: {
      prompt: "The class marks are 5, 15, 25 with frequencies 4, 2, 4. Find the mean.",
      expected: 15,
      tolerance: 0,
      hint: "Calculate (4 × 5 + 2 × 15 + 4 × 25) ÷ (4 + 2 + 4).",
      solution: "(20 + 30 + 100) ÷ 10 = 150 ÷ 10 = 15."
    }
  }
];

const lessonList = document.querySelector("#lesson-list");
const lessonContent = document.querySelector("#lesson-content");
const themeToggle = document.querySelector("#theme-toggle");
const chatNav = document.querySelector("#chat-nav");
const chatPanel = document.querySelector("#chat-panel");
const chatMessages = document.querySelector("#chat-messages");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatStatus = document.querySelector("#chat-status");
const sendButton = document.querySelector("#send-button");
const isLocalApp = ["127.0.0.1", "localhost"].includes(window.location.hostname);
const completedLessons = new Set();
const chatHistory = [];
let activeLesson = 0;
let activeView = "chat";
let isSending = false;

function updateThemeControls() {
  const isDark = document.documentElement.dataset.theme === "dark";
  document.querySelector("#theme-icon").textContent = isDark ? "☼" : "☾";
  document.querySelector("#theme-label").textContent = isDark ? "Light theme" : "Dark theme";
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#0e121c" : "#f5f7fb";
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("math-coach-theme", nextTheme);
  updateThemeControls();
});

function renderNavigation() {
  lessonList.innerHTML = lessons.map((lesson, index) => `
    <button class="lesson-nav" type="button" data-index="${index}" aria-current="${activeView === "lesson" && index === activeLesson ? "page" : "false"}">
      <span class="nav-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="nav-copy">${lesson.category}<small>${lesson.title}</small></span>
      ${completedLessons.has(index) ? '<span class="done-mark" aria-label="Practice complete">✓</span>' : ""}
    </button>
  `).join("");
}

function renderLesson(index) {
  activeLesson = index;
  activeView = "lesson";
  chatPanel.hidden = true;
  lessonContent.hidden = false;
  chatNav.setAttribute("aria-current", "false");
  const lesson = lessons[index];
  renderNavigation();

  lessonContent.innerHTML = `
    <article class="lesson-card">
      <header class="lesson-head">
        <p class="lesson-kicker"><span></span>${lesson.category} · GUIDED EXAMPLE</p>
        <h2>${lesson.title}</h2>
        <p class="lesson-subtitle">${lesson.subtitle}</p>
      </header>
      <div class="question-box"><strong>Question</strong>${lesson.question}</div>
      <div class="steps">
        ${lesson.steps.map((step, stepIndex) => `
          <section class="step">
            <span class="step-number">${stepIndex + 1}</span>
            <div>
              <h3>${step.title}</h3>
              <p>${step.text}</p>
              <div class="equation">${step.math}</div>
            </div>
          </section>
        `).join("")}
      </div>
      <div class="result-box">
        <div><span class="result-label">ANSWER</span><strong class="result-value">${lesson.result}</strong></div>
        <span class="result-note">${lesson.resultNote}</span>
      </div>
      <section class="practice" aria-labelledby="practice-title">
        <div class="practice-top">
          <h3 id="practice-title">Your turn</h3>
          <span class="practice-badge">ONE QUICK CHECK</span>
        </div>
        <p class="practice-prompt">${lesson.practice.prompt}</p>
        <form class="practice-form" id="practice-form">
          <label class="sr-only" for="practice-answer">Enter your numerical answer</label>
          <input id="practice-answer" name="answer" type="number" step="any" inputmode="decimal" placeholder="Your answer" autocomplete="off" required>
          <button class="primary-button" type="submit">Check</button>
        </form>
        <div class="practice-actions">
          <button class="text-button" type="button" id="hint-button" aria-expanded="false">Show a hint</button>
          <button class="text-button" type="button" id="solution-button" aria-expanded="false">Reveal worked answer</button>
        </div>
        <p class="feedback" id="feedback" role="status" aria-live="polite"></p>
        <div class="hint-box" id="hint-box" hidden>${lesson.practice.hint}</div>
        <div class="solution-box" id="solution-box" hidden><strong>Worked answer:</strong> ${lesson.practice.solution}</div>
      </section>
    </article>
  `;

  bindPractice(index);
}

function bindPractice(index) {
  const lesson = lessons[index];
  const form = document.querySelector("#practice-form");
  const input = document.querySelector("#practice-answer");
  const feedback = document.querySelector("#feedback");
  const hintButton = document.querySelector("#hint-button");
  const solutionButton = document.querySelector("#solution-button");
  const hintBox = document.querySelector("#hint-box");
  const solutionBox = document.querySelector("#solution-box");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const answer = Number(input.value);
    const isCorrect = Number.isFinite(answer) && Math.abs(answer - lesson.practice.expected) <= lesson.practice.tolerance;
    feedback.textContent = isCorrect
      ? "Correct. Nice—your setup is doing the work, not just memory."
      : "Not quite. Check the hint, then try the operation or formula again.";
    feedback.className = `feedback ${isCorrect ? "success" : "try-again"}`;

    if (isCorrect) {
      completedLessons.add(index);
      renderNavigation();
    }
  });

  hintButton.addEventListener("click", () => {
    hintBox.hidden = !hintBox.hidden;
    hintButton.setAttribute("aria-expanded", String(!hintBox.hidden));
    hintButton.textContent = hintBox.hidden ? "Show a hint" : "Hide hint";
  });

  solutionButton.addEventListener("click", () => {
    solutionBox.hidden = !solutionBox.hidden;
    solutionButton.setAttribute("aria-expanded", String(!solutionBox.hidden));
    solutionButton.textContent = solutionBox.hidden ? "Reveal worked answer" : "Hide worked answer";
  });
}

lessonList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  renderLesson(Number(button.dataset.index));
});

chatNav.addEventListener("click", () => {
  activeView = "chat";
  chatPanel.hidden = false;
  lessonContent.hidden = true;
  chatNav.setAttribute("aria-current", "page");
  renderNavigation();
  chatInput.focus();
});

function appendInlineText(container, text) {
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  let cursor = 0;

  for (const match of text.matchAll(pattern)) {
    const index = match.index;
    if (index > cursor) container.append(document.createTextNode(text.slice(cursor, index)));

    const token = match[0];
    const element = token.startsWith("**") ? document.createElement("strong")
      : token.startsWith("`") ? document.createElement("code")
        : document.createElement("em");
    element.textContent = token.startsWith("**") ? token.slice(2, -2) : token.slice(1, -1);
    container.append(element);
    cursor = index + token.length;
  }

  if (cursor < text.length) container.append(document.createTextNode(text.slice(cursor)));
}

function formatMathNotation(text) {
  const superscript = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻", "n": "ⁿ", "i": "ⁱ" };
  const subscript = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", "+": "₊", "-": "₋", "i": "ᵢ", "n": "ₙ", "x": "ₓ" };
  const toRaised = (value) => [...value].map((character) => superscript[character] || character).join("");
  const toLowered = (value) => [...value].map((character) => subscript[character] || character).join("");

  return text
    .replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g, (_, inline, display) => inline || display)
    .replace(/\$\$([\s\S]*?)\$\$/g, "$1")
    .replace(/\$([^$\r\n]+)\$/g, "$1")
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "$1⁄$2")
    .replace(/\\sqrt\{([^{}]+)\}/g, "√$1")
    .replace(/\\pi\b/g, "π")
    .replace(/\\theta\b/g, "θ")
    .replace(/\\times\b/g, "×")
    .replace(/\\cdot\b/g, "·")
    .replace(/\\div\b/g, "÷")
    .replace(/\\angle\b/g, "∠")
    .replace(/\\circ\b/g, "°")
    .replace(/\\leq\b/g, "≤")
    .replace(/\\geq\b/g, "≥")
    .replace(/\\neq\b/g, "≠")
    .replace(/\\(?:left|right)\b/g, "")
    .replace(/\^\{([^{}]+)\}|\^([0-9A-Za-z+-])/g, (_, group, single) => toRaised(group || single))
    .replace(/_\{([^{}]+)\}|_([0-9A-Za-z])/g, (_, group, single) => toLowered(group || single));
}

function renderMessageBody(container, text) {
  let list = null;
  let listType = "";

  for (const line of formatMathNotation(text).split(/\r?\n/)) {
    const heading = line.match(/^(#{1,2})\s+(.+)$/);
    const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
    const unordered = line.match(/^\s*[-*]\s+(.+)$/);

    if (!line.trim()) {
      list = null;
      listType = "";
      continue;
    }

    if (heading) {
      list = null;
      const element = document.createElement("h3");
      appendInlineText(element, heading[2]);
      container.append(element);
      continue;
    }

    if (ordered || unordered) {
      const nextType = ordered ? "ol" : "ul";
      if (!list || listType !== nextType) {
        list = document.createElement(nextType);
        container.append(list);
        listType = nextType;
      }
      const item = document.createElement("li");
      appendInlineText(item, (ordered || unordered)[1]);
      list.append(item);
      continue;
    }

    list = null;
    listType = "";
    const paragraph = document.createElement("p");
    appendInlineText(paragraph, line);
    container.append(paragraph);
  }
}

function addChatMessage(role, text) {
  const message = document.createElement("article");
  message.className = `message ${role === "user" ? "user-message" : "assistant-message"}`;

  const avatar = document.createElement("span");
  avatar.className = "message-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = role === "user" ? "Y" : "C";

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";

  const author = document.createElement("p");
  author.className = "message-author";
  author.textContent = role === "user" ? "You" : "Copilot tutor";

  const body = document.createElement("div");
  body.className = "message-body";
  renderMessageBody(body, text);

  bubble.append(author, body);
  message.append(avatar, bubble);
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message || isSending) return;

  isSending = true;
  sendButton.disabled = true;
  chatInput.disabled = true;
  chatStatus.className = "chat-status";
  chatStatus.textContent = "Copilot is working through it…";
  addChatMessage("user", message);
  chatHistory.push({ role: "user", content: message });
  chatInput.value = "";

  const typing = document.createElement("article");
  typing.className = "message assistant-message";
  typing.id = "typing-indicator";
  typing.innerHTML = '<span class="message-avatar" aria-hidden="true">C</span><div class="message-bubble typing-bubble">Working it out…</div>';
  chatMessages.append(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history: chatHistory.slice(-4) })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || `Request failed (${response.status}).`);
    if (typeof data.reply !== "string" || !data.reply.trim()) throw new Error("Copilot returned an empty answer. Please try again.");

    chatHistory.push({ role: "assistant", content: data.reply });
    addChatMessage("assistant", data.reply);
    chatStatus.className = "chat-status success";
    chatStatus.textContent = "Answered by your signed-in Copilot CLI.";
  } catch (error) {
    chatStatus.className = "chat-status error";
    chatStatus.textContent = error instanceof Error ? error.message : "The Copilot request failed. Please try again.";
  } finally {
    typing.remove();
    isSending = false;
    sendButton.disabled = false;
    chatInput.disabled = false;
    chatInput.focus();
  }
});

chatInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    chatForm.requestSubmit();
  }
});

if (!isLocalApp) {
  document.querySelector("#connection-label").textContent = "Static public demo";
  document.querySelector(".connection-pill").classList.add("static-mode");
  document.querySelector("#privacy-note").textContent = "This public page is static. It does not send prompts anywhere.";
  document.querySelector("#public-ai-notice").hidden = false;
  document.querySelector("#chat-nav small").textContent = "Run locally for AI";
  chatForm.hidden = true;
  chatStatus.textContent = "AI chat is not available on the public static site.";
  chatInput.disabled = true;
  sendButton.disabled = true;
}

activeView = "chat";
chatPanel.hidden = false;
lessonContent.hidden = true;
chatNav.setAttribute("aria-current", "page");
renderNavigation();
updateThemeControls();
