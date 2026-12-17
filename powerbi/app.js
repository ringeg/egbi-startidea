const STORAGE_KEY_PROGRESS = "powerbi_course_completed_v1";
const STORAGE_KEY_THEME = "powerbi_course_theme_v1";

let currentLessonId = null;
let completedLessons = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_PROGRESS) || "[]"));

// عناصر DOM
const mainContent = document.getElementById("mainContent");
const lessonListEl = document.getElementById("lessonList");
const progressText = document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");
const progressBarFill = document.getElementById("progressBarFill");
const sidebar = document.getElementById("sidebar");
const searchInput = document.getElementById("searchInput");
const themeToggle = document.getElementById("themeToggle");

// تهيئة الثيم
function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEY_THEME) || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(STORAGE_KEY_THEME, next);
  themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
});

// القائمة الجانبية للموبايل
document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.add("open");
});
document.getElementById("closeSidebar").addEventListener("click", () => {
  sidebar.classList.remove("open");
});

// تحديث شريط التقدم
function updateProgressUI() {
  const total = LESSONS_DATA.length;
  const done = completedLessons.size;
  const pct = Math.round((done / total) * 100);
  progressText.textContent = `${done} / ${total} دروس مكتملة`;
  progressPercent.textContent = `${pct}%`;
  progressBarFill.style.width = `${pct}%`;
}

// بناء القائمة الجانبية
function renderSidebar(filterText = "") {
  lessonListEl.innerHTML = "";
  const query = filterText.trim().toLowerCase();

  LESSONS_DATA.forEach((lesson) => {
    const matches =
      !query ||
      lesson.title.toLowerCase().includes(query) ||
      lesson.subtitle.toLowerCase().includes(query) ||
      lesson.overview.toLowerCase().includes(query);

    if (!matches) return;

    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = `nav-item ${currentLessonId === lesson.id ? "active" : ""} ${
      completedLessons.has(lesson.id) ? "done" : ""
    }`;
    btn.innerHTML = `<span class="lesson-badge">${lesson.id}</span> <span>${lesson.title}</span>`;
    btn.onclick = () => {
      sidebar.classList.remove("open");
      renderLesson(lesson.id);
    };
    li.appendChild(btn);
    lessonListEl.appendChild(li);
  });
}

searchInput.addEventListener("input", (e) => renderSidebar(e.target.value));

// توليد رابط الصورة مع دعم الامتدادات المتعددة
function createImageElement(lesson) {
  const wrapper = document.createElement("div");
  wrapper.className = "image-wrapper";
  wrapper.title = "اضغط لتكبير الصورة";

  const baseName = lesson.image.replace(/\.[^/.]+$/, "");
  const extensions = [".jpeg",".jpg", ".png", ".jpeg", ".webp"];

  const img = document.createElement("img");
  img.alt = lesson.title;
  let extIndex = 0;

  img.onerror = () => {
    extIndex++;
    if (extIndex < extensions.length) {
      img.src = `${baseName}${extensions[extIndex]}`;
    } else {
      // عرض بديل أنيق في حال عدم توفر الصورة في المسار المحلي
      wrapper.innerHTML = `
        <div class="image-fallback">
          <div class="fallback-icon">🖼️</div>
          <h4>صورة الدرس رقم ${lesson.id}: ${lesson.title}</h4>
          <p>المسار المتوقع: <code>${lesson.image}</code></p>
          <p style="font-size:0.82rem;margin-top:0.5rem;">تأكد من وجود الصورة داخل مجلد <code>img/powerbi/</code> لعرضها بالحجم الكامل مع إمكانية التكبير.</p>
        </div>
      `;
    }
  };

  img.src = lesson.image;
  wrapper.appendChild(img);

  wrapper.addEventListener("click", () => {
    if (img.complete && img.naturalWidth > 0) {
      openLightbox(img.src, `الدرس ${lesson.id}: ${lesson.title}`);
    }
  });

  return wrapper;
}

