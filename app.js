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

    { cat: "Quran", text: "So be patient. Indeed, the promise of Allah is truth.", source: "Surah Ar-Rum (30:60)" },
    { cat: "Quran", text: "Indeed, my Lord is near and responsive.", source: "Surah Hud (11:61)" },
    { cat: "Quran", text: "My mercy encompasses all things.", source: "Surah Al-A'raf (7:156)" },
    { cat: "Quran", text: "And whoever fears Allah — He will make for him a way out.", source: "Surah At-Talaq (65:2)" },
    { cat: "Quran", text: "And do good; indeed, Allah loves the doers of good.", source: "Surah Al-Baqarah (2:195)" },
    { cat: "Quran", text: "And He found you lost and guided you.", source: "Surah Ad-Duhaa (93:7)" },
    { cat: "Hadith", text: "Take advantage of five before five: youth before old age, health before sickness.", source: "Shu'ab al-Iman" },
    { cat: "Hadith", text: "Tie your camel first, then put your trust in Allah.", source: "Jami` at-Tirmidhi" },
    { cat: "Hadith", text: "The best of you are those who are best in character.", source: "Sahih al-Bukhari" },
    { cat: "Psychology", text: "We are what we repeatedly do. Excellence is a habit.", source: "Will Durant" },
    { cat: "Psychology", text: "Small daily improvements over time lead to stunning results.", source: "Robin Sharma" },
    { cat: "Emotional", text: "You have survived 100% of your hardest days.", source: "Resilience Reminder" },
    { cat: "Emotional", text: "A calm mind brings inner strength and self-confidence.", source: "Dalai Lama" }
  ];

  const FOOD_ITEMS = [{"name": "Soybean Oil (সয়াবিন তেল)", "calPerG": 8.84}, {"name": "Mustard Oil (সরিষার তেল)", "calPerG": 8.84}, {"name": "Palm Oil (পাম অয়েল)", "calPerG": 8.84}, {"name": "Ghee (ঘি)", "calPerG": 9.0}, {"name": "Butter (মাখন)", "calPerG": 7.17}, {"name": "Sugar (চিনি)", "calPerG": 3.87}, {"name": "Salt (লবণ)", "calPerG": 0.0}, {"name": "Turmeric Powder (হলুদ)", "calPerG": 3.12}, {"name": "Chili Powder (মরিচ গুঁড়া)", "calPerG": 2.82}, {"name": "Cumin (জিরা)", "calPerG": 3.75}, {"name": "Rice, Cooked (সাদা ভাত)", "calPerG": 1.3}, {"name": "Brown Rice, Cooked (লাল চালের ভাত)", "calPerG": 1.23}, {"name": "Chicken Breast, Cooked (মুরগির বুকের মাংস)", "calPerG": 1.65}, {"name": "Chicken Meat, Cooked (মুরগির মাংস)", "calPerG": 2.0}, {"name": "Chicken Leg, Cooked (মুরগির রান)", "calPerG": 1.8}, {"name": "Chicken Curry (মুরগির ঝোল)", "calPerG": 1.5}, {"name": "Beef, Cooked (গরুর মাংস)", "calPerG": 2.5}, {"name": "Beef Curry (গরুর মাংসের ঝোল)", "calPerG": 2.2}, {"name": "Mutton, Cooked (খাসির মাংস)", "calPerG": 2.94}, {"name": "Fish, Rohu (রুই মাছ)", "calPerG": 1.67}, {"name": "Fish, Katla (কাতলা মাছ)", "calPerG": 1.9}, {"name": "Fish, Tilapia (তেলাপিয়া মাছ)", "calPerG": 1.28}, {"name": "Fish, Hilsa (ইলিশ মাছ)", "calPerG": 3.1}, {"name": "Fish, Pangasius (পাঙ্গাস মাছ)", "calPerG": 1.2}, {"name": "Fish, Prawn (চিংড়ি মাছ)", "calPerG": 1.0}, {"name": "Egg, Whole (মুরগির ডিম)", "calPerG": 1.43}, {"name": "Egg White (ডিমের সাদা অংশ)", "calPerG": 0.52}, {"name": "Egg Yolk (ডিমের কুসুম)", "calPerG": 3.22}, {"name": "Potato (আলু)", "calPerG": 0.77}, {"name": "Sweet Potato (মিষ্টি আলু)", "calPerG": 0.86}, {"name": "Lentils, Cooked (মসুর ডাল)", "calPerG": 1.16}, {"name": "Chickpeas, Cooked (ছোলা)", "calPerG": 1.64}, {"name": "Green Gram, Cooked (মুগ ডাল)", "calPerG": 1.05}, {"name": "Spinach (পালং শাক)", "calPerG": 0.23}, {"name": "Red Amaranth (লাল শাক)", "calPerG": 0.23}, {"name": "Water Spinach (কলমি শাক)", "calPerG": 0.19}, {"name": "Cabbage (বাঁধাকপি)", "calPerG": 0.25}, {"name": "Cauliflower (ফুলকপি)", "calPerG": 0.25}, {"name": "Bottle Gourd (লাউ)", "calPerG": 0.14}, {"name": "Bitter Gourd (করলা)", "calPerG": 0.17}, {"name": "Eggplant (বেগুন)", "calPerG": 0.25}, {"name": "Tomato (টমেটো)", "calPerG": 0.18}, {"name": "Cucumber (শসা)", "calPerG": 0.15}, {"name": "Carrot (গাজর)", "calPerG": 0.41}, {"name": "Onion (পেঁয়াজ)", "calPerG": 0.4}, {"name": "Garlic (রসুন)", "calPerG": 1.49}, {"name": "Green Chili (কাঁচা মরিচ)", "calPerG": 0.4}, {"name": "Pumpkin (মিষ্টি কুমড়া)", "calPerG": 0.26}, {"name": "Green Papaya (কাঁচা পেঁপে)", "calPerG": 0.43}, {"name": "Ripe Papaya (পাকা পেঁপে)", "calPerG": 0.43}, {"name": "Banana (কলা)", "calPerG": 0.89}, {"name": "Mango (আম)", "calPerG": 0.6}, {"name": "Guava (পেয়ারা)", "calPerG": 0.68}, {"name": "Jackfruit (কাঁঠাল)", "calPerG": 0.95}, {"name": "Watermelon (তরমুজ)", "calPerG": 0.3}, {"name": "Apple (আপেল)", "calPerG": 0.52}, {"name": "Orange (কমলা)", "calPerG": 0.47}, {"name": "Pineapple (আনারস)", "calPerG": 0.5}, {"name": "Milk (দুধ)", "calPerG": 0.61}, {"name": "Yogurt (দই)", "calPerG": 0.61}, {"name": "Flattened Rice (চিড়া)", "calPerG": 3.6}, {"name": "Puffed Rice (মুড়ি)", "calPerG": 4.02}, {"name": "Wheat Flour (আটা)", "calPerG": 3.4}, {"name": "White Flour (ময়দা)", "calPerG": 3.64}, {"name": "Bread (পাউরুটি)", "calPerG": 2.65}, {"name": "Paratha (পরোটা)", "calPerG": 3.2}, {"name": "Roti (রুটি)", "calPerG": 2.97}, {"name": "Onion (পেঁয়াজ)", "calPerG": 0.4}, {"name": "Garlic (রসুন)", "calPerG": 1.49}, {"name": "Milk Tea (দুধ চা)", "calPerG": 0.5}, {"name": "Black Tea (লাল চা)", "calPerG": 0.01}, {"name": "Singara (সিঙ্গারা)", "calPerG": 3.2}, {"name": "Samosa (সমুচা)", "calPerG": 3.08}, {"name": "Onion Fritter (পেঁয়াজু)", "calPerG": 3.5}, {"name": "Spicy Fried Cake (ঝাল পুয়া)", "calPerG": 3.0}, {"name": "Jilapi (জিলাপি)", "calPerG": 4.0}, {"name": "Boiled Chickpeas (সেদ্ধ ছোলা)", "calPerG": 1.64}, {"name": "Puffed Rice (মুড়ি)", "calPerG": 4.02}, {"name": "Chickpeas and Puffed Rice (ছোলা-মুড়ি)", "calPerG": 3.0}, {"name": "Chanachur (চানাচুর)", "calPerG": 5.0}, {"name": "Semai (সেমাই)", "calPerG": 3.8}, {"name": "Sweet Fried Pitha (মিষ্টি তেলের পিঠা)", "calPerG": 3.5}, {"name": "Cauliflower (ফুলকপি)", "calPerG": 0.25}, {"name": "Cabbage (বাঁধাকপি)", "calPerG": 0.25}, {"name": "Eggplant (বেগুন)", "calPerG": 0.25}, {"name": "Tomato (টমেটো)", "calPerG": 0.18}, {"name": "Green Beans (শিম)", "calPerG": 0.31}, {"name": "Hyacinth Bean Seeds (শিমের বিচি)", "calPerG": 1.28}, {"name": "Radish (মুলা)", "calPerG": 0.18}, {"name": "Red Amaranth (লাল শাক)", "calPerG": 0.23}, {"name": "Taro Leaves (কচুর শাক)", "calPerG": 0.42}, {"name": "Spinach (পালং শাক)", "calPerG": 0.23}, {"name": "Water Spinach (কলমি শাক)", "calPerG": 0.19}, {"name": "Malabar Spinach (পুঁই শাক)", "calPerG": 0.19}, {"name": "Stem Amaranth (ডাঁটা শাক)", "calPerG": 0.25}, {"name": "Mustard Greens (সরিষা শাক)", "calPerG": 0.27}, {"name": "Jute Leaves (পাট শাক)", "calPerG": 0.37}, {"name": "Fenugreek Leaves (মেথি শাক)", "calPerG": 0.49}, {"name": "Lentils (মসুর ডাল)", "calPerG": 3.52}, {"name": "Bengal Gram Dal (বুটের ডাল)", "calPerG": 3.64}, {"name": "Black Gram Dal (মাষকলাই ডাল)", "calPerG": 3.41}, {"name": "Dates (খেজুর)", "calPerG": 2.82}, {"name": "Peanuts (চিনাবাদাম)", "calPerG": 5.67}, {"name": "Almonds (কাঠবাদাম)", "calPerG": 5.79}, {"name": "Mixed Nuts (মিশ্র বাদাম)", "calPerG": 5.9}, {"name": "Fruit Drink (শরবত)", "calPerG": 0.5}, {"name": "Lemonade (লেবুর শরবত)", "calPerG": 0.4}, {"name": "Watermelon (তরমুজ)", "calPerG": 0.3}, {"name": "Muskmelon (বাঙ্গী)", "calPerG": 0.34}, {"name": "Pomegranate (ডালিম)", "calPerG": 0.83}, {"name": "Sagor Banana (সাগর কলা)", "calPerG": 0.89}, {"name": "Bengali Banana (বাংলা কলা)", "calPerG": 0.89}, {"name": "Ripe Papaya (পাকা পেঁপে)", "calPerG": 0.43}, {"name": "Mango (আম)", "calPerG": 0.6}, {"name": "Jackfruit (কাঁঠাল)", "calPerG": 0.95}, {"name": "Lychee (লিচু)", "calPerG": 0.66}, {"name": "Guava (পেয়ারা)", "calPerG": 0.68}, {"name": "Pineapple (আনারস)", "calPerG": 0.5}, {"name": "Apple (আপেল)", "calPerG": 0.52}, {"name": "Orange (কমলা)", "calPerG": 0.47}, {"name": "Malta (মাল্টা)", "calPerG": 0.47}, {"name": "Sweet Lime (মিষ্টি লেবু)", "calPerG": 0.43}, {"name": "Coconut (নারিকেল)", "calPerG": 3.54}, {"name": "Coconut Water (ডাবের পানি)", "calPerG": 0.19}, {"name": "Wood Apple (কদবেল)", "calPerG": 0.6}, {"name": "Hog Plum (আমড়া)", "calPerG": 0.45}, {"name": "Indian Jujube (বরই)", "calPerG": 0.79}, {"name": "Star Fruit (কামরাঙ্গা)", "calPerG": 0.31}, {"name": "Java Plum (জাম)", "calPerG": 0.6}, {"name": "Black Plum (কালোজাম)", "calPerG": 0.6}, {"name": "Rambutan (রাম্বুটান)", "calPerG": 0.68}, {"name": "Dragon Fruit (ড্রাগন ফল)", "calPerG": 0.6}, {"name": "Grapes (আঙুর)", "calPerG": 0.69}, {"name": "Pear (নাশপাতি)", "calPerG": 0.57}, {"name": "Amla (আমলকী)", "calPerG": 0.44}, {"name": "Tamarind (তেঁতুল)", "calPerG": 2.39}];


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
    userProfile: { name: "Eirene User", avatar: "" },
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
      try { localStorage.setItem("chlng_state_backup", JSON.stringify(state)); } catch {}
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
    const saved = state.sleep[document.getElementById("sleepDateInput").value];
    const hrs = saved && saved.bed === bed && saved.wake === wake ? Number(saved.hours) : calcSleepHoursFromTimes(bed, wake);
    const target = Number(state.profile.sleepTarget) || 8;
    document.getElementById("sleepAdvice").textContent = !saved ? "No sleep saved for this date yet."
      : hrs > 9.5 ? "A long sleep. Try waking at a steady time."
      : hrs >= target - 0.25 ? "Cool! You hit your sleep goal. Keep it up."
      : hrs >= target - 1.5 ? "Almost there. Go to bed 30–60 minutes earlier tonight."
      : "Too little sleep. Put the phone away early and rest well tonight.";
    const wholeH = Math.floor(hrs);
    const mins = Math.round((hrs - wholeH) * 60);
    document.getElementById("sleepCalcDisplay").textContent = `${wholeH}h ${mins}m`;

    const nowHour = new Date().getHours();
    const sky = document.getElementById("sleepSkyAnim");
    const celestial = document.getElementById("sleepCelestial");
    sky.classList.remove("day", "noon", "evening", "night");
    celestial.classList.remove("moon", "sunset");
    const [phase, label, body] = nowHour >= 6 && nowHour < 12 ? ["day", "DAYLIGHT SUN (6 AM – 12 PM)", ""]
      : nowHour >= 12 && nowHour < 17 ? ["noon", "AFTERNOON SUN (12 – 5 PM)", ""]
      : nowHour >= 17 && nowHour < 19 ? ["evening", "EVENING SUNSET (5 – 7 PM)", "sunset"]
      : ["night", "NIGHT MOON (7 PM – 6 AM)", "moon"];
    sky.classList.add(phase);
    if (body) celestial.classList.add(body);
    document.getElementById("sleepSkyMode").textContent = label;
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

  function dailyQuoteIndex() {
    const d = new Date();
    const daySeed = Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000);
    return ((daySeed % QUOTES.length) + QUOTES.length) % QUOTES.length;
  }

  function startQuoteRotation() {
    quoteIndex = dailyQuoteIndex();
    updateQuoteTicker();
    clearInterval(quoteTimer);
    quoteTimer = setInterval(() => {
      const nextDaily = dailyQuoteIndex();
      if (nextDaily !== quoteIndex) {
        quoteIndex = nextDaily;
        if (currentView === "home") updateQuoteTicker();
      }
    }, 60000);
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
    document.body.dataset.v = view;
    renderHealth();
    if (view === "sleep") loadSleep();
    renderClasses();
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById(`view-${view}`)?.classList.add("active");
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    document.getElementById("homeQuoteTicker")?.classList.toggle("hidden", view !== "home");
    renderAll();
  }


  function populateFoodSelect() {
    const sel = document.getElementById("foodItemSelect");
    if (!sel || sel.options.length) return;
    sel.innerHTML = FOOD_ITEMS.map((item, idx) =>
      `<option value="${idx}">${item.name} (${item.calPerG} cal/g)</option>`
    ).join("");
    const rotiIdx = FOOD_ITEMS.findIndex((x) => x.name.toLowerCase().startsWith("roti"));
    if (rotiIdx >= 0) sel.value = String(rotiIdx);
    updateFoodCalcPreview();
  }

  function updateFoodCalcPreview() {
    const sel = document.getElementById("foodItemSelect");
    const grams = parseFloat(document.getElementById("foodGramsInput")?.value) || 0;
    const item = FOOD_ITEMS[Number(sel?.value)] || FOOD_ITEMS[0];
    const cal = Math.round(grams * (item?.calPerG || 0) * 10) / 10;
    const prev = document.getElementById("foodCalcPreview");
    const note = document.getElementById("foodRateNote");
    if (prev) prev.textContent = `${cal} calories`;
    if (note && item) note.textContent = `${grams || 0}g × ${item.calPerG} cal/g`;
  }


  function renderStatsRadar() {
    const svg = document.getElementById("statsRadarSvg");
    if (!svg) return;
    const t = todayStr();
    const { streak } = computeStreak();
    const calToday = getDayCalories(t);
    const targetCal = computeBodyMetrics().targetCal || 2000;
    const sleepKeys = Object.keys(state.sleep).sort();
    const lastSleep = sleepKeys.length ? Number(state.sleep[sleepKeys[sleepKeys.length - 1]].hours) || 0 : 0;
    const waterToday = state.water[t] || 0;
    const dates7 = lastNDates(7);
    const consistency = dates7.filter((d) => state.days[d]?.status === "success").length / 7;

    const axes = [
      { label: "Streak", val: Math.min(1, streak / 30) },
      { label: "Calories", val: Math.min(1, calToday / targetCal) },
      { label: "Sleep", val: Math.min(1, lastSleep / 8) },
      { label: "Water", val: Math.min(1, waterToday / 8) },
      { label: "Focus", val: state.focus ? 1 : 0.25 },
      { label: "Consistency", val: Math.max(0.1, consistency) }
    ];

    const cx = 145, cy = 115, maxR = 72;
    const n = axes.length;
    const pt = (i, r) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    };

    const rings = [0.33, 0.66, 1].map((f) => {
      const poly = axes.map((_, i) => pt(i, maxR * f).join(",")).join(" ");
      return `<polygon points="${poly}" fill="rgba(255,255,255,0.28)" stroke="rgba(100,116,139,0.28)" stroke-width="1" />`;
    }).join("");

    const spokes = axes.map((ax, i) => {
      const [x, y] = pt(i, maxR);
      const [lx, ly] = pt(i, maxR + 22);
      return `
        <line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(100,116,139,0.35)" stroke-width="1" />
        <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="10.5" font-weight="700" fill="#1e293b">${ax.label}</text>
      `;
    }).join("");

    const shapePts = axes.map((ax, i) => pt(i, maxR * Math.max(0.12, ax.val)).join(",")).join(" ");
    const dots = axes.map((ax, i) => {
      const [x, y] = pt(i, maxR * Math.max(0.12, ax.val));
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="#e07a9f" />`;
    }).join("");

    svg.innerHTML = rings + spokes +
      `<polygon points="${shapePts}" fill="rgba(248,113,113,0.35)" stroke="#fb7185" stroke-width="2" />` + dots;
  }

  function renderAll() {
    const t = todayStr();
    document.getElementById("todayDateLabel").textContent = new Date().toLocaleDateString("en-US", { weekday: "short" }) + `, ${new Date().getDate()} ` + new Date().toLocaleDateString("en-US", { month: "short" });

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
    const ch = state.challenge;
    const passed = ch.active ? Math.round((new Date(t + "T00:00:00") - new Date((ch.startDate || t) + "T00:00:00")) / 86400000) : 0;
    const left = Math.max(0, ch.goalDays - Math.max(0, passed));
    document.getElementById("homeStreakBig").textContent = !ch.active ? "Not started" : passed < 0 ? "Starts soon" : left ? `${left} days left` : "Completed!";
    document.getElementById("homeStreakMeta").textContent = !ch.active ? "Save a challenge in Settings" : `Day ${Math.min(ch.goalDays, Math.max(0, passed) + 1)} of ${ch.goalDays} · consistency ${consistency}%`;
    document.getElementById("homeReset").hidden = !ch.active;
    document.getElementById("heroBmiChip").textContent = body.bmi ? `BMI ${body.bmi} (${body.cat})` : "BMI —";
    document.getElementById("heroTargetCalChip").textContent = `Target ${targetCal} calories`;
    document.getElementById("heroWaterChip").innerHTML = `${ic("drop")} ${waterToday} glasses`;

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
    if (!state.counterStart) { state.counterStart = state.challenge.startDate || Object.keys(state.days).sort()[0] || t; saveState(); }
    const counted = Math.max(1, Math.round((new Date(t + "T00:00:00") - new Date(state.counterStart + "T00:00:00")) / 86400000) + 1);
    document.getElementById("daysElapsedBig").textContent = `${counted} ${counted === 1 ? "day" : "days"}`;
    document.getElementById("daysStatsMeta").textContent = `counting · success ${totalSuccess} · longest streak ${best}`;
    document.getElementById("daysChallengeName").textContent = "Day Counter";
    const cells = Array.from({ length: 35 }, (_, i) => clKey(clPlus(new Date(), i - 34)));
    const ok = cells.filter((d) => state.days[d]?.status === "success").length, bad = cells.filter((d) => state.days[d]?.status === "failed").length;
    const rate = ok + bad ? Math.round((ok * 100) / (ok + bad)) : 0;
    document.getElementById("daysStats").innerHTML = `<div class="heat">${cells.map((d) => `<i class="${state.days[d]?.status || ""}" title="${d}"></i>`).join("")}</div><div class="rate"><b style="width:${rate}%"></b></div><div class="card-sub">${rate}% success · ${ok} won · ${bad} failed · last 35 days</div>`;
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
      const mark = st === "success" ? `<span class="mark-ok">${ic("ok")}</span>` : st === "failed" ? `<span class="mark-bad">${ic("no")}</span>` : `·`;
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
            <div style="font-weight:700; font-size:13px;">${ic(ok ? "trophy" : "lock")} ${m.title}</div>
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
              <div style="font-weight:700; font-size:13px;">[${f.category || "Other"}] ${f.name}</div>
              <div class="card-sub">${f.grams ? f.grams + "g · " : ""}${f.cal} calories</div>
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
    const uName = document.getElementById("profileNameInput");
    const uAvatar = document.getElementById("profileAvatarPreview");
    if (uName) uName.value = state.userProfile?.name || "";
    if (uAvatar) uAvatar.src = state.userProfile?.avatar || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAGI0lEQVR4nO2dPZLUSBCFH8RarAMmGwQeR8DFmhvgYuzRMHC5wVrr7hHwJojFBAdcsIrQVKtUmfWXL6X87JlWqd5XmWpJLQFBEFyXR9YDWMH3r///bP3fP5/9deo5OtXO9QSt5SxiuN6JlYHX8CqEu0EzhV7CkwwuBtob+pOnz3+0/u+Pb1+e9GybXQbqwWmD7wlai1YMVhEoB6UJfmXoJTQysIlANRhp8Ayhl5DKwCICxSAkwfeE/vXLp+Y+/uz5q6nHD9YimAtQC18bfE/YUrRS1ESwlMBsw6OCXxF4DakQjCKYCHAUviR4htBLSGQ4EmG1BEs3dubgc7yIsEyAnvA9BZ9TE8FagiUClMI/c/A5rSLMlmDqh7eu+jMFn3MkgkU1mCZAS/hnDj6nJMJqCaYI0FLyrxR+oqUajJZguADa8K8YfI62GoyU4PGoDwIi/FZK81Cat5H3RAwTIMLvw0qCIaVEE34EX2evJcxqB0NbwJYIv529eZp1CbxbgL3VH+H3I5WgtxV0lQ+P4f/37z/Vv3n95m7BSGRI20FrK2gWwFP4ktBLMMgwU4KpAliH3xN8jrUIuQSmArCv/pHB51iJMKsKqA8Crxz+is8vMeugUF0B8g2whG8RjEU1kFQCTRVQVQCJXVcJ32q7kvnVVAGxANLSvxqr8Fm2D/S1guYTQSyl/4qMPFMoEiBK/zGeW0FTBYjSfwvDeFpyqQrAuvqDMVVAXQFi9ZdhGJc2n0MBGFc/wyQfsXp8vVVAVQEYVn9QR5NTUQDG1R/s01MFxBWAYfWzl/8EwzileTWfCIrVz0VrHrsCeHgUW6BnL1dRBWC40YOhrGpgODsoaQPT7goOfHAjQJT/c5PnW60ADOU/kKNtA9ECLk4IcHEeCCC53y/wR57jNmdVBYj+7wNNTtECLk4IcHFCgIvjRgDr3+Zp8TLe3wLUvgHEAaAvaieEUt5uKkAwB1cCeCmrXsYJOBMgGE8IcHHcCcBeXtnHl+NOAIB3klnHdcQf1gNYxf39Z/X/vHz5YsJIuHArwOs3d4f33bUEXvuMIyE8rn7AsQDArQQjQj9i+/lbGbyGDzgXIDE7+KNtem8TLg8CEx8/vDcJf8v9/Wd8/PDedAw9uKwAjBOexvT23d+m49DiSgDG4HO8ieCmBXgIf4uX8f4WIH+4YP7wwZ63aPfiZTJzLMdde7Zwypu6BXgNfgt7S6BtAWcIfwvr/lAKwDpZvTDuF50AjJM0Erb9Uwkw+0CQbXJmMXs/NTk9EKD2TSDwydHj5GlawFVWf4JlfykEYJmM1TDsd1WA2SeEGCbBktH7L3m51JYbAWa8oz7gIc/XtAVcffUnLOdBJADTdYGgjLb8AwUBVrSBWP0PWTEfe7k2t4CoAly05iEWYORJoVj9+4ycF2leRQEkbSCqAAeSHEp5qlrAiCoQq/+YEfOjyelQgKgC/PSsfqDhIDAuEHGjzacqwMgqEOVfhnSeelc/0Pg1MKoAJy25iASIYwE+Rqx+oONE0J5tIcEa9ua5tSqLBdizSbPR6P86NPO1l4P0dL6qAkQrsGdU6U90Xw6OVrCOkaU/oRZA2gpCgrFIw9deyW2qAL3HA0E/I8IHJt8RFFVgDDPnsVmAaAVrmFX6E913/uy9Z3DvXUPxtHE9s8MHBrSAqARzWBE+MPEYICRoZ8bXvRLDbv4svXK29Oq5aAm3lBZIKfwRN+8OqwClwZQGH9XgIRbhA4NbQEjQhlX4wMAWsEXbDoBrtoSjBbAifGCSAMDxa+jjuEC/6oE5P9iZ+gugFgmAc4vQsuqBeb/WWvJL4JaWAJxLhNrxzqqSn7Psp+Ct1QDwLUJr8MCa32gufRZAjwSALxEk33CswwcWC5A4swhegk+YPQ3kSAJAJgLAIYP0fEbtdK7F01nMHwczSoTECiG0J7AYg0+YCwDUJQD0ImzpkaLnbKXkAo71M5koBEhIRAD6ZJiN9KqddfAJikHkSEUAOGTQXKplCT5BNZgcjQjAWhm01+fZgk9QDipHK0JOjxi9N2KwBp+gHtwevTKsgD30LW4GugeTDJ5C3+Jy0CVWCuE18JxT7ESNHjHOEnQQ7PILUo3qEPMtmYIAAAAASUVORK5CYII=";
    renderStatsRadar();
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

    document.getElementById("foodItemSelect").addEventListener("change", updateFoodCalcPreview);
    document.getElementById("foodGramsInput").addEventListener("input", updateFoodCalcPreview);
    document.getElementById("addFoodBtn").addEventListener("click", () => {
      const category = document.getElementById("foodCategorySelect").value || "Other";
      const grams = parseFloat(document.getElementById("foodGramsInput").value);
      const item = FOOD_ITEMS[Number(document.getElementById("foodItemSelect").value)] || FOOD_ITEMS[0];
      if (isNaN(grams) || grams <= 0) { showToast("Enter grams (e.g. 5)"); return; }
      const cal = Math.round(grams * item.calPerG * 10) / 10;
      const t = todayStr();
      state.food[t] = state.food[t] || [];
      state.food[t].push({ id: String(Date.now()), category, name: item.name, grams, cal });
      document.getElementById("foodGramsInput").value = "";
      updateFoodCalcPreview();
      saveState(); renderAll();
      showToast(`Added ${grams}g ${item.name} (${cal} calories)`);
    });

    document.getElementById("waterPlusBtn").addEventListener("click", () => { const t = todayStr(); state.water[t] = (state.water[t] || 0) + 1; saveState(); renderAll(); });
    document.getElementById("waterMinusBtn").addEventListener("click", () => { const t = todayStr(); state.water[t] = Math.max(0, (state.water[t] || 0) - 1); saveState(); renderAll(); });

    document.getElementById("saveChallengeBtn").addEventListener("click", () => {
      state.challenge = {
        name: document.getElementById("challengeNameInput").value.trim() || "My challenge",
        startDate: document.getElementById("challengeStartInput").value || todayStr(),
        goalDays: Math.max(1, parseInt(document.getElementById("challengeGoalDaysInput").value, 10) || 30),
        active: true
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


    let pendingAvatar = state.userProfile?.avatar || "";
    pendingNewAvatar = (v) => { pendingAvatar = v; };
    document.getElementById("profileImageInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          pendingAvatar = squarePhoto(img);
          document.getElementById("profileAvatarPreview").src = pendingAvatar;
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
    document.getElementById("saveUserProfileBtn").addEventListener("click", () => {
      state.userProfile = {
        name: document.getElementById("profileNameInput").value.trim() || "Eirene User",
        avatar: pendingAvatar || state.userProfile?.avatar || ""
      };
      saveState(); renderAll(); showToast("Profile saved");
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
      if (!confirm("Reset all Eirene I data?")) return;
      state = JSON.parse(JSON.stringify(defaultState));
      saveState(); renderAll(); showToast("Reset complete");
    });
  }

  // Classes and routine (manual entry, repeats weekly, Saturday to Friday)
  const CL_COLORS = ["#3b82f6", "#16a34a", "#db4b93"];
  const CL_DAYS = [["Sat", 6], ["Sun", 0], ["Mon", 1], ["Tue", 2], ["Wed", 3], ["Thu", 4], ["Fri", 5]];
  let clMonth = null;
  let clSel = null, clEdit = null, clPicked = [], clColor = CL_COLORS[0];
  const clEsc = (s) => String(s || "").replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const clKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const clPlus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const clMin = (t) => Number(t.split(":")[0]) * 60 + Number(t.split(":")[1]);
  const clTime = (t) => { const m = clMin(t), h = Math.floor(m / 60); return `${h % 12 || 12}:${String(m % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
  const clOn = (d) => (state.classes || []).filter((c) => c.days.includes(d.getDay())).sort((a, b) => clMin(a.start) - clMin(b.start));
  const clWeek = (d) => { const s = clPlus(d, -((d.getDay() + 1) % 7)); return CL_DAYS.map((_, i) => clPlus(s, i)); };

  function clChart() {
    return clWeek(new Date()).map((d, i) => {
      const list = clOn(d);
      return `<div class="rt-row ${clKey(d) === clKey(new Date()) ? "today" : ""}"><div class="rt-day">${CL_DAYS[i][0]}<b>${d.getDate()}</b></div><div class="rt-list">${list.length ? list.map((c) => `<button type="button" class="rt-item" data-edit="${c.id}" style="border-color:${c.color};background:${c.color}1c"><span><b style="color:${c.color}">${clEsc(c.name)}</b><small>${clTime(c.start)} – ${clTime(c.end)}</small></span><em>${clEsc(c.sub)}</em></button>`).join("") : `<div class="rt-free">No class</div>`}</div></div>`;
    }).join("");
  }

  function clCalendars() {
    const now = new Date(), m = clMonth ?? (now.getFullYear() === 2027 ? now.getMonth() : 0);
    const names = [...new Set((state.classes || []).map((c) => c.name))];
    if (!names.length) return "";
    const title = new Date(2027, m, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    const log = state.classLog || {};
    return `<div class="cal-nav"><button type="button" class="btn btn-sm" data-mon="${Math.max(0, m - 1)}">‹</button><b>${title}</b><button type="button" class="btn btn-sm" data-mon="${Math.min(11, m + 1)}">›</button></div>` + names.map((name) => {
      const mine = state.classes.filter((c) => c.name === name), color = mine[0].color;
      const month = { a: 0, m: 0, h: 0 }, year = { a: 0, m: 0, h: 0 };
      let cells = "<span></span>".repeat((new Date(2027, m, 1).getDay() + 1) % 7);
      for (let d = new Date(2027, 0, 1); d.getFullYear() === 2027; d = clPlus(d, 1)) {
        const on = mine.filter((c) => c.days.includes(d.getDay()));
        const marks = [...on.map((c) => log[`${clKey(d)}|${c.id}`]), log[`${clKey(d)}|n:${name}`]].filter(Boolean);
        marks.forEach((k) => { year[k]++; if (d.getMonth() === m) month[k]++; });
        if (d.getMonth() !== m) continue;
        const k = ["m", "a", "h"].find((x) => marks.includes(x));
        cells += `<button type="button" data-cal="${clKey(d)}" data-name="${clEsc(name)}" class="${k ? `k-${k}` : on.length ? "k-on" : ""} ${clKey(d) === clKey(now) ? "k-today" : ""}" style="--c:${color}">${d.getDate()}</button>`;
      }
      const rate = month.a + month.m ? Math.round((month.a * 100) / (month.a + month.m)) : 0;
      return `<section class="card pc" style="--c:${color}"><div class="pc-head"><div><h3>${clEsc(name)}</h3><span>${title}</span></div><div class="pc-ring" style="--p:${rate}"><b>${month.a + month.m ? rate + "%" : "–"}</b></div></div>
        <div class="cal-count"><span class="k-a"><b>${month.a}</b>Attended</span><span class="k-m"><b>${month.m}</b>Missed</span><span class="k-h"><b>${month.h}</b>Holiday</span></div>
        <div class="cal">${CL_DAYS.map((x) => `<i>${x[0]}</i>`).join("")}${cells}</div></section>`;
    }).join("");
  }

  function renderClasses() {
    const chart = document.getElementById("routineChart"), body = document.getElementById("classesBody");
    if (!chart || !body) return;
    chart.innerHTML = clChart();
    const now = new Date(), sel = clSel || now, mins = now.getHours() * 60 + now.getMinutes();
    let day = null;
    for (let i = 0; i < 8 && !day; i++) {
      const d = clPlus(now, i), items = clOn(d);
      if (items.length && (i > 0 || items.some((c) => clMin(c.end) > mins))) day = { i, d, items };
    }
    const list = clOn(sel);
    body.innerHTML = `<div class="card-header"><div><h3 class="card-title">Classes</h3><span class="card-sub">${now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</span></div><span style="display:flex;gap:6px"><button type="button" class="btn" data-note>${ic("note")} Notebook</button><button type="button" class="btn btn-primary" data-add>+ Add</button></span></div>
      <div class="cl-next"><small>${ic("bell")} ${!day || day.i === 0 ? "TODAY'S REMINDER" : day.i === 1 ? "TOMORROW'S REMINDER" : day.d.toLocaleDateString("en-GB", { weekday: "long" }).toUpperCase() + "'S REMINDER"}</small>${day ? day.items.map((c) => { const off = (state.classLog || {})[`${clKey(day.d)}|${c.id}`] === "h", over = day.i === 0 && clMin(c.end) <= mins, live = day.i === 0 && !off && !over && clMin(c.start) <= mins;
        return `<div class="cl-item ${over ? "done" : ""}" style="border-color:${c.color}"><b>${clEsc(c.name)}${off ? '<em class="tag">Holiday</em>' : live ? '<em class="tag">Now</em>' : ""}</b><span>${clTime(c.start)} – ${clTime(c.end)}</span></div>`; }).join("") : `<div style="font-size:20px;font-weight:700">No classes added yet</div>`}</div>
      <div style="display:flex;justify-content:space-between"><button type="button" class="btn btn-sm" data-move="-7">‹</button><button type="button" class="btn btn-sm" data-move="0">Today</button><button type="button" class="btn btn-sm" data-move="7">›</button></div>
      <div class="cl-week">${clWeek(sel).map((d, i) => `<button type="button" data-day="${clKey(d)}" class="${clKey(d) === clKey(sel) ? "on" : ""}">${CL_DAYS[i][0]}<b>${d.getDate()}</b><i>${clOn(d).length ? "•" : ""}</i></button>`).join("")}</div>
      ${list.length ? list.map((c) => { const mark = (state.classLog || {})[`${clKey(sel)}|${c.id}`];
        return `<div class="cl-card" style="border-color:${c.color};background:${c.color}1f"><div style="display:flex;justify-content:space-between"><b>${clEsc(c.name)}</b><button type="button" class="btn btn-sm" data-edit="${c.id}">Edit</button></div><div class="card-sub">${clEsc(c.sub)}</div><div style="margin:6px 0">${clTime(c.start)} – ${clTime(c.end)} · ${clMin(c.end) - clMin(c.start)} min</div><div class="mark-row"><button type="button" class="btn-success-pill ${mark === "a" ? "selected" : ""}" data-mark="a" data-id="${c.id}">${ic("ok")} Attended</button><button type="button" class="btn-failed-pill ${mark === "m" ? "selected" : ""}" data-mark="m" data-id="${c.id}">${ic("no")} Missed</button><button type="button" class="btn-holiday ${mark === "h" ? "selected" : ""}" data-mark="h" data-id="${c.id}">${ic("star")} Holiday</button></div></div>`; }).join("") : `<p class="card-sub">No classes on this day.</p>`}${clCalendars()}`;
  }

  function clDayMenu(date, name) {
    const box = document.getElementById("dayPop");
    document.getElementById("dayPopTitle").textContent = `${name} · ${new Date(`${date}T00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}`;
    box.onclick = (e) => {
      const b = e.target.closest("[data-set]");
      if (b) {
        const log = (state.classLog = state.classLog || {}), wd = new Date(`${date}T00:00`).getDay();
        const ids = state.classes.filter((c) => c.name === name && c.days.includes(wd)).map((c) => c.id);
        [...ids, `n:${name}`].forEach((id) => delete log[`${date}|${id}`]);
        if (b.dataset.set) (ids.length ? ids : [`n:${name}`]).forEach((id) => { log[`${date}|${id}`] = b.dataset.set; });
        saveState();
        renderClasses();
      }
      if (b || e.target === box) box.classList.remove("open");
    };
    box.classList.add("open");
  }

  function clPickers() {
    document.getElementById("clDays").innerHTML = CL_DAYS.map(([n, v]) => `<button type="button" data-wd="${v}" class="${clPicked.includes(v) ? "on" : ""}">${n}</button>`).join("");
    document.getElementById("clColors").innerHTML = CL_COLORS.map((c) => `<button type="button" aria-label="color" data-color="${c}" class="${c === clColor ? "on" : ""}" style="background:${c}"></button>`).join("");
  }

  function clOpen(id) {
    const c = (state.classes || []).find((x) => x.id === id);
    clEdit = c ? c.id : null;
    clPicked = c ? [...c.days] : [];
    clColor = c ? c.color : CL_COLORS[0];
    [["clName", "name"], ["clSub", "sub"], ["clStart", "start"], ["clEnd", "end"]].forEach(([el, k]) => { document.getElementById(el).value = c ? c[k] : ""; });
    document.getElementById("clTitle").textContent = c ? "Edit class" : "Add class";
    document.getElementById("clDel").style.display = c ? "" : "none";
    clPickers();
    document.getElementById("classModal").classList.add("open");
  }

  function bindClasses() {
    const close = () => document.getElementById("classModal").classList.remove("open");
    const done = () => { saveState(); close(); renderClasses(); };
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-add],[data-edit],[data-move],[data-day],[data-mark],[data-wd],[data-color],[data-mon],[data-cal]");
      if (!b) return;
      const d = b.dataset;
      if ("add" in d) return clOpen();
      if (d.edit) return clOpen(d.edit);
      if (d.wd) { const v = Number(d.wd); clPicked = clPicked.includes(v) ? clPicked.filter((x) => x !== v) : [...clPicked, v]; return clPickers(); }
      if (d.color) { clColor = d.color; return clPickers(); }
      if (d.move) clSel = d.move === "0" ? null : clPlus(clSel || new Date(), Number(d.move));
      if (d.cal) return clDayMenu(d.cal, d.name);
      if (d.mon) clMonth = Number(d.mon);
      if (d.day) clSel = new Date(`${d.day}T00:00`);
      if (d.mark) {
        const k = `${clKey(clSel || new Date())}|${d.id}`;
        state.classLog = state.classLog || {};
        if (state.classLog[k] === d.mark) delete state.classLog[k]; else state.classLog[k] = d.mark;
        saveState();
      }
      renderClasses();
    });
    document.getElementById("clCancel").addEventListener("click", close);
    document.getElementById("clSave").addEventListener("click", () => {
      const v = (id) => document.getElementById(id).value.trim();
      const c = { id: clEdit || `c${Date.now()}`, name: v("clName"), sub: v("clSub"), start: v("clStart"), end: v("clEnd"), days: clPicked, color: clColor };
      if (!c.name || !c.days.length || !c.start || !c.end || clMin(c.end) <= clMin(c.start)) return showToast("Add name, day, and an end time after the start");
      state.classes = [...(state.classes || []).filter((x) => x.id !== c.id), c];
      done();
    });
    document.getElementById("clDel").addEventListener("click", () => {
      if (!confirm("Delete this class?")) return;
      state.classes = state.classes.filter((x) => x.id !== clEdit);
      done();
    });
  }

  const PF_BLANK = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#d5eef1"/><circle cx="50" cy="38" r="18" fill="#1f5f73"/><path d="M16 96c0-46 68-46 68 0z" fill="#1f5f73"/></svg>');

  // Health summary (steps typed by hand, calories worked out from weight)
  function renderHealth() {
    const box = document.getElementById("healthBody");
    if (!box) return;
    const kg = parseFloat(state.profile.weightKg) || 65;
    const today = clKey(new Date()), picked = document.getElementById("stepDate").value;
    const end = picked && picked < clKey(clPlus(new Date(), -6)) ? new Date(`${picked}T00:00`) : new Date();
    const dates = Array.from({ length: 7 }, (_, i) => clPlus(end, i - 6));
    const steps = dates.map((d) => state.steps?.[clKey(d)] || 0);
    const card = (icon, title, values, color, unit) => {
      const max = Math.max(1, ...values), now = state.steps?.[today] || 0;
      const total = unit === "kcal" ? Math.round(now * kg * 0.00057) : now;
      return `<div class="hs" style="--c:${color}">${ic(icon)}<small>${title}</small><strong>${total}</strong><small>${unit} today</small><div class="hs-bars">${values.map((v, i) => `<div><em>${v >= 1000 ? (v / 1000).toFixed(1) + "k" : v || ""}</em><i style="height:${v ? Math.max(8, (v / max) * 60) : 3}px"></i><span>${"SMTWTFS"[dates[i].getDay()]}</span></div>`).join("")}</div></div>`;
    };
    box.innerHTML = `<div class="hs-two">${card("steps", "Steps", steps, "#4ade80", "steps")}${card("days", "Burned", steps.map((s) => Math.round(s * kg * 0.00057)), "#fb923c", "kcal")}</div>`;
  }

  function bindHealth() {
    const date = document.getElementById("stepDate"), input = document.getElementById("stepInput");
    date.value = clKey(new Date());
    date.addEventListener("change", () => { input.value = state.steps?.[date.value] ?? ""; renderHealth(); });
    document.getElementById("stepSave").addEventListener("click", () => {
      const n = Math.round(Number(input.value));
      if (!date.value || input.value === "" || !(n >= 0 && n <= 100000)) return showToast("Enter a step count");
      state.steps = { ...state.steps, [date.value]: n };
      saveState();
      renderHealth();
      showToast("Steps saved");
    });
  }

  let pendingNewAvatar = null;
  const ic = (n) => `<svg class="ic"><use href="#i-${n}"/></svg>`;
  function squarePhoto(img) {
    const cv = document.createElement("canvas"), side = Math.min(img.width, img.height);
    cv.width = cv.height = 320;
    cv.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 320, 320);
    return cv.toDataURL("image/jpeg", 0.85);
  }

  function loadSleep() {
    const s = state.sleep[document.getElementById("sleepDateInput").value];
    if (s) {
      document.getElementById("sleepBedInput").value = s.bed;
      document.getElementById("sleepWakeInput").value = s.wake;
      document.getElementById("sleepQualityInput").value = s.quality;
    }
    updateSleepPreview();
  }

  // Weather (hourly, Celsius) and Islamic date that turns at sunset
  let wxBusy = false;
  function wxPaint() {
    const now = new Date(), w = state.weather, hour = `${clKey(now)}T${String(now.getHours()).padStart(2, "0")}:00`;
    const i = w ? w.hourly.time.indexOf(hour) : -1;
    const sunT = (list) => w?.daily[list][w.daily.time.indexOf(clKey(now))];
    const rise = sunT("sunrise") ? new Date(sunT("sunrise")) : new Date(now.getFullYear(), now.getMonth(), now.getDate(), 6);
    const set = sunT("sunset") ? new Date(sunT("sunset")) : new Date(now.getFullYear(), now.getMonth(), now.getDate(), 18);
    const night = now < rise || now >= set;
    const kind = (code, t) => code >= 95 ? "storm" : (code >= 71 && code <= 77) || code === 85 || code === 86 ? "freeze" : code >= 51 ? "rain" : t < 20 ? "freeze" : code >= 45 ? "fog" : code >= 2 ? "cloudy" : "clear";
    const names = { clear: night ? "Clear night" : "Sunny", cloudy: "Cloudy", fog: "Foggy", rain: "Rain", storm: "Thunderstorm", freeze: "Freezing" };
    const icons = { clear: ic(night ? "moon" : "sun"), cloudy: ic("cloud"), fog: ic("fog"), rain: ic("rain"), storm: ic("storm"), freeze: ic("snow") };
    const k = i >= 0 ? kind(w.hourly.weather_code[i], w.hourly.temperature_2m[i]) : "clear";
    const box = document.querySelector(".pf-box");
    box.classList.toggle("night", night);
    if (box.dataset.wx !== k) {
      box.dataset.wx = k;
      const count = { rain: 60, storm: 80, freeze: 40 }[k] || 0;
      document.getElementById("pfFx").innerHTML = `<div class="orb"></div><div class="stars"></div><div class="cloud c1"></div><div class="cloud c2"></div><div class="cloud c3"></div>` +
        Array.from({ length: count }, (_, n) => `<i style="left:${(n * 37) % 100}%;animation-delay:-${(n * 0.29) % 5}s;animation-duration:${k === "freeze" ? 5 + (n % 4) : 0.7 + (n % 5) / 10}s"></i>`).join("");
    }
    document.getElementById("pfTemp").textContent = i >= 0 ? `${Math.round(w.hourly.temperature_2m[i])}°C · ${names[k]}` : "Tap “Use my location” for weather";
    document.getElementById("pfHours").innerHTML = i < 0 ? "" : w.hourly.time.slice(i + 1, i + 7).map((t, n) => {
      const at = new Date(t), c = kind(w.hourly.weather_code[i + 1 + n], w.hourly.temperature_2m[i + 1 + n]);
      const dark = at.getHours() >= set.getHours() + 1 || at.getHours() < rise.getHours();
      return `<span>${at.getHours() % 12 || 12}${at.getHours() < 12 ? "am" : "pm"}<b>${c === "clear" ? ic(dark ? "moon" : "sun") : icons[c]}</b>${Math.round(w.hourly.temperature_2m[i + 1 + n])}°</span>`;
    }).join("");
    const parts = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }).formatToParts(now >= set ? clPlus(now, 1) : now);
    const part = (t) => parseInt(parts.find((x) => x.type === t || (t === "year" && x.type === "relatedYear")).value, 10);
    const months = ["Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Jumada al-Awwal", "Jumada al-Thani", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qadah", "Dhu al-Hijjah"];
    document.getElementById("pfHijri").textContent = `${part("day")} ${months[part("month") - 1]}, ${part("year")} AH`;
  }

  async function wxRefresh() {
    wxPaint();
    const c = state.coords;
    if (!c || wxBusy || (state.weather && Date.now() - state.weather.at < 1800000)) return;
    wxBusy = true;
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&hourly=temperature_2m,weather_code&daily=sunrise,sunset&timezone=auto&forecast_days=3&temperature_unit=celsius`);
      if (r.ok) {
        const data = await r.json();
        state.weather = { at: Date.now(), hourly: data.hourly, daily: data.daily };
        saveState();
        wxPaint();
      }
    } catch {}
    wxBusy = false;
  }

  function bindProfileCard() {
    const card = document.getElementById("pfCard"), loc = document.getElementById("pfLoc");
    document.getElementById("pfBtn").addEventListener("click", () => {
      const p = state.userProfile || {};
      document.getElementById("pfName").textContent = p.name || "Eirene User";
      document.getElementById("pfImg").src = p.avatar || PF_BLANK;
      loc.value = state.location || "";
      card.classList.add("open");
      wxRefresh();
      if (!state.coords && navigator.geolocation) document.getElementById("pfGps").click();
    });
    document.getElementById("pfFile").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const img = new Image();
      img.onload = () => {
        state.userProfile = { ...state.userProfile, avatar: squarePhoto(img) };
        pendingNewAvatar?.(state.userProfile.avatar);
        document.getElementById("pfImg").src = state.userProfile.avatar;
        URL.revokeObjectURL(img.src);
        saveState();
        renderAll();
      };
      img.src = URL.createObjectURL(file);
    });
    document.getElementById("pfGps").addEventListener("click", () => {
      if (!navigator.geolocation) return showToast("Location is not available here");
      showToast("Finding your location…");
      navigator.geolocation.getCurrentPosition(async ({ coords }) => {
        state.coords = { lat: coords.latitude, lon: coords.longitude };
        state.weather = null;
        saveState();
        wxRefresh();
        try {
          const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=en`);
          if (!r.ok) throw 0;
          const p = await r.json();
          const text = [p.locality || p.city, p.countryName].filter(Boolean).join(", ");
          if (!text) throw 0;
          state.location = loc.value = text;
          saveState();
        } catch { showToast("Could not read the place name. Check your internet."); }
      }, () => showToast("Allow location permission for this app, then try again"), { enableHighAccuracy: true, timeout: 15000 });
    });
    loc.addEventListener("input", () => { state.location = loc.value; saveState(); });
    card.addEventListener("click", (e) => { if (e.target === card || e.target.id === "pfClose") card.classList.remove("open"); });
    document.getElementById("setBtn").addEventListener("click", () => switchView("profile"));
    setInterval(() => { if (card.classList.contains("open")) wxRefresh(); }, 60000);
  }

  function bindExtras() {
    document.getElementById("homeReset").addEventListener("click", () => {
      if (!confirm("Restart the countdown from today?")) return;
      state.challenge.startDate = todayStr();
      saveState(); renderAll();
    });
    document.getElementById("daysReset").addEventListener("click", () => {
      if (!confirm("Restart the day counter from today?")) return;
      state.counterStart = todayStr();
      saveState(); renderAll();
    });
    document.addEventListener("click", (e) => { if (e.target.closest("[data-note]")) openNotes(); });
    document.getElementById("nbClose").addEventListener("click", () => document.getElementById("nb").classList.remove("open"));
    document.getElementById("nbTabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { nbName = b.dataset.n; renderNotes(); } });
    const add = async (item) => {
      try { await window.eireneNotes.put({ id: `n${Date.now()}${Math.random().toString(36).slice(2, 7)}`, name: nbName, at: Date.now(), ...item }); }
      catch { showToast("Could not save. Phone storage may be full."); }
      renderNotes();
    };
    document.getElementById("nbFile").addEventListener("change", async (e) => {
      for (const f of [...e.target.files]) {
        if (f.size > 30 * 1048576) { showToast("Choose a file under 30 MB"); continue; }
        await add({ blob: f, mime: f.type });
      }
      e.target.value = "";
    });
    document.getElementById("nbSave").addEventListener("click", async () => {
      const box = document.getElementById("nbText");
      if (!box.value.trim()) return;
      await add({ text: box.value.trim() });
      box.value = "";
    });
  }

  // Notebook: one per class, opens on the current or next class
  let nbName = "", nbUrls = [];
  function openNotes() {
    const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
    let hit = null;
    for (let i = 0; i < 8 && !hit; i++) hit = clOn(clPlus(now, i)).find((c) => i > 0 || clMin(c.end) > mins);
    nbName = hit ? hit.name : "General";
    document.getElementById("nb").classList.add("open");
    renderNotes();
  }

  async function renderNotes() {
    const names = [...new Set([...(state.classes || []).map((c) => c.name), "General"])];
    document.getElementById("nbTabs").innerHTML = names.map((n) => `<button type="button" data-n="${clEsc(n)}" class="${n === nbName ? "on" : ""}">${clEsc(n)}</button>`).join("");
    document.getElementById("nbTitle").textContent = `${nbName}’s notebook`;
    const items = (await window.eireneNotes.all()).filter((x) => x.name === nbName).sort((a, b) => b.at - a.at);
    nbUrls.forEach((u) => URL.revokeObjectURL(u));
    nbUrls = [];
    const grid = document.getElementById("nbGrid"), list = document.getElementById("nbList");
    grid.querySelectorAll(".tile").forEach((n) => n.remove());
    list.innerHTML = "";
    items.forEach((x) => {
      const el = document.createElement("div");
      const del = document.createElement("button");
      del.type = "button"; del.className = "del"; del.textContent = "×"; del.setAttribute("aria-label", "Delete");
      del.onclick = async () => { if (confirm("Delete this item?")) { await window.eireneNotes.del(x.id); renderNotes(); } };
      if (x.blob) {
        const url = URL.createObjectURL(x.blob);
        nbUrls.push(url);
        const video = x.mime.startsWith("video");
        const media = document.createElement(video ? "video" : "img");
        media.src = url;
        media.onclick = () => {
          const v = document.getElementById("nbView"), big = document.createElement(video ? "video" : "img");
          big.src = url; big.controls = true;
          v.replaceChildren(big);
          v.classList.add("open");
          v.onclick = (e) => { if (e.target === v) { v.classList.remove("open"); v.replaceChildren(); } };
        };
        el.className = "tile";
        el.append(media, del);
        grid.append(el);
      } else {
        el.className = "note";
        el.innerHTML = clEsc(x.text).replace(/https?:\/\/\S+/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
        el.append(del);
        list.append(el);
      }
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
    populateFoodSelect();
    bindEvents();
    bindClasses();
    bindProfileCard();
    bindHealth();
    bindExtras();
    document.getElementById("sleepDateInput").addEventListener("change", loadSleep);
    document.getElementById("saveSleepBtn")?.addEventListener("click", () => setTimeout(updateSleepPreview));
    updateSleepPreview();
    startQuoteRotation();
    renderAll();
    renderClasses();
    renderHealth();
    loadSleep();
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  init();
})();

// Notebook storage and full backup (no accounts or API keys)
(() => {
  "use strict";
  const open = (name, version, store, options) => new Promise((resolve, reject) => {
    const req = indexedDB.open(name, version);
    req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(store)) req.result.createObjectStore(store, options); };
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
  });
  const run = async (db, store, mode, fn) => new Promise((resolve, reject) => {
    const tx = db.transaction(store, mode), r = fn(tx.objectStore(store));
    tx.oncomplete = () => { db.close(); resolve(r?.result); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  });
  const notes = async (mode, fn) => run(await open("eirene_notes", 1, "items", { keyPath: "id" }), "items", mode, fn);
  const main = async (mode, fn) => run(await open("chlng", 3, "state"), "state", mode, fn);
  window.eireneNotes = { all: () => notes("readonly", (s) => s.getAll()), put: (x) => notes("readwrite", (s) => s.put(x)), del: (id) => notes("readwrite", (s) => s.delete(id)) };

  const toData = (blob) => new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = () => reject(r.error); r.readAsDataURL(blob); });
  async function build() {
    const state = await main("readonly", (s) => s.get("main"));
    const list = await window.eireneNotes.all();
    for (const x of list) if (x.blob) { x.data = await toData(x.blob); delete x.blob; }
    const name = `eirene-backup-${new Date().toLocaleDateString("en-CA")}.txt`;
    return new File([JSON.stringify({ eirene: 2, state: state || {}, notes: list })], name, { type: "text/plain" });
  }
  function download(file) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    a.click();
  }
  document.getElementById("exportDataBtn")?.addEventListener("click", async () => download(await build()));
  let ready = null;
  document.getElementById("driveBtn")?.addEventListener("click", async () => {
    try {
      const file = ready || (await build());
      ready = file;
      if (!navigator.canShare?.({ files: [file] })) { download(file); alert("Sharing is not supported here. The file is in Downloads; upload it in the Drive app."); return; }
      await navigator.share({ files: [file] });
      ready = null;
    } catch (e) {
      if (e.name === "NotAllowedError") alert("Backup is ready. Tap Save to Google Drive once more.");
      else { ready = null; if (e.name !== "AbortError") alert("Could not share. Use Save to phone instead."); }
    }
  });
  document.getElementById("importDataInput")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const json = JSON.parse(await file.text());
      const state = json.eirene ? json.state : json;
      if (!state || typeof state !== "object" || !(state.days || state.profile || state.classes)) throw new Error("bad");
      if (!confirm("Replace current records with this backup?")) return;
      const list = json.notes || [];
      for (const x of list) if (x.data) { x.blob = await (await fetch(x.data)).blob(); delete x.data; }
      await main("readwrite", (s) => s.put(state, "main"));
      if (json.eirene) await notes("readwrite", (s) => { s.clear(); list.forEach((x) => s.put(x)); });
      try { localStorage.setItem("chlng_state_backup", JSON.stringify(state)); } catch { localStorage.removeItem("chlng_state_backup"); }
      location.reload();
    } catch { alert("This is not a valid Eirene backup file."); }
    e.target.value = "";
  });
  navigator.storage?.persist?.();
})();
