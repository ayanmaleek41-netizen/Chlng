(() => {
  "use strict";

  const DB_NAME = "chlng";
  const DB_VERSION = 3;
  const STORE_STATE = "state";

  const QUOTES = [
    { cat: "Quran", text: "For indeed, with hardship will be ease. Indeed, with hardship will be ease.", source: "Surah Ash-Sharh (94:5–6)" },
    { cat: "Quran", text: "Allah does not burden a soul beyond that it can bear.", source: "Surah Al-Baqarah (2:286)" },
    { cat: "Quran", text: "And He is with you wherever you are.", source: "Surah Al-Hadid (57:4)" },
    { cat: "Quran", text: "Indeed, Allah is with the patient.", source: "Surah Al-Baqarah (2:153)" },
    { cat: "Quran", text: "And whoever puts his trust in Allah — then He will suffice him.", source: "Surah At-Talaq (65:3)" },
    { cat: "Quran", text: "If you are grateful, I will surely increase you in favor.", source: "Surah Ibrahim (14:7)" },
    { cat: "Quran", text: "Indeed, in the remembrance of Allah do hearts find rest.", source: "Surah Ar-Ra'd (13:28)" },
    { cat: "Quran", text: "Do not lose hope, nor be sad.", source: "Surah Ali 'Imran (3:139)" },
    { cat: "Quran", text: "And say: My Lord, increase me in knowledge.", source: "Surah Ta-Ha (20:114)" },
    { cat: "Quran", text: "Call upon Me; I will respond to you.", source: "Surah Ghafir (40:60)" },
    { cat: "Hadith", text: "The most beloved deeds to Allah are those that are most consistent, even if they are small.", source: "Sahih al-Bukhari & Muslim" },
    { cat: "Hadith", text: "The strong person is not the one who can wrestle someone else down; the strong person is the one who controls himself when angry.", source: "Sahih al-Bukhari" },
    { cat: "Hadith", text: "Actions are judged by intentions, and every person will have what they intended.", source: "Sahih al-Bukhari" },
    { cat: "Hadith", text: "Your body has a right over you.", source: "Sahih al-Bukhari" },
    { cat: "Psychology", text: "You do not rise to the level of your goals. You fall to the level of your systems.", source: "James Clear" },
    { cat: "Psychology", text: "Between stimulus and response there is a space. In that space is our power to choose our response.", source: "Viktor E. Frankl" },
    { cat: "Psychology", text: "Never miss twice. One slip is an accident; two is the start of a new habit.", source: "James Clear" },
    { cat: "Emotional", text: "Rest when you're weary. Refresh and renew yourself.", source: "Ralph Marston" },
    { cat: "Emotional", text: "Peace begins the moment you stop fighting the past and start building today.", source: "Mindfulness" },
    { cat: "Emotional", text: "Gratitude turns what we have into enough.", source: "Aesop" }
  ];

  const MILESTONES = [
    { days: 1, title: "First Step", desc: "1 successful day" },
    { days: 3, title: "Spark", desc: "3-day streak" },
    { days: 7, title: "One Week", desc: "7-day streak" },
    { days: 14, title: "Two Weeks", desc: "14-day streak" },
    { days: 21, title: "Habit Builder", desc: "21-day streak" },
    { days: 30, title: "Champion", desc: "30-day streak" }
  ];

  const defaultState = {
    challenge: { name: "My challenge", startDate: "", goalDays: 30 },
    profile: { feet: "", inches: "", age: "", weightKg: "", sex: "male", targetCal: 2000, sleepTarget: 8 },
    focus: "",
    days: {},
    sleep: {},
    food: {},
    water: {}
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
    const out = [];
    const base = new Date();
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date(base);
      d.setDate(base.getDate() - i);
      const tz = d.getTimezoneOffset() * 60000;
      out.push(new Date(d.getTime() - tz).toISOString().slice(0, 10));
    }
    return out;
  }

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_STATE)) db.createObjectStore(STORE_STATE);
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
        const req = tx.objectStore(STORE_STATE).get("main");
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch {
      try {
        return JSON.parse(localStorage.getItem("chlng_state_backup") || "null");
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
    } catch {}
  }

  function showToast(msg, onUndo) {
    const toast = document.getElementById("toast");
    const undoBtn = document.getElementById("toastUndoBtn");
    document.getElementById("toastText").textContent = msg;
    undoFn = onUndo || null;
    undoBtn.style.display = undoFn ? "inline-block" : "none";
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      undoFn = null;
    }, 3600);
  }

  // Height in feet & inches -> cm -> BMI + automatic daily target calories
  function computeBodyMetrics(p = state.profile) {
    const ft = parseFloat(p.feet) || 0;
    const inch = parseFloat(p.inches) || 0;
    const totalInches = ft * 12 + inch;
    const heightCm = totalInches > 0 ? totalInches * 2.54 : 0;
    const weightKg = parseFloat(p.weightKg) || 0;
    const age = parseFloat(p.age) || 25;

    if (!heightCm || !weightKg) {
      return { bmi: null, cat: "Set height & wt", targetCal: Number(p.targetCal) || 2000 };
    }

    const hm = heightCm / 100;
    const bmiVal = weightKg / (hm * hm);
    let cat = "Normal";
    if (bmiVal < 18.5) cat = "Underweight";
    else if (bmiVal >= 25 && bmiVal < 30) cat = "Overweight";
    else if (bmiVal >= 30) cat = "Obese";

    // Mifflin-St Jeor BMR * 1.45 light activity + BMI goal adjustment
    const sexOffset = p.sex === "female" ? -161 : 5;
    let targetCal = Math.round((10 * weightKg + 6.25 * heightCm - 5 * age + sexOffset) * 1.45);
    if (bmiVal < 18.5) targetCal += 300;
    else if (bmiVal >= 25) targetCal -= 300;
    targetCal = Math.max(1200, Math.min(4500, Math.round(targetCal / 50) * 50));

    return { bmi: bmiVal.toFixed(1), cat, targetCal };
  }

  function calcSleepHoursFromTimes(bed, wake) {
    if (!bed || !wake) return 0;
    const [bh, bm] = bed.split(":").map(Number);
    const [wh, wm] = wake.split(":").map(Number);
    if ([bh, bm, wh, wm].some(Number.isNaN)) return 0;
    let startMin = bh * 60 + bm;
    let endMin = wh * 60 + wm;
    if (endMin <= startMin) endMin += 24 * 60;
    return Math.round(((endMin - startMin) / 60) * 100) / 100;
  }

  function updateSleepPreview() {
    const bed = document.getElementById("sleepBedInput").value;
    const wake = document.getElementById("sleepWakeInput").value;
    const hrs = calcSleepHoursFromTimes(bed, wake);
    const wholeH = Math.floor(hrs);
    const mins = Math.round((hrs - wholeH) * 60);
    document.getElementById("sleepCalcDisplay").textContent = `${wholeH}h ${mins}m`;

    const wakeHour = wake ? Number(wake.split(":")[0]) : 7;
    const isDay = wakeHour >= 6 && wakeHour < 18;
    const sky = document.getElementById("sleepSkyAnim");
    sky.classList.toggle("day", isDay);
    sky.classList.toggle("night", !isDay);
    document.getElementById("sleepSkyMode").textContent = isDay ? "DAYLIGHT WAKE" : "NIGHT CYCLE";
  }

  function computeStreak() {
    const keys = Object.keys(state.days).sort();
    let best = 0;
    let run = 0;
    let prevDate = null;
    for (const k of keys) {
      if (state.days[k]?.status === "success") {
        if (prevDate) {
          const diff = (new Date(k + "T00:00:00") - new Date(prevDate + "T00:00:00")) / 86400000;
          run = diff === 1 ? run + 1 : 1;
        } else {
          run = 1;
        }
        prevDate = k;
        if (run > best) best = run;
      } else {
        run = 0;
        prevDate = null;
      }
    }

    let streak = 0;
    const dates = lastNDates(90);
    for (let i = dates.length - 1; i >= 0; i--) {
      if (state.days[dates[i]]?.status === "success") streak++;
      else if (i === dates.length - 1 && !state.days[dates[i]]) continue;
      else break;
    }

    const totalSuccess = Object.values(state.days).filter((d) => d.status === "success").length;
    const start = state.challenge.startDate ? new Date(state.challenge.startDate + "T00:00:00") : null;
    const elapsed = start
      ? Math.max(1, Math.floor((new Date(todayStr() + "T00:00:00") - start) / 86400000) + 1)
      : Math.max(keys.length, totalSuccess);

    return { streak, best, totalSuccess, elapsed };
  }

  function getDayCalories(d) {
    return (state.food[d] || []).reduce((s, item) => s + (Number(item.cal) || 0), 0);
  }

  function renderConcentricRings(calPct, sleepPct, waterPct) {
    const svg = document.getElementById("concentricRings");
    if (!svg) return;
    const rings = [
      { r: 46, pct: calPct, color: "#e07a9f" },
      { r: 34, pct: sleepPct, color: "#8b8cf6" },
      { r: 22, pct: waterPct, color: "#5ba4e5" }
    ];
    svg.innerHTML = rings.map((ring) => {
      const c = 2 * Math.PI * ring.r;
      const offset = c - Math.min(1, Math.max(0, ring.pct)) * c;
      return `
        <circle cx="60" cy="60" r="${ring.r}" fill="none" stroke="rgba(15,23,42,0.09)" stroke-width="8" />
        <circle cx="60" cy="60" r="${ring.r}" fill="none" stroke="${ring.color}" stroke-width="8"
          stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
          transform="rotate(-90 60 60)" />
      `;
    }).join("");
  }

  function renderSamsungBars(containerId, dates, values, target, cls, suffix) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const maxV = Math.max(...values, target || 1, 1);
    el.innerHTML = dates.map((d, i) => {
      const v = values[i];
      const hPct = Math.min(100, Math.max(8, (v / maxV) * 100));
      const dayLbl = new Date(d + "T00:00:00").toLocaleDateString(undefined, { weekday: "short" });
      return `
        <div class="samsung-col" title="${d}: ${v}${suffix}">
          <div class="samsung-val">${v > 0 ? (suffix === "h" ? v.toFixed(1) + "h" : Math.round(v)) : "—"}</div>
          <div class="samsung-track">
            <div class="samsung-fill ${cls}" style="height:${hPct}%;"></div>
          </div>
          <div class="samsung-lbl">${dayLbl}</div>
        </div>
      `;
    }).join("");
  }

  function updateQuoteTicker() {
    const q = QUOTES[quoteIndex % QUOTES.length];
    const track = document.getElementById("homeQuoteTickerText");
    if (!track) return;
    track.style.animation = "none";
    void track.offsetWidth;
    track.textContent = `${q.cat}: “${q.text}” — ${q.source}`;
    track.style.animation = "tickerScroll 19s linear infinite";
  }

  function startQuoteRotation() {
    updateQuoteTicker();
    clearInterval(quoteTimer);
    quoteTimer = setInterval(() => {
      quoteIndex = (quoteIndex + 1) % QUOTES.length;
      if (currentView === "home") updateQuoteTicker();
    }, 8500);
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
    document.getElementById(`view-${view}`)?.classList.add("active");
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    document.getElementById("homeQuoteTicker")?.classList.toggle("hidden", view !== "home");
    renderAll();
  }

  function renderAll() {
    const t = todayStr();
    document.getElementById("todayDateLabel").textContent = new Date().toLocaleDateString(undefined, {
      weekday: "short", month: "short", day: "numeric"
    });

    const body = computeBodyMetrics();
    const targetCal = body.targetCal;
    const sleepTarget = Number(state.profile.sleepTarget) || 8;
    const { streak, best, totalSuccess, elapsed } = computeStreak();

    const dates7 = lastNDates(7);
    const success7 = dates7.filter((d) => state.days[d]?.status === "success").length;
    const consistency = Math.round((success7 / 7) * 100);

    const calToday = getDayCalories(t);
    const sleepKeys = Object.keys(state.sleep).sort();
    const lastSleep = sleepKeys.length ? Number(state.sleep[sleepKeys[sleepKeys.length - 1]].hours) || 0 : 0;
    const waterToday = state.water[t] || 0;

    // Home Hero & Overview
    document.getElementById("homeChallengeName").textContent = state.challenge.name || "My challenge";
    document.getElementById("homeStreakBig").textContent = `${streak} days`;
    document.getElementById("homeStreakMeta").textContent = `streak · best ${best} · consistency ${consistency}%`;
    document.getElementById("heroBmiChip").textContent = body.bmi ? `BMI ${body.bmi} (${body.cat})` : "BMI —";
    document.getElementById("heroTargetCalChip").textContent = `Target ${targetCal} calories`;
    document.getElementById("heroWaterChip").textContent = `💧 ${waterToday} glasses`;

    let done = 0;
    if (state.days[t]?.status === "success") done++;
    if (waterToday >= 6) done++;
    if (lastSleep >= 6) done++;
    if (calToday > 0) done++;
    const pct = Math.round((done / 4) * 100);
    document.getElementById("heroRingCircle").style.strokeDashoffset = 207.35 - (pct / 100) * 207.35;
    document.getElementById("heroRingPct").textContent = `${pct}%`;

    renderConcentricRings(calToday / targetCal, lastSleep / sleepTarget, waterToday / 8);
    document.getElementById("homeCalVal").textContent = `${Math.round(calToday)}`;
    document.getElementById("homeSleepVal").textContent = `${lastSleep ? lastSleep.toFixed(1) : 0}h`;
    document.getElementById("homeBmiVal").textContent = body.bmi || "—";
    document.getElementById("homeBmiCat").textContent = body.cat;
    document.getElementById("homeConsistencyVal").textContent = `${consistency}%`;
    document.getElementById("dailyFocusInput").value = state.focus || "";

    document.getElementById("calTargetSub").textContent = `Target: ${targetCal} calories`;
    document.getElementById("sleepTargetSub").textContent = `Target: ${sleepTarget}h`;
    renderSamsungBars("calSamsungChart", dates7, dates7.map(getDayCalories), targetCal, "cal", " calories");
    renderSamsungBars("sleepSamsungChart", dates7, dates7.map((d) => Number(state.sleep[d]?.hours) || 0), sleepTarget, "sleep", "h");

    // Days view
    const picker = document.getElementById("dayPicker");
    if (!picker.value) picker.value = t;
    const selDate = picker.value;
    document.getElementById("daysChallengeName").textContent = state.challenge.name || "My challenge";
    document.getElementById("daysElapsedBig").textContent = `${elapsed} days`;
    document.getElementById("daysStatsMeta").textContent = `elapsed · confirmed ${totalSuccess} · longest ${best} · total ${totalSuccess}`;
    document.getElementById("howWasLabel").textContent = `How was ${selDate}?`;

    const selStatus = state.days[selDate]?.status;
    document.getElementById("btnMarkSuccess").classList.toggle("selected", selStatus === "success");
    document.getElementById("btnMarkFailed").classList.toggle("selected", selStatus === "failed");
    document.getElementById("dayNoteInput").value = state.days[selDate]?.note || "";

    // 7-day strip
    const base = new Date(selDate + "T00:00:00");
    const stripDays = [];
    for (let i = -3; i <= 3; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const tz = d.getTimezoneOffset() * 60000;
      stripDays.push(new Date(d.getTime() - tz).toISOString().slice(0, 10));
    }
    document.getElementById("daysWeekStrip").innerHTML = stripDays.map((d) => {
      const dt = new Date(d + "T00:00:00");
      const st = state.days[d]?.status;
      const mark = st === "success" ? `<span class="mark-ok">✓</span>` : st === "failed" ? `<span class="mark-bad">✕</span>` : `·`;
      return `
        <div class="day-pill ${d === selDate ? "active" : ""}" data-pick-day="${d}">
          <div class="day-pill-name">${dt.toLocaleDateString(undefined, { weekday: "short" })}</div>
          <div class="day-pill-num">${dt.getDate()}</div>
          <div class="day-pill-mark">${mark}</div>
        </div>
      `;
    }).join("");
    document.querySelectorAll("[data-pick-day]").forEach((el) => {
      el.addEventListener("click", () => {
        document.getElementById("dayPicker").value = el.dataset.pickDay;
        renderAll();
      });
    });

    // Milestones on Days tab
    const unlocked = MILESTONES.filter((m) => best >= m.days).length;
    document.getElementById("milestoneCountLabel").textContent = `${unlocked}/${MILESTONES.length} unlocked`;
    document.getElementById("milestoneList").innerHTML = MILESTONES.map((m) => {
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

    // Recent History + Best Day gold highlight
    let bestDayKey = null;
    let bestScore = -1;
    for (const d of dates7) {
      const sc = (state.days[d]?.status === "success" ? 2 : 0) + (Number(state.sleep[d]?.hours) > 0 ? 1 : 0);
      if (sc > bestScore && sc > 0) { bestScore = sc; bestDayKey = d; }
    }
    const histKeys = Object.keys(state.days).sort().reverse().slice(0, 12);
    document.getElementById("dayHistoryList").innerHTML = histKeys.length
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

    // Sleep tab
    const sleepDate = document.getElementById("sleepDateInput");
    if (!sleepDate.value) sleepDate.value = t;
    document.getElementById("sleepTargetLabel").textContent = `Target: ${sleepTarget}h`;
    document.getElementById("sleepHistoryList").innerHTML = sleepKeys.length
      ? sleepKeys.slice().reverse().slice(0, 10).map((k) => {
          const s = state.sleep[k];
          return `
            <div class="row-item">
              <div>
                <div style="font-weight:700; font-size:13px;">${k}</div>
                <div class="card-sub">${s.bed || ""} → ${s.wake || ""} · ${s.quality || "Good"}</div>
              </div>
              <span class="badge badge-muted">${Number(s.hours).toFixed(1)}h</span>
            </div>
          `;
        }).join("")
      : `<div class="card-sub">No sleep entries yet.</div>`;

    // Food tab
    document.getElementById("foodTotalBadge").textContent = `${Math.round(calToday)} calories`;
    document.getElementById("foodProgressBar").style.width = `${Math.min(100, (calToday / targetCal) * 100)}%`;
    document.getElementById("waterCountLabel").textContent = `${waterToday} glass${waterToday === 1 ? "" : "es"}`;
    const foods = state.food[t] || [];
    document.getElementById("foodList").innerHTML = foods.length
      ? foods.map((f) => `
          <div class="row-item">
            <div>
              <div style="font-weight:700; font-size:13px;">${f.name}</div>
              <div class="card-sub">${f.cal} calories</div>
            </div>
            <button type="button" class="btn btn-sm btn-danger" data-del-food="${f.id}">✕</button>
          </div>
        `).join("")
      : `<div class="card-sub">No meals logged today.</div>`;
    document.querySelectorAll("[data-del-food]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prev = [...(state.food[t] || [])];
        state.food[t] = prev.filter((x) => x.id !== btn.dataset.delFood);
        saveState();
        renderAll();
        showToast("Meal removed", () => { state.food[t] = prev; saveState(); renderAll(); });
      });
    });

    // Profile tab
    document.getElementById("challengeNameInput").value = state.challenge.name || "";
    document.getElementById("challengeStartInput").value = state.challenge.startDate || t;
    document.getElementById("challengeGoalDaysInput").value = state.challenge.goalDays || 30;
    document.getElementById("profileFeetInput").value = state.profile.feet || "";
    document.getElementById("profileInchesInput").value = state.profile.inches || "";
    document.getElementById("profileAgeInput").value = state.profile.age || "";
    document.getElementById("profileWeightInput").value = state.profile.weightKg || "";
    document.getElementById("profileSexInput").value = state.profile.sex || "male";
    document.getElementById("profileBmiBadge").textContent = body.bmi ? `BMI ${body.bmi} (${body.cat})` : "BMI —";
    document.getElementById("profileAutoCalPreview").textContent = `${targetCal} calories`;
    document.getElementById("profileBmiStatusText").textContent = body.bmi
      ? `Status: ${body.cat} · Auto-calculated daily target`
      : "Enter height (ft/in), weight, and age";
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => btn.addEventListener("click", () => switchView(btn.dataset.view)));

    document.getElementById("homeQuoteTicker").addEventListener("click", openQuoteModal);
    document.getElementById("closeQuoteModalBtn").addEventListener("click", () => document.getElementById("quoteModal").classList.remove("open"));
    document.getElementById("quoteModal").addEventListener("click", (e) => { if (e.target.id === "quoteModal") e.target.classList.remove("open"); });
    document.getElementById("nextQuoteBtn").addEventListener("click", () => { quoteIndex = (quoteIndex + 1) % QUOTES.length; updateQuoteTicker(); openQuoteModal(); });
    document.getElementById("prevQuoteBtn").addEventListener("click", () => { quoteIndex = (quoteIndex - 1 + QUOTES.length) % QUOTES.length; updateQuoteTicker(); openQuoteModal(); });

    document.getElementById("saveFocusBtn").addEventListener("click", () => {
      state.focus = document.getElementById("dailyFocusInput").value.trim();
      saveState();
      showToast("Focus saved");
    });

    document.getElementById("dayPicker").addEventListener("change", renderAll);
    const setStatus = (status) => {
      const d = document.getElementById("dayPicker").value || todayStr();
      const prev = state.days[d] ? { ...state.days[d] } : null;
      state.days[d] = { status, note: document.getElementById("dayNoteInput").value.trim() };
      saveState();
      renderAll();
      showToast(`Marked ${status}`, () => {
        if (prev) state.days[d] = prev; else delete state.days[d];
        saveState(); renderAll();
      });
    };
    document.getElementById("btnMarkSuccess").addEventListener("click", () => setStatus("success"));
    document.getElementById("btnMarkFailed").addEventListener("click", () => setStatus("failed"));
    document.getElementById("saveDayNoteBtn").addEventListener("click", () => {
      const d = document.getElementById("dayPicker").value || todayStr();
      const cur = state.days[d] || { status: "success", note: "" };
      cur.note = document.getElementById("dayNoteInput").value.trim();
      state.days[d] = cur;
      saveState(); renderAll(); showToast("Note saved");
    });

    document.getElementById("sleepBedInput").addEventListener("change", updateSleepPreview);
    document.getElementById("sleepWakeInput").addEventListener("change", updateSleepPreview);
    document.getElementById("saveSleepBtn").addEventListener("click", () => {
      const d = document.getElementById("sleepDateInput").value || todayStr();
      const bed = document.getElementById("sleepBedInput").value;
      const wake = document.getElementById("sleepWakeInput").value;
      const hours = calcSleepHoursFromTimes(bed, wake);
      if (!hours) { showToast("Pick valid bedtime & wake time"); return; }
      state.sleep[d] = { bed, wake, hours, quality: document.getElementById("sleepQualityInput").value };
      saveState(); renderAll(); showToast(`Saved ${hours}h sleep`);
    });

    document.getElementById("addFoodBtn").addEventListener("click", () => {
      const name = document.getElementById("foodNameInput").value.trim() || "Meal";
      const cal = parseFloat(document.getElementById("foodCalInput").value);
      if (isNaN(cal) || cal < 0) { showToast("Enter valid calories"); return; }
      const t = todayStr();
      state.food[t] = state.food[t] || [];
      state.food[t].push({ id: String(Date.now()), name, cal });
      document.getElementById("foodNameInput").value = "";
      document.getElementById("foodCalInput").value = "";
      saveState(); renderAll(); showToast("Meal added");
    });

    document.getElementById("waterPlusBtn").addEventListener("click", () => { const t = todayStr(); state.water[t] = (state.water[t] || 0) + 1; saveState(); renderAll(); });
    document.getElementById("waterMinusBtn").addEventListener("click", () => { const t = todayStr(); state.water[t] = Math.max(0, (state.water[t] || 0) - 1); saveState(); renderAll(); });

    document.getElementById("saveChallengeBtn").addEventListener("click", () => {
      state.challenge = {
        name: document.getElementById("challengeNameInput").value.trim() || "My challenge",
        startDate: document.getElementById("challengeStartInput").value || todayStr(),
        goalDays: Math.max(1, parseInt(document.getElementById("challengeGoalDaysInput").value, 10) || 30)
      };
      saveState(); renderAll(); showToast("Challenge saved");
    });

    document.getElementById("saveProfileBtn").addEventListener("click", () => {
      const draft = {
        feet: document.getElementById("profileFeetInput").value.trim(),
        inches: document.getElementById("profileInchesInput").value.trim(),
        age: document.getElementById("profileAgeInput").value.trim(),
        weightKg: document.getElementById("profileWeightInput").value.trim(),
        sex: document.getElementById("profileSexInput").value,
        sleepTarget: Number(state.profile.sleepTarget) || 8
      };
      const metrics = computeBodyMetrics(draft);
      state.profile = { ...draft, targetCal: metrics.targetCal };
      saveState(); renderAll(); showToast(`BMI & target (${metrics.targetCal} cal) saved`);
    });

    document.getElementById("toastUndoBtn").addEventListener("click", () => {
      if (undoFn) { undoFn(); undoFn = null; document.getElementById("toast").classList.remove("show"); }
    });

    document.getElementById("exportDataBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `chlng-backup-${todayStr()}.json`; a.click();
      URL.revokeObjectURL(url); showToast("Backup exported");
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
      if (!confirm("Reset all Chlng data?")) return;
      state = JSON.parse(JSON.stringify(defaultState));
      saveState(); renderAll(); showToast("Reset complete");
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
    updateSleepPreview();
    startQuoteRotation();
    renderAll();
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  init();
})();