// الصفحة الرئيسية
function goHome() {
  currentLessonId = null;
  renderSidebar(searchInput.value);
  sidebar.classList.remove("open");

  const statsHTML = `
    <div class="hero-card">
      <h2>منصة Power BI التعليمية التفاعلية</h2>
      <p>
        منصة تعليمية متكاملة مبنية على تحليل 19 لوحة ملاحظات (من الصورة 0 إلى 18) في Power BI.
        تقدم كل لوحة كدرس مستقل يشرح المفاهيم النظرية، يعرض الصورة الأصلية مع التكبير، ويطبق الأفكار عملياً
        باستخدام لغة <strong>R</strong> مع بنية جاهزة للتوسع مستقبلاً نحو Python وSQL وJavaScript.
      </p>
      <button class="btn btn-white" onclick="renderLesson(0)">🚀 ابدأ من الدرس 0</button>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-number">${LESSONS_DATA.length}</div>
        <div>درساً تفاعلياً (0 - 18)</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${LESSONS_DATA.length}</div>
        <div>تطبيقاً عملياً بلغة R</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${completedLessons.size}</div>
        <div>دروس مكتملة</div>
      </div>
    </div>

    <h3 style="margin-bottom:0.85rem;color:var(--primary);">استكشف جميع الدروس</h3>
    <div class="lessons-grid" id="homeLessonsGrid"></div>
  `;

  mainContent.innerHTML = statsHTML;

  const grid = document.getElementById("homeLessonsGrid");
  LESSONS_DATA.forEach((lesson) => {
    const card = document.createElement("div");
    card.className = "mini-card";
    card.onclick = () => renderLesson(lesson.id);
    card.innerHTML = `
      <span class="mini-card-num">الدرس ${lesson.id} ${completedLessons.has(lesson.id) ? "✅" : ""}</span>
      <h4>${lesson.title}</h4>
      <p style="font-size:0.85rem;color:var(--text-muted);">${lesson.subtitle}</p>
    `;
    grid.appendChild(card);
  });
}

// عرض صفحة درس معينة
function renderLesson(id) {
  const lesson = LESSONS_DATA.find((l) => l.id === id);
  if (!lesson) return;

  currentLessonId = id;
  renderSidebar(searchInput.value);
  window.scrollTo({ top: 0, behavior: "smooth" });

  const isDone = completedLessons.has(id);
  const prevLesson = LESSONS_DATA.find((l) => l.id === id - 1);
  const nextLesson = LESSONS_DATA.find((l) => l.id === id + 1);

  mainContent.innerHTML = "";

  // 1. رأس الدرس
  const header = document.createElement("div");
  header.className = "lesson-header";
  header.innerHTML = `
    <div class="lesson-title-wrap">
      <span class="lesson-badge" style="background:var(--primary);color:#fff;">الدرس ${lesson.id} من 18</span>
      <h2>${lesson.title}</h2>
      <div class="lesson-subtitle">${lesson.subtitle}</div>
    </div>
    <button id="toggleDoneBtn" class="btn ${isDone ? "btn-primary" : "btn-outline"}">
      ${isDone ? "✓ تم إكمال الدرس" : "تحديد كمكتمل"}
    </button>
  `;
  mainContent.appendChild(header);

  document.getElementById("toggleDoneBtn").onclick = () => {
    if (completedLessons.has(id)) {
      completedLessons.delete(id);
    } else {
      completedLessons.add(id);
    }
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify([...completedLessons]));
    updateProgressUI();
    renderLesson(id);
  };

  // 2. الصورة الأصلية
  const imgSection = document.createElement("div");
  imgSection.className = "image-section";
  imgSection.appendChild(createImageElement(lesson));
  const cap = document.createElement("div");
  cap.className = "image-caption";
  cap.innerHTML = `
    <span>📌 الصورة الأصلية للدرس (${lesson.id}): ${lesson.image}</span>
    <span>اضغط على الصورة لتكبيرها 🔍</span>
  `;
  imgSection.appendChild(cap);
  mainContent.appendChild(imgSection);

  // 3. قسم شرح محتوى الصورة والمفاهيم الأساسية
  mainContent.appendChild(
    createAccordion(
      "📖 شرح محتوى الصورة والمفاهيم الأساسية",
      `
      <p>${lesson.overview}</p>
      <div class="cards-grid">
        ${lesson.concepts
          .map(
            (c) => `
          <div class="concept-card">
            <h4>${c.title}</h4>
            <p>${c.desc}</p>
          </div>`
          )
          .join("")}
      </div>
      `
    )
  );

  // 4. قسم أمثلة توضيحية
  mainContent.appendChild(
    createAccordion(
      "💡 أمثلة توضيحية",
      lesson.examples
        .map(
          (ex) => `
        <div class="example-box">
          <strong>${ex.title}:</strong>
          <p>${ex.text}</p>
        </div>`
        )
        .join("")
    )
  );

  // 5. قسم التطبيق العملي باستخدام R
  const r = lesson.rSection;
  const rContent = `
    <p>${r.intro}</p>
    <h4>المكتبات المطلوبة (Libraries):</h4>
    <div class="libs-badges">
      ${r.libraries.map((lib) => `<span class="lib-badge">${lib}</span>`).join("")}
    </div>

    <div class="code-container">
      <div class="code-toolbar">
        <span>أمر تثبيت المكتبات (Terminal / R Console)</span>
        <button class="copy-btn" onclick="copyCode(this)">📋 نسخ</button>
      </div>
      <pre><code>${escapeHtml(r.installCode)}</code></pre>
    </div>

    <div class="code-container">
      <div class="code-toolbar">
        <span>كود R القابل للتنفيذ - الدرس ${lesson.id}</span>
        <button class="copy-btn" onclick="copyCode(this)">📋 نسخ الكود</button>
      </div>
      <pre><code>${escapeHtml(r.rCode)}</code></pre>
    </div>

    <h4>شرح الكود خطوة بخطوة:</h4>
    <ol class="steps-list">
      ${r.explanation.map((step) => `<li>${step}</li>`).join("")}
    </ol>

    <div class="expected-output">
      <strong>🖥️ النتائج المتوقعة من تنفيذ الكود:</strong>
      <p>${r.expectedOutput}</p>
    </div>
  `;
  mainContent.appendChild(createAccordion("🧪 تطبيق المفاهيم باستخدام لغة R", rContent));

  // 6. قسم التطبيقات المستقبلية بلغات أخرى (فارغ حالياً وقابل للتوسع)
  const futureContent = `
    <div class="future-box">
      <div style="font-size:2rem;margin-bottom:0.4rem;">🌐</div>
      <h4>مساحة مخصصة للتطبيقات المستقبلية</h4>
      <p style="margin-top:0.4rem;">
        سيتم إضافة التطبيقات بلغات البرمجة الأخرى مستقبلاً (مثل Python، SQL، JavaScript) دون الحاجة إلى إعادة بناء الموقع.
      </p>
      <div class="future-tags">
        <span class="future-tag">🐍 Python (قريباً)</span>
        <span class="future-tag">🗄️ SQL (قريباً)</span>
        <span class="future-tag">🟨 JavaScript (قريباً)</span>
      </div>
    </div>
  `;
  mainContent.appendChild(
    createAccordion("🔮 تطبيق المفاهيم بلغات برمجة أخرى (مستقبلاً)", futureContent)
  );

  // 7. ملخص الدرس
  mainContent.appendChild(
    createAccordion(
      "📝 ملخص الدرس",
      `
      <div class="summary-box">
        <strong>أهم النقاط المستخلصة من الدرس ${lesson.id}:</strong>
        <ul>
          ${lesson.summary.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      `
    )
  );

  // 8. أزرار التنقل بين الدروس
  const nav = document.createElement("div");
  nav.className = "lesson-nav";
  nav.innerHTML = `
    <button class="btn btn-outline" ${!prevLesson ? "disabled" : ""} onclick="renderLesson(${id - 1})">
      ➡️ الدرس السابق ${prevLesson ? `(${prevLesson.id})` : ""}
    </button>
    <button class="btn btn-outline" onclick="goHome()">🏠 الرئيسية</button>
    <button class="btn btn-primary" ${!nextLesson ? "disabled" : ""} onclick="renderLesson(${id + 1})">
      الدرس التالي ${nextLesson ? `(${nextLesson.id})` : ""} ⬅️
    </button>
  `;
  mainContent.appendChild(nav);
}

