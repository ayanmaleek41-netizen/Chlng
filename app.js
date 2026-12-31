(() => {
  "use strict";

  const DB_NAME = "chlng";
  const DB_VERSION = 2;
  const STORE_STATE = "state";

  // Curated Quotes Collection: Quranic Verses (with translation), Hadith, Psychology & Emotional
  const QUOTES = [
    // Quranic Verses
    { cat: "Quran", text: "For indeed, with hardship will be ease. Indeed, with hardship will be ease.", source: "Surah Ash-Sharh (94:5–6)" },
    { cat: "Quran", text: "Allah does not burden a soul beyond that it can bear.", source: "Surah Al-Baqarah (2:286)" },
    { cat: "Quran", text: "And He is with you wherever you are.", source: "Surah Al-Hadid (57:4)" },
    { cat: "Quran", text: "So remember Me; I will remember you. And be grateful to Me and do not deny Me.", source: "Surah Al-Baqarah (2:152)" },
    { cat: "Quran", text: "Indeed, Allah is with the patient.", source: "Surah Al-Baqarah (2:153)" },
    { cat: "Quran", text: "And whoever puts his trust in Allah — then He will suffice him.", source: "Surah At-Talaq (65:3)" },
    { cat: "Quran", text: "If you are grateful, I will surely increase you in favor.", source: "Surah Ibrahim (14:7)" },
    { cat: "Quran", text: "Indeed, in the remembrance of Allah do hearts find rest.", source: "Surah Ar-Ra'd (13:28)" },
    { cat: "Quran", text: "Do not lose hope, nor be sad.", source: "Surah Ali 'Imran (3:139)" },
    { cat: "Quran", text: "And say: My Lord, increase me in knowledge.", source: "Surah Ta-Ha (20:114)" },
    { cat: "Quran", text: "So be patient. Indeed, the promise of Allah is truth.", source: "Surah Ar-Rum (30:60)" },
    { cat: "Quran", text: "And We have not sent you, [O Muhammad], except as a mercy to the worlds.", source: "Surah Al-Anbiya (21:107)" },
    { cat: "Quran", text: "Indeed, my Lord is near and responsive.", source: "Surah Hud (11:61)" },
    { cat: "Quran", text: "My mercy encompasses all things.", source: "Surah Al-A'raf (7:156)" },
    { cat: "Quran", text: "And whoever fears Allah — He will make for him a way out.", source: "Surah At-Talaq (65:2)" },
    { cat: "Quran", text: "And do good; indeed, Allah loves the doers of good.", source: "Surah Al-Baqarah (2:195)" },
    { cat: "Quran", text: "Perhaps you dislike a thing and it is good for you; and perhaps you love a thing and it is bad for you.", source: "Surah Al-Baqarah (2:216)" },
    { cat: "Quran", text: "Call upon Me; I will respond to you.", source: "Surah Ghafir (40:60)" },
    { cat: "Quran", text: "And that there is not for man except that good for which he strives.", source: "Surah An-Najm (53:39)" },
    { cat: "Quran", text: "And He found you lost and guided you.", source: "Surah Ad-Duhaa (93:7)" },

    // Hadith
    { cat: "Hadith", text: "The most beloved deeds to Allah are those that are most consistent, even if they are small.", source: "Sahih al-Bukhari & Muslim" },
    { cat: "Hadith", text: "The strong person is not the one who can wrestle someone else down; the strong person is the one who controls himself when angry.", source: "Sahih al-Bukhari" },
    { cat: "Hadith", text: "Take advantage of five before five: your youth before your old age, your health before your sickness, your wealth before your poverty, your free time before your preoccupation, and your life before your death.", source: "Shu'ab al-Iman (Al-Hakim)" },
    { cat: "Hadith", text: "Actions are judged by intentions, and every person will have what they intended.", source: "Sahih al-Bukhari" },
    { cat: "Hadith", text: "Cleanliness is half of faith.", source: "Sahih Muslim" },
    { cat: "Hadith", text: "Kindness is not found in anything except that it beautifies it.", source: "Sahih Muslim" },
    { cat: "Hadith", text: "He who does not thank people does not thank Allah.", source: "Sunan Abi Dawud" },
    { cat: "Hadith", text: "Your body has a right over you, your eyes have a right over you, and your family has a right over you.", source: "Sahih al-Bukhari" },
    { cat: "Hadith", text: "Speak good or remain silent.", source: "Sahih al-Bukhari" },
    { cat: "Hadith", text: "Richness is not having many possessions, but richness is contentment of the soul.", source: "Sahih al-Bukhari" },
    { cat: "Hadith", text: "Tie your camel first, then put your trust in Allah.", source: "Jami` at-Tirmidhi" },
    { cat: "Hadith", text: "Smiling at your brother is an act of charity.", source: "Jami` at-Tirmidhi" },
    { cat: "Hadith", text: "Moderation in spending is half of livelihood.", source: "Al-Bayhaqi" },
    { cat: "Hadith", text: "The best of you are those who are best in character.", source: "Sahih al-Bukhari" },
    { cat: "Hadith", text: "Whoever follows a path in pursuit of knowledge, Allah will make a path to Paradise easy for him.", source: "Sahih Muslim" },

    // Psychology & Mindset
    { cat: "Psychology", text: "You do not rise to the level of your goals. You fall to the level of your systems.", source: "James Clear" },
    { cat: "Psychology", text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", source: "Will Durant" },
    { cat: "Psychology", text: "Between stimulus and response there is a space. In that space is our power to choose our response.", source: "Viktor E. Frankl" },
    { cat: "Psychology", text: "The privilege of a lifetime is to become who you truly are.", source: "Carl Jung" },
    { cat: "Psychology", text: "Discipline is choosing between what you want now and what you want most.", source: "Abraham Lincoln (attrib.)" },
    { cat: "Psychology", text: "Action isn't just the effect of motivation; it's also the cause of it.", source: "Mark Manson" },
    { cat: "Psychology", text: "Small daily improvements over time lead to stunning results.", source: "Robin Sharma" },
    { cat: "Psychology", text: "If you want to change your life, change the environment that shapes your automatic habits.", source: "Behavioral Psychology" },
    { cat: "Psychology", text: "What we fear doing most is usually what we most need to do.", source: "Tim Ferriss" },
    { cat: "Psychology", text: "Self-compassion is the quiet engine of lasting resilience.", source: "Kristin Neff" },
    { cat: "Psychology", text: "Energy flows where attention goes.", source: "Tony Robbins" },
    { cat: "Psychology", text: "Never miss twice. One slip is an accident; two is the start of a new habit.", source: "James Clear" },
    { cat: "Psychology", text: "Your brain believes what you tell it consistently. Choose empowering inner dialogue.", source: "Cognitive Psychology" },
    { cat: "Psychology", text: "Consistency beats intensity every single time.", source: "Bruce Lee (paraphrase)" },
    { cat: "Psychology", text: "Progress, not perfection, rewires the mind for long-term confidence.", source: "Growth Mindset" },

    // Emotional & Resilience
    { cat: "Emotional", text: "Rest when you're weary. Refresh and renew yourself, your body, your mind, your spirit.", source: "Ralph Marston" },
    { cat: "Emotional", text: "You have survived 100% of your hardest days. You are stronger than this moment.", source: "Resilience Reminder" },
    { cat: "Emotional", text: "Peace begins the moment you stop fighting the past and start building today.", source: "Mindfulness" },
    { cat: "Emotional", text: "Be gentle with yourself. You are doing the best you can with what you have right now.", source: "Emotional Wellness" },
    { cat: "Emotional", text: "Stars can't shine without darkness.", source: "D.H. Sidebottom" },
    { cat: "Emotional", text: "Let go of the need to rush. Quiet growth is still growth.", source: "Reflection" },
    { cat: "Emotional", text: "A calm mind brings inner strength and self-confidence.", source: "Dalai Lama" },
    { cat: "Emotional", text: "Gratitude turns what we have into enough.", source: "Aesop" },
    { cat: "Emotional", text: "Every sunrise is an invitation to brighten someone's day—starting with your own.", source: "Morning Reflection" },
    { cat: "Emotional", text: "Heal at your own pace. No one else walks your exact path.", source: "Emotional Care" }
  ];

  const MILESTONES = [
    { days: 1, title: "First Step", desc: "Completed 1 successful day" },
    { days: 3, title: "Spark", desc: "3-day streak unlocked" },
    { days: 7, title: "One Full Week", desc: "7-day streak unlocked" },
    { days: 14, title: "Two-Week Momentum", desc: "14-day streak unlocked" },
    { days: 21, title: "Habit Builder", desc: "21-day streak unlocked" },
    { days: 30, title: "Champion", desc: "30-day streak unlocked" }
  ];

  const defaultState = {
    challenge: { name: "30-Day Discipline", goalDays: 30 },
    profile: { heightCm: "", age: "", weightKg: "", targetCal: 2000, sleepTarget: 8 },
    focus: "",
    days: {},      // { "YYYY-MM-DD": { status: "success"|"failed", note: "" } }
    sleep: {},     // { "YYYY-MM-DD": { hours: 7.5, quality: "Good" } }
    food: {},      // { "YYYY-MM-DD": [ { id, name, cal } ] }
    water: {}      // { "YYYY-MM-DD": 4 }
  };

  let state = JSON.parse(JSON.stringify(defaultState));
  let currentView = "home";
  let quoteIndex = 0;
  let quoteTimer = null;
  let undoFn = null;
  let toastTimer = null;

  function todayStr() {
    const d = new Date();
    const tz = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - tz).toISOString().slice(0, 10);
  }

  function lastNDates(n) {
    const arr = [];
    const base = new Date();
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date(base);
      d.setDate(base.getDate() - i);
      const tz = d.getTimezoneOffset() * 60000;
      arr.push(new Date(d.getTime() - tz).toISOString().slice(0, 10));
    }
    return arr;
  }

  function shortDateLabel(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString(undefined, { weekday: "short" });
  }

  // IndexedDB helpers
  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_STATE)) {
          db.createObjectStore(STORE_STATE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadState() {
    try {
      const db = await openDB();
      return await new Promise((resolve) => {
        const tx = db.transaction(STORE_STATE, "readonly");
        const store = tx.objectStore(STORE_STATE);
        const req = store.get("main");
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch {
      try {
        const raw = localStorage.getItem("chlng_state_backup");
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    }
  }

  async function saveState() {
    try {
      localStorage.setItem("chlng_state_backup", JSON.stringify(state));
      const db = await openDB();
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_STATE, "readwrite");
        tx.objectStore(STORE_STATE).put(state, "main");
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // ignore storage errors
    }
  }

  function showToast(msg, onUndo) {
    const toast = document.getElementById("toast");
    const text = document.getElementById("toastText");
    const undoBtn = document.getElementById("toastUndoBtn");
    text.textContent = msg;
    undoFn = onUndo || null;
    undoBtn.style.display = undoFn ? "inline-block" : "none";
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      undoFn = null;
    }, 3800);
  }

  function computeBMI() {
    const h = parseFloat(state.profile.heightCm);
    const w = parseFloat(state.profile.weightKg);
    if (!h || !w || h <= 0 || w <= 0) return null;
    const hm = h / 100;
    const val = w / (hm * hm);
    let cat = "Normal";
    if (val < 18.5) cat = "Underweight";
    else if (val >= 25 && val < 30) cat = "Overweight";
    else if (val >= 30) cat = "Obese";
    return { val: val.toFixed(1), cat };
  }

  function computeStreak() {
    let streak = 0;
    let best = 0;
    const dates = lastNDates(90);
    let running = 0;
    for (const d of dates) {
      if (state.days[d]?.status === "success") {
        running++;
        if (running > best) best = running;
      } else {
        running = 0;
      }
    }
    for (let i = dates.length - 1; i >= 0; i--) {
      if (state.days[dates[i]]?.status === "success") streak++;
      else if (i === dates.length - 1 && !state.days[dates[i]]) continue;
      else break;
    }
    return { streak, best };
  }

  function getDayCalories(dateStr) {
    const list = state.food[dateStr] || [];
    return list.reduce((sum, item) => sum + (Number(item.cal) || 0), 0);
  }

  function getLastSleepHours() {
    const keys = Object.keys(state.sleep).sort();
    if (!keys.length) return 0;
    return Number(state.sleep[keys[keys.length - 1]].hours) || 0;
  }

  function computeConsistencyScore() {
    const days7 = lastNDates(7);
    let pts = 0;
    let maxPts = 0;
    for (const d of days7) {
      maxPts += 3;
      if (state.days[d]?.status === "success") pts += 1;
      if ((state.water[d] || 0) >= 6) pts += 1;
      if (Number(state.sleep[d]?.hours) >= (Number(state.profile.sleepTarget) || 8) - 1) pts += 1;
    }
    return Math.round((pts / maxPts) * 100);
  }

  // Smooth SVG Area Chart with Glowing Points + Dashed Target Line + Interactive Tooltips
  function renderAreaChart(svgId, tooltipId, values, labels, targetVal, unit, strokeColor, gradId) {
    const svg = document.getElementById(svgId);
    const tooltip = document.getElementById(tooltipId);
    if (!svg) return;

    const W = 380;
    const H = 175;
    const padL = 38;
    const padR = 14;
    const padT = 18;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxData = Math.max(...values, targetVal || 0, unit === "h" ? 9 : 1200);
    const maxY = Math.ceil(maxData * 1.18);
    const minY = 0;

    const xFor = (i) => padL + (values.length > 1 ? (i / (values.length - 1)) * plotW : plotW / 2);
    const yFor = (v) => padT + plotH - ((v - minY) / (maxY - minY || 1)) * plotH;

    const pts = values.map((v, i) => ({ x: xFor(i), y: yFor(v), v, label: labels[i] }));

    // Build smooth cubic bezier path
    let lineD = "";
    if (pts.length) {
      lineD = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const cx = (prev.x + curr.x) / 2;
        lineD += ` C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`;
      }
    }
    const areaD = pts.length
      ? `${lineD} L ${pts[pts.length - 1].x} ${padT + plotH} L ${pts[0].x} ${padT + plotH} Z`
      : "";

    const targetY = targetVal ? yFor(targetVal) : null;
    const yTicks = [0, Math.round(maxY / 2), maxY];

    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = `
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.42" />
          <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0.0" />
        </linearGradient>
        <filter id="glow-${gradId}" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      ${yTicks.map((t) => {
        const ty = yFor(t);
        return `
          <line x1="${padL}" y1="${ty}" x2="${W - padR}" y2="${ty}" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
          <text x="${padL - 6}" y="${ty + 4}" text-anchor="end" font-size="10" fill="#94a3b8">${t}${unit === "h" ? "h" : ""}</text>
        `;
      }).join("")}

      ${targetY !== null ? `
        <line x1="${padL}" y1="${targetY}" x2="${W - padR}" y2="${targetY}" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="4 4" />
        <text x="${W - padR}" y="${targetY - 4}" text-anchor="end" font-size="9.5" fill="#fcd34d">Target ${targetVal}${unit === "h" ? "h" : " cal"}</text>
      ` : ""}

      <path d="${areaD}" fill="url(#${gradId})" />
      <path d="${lineD}" fill="none" stroke="${strokeColor}" stroke-width="2.5" stroke-linecap="round" />

      ${pts.map((p, i) => `
        <text x="${p.x}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#94a3b8">${p.label}</text>
        <circle class="chart-dot" data-idx="${i}" cx="${p.x}" cy="${p.y}" r="4.5" fill="#070b14" stroke="${strokeColor}" stroke-width="2.5" filter="url(#glow-${gradId})" />
        <circle class="chart-hit" data-idx="${i}" cx="${p.x}" cy="${p.y}" r="14" fill="transparent" style="cursor:pointer;" />
      `).join("")}
    `;

    svg.querySelectorAll(".chart-hit").forEach((el) => {
      const showTip = () => {
        const idx = Number(el.dataset.idx);
        const p = pts[idx];
        const diff = targetVal ? p.v - targetVal : 0;
        const diffLabel = targetVal
          ? ` (${diff >= 0 ? "+" : ""}${unit === "h" ? diff.toFixed(1) + "h" : Math.round(diff) + " cal"} vs target)`
          : "";
        tooltip.textContent = `${p.label}: ${unit === "h" ? p.v.toFixed(1) + "h" : Math.round(p.v) + " calories"}${diffLabel}`;
        tooltip.style.left = `${(p.x / W) * 100}%`;
        tooltip.style.top = `${(p.y / H) * 100}%`;
        tooltip.classList.add("show");
      };
      el.addEventListener("mouseenter", showTip);
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        showTip();
      });
    });

    svg.addEventListener("mouseleave", () => tooltip.classList.remove("show"));
  }

  // Quotes Ticker (Home only)
  function updateQuoteTicker() {
    const q = QUOTES[quoteIndex % QUOTES.length];
    const track = document.getElementById("homeQuoteTickerText");
    if (!track) return;
    track.style.animation = "none";
    void track.offsetWidth;
    track.textContent = `${q.cat}: “${q.text}” — ${q.source}`;
    track.style.animation = "tickerScroll 18s linear infinite";
  }

  function startQuoteRotation() {
    updateQuoteTicker();
    clearInterval(quoteTimer);
    quoteTimer = setInterval(() => {
      quoteIndex = (quoteIndex + 1) % QUOTES.length;
      if (currentView === "home") updateQuoteTicker();
    }, 8000);
  }

  function openQuoteModal() {
    const q = QUOTES[quoteIndex % QUOTES.length];
    document.getElementById("modalQuoteCategory").textContent = q.cat;
    document.getElementById("modalQuoteText").textContent = `“${q.text}”`;
    document.getElementById("modalQuoteSource").textContent = `— ${q.source}`;
    document.getElementById("quoteModal").classList.add("open");
  }

  function switchView(view) {
    currentView = view;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${view}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === view);
    });

    // Quote ticker visible ONLY on Home page
    const ticker = document.getElementById("homeQuoteTicker");
    if (ticker) ticker.classList.toggle("hidden", view !== "home");

    renderAll();
  }

  function renderAll() {
    const t = todayStr();
    document.getElementById("todayDateLabel").textContent = new Date().toLocaleDateString(undefined, {
      weekday: "short", month: "short", day: "numeric"
    });

    const { streak, best } = computeStreak();
    const bmi = computeBMI();
    const waterToday = state.water[t] || 0;
    const calToday = getDayCalories(t);
    const calTarget = Number(state.profile.targetCal) || 2000;
    const sleepTarget = Number(state.profile.sleepTarget) || 8;
    const lastSleep = getLastSleepHours();

    // Hero
    document.getElementById("challengeTitleLabel").textContent = state.challenge.name || "Active Challenge";
    document.getElementById("heroStreakChip").textContent = `🔥 ${streak}d Streak`;
    document.getElementById("heroBmiChip").textContent = bmi ? `BMI ${bmi.val}` : "BMI —";
    document.getElementById("heroWaterChip").textContent = `💧 ${waterToday} glasses`;
    document.getElementById("dailyFocusInput").value = state.focus || "";

    // Today's habit completion ring (Day check-in + Water >= 6 + Sleep logged + Calories logged)
    let done = 0;
    if (state.days[t]?.status === "success") done++;
    if (waterToday >= 6) done++;
    if (state.sleep[t]?.hours > 0) done++;
    if (calToday > 0) done++;
    const pct = Math.round((done / 4) * 100);
    const circ = 207.35;
    document.getElementById("heroRingCircle").style.strokeDashoffset = circ - (pct / 100) * circ;
    document.getElementById("heroRingPct").textContent = `${pct}%`;

    // Momentum & Consistency
    const days7 = lastNDates(7);
    const success7 = days7.filter((d) => state.days[d]?.status === "success").length;
    const momentum = Math.round((success7 / 7) * 100);
    const score = computeConsistencyScore();
    document.getElementById("momentumVal").textContent = `${momentum}%`;
    document.getElementById("homeCalVal").textContent = `${Math.round(calToday)}`;
    document.getElementById("homeSleepVal").textContent = `${lastSleep ? lastSleep.toFixed(1) : 0}h`;
    document.getElementById("consistencyBadge").textContent = `Consistency: ${score}%`;

    const hintEl = document.getElementById("streakHintLine");
    if (best > 0 && streak === best - 1) {
      hintEl.textContent = `✨ 1 more successful day to tie your best streak (${best}d)!`;
    } else if (streak > 0 && streak === best) {
      hintEl.textContent = `🏆 You're on your all-time best streak (${best}d)!`;
    } else {
      hintEl.textContent = best > 0 ? `All-time best streak: ${best} day${best === 1 ? "" : "s"}.` : "Mark today as Success to start your streak.";
    }

    // BMI Card
    document.getElementById("homeBmiVal").textContent = bmi ? bmi.val : "—";
    document.getElementById("homeBmiCategory").textContent = bmi ? bmi.cat : "Add height & weight";
    document.getElementById("homeTargetCalVal").textContent = `${calTarget}`;

    // Charts
    const labels = days7.map(shortDateLabel);
    const calVals = days7.map(getDayCalories);
    const sleepVals = days7.map((d) => Number(state.sleep[d]?.hours) || 0);
    renderAreaChart("calTrendSvg", "calChartTooltip", calVals, labels, calTarget, "cal", "#38bdf8", "calGrad");
    renderAreaChart("sleepTrendSvg", "sleepChartTooltip", sleepVals, labels, sleepTarget, "h", "#a78bfa", "sleepGrad");

    // Milestones
    const msList = document.getElementById("milestoneList");
    const unlocked = MILESTONES.filter((m) => best >= m.days).length;
    document.getElementById("milestoneCountLabel").textContent = `${unlocked}/${MILESTONES.length} unlocked`;
    msList.innerHTML = MILESTONES.map((m) => {
      const ok = best >= m.days;
      return `
        <div class="row-item">
          <div>
            <div style="font-weight:700; font-size:13px;">${ok ? "🏆" : "🔒"} ${m.title}</div>
            <div class="card-sub">${m.desc}</div>
          </div>
          <span class="badge ${ok ? "badge-gold" : "badge-muted"}">${m.days}d</span>
        </div>
      `;
    }).join("");

    // Days view
    const picker = document.getElementById("dayPicker");
    if (!picker.value) picker.value = t;
    const selDate = picker.value;
    const selDay = state.days[selDate];
    document.getElementById("btnMarkSuccess").classList.toggle("selected", selDay?.status === "success");
    document.getElementById("btnMarkFailed").classList.toggle("selected", selDay?.status === "failed");
    const badge = document.getElementById("selectedDayStatusBadge");
    if (selDay?.status === "success") {
      badge.className = "badge badge-good";
      badge.textContent = "Success";
    } else if (selDay?.status === "failed") {
      badge.className = "badge badge-bad";
      badge.textContent = "Failed";
    } else {
      badge.className = "badge badge-muted";
      badge.textContent = "Unlogged";
    }
    document.getElementById("dayNoteInput").value = selDay?.note || "";

    // Find best day of recent 7 days
    let bestDayKey = null;
    let bestDayScore = -1;
    for (const d of days7) {
      const sc = (state.days[d]?.status === "success" ? 2 : 0) + ((state.water[d] || 0) >= 6 ? 1 : 0) + (Number(state.sleep[d]?.hours) > 0 ? 1 : 0);
      if (sc > bestDayScore && sc > 0) {
        bestDayScore = sc;
        bestDayKey = d;
      }
    }

    const hist = document.getElementById("dayHistoryList");
    const histKeys = Object.keys(state.days).sort().reverse().slice(0, 14);
    hist.innerHTML = histKeys.length
      ? histKeys.map((k) => {
          const item = state.days[k];
          const isBest = k === bestDayKey;
          return `
            <div class="row-item ${isBest ? "best-day" : ""}">
              <div>
                <div style="font-weight:700; font-size:13px;">${k} ${isBest ? "⭐ Best Day" : ""}</div>
                <div class="card-sub">${item.note || "No note"}</div>
              </div>
              <span class="badge ${item.status === "success" ? "badge-good" : "badge-bad"}">${item.status === "success" ? "Success" : "Failed"}</span>
            </div>
          `;
        }).join("")
      : `<div class="card-sub">No days logged yet.</div>`;

    // Sleep view
    const sleepDate = document.getElementById("sleepDateInput");
    if (!sleepDate.value) sleepDate.value = t;
    document.getElementById("sleepTargetLabel").textContent = `Target: ${sleepTarget}h`;
    const sleepKeys = Object.keys(state.sleep).sort().reverse().slice(0, 10);
    document.getElementById("sleepHistoryList").innerHTML = sleepKeys.length
      ? sleepKeys.map((k) => {
          const s = state.sleep[k];
          return `
            <div class="row-item">
              <div>
                <div style="font-weight:700; font-size:13px;">${k}</div>
                <div class="card-sub">Quality: ${s.quality || "Good"}</div>
              </div>
              <span class="badge badge-muted">${Number(s.hours).toFixed(1)}h</span>
            </div>
          `;
        }).join("")
      : `<div class="card-sub">No sleep entries yet.</div>`;

    // Food view
    document.getElementById("foodTotalBadge").textContent = `${Math.round(calToday)} calories`;
    document.getElementById("foodProgressBar").style.width = `${Math.min(100, (calToday / calTarget) * 100)}%`;
    document.getElementById("waterCountLabel").textContent = `${waterToday} glass${waterToday === 1 ? "" : "es"}`;
    const foods = state.food[t] || [];
    document.getElementById("foodList").innerHTML = foods.length
      ? foods.map((f) => `
          <div class="row-item">
            <div>
              <div style="font-weight:600; font-size:13px;">${f.name}</div>
              <div class="card-sub">${f.cal} calories</div>
            </div>
            <button type="button" class="btn btn-sm btn-danger" data-del-food="${f.id}">✕</button>
          </div>
        `).join("")
      : `<div class="card-sub">No meals logged today.</div>`;

    document.querySelectorAll("[data-del-food]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delFood;
        const prev = [...(state.food[t] || [])];
        state.food[t] = prev.filter((x) => x.id !== id);
        saveState();
        renderAll();
        showToast("Meal removed", () => {
          state.food[t] = prev;
          saveState();
          renderAll();
        });
      });
    });

    // Profile view
    document.getElementById("challengeNameInput").value = state.challenge.name || "";
    document.getElementById("challengeGoalDaysInput").value = state.challenge.goalDays || 30;
    document.getElementById("profileHeightInput").value = state.profile.heightCm || "";
    document.getElementById("profileAgeInput").value = state.profile.age || "";
    document.getElementById("profileWeightInput").value = state.profile.weightKg || "";
    document.getElementById("profileTargetCalInput").value = state.profile.targetCal || 2000;
    document.getElementById("profileSleepTargetInput").value = state.profile.sleepTarget || 8;
    document.getElementById("profileBmiBadge").textContent = bmi ? `BMI ${bmi.val} (${bmi.cat})` : "BMI —";
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Quotes
    document.getElementById("homeQuoteTicker").addEventListener("click", openQuoteModal);
    document.getElementById("closeQuoteModalBtn").addEventListener("click", () => {
      document.getElementById("quoteModal").classList.remove("open");
    });
    document.getElementById("quoteModal").addEventListener("click", (e) => {
      if (e.target.id === "quoteModal") e.target.classList.remove("open");
    });
    document.getElementById("nextQuoteBtn").addEventListener("click", () => {
      quoteIndex = (quoteIndex + 1) % QUOTES.length;
      updateQuoteTicker();
      openQuoteModal();
    });
    document.getElementById("prevQuoteBtn").addEventListener("click", () => {
      quoteIndex = (quoteIndex - 1 + QUOTES.length) % QUOTES.length;
      updateQuoteTicker();
      openQuoteModal();
    });

    // Focus
    document.getElementById("saveFocusBtn").addEventListener("click", () => {
      state.focus = document.getElementById("dailyFocusInput").value.trim();
      saveState();
      showToast("Focus saved");
    });

    // BMI shortcut
    document.getElementById("bmiShortcutBtn").addEventListener("click", () => {
      switchView("profile");
      setTimeout(() => {
        document.getElementById("bodyGoalsCard").scrollIntoView({ behavior: "smooth" });
      }, 100);
    });

    // Quick-log strip with Undo
    document.getElementById("quickWaterBtn").addEventListener("click", () => {
      const t = todayStr();
      const prev = state.water[t] || 0;
      state.water[t] = prev + 1;
      saveState();
      renderAll();
      showToast("+1 glass of water", () => {
        state.water[t] = prev;
        saveState();
        renderAll();
      });
    });

    document.getElementById("quickSnackBtn").addEventListener("click", () => {
      const t = todayStr();
      const prev = [...(state.food[t] || [])];
      state.food[t] = [...prev, { id: String(Date.now()), name: "Quick snack", cal: 100 }];
      saveState();
      renderAll();
      showToast("+100 calories added", () => {
        state.food[t] = prev;
        saveState();
        renderAll();
      });
    });

    document.getElementById("quickSleepBtn").addEventListener("click", () => {
      const t = todayStr();
      const prev = state.sleep[t] ? { ...state.sleep[t] } : null;
      const curHours = prev ? Number(prev.hours) || 0 : 0;
      state.sleep[t] = { hours: Math.min(24, curHours + 0.5), quality: prev?.quality || "Good" };
      saveState();
      renderAll();
      showToast("+0.5h sleep logged", () => {
        if (prev) state.sleep[t] = prev;
        else delete state.sleep[t];
        saveState();
        renderAll();
      });
    });

    // Toast Undo
    document.getElementById("toastUndoBtn").addEventListener("click", () => {
      if (undoFn) {
        undoFn();
        undoFn = null;
        document.getElementById("toast").classList.remove("show");
      }
    });

    // Days view
    document.getElementById("dayPicker").addEventListener("change", renderAll);
    const setDayStatus = (status) => {
      const d = document.getElementById("dayPicker").value || todayStr();
      const prev = state.days[d] ? { ...state.days[d] } : null;
      state.days[d] = { status, note: document.getElementById("dayNoteInput").value.trim() };
      saveState();
      renderAll();
      showToast(`Marked ${status}`, () => {
        if (prev) state.days[d] = prev;
        else delete state.days[d];
        saveState();
        renderAll();
      });
    };
    document.getElementById("btnMarkSuccess").addEventListener("click", () => setDayStatus("success"));
    document.getElementById("btnMarkFailed").addEventListener("click", () => setDayStatus("failed"));
    document.getElementById("saveDayNoteBtn").addEventListener("click", () => {
      const d = document.getElementById("dayPicker").value || todayStr();
      const existing = state.days[d] || { status: "success", note: "" };
      existing.note = document.getElementById("dayNoteInput").value.trim();
      state.days[d] = existing;
      saveState();
      renderAll();
      showToast("Note saved");
    });

    // Sleep view
    document.getElementById("saveSleepBtn").addEventListener("click", () => {
      const d = document.getElementById("sleepDateInput").value || todayStr();
      const hours = parseFloat(document.getElementById("sleepHoursInput").value);
      if (isNaN(hours) || hours < 0 || hours > 24) {
        showToast("Enter valid hours (0–24)");
        return;
      }
      state.sleep[d] = { hours, quality: document.getElementById("sleepQualityInput").value };
      saveState();
      renderAll();
      showToast("Sleep entry saved");
    });

    // Food view
    document.getElementById("addFoodBtn").addEventListener("click", () => {
      const name = document.getElementById("foodNameInput").value.trim() || "Meal";
      const cal = parseFloat(document.getElementById("foodCalInput").value);
      if (isNaN(cal) || cal < 0) {
        showToast("Enter valid calories");
        return;
      }
      const t = todayStr();
      state.food[t] = state.food[t] || [];
      state.food[t].push({ id: String(Date.now()), name, cal });
      document.getElementById("foodNameInput").value = "";
      document.getElementById("foodCalInput").value = "";
      saveState();
      renderAll();
      showToast("Meal added");
    });

    document.getElementById("waterPlusBtn").addEventListener("click", () => {
      const t = todayStr();
      state.water[t] = (state.water[t] || 0) + 1;
      saveState();
      renderAll();
    });

    document.getElementById("waterMinusBtn").addEventListener("click", () => {
      const t = todayStr();
      state.water[t] = Math.max(0, (state.water[t] || 0) - 1);
      saveState();
      renderAll();
    });

    // Profile view
    document.getElementById("saveChallengeBtn").addEventListener("click", () => {
      state.challenge = {
        name: document.getElementById("challengeNameInput").value.trim() || "Active Challenge",
        goalDays: Math.max(1, parseInt(document.getElementById("challengeGoalDaysInput").value, 10) || 30)
      };
      saveState();
      renderAll();
      showToast("Challenge updated");
    });

    document.getElementById("saveProfileBtn").addEventListener("click", () => {
      state.profile = {
        heightCm: document.getElementById("profileHeightInput").value.trim(),
        age: document.getElementById("profileAgeInput").value.trim(),
        weightKg: document.getElementById("profileWeightInput").value.trim(),
        targetCal: parseFloat(document.getElementById("profileTargetCalInput").value) || 2000,
        sleepTarget: parseFloat(document.getElementById("profileSleepTargetInput").value) || 8
      };
      saveState();
      renderAll();
      showToast("Body & goals saved");
    });

    document.getElementById("exportDataBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `chlng-backup-${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Backup downloaded");
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
      if (!confirm("Reset all Chlng data? This cannot be undone.")) return;
      state = JSON.parse(JSON.stringify(defaultState));
      saveState();
      renderAll();
      showToast("All data reset");
    });

    // Hide chart tooltips when tapping outside
    document.addEventListener("click", () => {
      document.querySelectorAll(".chart-tooltip").forEach((t) => t.classList.remove("show"));
    });
  }

  async function init() {
    const saved = await loadState();
    if (saved) {
      state = Object.assign({}, defaultState, saved, {
        challenge: Object.assign({}, defaultState.challenge, saved.challenge || {}),
        profile: Object.assign({}, defaultState.profile, saved.profile || {})
      });
    }
    bindEvents();
    startQuoteRotation();
    renderAll();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  init();
})();