// إنشاء قسم قابل للطي (Accordion)
function createAccordion(title, bodyHTML) {
  const card = document.createElement("div");
  card.className = "section-card";
  card.innerHTML = `
    <div class="section-header">
      <span>${title}</span>
      <span class="chevron">▼</span>
    </div>
    <div class="section-body">${bodyHTML}</div>
  `;
  card.querySelector(".section-header").addEventListener("click", () => {
    card.classList.toggle("collapsed");
  });
  return card;
}

// تهريب HTML لأكواد R
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// نسخ الكود
function copyCode(btn) {
  const pre = btn.closest(".code-container").querySelector("code");
  navigator.clipboard.writeText(pre.innerText).then(() => {
    const original = btn.textContent;
    btn.textContent = "✓ تم النسخ";
    setTimeout(() => (btn.textContent = original), 1800);
  });
}

// نافذة تكبير الصورة (Lightbox)
let currentZoom = 1;
function openLightbox(src, caption) {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  document.getElementById("lightboxCaption").textContent = caption;
  img.src = src;
  currentZoom = 1;
  img.style.transform = `scale(${currentZoom})`;
  lb.classList.remove("hidden");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.add("hidden");
}

function zoomImage(delta) {
  currentZoom = Math.min(3, Math.max(0.5, currentZoom + delta));
  document.getElementById("lightboxImg").style.transform = `scale(${currentZoom})`;
}

function resetZoom() {
  currentZoom = 1;
  document.getElementById("lightboxImg").style.transform = `scale(1)`;
}

// بدء التشغيل
initTheme();
updateProgressUI();
renderSidebar();
goHome();
