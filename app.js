(() => {
  "use strict";

  const _u = [50,21,28,31,5,71,171,164,246,246,195,212,128,210,211,172,173,189,189,241,133,130,153,212,113,121,98,114,127,65,95,91,95,36,60,60,121,57,75,14,93,75,208,198,205,205,177,146,220,227,225,142,160,140,182,176,183,156,130,160,148,106,52,70,89,22,29,23,113,10,44,61,37,116,80,35,2,76,47,198,207,212,192,197,234,233,245,255,136,162,135,226,239,179,189,162,171,76,64,74,87,43,86,83,11,75,33,37,32,19,25,85,11,3,75,41,220,249,167,241,232,219,222,214,249,143,169,252,170,148,138,208,145,148,96,54,35,47,16,31,29,7,10,119,123,103,126,44,15,3,19,23,231,180,228,229,235,192,138,220,207,181,184,186,162,224,135,152,132];
  const CSV_URL = _u.map((b, i) => String.fromCharCode(b ^ ((0x5A + i * 7) & 0xFF))).join("");

  const I18N = {
    el: {
      pageTitle: "Μετεωρολογικός Σταθμός Ταυρωνίτη — Εσπερινό ΕΠΑΛ Πλατανιά",
      metaDesc: "Ζωντανά μετεωρολογικά δεδομένα και ιστορικά διαγράμματα ανά ημέρα, εβδομάδα, μήνα και έτος από τον Μετεωρολογικό Σταθμό Ταυρωνίτη (Εσπερινό ΕΠΑΛ Πλατανιά).",
      stationName: "Μετεωρολογικός Σταθμός Ταυρωνίτη",
      schoolName: "Εσπερινό ΕΠΑΛ Πλατανιά",
      liveStatusTitle: "Τελευταία μέτρηση σταθμού",
      loading: "Φόρτωση...",
      refresh: "Ανανέωση",
      refreshTitle: "Ανανέωση δεδομένων",
      langBtn: "EN",
      langTitle: "Switch to English",
      themeTitle: "Εναλλαγή θέματος",
      themeAria: "Εναλλαγή φωτεινού/σκοτεινού θέματος",
      liveHeading: "Τρέχουσες Συνθήκες",
      liveSourceDefault: "Πηγή: Εσπερινό ΕΠΑΛ Πλατανιά (15λεπτη καταγραφή)",
      kpiTemp: "Θερμοκρασία αέρα",
      kpiHum: "Υγρασία αέρα",
      kpiWind: "Άνεμος",
      kpiPres: "Ατμοσφαιρική πίεση",
      kpiRday: "Βροχή ημέρας",
      kpiR5m: "Βροχή 5-λέπτου",
      compassTitle: "Πυξίδα διεύθυνσης ανέμου",
      compassN: "Β",
      compassE: "Α",
      compassS: "Ν",
      compassW: "Δ",
      periodToolbarAria: "Επιλογή χρονικής περιόδου",
      periodTabsAria: "Χρονική περίοδος",
      tabDay: "Ημέρα",
      tabWeek: "Εβδομάδα",
      tabMonth: "Μήνας",
      tabYear: "Έτος",
      prev: "◀ Προηγ.",
      prevAria: "Προηγούμενη περίοδος",
      next: "Επόμ. ▶",
      nextAria: "Επόμενη περίοδος",
      pickDayAria: "Επιλογή ημέρας",
      pickMonthAria: "Επιλογή μήνα",
      pickYearAria: "Επιλογή έτους",
      todayBtn: "Σήμερα",
      summaryAria: "Σύνοψη περιόδου",
      sumTemp: "Θερμοκρασία (Ελάχ / Μέση / Μέγ)",
      sumHum: "Μέση Υγρασία",
      sumWind: "Μέγιστος Άνεμος & Επικρ. Διεύθ.",
      sumRain: "Συνολική Βροχή",
      sumPres: "Εύρος Πίεσης",
      sumCount: "Καταγραφές",
      chartjsFallback: "⚠️ Δεν ήταν δυνατή η φόρτωση της βιβλιοθήκης γραφημάτων. Ελέγξτε τη σύνδεσή σας στο διαδίκτυο.",
      chartsAria: "Μετεωρολογικά διαγράμματα",
      chTemp: "Θερμοκρασία αέρα (°C)",
      chHum: "Υγρασία αέρα (%)",
      chWind: "Ταχύτητα ανέμου (km/h)",
      chWindrose: "Ανεμολόγιο — Διεύθυνση ανέμου (%)",
      subWindrose: "Κατανομή συχνότητας",
      chPres: "Ατμοσφαιρική πίεση (hPa)",
      chRain: "Βροχόπτωση (mm)",
      footerAuto: "Αυτόματη συλλογή ανά 15 λεπτά",
      footerSource: "Πηγή δεδομένων: Εσπερινό ΕΠΑΛ Πλατανιά",
      // Dynamic texts
      updated: "Ενημέρωση",
      liveData: "Ζωντανά μετεωρολογικά δεδομένα",
      archivedData: "Αρχειοθετημένη λήψη (ανά 15')",
      dewPoint: "Σημ. δρόσου",
      today: "Σήμερα",
      direction: "Διεύθυνση",
      trend: "Τάση",
      trendUp: "Ανοδική",
      trendDown: "Καθοδική",
      trendSteady: "Σταθερή",
      presHigh: "Υψηλή πίεση",
      presLow: "Χαμηλή πίεση",
      lastRecord: "Τελευταία καταγραφή",
      noRecentRain: "Χωρίς πρόσφατη βροχή",
      beaufort: [
        "Άπνοια", "Σχεδόν άπνοια", "Πολύ ασθενής", "Ασθενής", "Μέτριος",
        "Ισχυρός", "Δυνατός", "Σφοδρός", "Θυελλώδης", "Πολύ θυελλώδης",
        "Βίαιη θύελλα", "Έντονη θύελλα", "Τυφώνας",
      ],
      humDry: "Ξηρή ατμόσφαιρα",
      humComfort: "Άνετα επίπεδα",
      humElevated: "Αυξημένη υγρασία",
      humHigh: "Υψηλή υγρασία",
      rainNone: "Χωρίς βροχή",
      rainLight: "Ασθενής βροχόπτωση",
      rainModerate: "Μέτρια βροχόπτωση",
      rainHeavy: "Ισχυρή βροχόπτωση",
      sub15: "15λεπτες μετρήσεις",
      subHourly: "Ωριαίοι μέσοι όροι",
      subDaily: "Ημερήσιες συνόψεις",
      subMonthly: "Μηνιαίες συνόψεις",
      subRainDay: "5-λέπτου & ημέρας",
      subRainCum: "Αθροιστική βροχόπτωση",
      sTemp: "Θερμοκρασία (°C)",
      sHum: "Υγρασία (%)",
      sWindSpeed: "Ταχύτητα (km/h)",
      sPres: "Πίεση (hPa)",
      sRain5m: "Βροχή 5-λέπτου (mm)",
      sRainDayTotal: "Συνολική βροχή ημέρας (mm)",
      sRainDaily: "Ημερήσια βροχόπτωση (mm)",
      sRainMonthly: "Μηνιαία βροχή (mm)",
      sMaxC: "Μέγιστη (°C)",
      sAvgC: "Μέση (°C)",
      sMinC: "Ελάχιστη (°C)",
      sMaxPct: "Μέγιστη (%)",
      sAvgPct: "Μέση (%)",
      sMinPct: "Ελάχιστη (%)",
      sMaxKmh: "Μέγιστος (km/h)",
      sAvgKmh: "Μέσος (km/h)",
      sMaxHpa: "Μέγιστη (hPa)",
      sAvgHpa: "Μέση (hPa)",
      sMinHpa: "Ελάχιστη (hPa)",
      sAvgHum: "Μέση Υγρασία (%)",
      sAvgPres: "Μέση Πίεση (hPa)",
      sFreq: "Συχνότητα (%)",
      axisDayMm: "Ημέρας (mm)",
      yearLabel: "Έτος",
      archiveNotice: "Η αυτόματη αρχειοθέτηση ξεκίνησε στις {date} και εμπλουτίζεται κάθε 15 λεπτά. Καθώς συλλέγονται νέες ημέρες, οι προβολές Εβδομάδας, Μήνα και Έτους θα γεμίζουν αυτόματα.",
      monthNames: [
        "Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάιος", "Ιούνιος",
        "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος",
      ],
      monthShort: ["Ιαν", "Φεβ", "Μαρ", "Απρ", "Μαΐ", "Ιουν", "Ιουλ", "Αυγ", "Σεπ", "Οκτ", "Νοε", "Δεκ"],
    },
    en: {
      pageTitle: "Tavronitis Weather Station — Platanias Evening Vocational High School",
      metaDesc: "Live weather data and historical charts by day, week, month and year from the Tavronitis Weather Station (Platanias Evening Vocational High School).",
      stationName: "Tavronitis Weather Station",
      schoolName: "Platanias Evening Vocational High School",
      liveStatusTitle: "Latest station reading",
      loading: "Loading...",
      refresh: "Refresh",
      refreshTitle: "Refresh data",
      langBtn: "EL",
      langTitle: "Αλλαγή σε Ελληνικά",
      themeTitle: "Toggle theme",
      themeAria: "Toggle light/dark theme",
      liveHeading: "Current Conditions",
      liveSourceDefault: "Source: Platanias Evening Vocational High School (15-minute logging)",
      kpiTemp: "Air temperature",
      kpiHum: "Air humidity",
      kpiWind: "Wind",
      kpiPres: "Atmospheric pressure",
      kpiRday: "Daily rainfall",
      kpiR5m: "5-minute rainfall",
      compassTitle: "Wind direction compass",
      compassN: "N",
      compassE: "E",
      compassS: "S",
      compassW: "W",
      periodToolbarAria: "Time period selection",
      periodTabsAria: "Time period",
      tabDay: "Day",
      tabWeek: "Week",
      tabMonth: "Month",
      tabYear: "Year",
      prev: "◀ Prev",
      prevAria: "Previous period",
      next: "Next ▶",
      nextAria: "Next period",
      pickDayAria: "Select day",
      pickMonthAria: "Select month",
      pickYearAria: "Select year",
      todayBtn: "Today",
      summaryAria: "Period summary",
      sumTemp: "Temperature (Min / Avg / Max)",
      sumHum: "Average Humidity",
      sumWind: "Max Wind & Prevailing Dir.",
      sumRain: "Total Rainfall",
      sumPres: "Pressure Range",
      sumCount: "Records",
      chartjsFallback: "⚠️ The charts library could not be loaded. Please check your internet connection.",
      chartsAria: "Weather charts",
      chTemp: "Air temperature (°C)",
      chHum: "Air humidity (%)",
      chWind: "Wind speed (km/h)",
      chWindrose: "Wind rose — Wind direction (%)",
      subWindrose: "Frequency distribution",
      chPres: "Atmospheric pressure (hPa)",
      chRain: "Rainfall (mm)",
      footerAuto: "Automatic collection every 15 minutes",
      footerSource: "Data source: Platanias Evening Vocational High School",
      // Dynamic texts
      updated: "Updated",
      liveData: "Live weather data",
      archivedData: "Archived reading (every 15')",
      dewPoint: "Dew point",
      today: "Today",
      direction: "Direction",
      trend: "Trend",
      trendUp: "Rising",
      trendDown: "Falling",
      trendSteady: "Steady",
      presHigh: "High pressure",
      presLow: "Low pressure",
      lastRecord: "Last recorded",
      noRecentRain: "No recent rain",
      beaufort: [
        "Calm", "Light air", "Light breeze", "Gentle breeze", "Moderate breeze",
        "Fresh breeze", "Strong breeze", "Near gale", "Gale", "Strong gale",
        "Storm", "Violent storm", "Hurricane",
      ],
      humDry: "Dry air",
      humComfort: "Comfortable",
      humElevated: "Elevated humidity",
      humHigh: "High humidity",
      rainNone: "No rain",
      rainLight: "Light rain",
      rainModerate: "Moderate rain",
      rainHeavy: "Heavy rain",
      sub15: "15-minute readings",
      subHourly: "Hourly averages",
      subDaily: "Daily summaries",
      subMonthly: "Monthly summaries",
      subRainDay: "5-minute & daily",
      subRainCum: "Cumulative rainfall",
      sTemp: "Temperature (°C)",
      sHum: "Humidity (%)",
      sWindSpeed: "Speed (km/h)",
      sPres: "Pressure (hPa)",
      sRain5m: "5-minute rain (mm)",
      sRainDayTotal: "Total daily rain (mm)",
      sRainDaily: "Daily rainfall (mm)",
      sRainMonthly: "Monthly rainfall (mm)",
      sMaxC: "Max (°C)",
      sAvgC: "Avg (°C)",
      sMinC: "Min (°C)",
      sMaxPct: "Max (%)",
      sAvgPct: "Avg (%)",
      sMinPct: "Min (%)",
      sMaxKmh: "Max (km/h)",
      sAvgKmh: "Avg (km/h)",
      sMaxHpa: "Max (hPa)",
      sAvgHpa: "Avg (hPa)",
      sMinHpa: "Min (hPa)",
      sAvgHum: "Avg Humidity (%)",
      sAvgPres: "Avg Pressure (hPa)",
      sFreq: "Frequency (%)",
      axisDayMm: "Daily (mm)",
      yearLabel: "Year",
      archiveNotice: "Automatic archiving started on {date} and is updated every 15 minutes. As new days are collected, the Week, Month and Year views will fill in automatically.",
      monthNames: [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December",
      ],
      monthShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    },
  };

  let currentLang = localStorage.getItem("tavronitis_lang") === "en" ? "en" : "el";

  function tr(key) {
    const dict = I18N[currentLang] || I18N.el;
    return dict[key] !== undefined ? dict[key] : (I18N.el[key] !== undefined ? I18N.el[key] : key);
  }

  // Greek compass letters -> English (Β=N, Α=E, Ν=S, Δ=W), e.g. ΒΒΑ -> NNE
  const COMPASS_EL_TO_EN = { "Β": "N", "Α": "E", "Ν": "S", "Δ": "W" };
  function dirLabel(dir) {
    if (!dir) return dir;
    if (currentLang !== "en") return dir;
    return [...dir].map((ch) => COMPASS_EL_TO_EN[ch] || ch).join("");
  }

  function applyStaticLanguage() {
    document.documentElement.lang = currentLang;
    document.title = tr("pageTitle");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", tr("metaDesc"));
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = tr(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.setAttribute("title", tr(el.dataset.i18nTitle));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", tr(el.dataset.i18nAria));
    });
  }

  function initLanguage() {
    applyStaticLanguage();
  }

  async function toggleLanguage() {
    currentLang = currentLang === "el" ? "en" : "el";
    localStorage.setItem("tavronitis_lang", currentLang);
    applyStaticLanguage();
    updateArchiveNotice();
    await renderLiveCards();
    await renderActivePeriod();
  }

  const COMPASS_16 = [
    "Β", "ΒΒΑ", "ΒΑ", "ΑΒΑ", "Α", "ΑΝΑ", "ΝΑ", "ΝΝΑ",
    "Ν", "ΝΝΔ", "ΝΔ", "ΔΝΔ", "Δ", "ΔΒΔ", "ΒΔ", "ΒΒΔ",
  ];
  const COMPASS_8 = ["Β", "ΒΑ", "Α", "ΝΑ", "Ν", "ΝΔ", "Δ", "ΒΔ"];
  const COMPASS_DEGREES = {
    Β: 0, ΒΒΑ: 22.5, ΒΑ: 45, ΑΒΑ: 67.5, Α: 90, ΑΝΑ: 112.5, ΝΑ: 135, ΝΝΑ: 157.5,
    Ν: 180, ΝΝΔ: 202.5, ΝΔ: 225, ΔΝΔ: 247.5, Δ: 270, ΔΒΔ: 292.5, ΒΔ: 315, ΒΒΔ: 337.5,
    N: 0, NNE: 22.5, NE: 45, ENE: 67.5, E: 90, ESE: 112.5, SE: 135, SSE: 157.5,
    S: 180, SSW: 202.5, SW: 225, WSW: 247.5, W: 270, WNW: 292.5, NW: 315, NNW: 337.5,
  };

  const state = {
    period: "day", // day | week | month | year
    anchorDate: "", // YYYY-MM-DD
    index: null,
    latest: null,
    liveOverride: null,
    daily: [],
    monthCache: new Map(),
    charts: {},
  };

  // --- Utilities ---
  const $ = (id) => document.getElementById(id);

  function fmtNum(val, digits = 1) {
    if (val === null || val === undefined || Number.isNaN(val)) return "--";
    return Number(val).toLocaleString(currentLang === "en" ? "en-GB" : "el-GR", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  }

  function todayAthensYMD() {
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/Athens",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).formatToParts(new Date());
      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      return `${map.year}-${map.month}-${map.day}`;
    } catch {
      return new Date().toISOString().slice(0, 10);
    }
  }

  function formatDisplayDateTime(iso) {
    if (!iso) return "--";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString(currentLang === "en" ? "en-GB" : "el-GR", {
      timeZone: "Europe/Athens",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function formatDisplayDate(ymd) {
    if (!ymd) return "--";
    const [y, m, d] = ymd.split("-");
    return `${d}/${m}/${y}`;
  }

  function addDays(ymd, delta) {
    const [y, m, d] = ymd.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + delta));
    return dt.toISOString().slice(0, 10);
  }

  function getMondayOfWeek(ymd) {
    const [y, m, d] = ymd.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const day = dt.getUTCDay(); // 0=Sun..6=Sat
    const diff = day === 0 ? -6 : 1 - day;
    dt.setUTCDate(dt.getUTCDate() + diff);
    return dt.toISOString().slice(0, 10);
  }

  function dewPoint(temp, hum) {
    if (temp === null || hum === null || hum <= 0) return null;
    const a = 17.625;
    const b = 243.04;
    const gamma = Math.log(hum / 100) + (a * temp) / (b + temp);
    return (b * gamma) / (a - gamma);
  }

  function beaufortInfo(kmh) {
    if (kmh === null || kmh === undefined) return "--";
    const limits = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118];
    const labels = tr("beaufort");
    let bf = 12;
    for (let i = 0; i < limits.length; i += 1) {
      if (kmh < limits[i]) {
        bf = i;
        break;
      }
    }
    return `${bf} Bf — ${labels[bf]}`;
  }

  function humidityComfort(hum) {
    if (hum === null) return "--";
    if (hum < 30) return tr("humDry");
    if (hum <= 65) return tr("humComfort");
    if (hum <= 80) return tr("humElevated");
    return tr("humHigh");
  }

  function rainIntensityLabel(r5m) {
    if (r5m === null) return "--";
    if (r5m <= 0) return tr("rainNone");
    if (r5m < 0.25) return tr("rainLight");
    if (r5m < 1.0) return tr("rainModerate");
    return tr("rainHeavy");
  }

  // --- CSV Parser (RFC-4180 compliant enough for Google Sheets) ---
  function parseCsvRows(text) {
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i += 1) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"' && text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field.trim());
        field = "";
      } else if (ch === "\n") {
        row.push(field.trim());
        if (row.some((c) => c !== "")) rows.push(row);
        row = [];
        field = "";
      } else if (ch !== "\r") {
        field += ch;
      }
    }
    if (field.length > 0 || row.length > 0) {
      row.push(field.trim());
      if (row.some((c) => c !== "")) rows.push(row);
    }
    return rows;
  }

  function parseGreekTimestampToISO(raw) {
    if (!raw) return null;
    const m = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
    if (!m) return null;
    const [, dd, mm, yyyy, hh, min, sec = "00"] = m;
    // Build ISO string assuming Europe/Athens (+02:00 / +03:00 approximated via Date)
    const pad = (n) => String(n).padStart(2, "0");
    // Determine Athens offset for that date
    const probe = new Date(Date.UTC(Number(yyyy), Number(mm) - 1, Number(dd), Number(hh), Number(min)));
    let offset = "+02:00";
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Europe/Athens",
        timeZoneName: "shortOffset",
      }).formatToParts(probe);
      const tzName = parts.find((p) => p.type === "timeZoneName")?.value || "";
      if (tzName.includes("+3")) offset = "+03:00";
    } catch {
      offset = "+02:00";
    }
    return `${yyyy}-${pad(mm)}-${pad(dd)}T${pad(hh)}:${pad(min)}:${pad(sec)}${offset}`;
  }

  function parseLiveCsvToSnapshot(csvText) {
    const rows = parseCsvRows(csvText);
    if (!rows.length) return null;
    const snap = {
      t: null,
      fetched_at: null,
      temp: null,
      hum: null,
      ws: null,
      wd: null,
      wdeg: null,
      pres: null,
      rday: null,
      rday_at: null,
      r5m: null,
      extra: {},
    };
    const coreTs = [];
    const numOrNull = (s) => {
      if (!s || ["-", "--", "n/a"].includes(s.toLowerCase())) return null;
      const n = Number(s.replace(",", "."));
      return Number.isFinite(n) ? n : null;
    };

    for (let i = 0; i < rows.length; i += 1) {
      const [label = "", val = "", unit = "", ts = ""] = rows[i];
      const norm = label.replace(/\s+/g, " ").toLowerCase();
      if (i === 0 && norm === "μέτρηση") continue;
      if (norm.includes("τελευταία επιτυχής λήψη")) {
        snap.fetched_at = parseGreekTimestampToISO(val);
        continue;
      }
      const iso = parseGreekTimestampToISO(ts);
      if (norm === "θερμοκρασία αέρα") {
        snap.temp = numOrNull(val);
        if (iso && snap.temp !== null) coreTs.push(iso);
      } else if (norm === "υγρασία αέρα") {
        snap.hum = numOrNull(val);
        if (iso && snap.hum !== null) coreTs.push(iso);
      } else if (norm === "ταχύτητα ανέμου") {
        snap.ws = numOrNull(val);
        if (iso && snap.ws !== null) coreTs.push(iso);
      } else if (norm === "διεύθυνση ανέμου") {
        const up = val.toUpperCase();
        snap.wd = up || null;
        snap.wdeg = COMPASS_DEGREES[up] ?? null;
        if (iso && snap.wd) coreTs.push(iso);
      } else if (norm === "ατμοσφαιρική πίεση") {
        snap.pres = numOrNull(val);
        if (iso && snap.pres !== null) coreTs.push(iso);
      } else if (norm === "βροχή ημέρας") {
        snap.rday = numOrNull(val);
        snap.rday_at = iso;
      } else if (norm === "πρόσφατη ποσότητα βροχής 5-λέπτου") {
        snap.r5m = numOrNull(val);
      } else if (label) {
        snap.extra[label] = { value: numOrNull(val) ?? val, unit, at: iso };
      }
    }

    if ([snap.temp, snap.hum, snap.ws, snap.pres].every((v) => v === null)) {
      return null;
    }
    snap.t = coreTs.length ? coreTs.sort().at(-1) : snap.fetched_at;
    return snap;
  }

  // --- Data Fetching ---
  async function fetchJson(url) {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return res.json();
  }

  async function loadMonth(ym) {
    if (state.monthCache.has(ym)) return state.monthCache.get(ym);
    if (state.index?.months && !state.index.months.includes(ym)) {
      state.monthCache.set(ym, []);
      return [];
    }
    try {
      const data = await fetchJson(`data/months/${ym}.json`);
      const recs = Array.isArray(data?.records) ? data.records : [];
      state.monthCache.set(ym, recs);
      return recs;
    } catch {
      state.monthCache.set(ym, []);
      return [];
    }
  }

  async function refreshLiveFromSheet() {
    try {
      const res = await fetch(`${CSV_URL}&_t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return false;
      const text = await res.text();
      const live = parseLiveCsvToSnapshot(text);
      if (!live) return false;
      state.liveOverride = live;
      return true;
    } catch {
      return false;
    }
  }

  function getEffectiveLatest() {
    if (!state.liveOverride) return state.latest;
    if (!state.latest) return state.liveOverride;
    return state.liveOverride.t >= state.latest.t ? state.liveOverride : state.latest;
  }

  function mergeLiveIntoRecords(records) {
    const live = state.liveOverride;
    if (!live || !live.t) return records;
    const exists = records.some((r) => r.t === live.t);
    if (exists) return records;
    const merged = [
      ...records,
      {
        t: live.t,
        temp: live.temp,
        hum: live.hum,
        ws: live.ws,
        wd: live.wd,
        wdeg: live.wdeg,
        pres: live.pres,
        rday: live.rday,
        r5m: live.r5m,
      },
    ];
    merged.sort((a, b) => a.t.localeCompare(b.t));
    return merged;
  }

  // --- Live KPI Rendering ---
  async function renderLiveCards() {
    const snap = getEffectiveLatest();
    if (!snap) return;

    $("live-time-text").textContent = `${tr("updated")}: ${formatDisplayDateTime(snap.t)}`;
    $("live-source-meta").textContent = state.liveOverride && state.liveOverride.t === snap.t
      ? `${tr("liveData")} · ${snap.t ? snap.t.slice(11, 16) : "--:--"}`
      : tr("archivedData");

    $("kpi-temp").textContent = fmtNum(snap.temp, 1);
    const dp = dewPoint(snap.temp, snap.hum);
    $("kpi-dewpoint").textContent = `${tr("dewPoint")}: ${dp !== null ? `${fmtNum(dp, 1)} °C` : "--"}`;

    // Today's min/max from today's month records
    const todayYmd = snap.t ? snap.t.slice(0, 10) : todayAthensYMD();
    const todayMonth = await loadMonth(todayYmd.slice(0, 7));
    const todayRecs = mergeLiveIntoRecords(todayMonth).filter((r) => r.t.startsWith(todayYmd));
    const tempsToday = todayRecs.map((r) => r.temp).filter((v) => v !== null && v !== undefined);
    if (tempsToday.length) {
      $("kpi-temp-minmax").textContent = `${tr("today")}: ${fmtNum(Math.min(...tempsToday), 1)}° / ${fmtNum(Math.max(...tempsToday), 1)}°`;
    } else {
      $("kpi-temp-minmax").textContent = `${tr("today")}: -- / --`;
    }

    $("kpi-hum").textContent = fmtNum(snap.hum, 0);
    $("kpi-hum-bar").style.width = `${Math.max(0, Math.min(100, snap.hum ?? 0))}%`;
    $("kpi-hum-comfort").textContent = humidityComfort(snap.hum);

    $("kpi-ws").textContent = fmtNum(snap.ws, 1);
    $("kpi-wd-text").textContent = `${tr("direction")}: ${dirLabel(snap.wd) || "--"}`;
    $("kpi-beaufort").textContent = beaufortInfo(snap.ws);
    const deg = snap.wdeg ?? 0;
    $("compass-arrow").setAttribute("transform", `rotate(${deg} 32 32)`);

    $("kpi-pres").textContent = fmtNum(snap.pres, 1);
    const trendEl = $("kpi-pres-trend");
    trendEl.className = "badge badge-neutral";
    let trendText = `${tr("trend")}: --`;
    if (todayRecs.length >= 2 && snap.pres !== null) {
      const targetTime = new Date(snap.t).getTime() - 3600 * 1000;
      const older = todayRecs.find((r) => r.pres !== null && new Date(r.t).getTime() <= targetTime) || todayRecs[0];
      if (older && older.pres !== null && older.t !== snap.t) {
        const diff = snap.pres - older.pres;
        if (diff >= 0.5) {
          trendText = `↑ ${tr("trendUp")} (+${fmtNum(diff, 1)})`;
          trendEl.className = "badge badge-up";
        } else if (diff <= -0.5) {
          trendText = `↓ ${tr("trendDown")} (${fmtNum(diff, 1)})`;
          trendEl.className = "badge badge-down";
        } else {
          trendText = `→ ${tr("trendSteady")}`;
        }
      }
    }
    trendEl.textContent = trendText;
    $("kpi-pres-context").textContent = snap.pres !== null
      ? (snap.pres >= 1013.25 ? tr("presHigh") : tr("presLow"))
      : "--";

    $("kpi-rday").textContent = fmtNum(snap.rday, 2);
    $("kpi-rday-at").textContent = snap.rday_at
      ? `${tr("lastRecord")}: ${formatDisplayDateTime(snap.rday_at)}`
      : tr("noRecentRain");

    $("kpi-r5m").textContent = fmtNum(snap.r5m, 3);
    $("kpi-rain-intensity").textContent = rainIntensityLabel(snap.r5m);

    // Extra dynamic metrics if any
    const extraWrap = $("extra-metrics");
    const extraEntries = Object.entries(snap.extra || {});
    if (extraEntries.length) {
      extraWrap.innerHTML = extraEntries
        .map(([k, v]) => `<div class="extra-chip"><strong>${k}:</strong> ${v.value} ${v.unit || ""}</div>`)
        .join("");
      extraWrap.classList.remove("hidden");
    } else {
      extraWrap.classList.add("hidden");
    }
  }

  // --- Dataset Builders per Period ---
  function computeDayRainSeries(dayRecs, prevRec) {
    const hasRday = dayRecs.some((r) => r.rday !== null && r.rday !== undefined);
    if (hasRday) {
      let prevVal = null;
      const firstWithRday = dayRecs.find((r) => r.rday !== null && r.rday !== undefined);
      if (prevRec && prevRec.rday !== null && prevRec.rday !== undefined && firstWithRday) {
        const dtMs = new Date(firstWithRday.t).getTime() - new Date(prevRec.t).getTime();
        if (Number.isFinite(dtMs) && dtMs >= 0 && dtMs <= 6 * 3600 * 1000) {
          prevVal = Number(prevRec.rday);
        }
      }
      let total = 0;
      const series = dayRecs.map((r) => {
        if (r.rday === null || r.rday === undefined) return Number(total.toFixed(2));
        const cur = Number(r.rday);
        if (prevVal === null) {
          total += Math.max(0, cur);
        } else if (cur >= prevVal - 1e-6) {
          total += Math.max(0, cur - prevVal);
        } else {
          total += Math.max(0, cur);
        }
        prevVal = cur;
        return Number(total.toFixed(2));
      });
      return { series, total: Number(total.toFixed(2)) };
    }
    const r5ms = dayRecs.map((r) => r.r5m).filter((v) => v !== null && v !== undefined);
    if (r5ms.length) {
      let running = 0;
      const series = dayRecs.map((r) => {
        running += Number(r.r5m || 0);
        return Number(running.toFixed(2));
      });
      return { series, total: Number(running.toFixed(2)) };
    }
    return { series: dayRecs.map(() => null), total: null };
  }

  async function buildDayDataset(ymd) {
    const prevYmd = addDays(ymd, -1);
    const monthsToLoad = [...new Set([prevYmd.slice(0, 7), ymd.slice(0, 7)])];
    const loaded = [];
    for (const m of monthsToLoad) {
      loaded.push(...(await loadMonth(m)));
    }
    const mergedAll = mergeLiveIntoRecords(loaded);
    const recs = mergedAll.filter((r) => r.t.startsWith(ymd));
    const prevDayRecs = mergedAll.filter((r) => r.t.startsWith(prevYmd) && r.rday !== null && r.rday !== undefined);
    const prevRec = prevDayRecs.length ? prevDayRecs[prevDayRecs.length - 1] : null;

    const labels = recs.map((r) => r.t.slice(11, 16));
    const windCounts = {};
    recs.forEach((r) => {
      if (r.wd) windCounts[r.wd] = (windCounts[r.wd] || 0) + 1;
    });

    const temps = recs.map((r) => r.temp).filter((v) => v !== null);
    const hums = recs.map((r) => r.hum).filter((v) => v !== null);
    const winds = recs.map((r) => r.ws).filter((v) => v !== null);
    const press = recs.map((r) => r.pres).filter((v) => v !== null);
    const { series: dayRainSeries, total: rainTotal } = computeDayRainSeries(recs, prevRec);

    return {
      mode: "day",
      subtitle: tr("sub15"),
      labels,
      tempSeries: [{ label: tr("sTemp"), data: recs.map((r) => r.temp), color: "#ef4444", fill: true }],
      humSeries: [{ label: tr("sHum"), data: recs.map((r) => r.hum), color: "#0ea5e9", fill: true }],
      windSeries: [{ label: tr("sWindSpeed"), data: recs.map((r) => r.ws), color: "#10b981", fill: true }],
      presSeries: [{ label: tr("sPres"), data: recs.map((r) => r.pres), color: "#8b5cf6", fill: false }],
      rainLabels: labels,
      rainBars: { label: tr("sRain5m"), data: recs.map((r) => r.r5m) },
      rainLine: { label: tr("sRainDayTotal"), data: dayRainSeries },
      windCounts,
      summary: {
        tempMin: temps.length ? Math.min(...temps) : null,
        tempAvg: temps.length ? temps.reduce((a, b) => a + b, 0) / temps.length : null,
        tempMax: temps.length ? Math.max(...temps) : null,
        humAvg: hums.length ? hums.reduce((a, b) => a + b, 0) / hums.length : null,
        windMax: winds.length ? Math.max(...winds) : null,
        rainTotal,
        presMin: press.length ? Math.min(...press) : null,
        presMax: press.length ? Math.max(...press) : null,
        count: recs.length,
      },
    };
  }

  async function buildWeekDataset(ymd) {
    const mon = getMondayOfWeek(ymd);
    const prevSun = addDays(mon, -1);
    const sun = addDays(mon, 6);
    const monthsToLoad = [...new Set([prevSun.slice(0, 7), mon.slice(0, 7), sun.slice(0, 7)])];
    const allRecs = [];
    for (const m of monthsToLoad) {
      allRecs.push(...(await loadMonth(m)));
    }
    const mergedWithPrev = mergeLiveIntoRecords(allRecs);
    const merged = mergedWithPrev.filter((r) => {
      const d = r.t.slice(0, 10);
      return d >= mon && d <= sun;
    });

    // Hourly bucket averaging when > 96 points, else raw
    const useHourly = merged.length > 96;
    const buckets = new Map();
    merged.forEach((r) => {
      const key = useHourly ? r.t.slice(0, 13) : r.t.slice(0, 16);
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(r);
    });

    const avg = (arr, k) => {
      const vals = arr.map((x) => x[k]).filter((v) => v !== null && v !== undefined);
      return vals.length ? Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2)) : null;
    };

    const keys = [...buckets.keys()].sort();
    const labels = keys.map((k) => {
      const d = k.slice(8, 10) + "/" + k.slice(5, 7);
      const h = useHourly ? `${k.slice(11, 13)}:00` : k.slice(11, 16);
      return `${d} ${h}`;
    });

    // Daily rain bars for the 7 days of the week
    const rainLabels = [];
    const rainDailyVals = [];
    for (let i = 0; i < 7; i += 1) {
      const d = addDays(mon, i);
      const prevD = addDays(d, -1);
      rainLabels.push(`${d.slice(8, 10)}/${d.slice(5, 7)}`);
      const dayRecs = merged.filter((r) => r.t.startsWith(d));
      const prevDayRecs = mergedWithPrev.filter((r) => r.t.startsWith(prevD) && r.rday !== null && r.rday !== undefined);
      const prevRec = prevDayRecs.length ? prevDayRecs[prevDayRecs.length - 1] : null;
      rainDailyVals.push(computeDayRainSeries(dayRecs, prevRec).total ?? 0);
    }

    const windCounts = {};
    merged.forEach((r) => {
      if (r.wd) windCounts[r.wd] = (windCounts[r.wd] || 0) + 1;
    });

    const temps = merged.map((r) => r.temp).filter((v) => v !== null);
    const hums = merged.map((r) => r.hum).filter((v) => v !== null);
    const winds = merged.map((r) => r.ws).filter((v) => v !== null);
    const press = merged.map((r) => r.pres).filter((v) => v !== null);

    return {
      mode: "week",
      subtitle: useHourly ? tr("subHourly") : tr("sub15"),
      labels,
      tempSeries: [{ label: tr("sTemp"), data: keys.map((k) => avg(buckets.get(k), "temp")), color: "#ef4444", fill: true }],
      humSeries: [{ label: tr("sHum"), data: keys.map((k) => avg(buckets.get(k), "hum")), color: "#0ea5e9", fill: true }],
      windSeries: [{ label: tr("sWindSpeed"), data: keys.map((k) => avg(buckets.get(k), "ws")), color: "#10b981", fill: true }],
      presSeries: [{ label: tr("sPres"), data: keys.map((k) => avg(buckets.get(k), "pres")), color: "#8b5cf6", fill: false }],
      rainLabels,
      rainBars: { label: tr("sRainDaily"), data: rainDailyVals },
      rainLine: null,
      windCounts,
      summary: {
        tempMin: temps.length ? Math.min(...temps) : null,
        tempAvg: temps.length ? temps.reduce((a, b) => a + b, 0) / temps.length : null,
        tempMax: temps.length ? Math.max(...temps) : null,
        humAvg: hums.length ? hums.reduce((a, b) => a + b, 0) / hums.length : null,
        windMax: winds.length ? Math.max(...winds) : null,
        rainTotal: merged.length ? rainDailyVals.reduce((a, b) => a + b, 0) : null,
        presMin: press.length ? Math.min(...press) : null,
        presMax: press.length ? Math.max(...press) : null,
        count: merged.length,
      },
    };
  }

  function buildMonthDataset(ym) {
    const days = state.daily.filter((d) => d.date.startsWith(ym));
    const labels = days.map((d) => d.date.slice(8, 10));
    const windCounts = {};
    days.forEach((d) => {
      Object.entries(d.wind_counts || {}).forEach(([k, v]) => {
        windCounts[k] = (windCounts[k] || 0) + v;
      });
    });

    const tMins = days.map((d) => d.temp_min).filter((v) => v !== null);
    const tAvgs = days.map((d) => d.temp_avg).filter((v) => v !== null);
    const tMaxs = days.map((d) => d.temp_max).filter((v) => v !== null);
    const hAvgs = days.map((d) => d.hum_avg).filter((v) => v !== null);
    const wMaxs = days.map((d) => d.ws_max).filter((v) => v !== null);
    const pMins = days.map((d) => d.pres_min).filter((v) => v !== null);
    const pMaxs = days.map((d) => d.pres_max).filter((v) => v !== null);
    const rains = days.map((d) => d.rain_total).filter((v) => v !== null);

    return {
      mode: "month",
      subtitle: tr("subDaily"),
      labels,
      tempSeries: [
        { label: tr("sMaxC"), data: days.map((d) => d.temp_max), color: "#ef4444", fill: false },
        { label: tr("sAvgC"), data: days.map((d) => d.temp_avg), color: "#f97316", fill: false },
        { label: tr("sMinC"), data: days.map((d) => d.temp_min), color: "#3b82f6", fill: false },
      ],
      humSeries: [
        { label: tr("sMaxPct"), data: days.map((d) => d.hum_max), color: "#0284c7", fill: false },
        { label: tr("sAvgPct"), data: days.map((d) => d.hum_avg), color: "#0ea5e9", fill: true },
        { label: tr("sMinPct"), data: days.map((d) => d.hum_min), color: "#7dd3fc", fill: false },
      ],
      windSeries: [
        { label: tr("sMaxKmh"), data: days.map((d) => d.ws_max), color: "#059669", fill: false },
        { label: tr("sAvgKmh"), data: days.map((d) => d.ws_avg), color: "#10b981", fill: true },
      ],
      presSeries: [
        { label: tr("sMaxHpa"), data: days.map((d) => d.pres_max), color: "#7c3aed", fill: false },
        { label: tr("sAvgHpa"), data: days.map((d) => d.pres_avg), color: "#8b5cf6", fill: false },
        { label: tr("sMinHpa"), data: days.map((d) => d.pres_min), color: "#c4b5fd", fill: false },
      ],
      rainLabels: labels,
      rainBars: { label: tr("sRainDaily"), data: days.map((d) => d.rain_total ?? 0) },
      rainLine: null,
      windCounts,
      summary: {
        tempMin: tMins.length ? Math.min(...tMins) : null,
        tempAvg: tAvgs.length ? tAvgs.reduce((a, b) => a + b, 0) / tAvgs.length : null,
        tempMax: tMaxs.length ? Math.max(...tMaxs) : null,
        humAvg: hAvgs.length ? hAvgs.reduce((a, b) => a + b, 0) / hAvgs.length : null,
        windMax: wMaxs.length ? Math.max(...wMaxs) : null,
        rainTotal: rains.length ? rains.reduce((a, b) => a + b, 0) : null,
        presMin: pMins.length ? Math.min(...pMins) : null,
        presMax: pMaxs.length ? Math.max(...pMaxs) : null,
        count: days.reduce((a, d) => a + (d.count || 0), 0),
      },
    };
  }

  function buildYearDataset(yearStr) {
    const days = state.daily.filter((d) => d.date.startsWith(`${yearStr}-`));
    const buckets = Array.from({ length: 12 }, () => []);
    days.forEach((d) => {
      const mIdx = Number(d.date.slice(5, 7)) - 1;
      if (mIdx >= 0 && mIdx < 12) buckets[mIdx].push(d);
    });

    const avgField = (arr, k) => {
      const vals = arr.map((x) => x[k]).filter((v) => v !== null && v !== undefined);
      return vals.length ? Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2)) : null;
    };
    const minField = (arr, k) => {
      const vals = arr.map((x) => x[k]).filter((v) => v !== null && v !== undefined);
      return vals.length ? Math.min(...vals) : null;
    };
    const maxField = (arr, k) => {
      const vals = arr.map((x) => x[k]).filter((v) => v !== null && v !== undefined);
      return vals.length ? Math.max(...vals) : null;
    };
    const sumField = (arr, k) => {
      const vals = arr.map((x) => x[k]).filter((v) => v !== null && v !== undefined);
      return vals.length ? Number(vals.reduce((a, b) => a + b, 0).toFixed(2)) : null;
    };

    const windCounts = {};
    days.forEach((d) => {
      Object.entries(d.wind_counts || {}).forEach(([k, v]) => {
        windCounts[k] = (windCounts[k] || 0) + v;
      });
    });

    const tMins = days.map((d) => d.temp_min).filter((v) => v !== null);
    const tAvgs = days.map((d) => d.temp_avg).filter((v) => v !== null);
    const tMaxs = days.map((d) => d.temp_max).filter((v) => v !== null);
    const hAvgs = days.map((d) => d.hum_avg).filter((v) => v !== null);
    const wMaxs = days.map((d) => d.ws_max).filter((v) => v !== null);
    const pMins = days.map((d) => d.pres_min).filter((v) => v !== null);
    const pMaxs = days.map((d) => d.pres_max).filter((v) => v !== null);
    const rains = days.map((d) => d.rain_total).filter((v) => v !== null);

    return {
      mode: "year",
      subtitle: tr("subMonthly"),
      labels: tr("monthShort"),
      tempSeries: [
        { label: tr("sMaxC"), data: buckets.map((b) => maxField(b, "temp_max")), color: "#ef4444", fill: false },
        { label: tr("sAvgC"), data: buckets.map((b) => avgField(b, "temp_avg")), color: "#f97316", fill: false },
        { label: tr("sMinC"), data: buckets.map((b) => minField(b, "temp_min")), color: "#3b82f6", fill: false },
      ],
      humSeries: [{ label: tr("sAvgHum"), data: buckets.map((b) => avgField(b, "hum_avg")), color: "#0ea5e9", fill: true }],
      windSeries: [
        { label: tr("sMaxKmh"), data: buckets.map((b) => maxField(b, "ws_max")), color: "#059669", fill: false },
        { label: tr("sAvgKmh"), data: buckets.map((b) => avgField(b, "ws_avg")), color: "#10b981", fill: true },
      ],
      presSeries: [{ label: tr("sAvgPres"), data: buckets.map((b) => avgField(b, "pres_avg")), color: "#8b5cf6", fill: false }],
      rainLabels: tr("monthShort"),
      rainBars: { label: tr("sRainMonthly"), data: buckets.map((b) => sumField(b, "rain_total") ?? 0) },
      rainLine: null,
      windCounts,
      summary: {
        tempMin: tMins.length ? Math.min(...tMins) : null,
        tempAvg: tAvgs.length ? tAvgs.reduce((a, b) => a + b, 0) / tAvgs.length : null,
        tempMax: tMaxs.length ? Math.max(...tMaxs) : null,
        humAvg: hAvgs.length ? hAvgs.reduce((a, b) => a + b, 0) / hAvgs.length : null,
        windMax: wMaxs.length ? Math.max(...wMaxs) : null,
        rainTotal: rains.length ? rains.reduce((a, b) => a + b, 0) : null,
        presMin: pMins.length ? Math.min(...pMins) : null,
        presMax: pMaxs.length ? Math.max(...pMaxs) : null,
        count: days.reduce((a, d) => a + (d.count || 0), 0),
      },
    };
  }

  // --- Chart.js Rendering ---
  function getThemeColors() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    return {
      text: isDark ? "#cbd5e1" : "#475569",
      grid: isDark ? "rgba(148, 163, 184, 0.12)" : "rgba(15, 23, 42, 0.07)",
    };
  }

  function destroyChart(key) {
    if (state.charts[key]) {
      state.charts[key].destroy();
      delete state.charts[key];
    }
  }

  function renderLineChart(canvasId, key, labels, seriesList, unit) {
    destroyChart(key);
    const ctx = $(canvasId).getContext("2d");
    const theme = getThemeColors();
    const pointRadius = labels.length <= 24 ? 5 : 2;

    state.charts[key] = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: seriesList.map((s) => ({
          label: s.label,
          data: s.data,
          borderColor: s.color,
          backgroundColor: s.fill ? `${s.color}22` : "transparent",
          fill: Boolean(s.fill),
          tension: 0.25,
          borderWidth: 2.2,
          pointRadius,
          pointHoverRadius: pointRadius + 2,
          spanGaps: true,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { labels: { color: theme.text, boxWidth: 12 } },
          tooltip: {
            callbacks: {
              label: (ctxItem) => `${ctxItem.dataset.label}: ${fmtNum(ctxItem.parsed.y, 1)} ${unit}`,
            },
          },
        },
        scales: {
          x: { ticks: { color: theme.text, maxRotation: 0, autoSkip: true, maxTicksLimit: 10 }, grid: { color: theme.grid } },
          y: { ticks: { color: theme.text }, grid: { color: theme.grid } },
        },
      },
    });
  }

  function renderRainChart(dataset) {
    destroyChart("rain");
    const ctx = $("chart-rain").getContext("2d");
    const theme = getThemeColors();
    const datasets = [
      {
        type: "bar",
        label: dataset.rainBars.label,
        data: dataset.rainBars.data,
        backgroundColor: "rgba(37, 99, 235, 0.72)",
        borderRadius: 4,
        yAxisID: "y",
      },
    ];
    const scales = {
      x: { ticks: { color: theme.text, maxRotation: 0, autoSkip: true, maxTicksLimit: 10 }, grid: { color: theme.grid } },
      y: { beginAtZero: true, ticks: { color: theme.text }, grid: { color: theme.grid }, title: { display: true, text: "mm", color: theme.text } },
    };

    if (dataset.rainLine) {
      datasets.push({
        type: "line",
        label: dataset.rainLine.label,
        data: dataset.rainLine.data,
        borderColor: "#0ea5e9",
        backgroundColor: "transparent",
        borderWidth: 2,
        pointRadius: dataset.rainLabels.length <= 24 ? 4 : 1.5,
        tension: 0.2,
        yAxisID: "y1",
      });
      scales.y1 = {
        position: "right",
        beginAtZero: true,
        ticks: { color: theme.text },
        grid: { drawOnChartArea: false },
        title: { display: true, text: tr("axisDayMm"), color: theme.text },
      };
    }

    state.charts.rain = new Chart(ctx, {
      type: "bar",
      data: { labels: dataset.rainLabels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: { legend: { labels: { color: theme.text, boxWidth: 12 } } },
        scales,
      },
    });
  }

  function renderWindRose(windCounts) {
    destroyChart("windrose");
    const ctx = $("chart-windrose").getContext("2d");
    const theme = getThemeColors();

    // Use 16 points if any intermediate 16-pt direction exists, otherwise 8 main points
    const keys = Object.keys(windCounts || {});
    const has16 = keys.some((k) => !COMPASS_8.includes(k) && COMPASS_16.includes(k));
    const dirs = has16 ? COMPASS_16 : COMPASS_8;
    const total = Object.values(windCounts || {}).reduce((a, b) => a + b, 0);
    const values = dirs.map((d) => (total ? Number((((windCounts[d] || 0) / total) * 100).toFixed(1)) : 0));

    state.charts.windrose = new Chart(ctx, {
      type: "polarArea",
      data: {
        labels: dirs.map(dirLabel),
        datasets: [
          {
            label: tr("sFreq"),
            data: values,
            backgroundColor: dirs.map((_, idx) => `hsla(${155 + idx * 12}, 70%, 48%, 0.65)`),
            borderColor: dirs.map((_, idx) => `hsla(${155 + idx * 12}, 70%, 40%, 1)`),
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "right", labels: { color: theme.text, boxWidth: 10 } },
          tooltip: {
            callbacks: {
              label: (ctxItem) => `${ctxItem.label}: ${fmtNum(ctxItem.raw, 1)}%`,
            },
          },
        },
        scales: {
          r: {
            ticks: { color: theme.text, backdropColor: "transparent" },
            grid: { color: theme.grid },
            pointLabels: { display: true, color: theme.text, font: { size: 11, weight: "600" } },
          },
        },
      },
    });
  }

  // --- Summary & Toolbar Sync ---
  function renderSummary(dataset) {
    const s = dataset.summary;
    $("sum-temp").textContent = s.tempAvg !== null
      ? `${fmtNum(s.tempMin, 1)}° / ${fmtNum(s.tempAvg, 1)}° / ${fmtNum(s.tempMax, 1)}°`
      : "--";
    $("sum-hum").textContent = s.humAvg !== null ? `${fmtNum(s.humAvg, 0)} %` : "--";

    const windEntries = Object.entries(dataset.windCounts || {}).sort((a, b) => b[1] - a[1]);
    const topDir = windEntries.length ? dirLabel(windEntries[0][0]) : "--";
    $("sum-wind").textContent = s.windMax !== null ? `${fmtNum(s.windMax, 1)} km/h (${topDir})` : "--";
    $("sum-rain").textContent = s.rainTotal !== null ? `${fmtNum(s.rainTotal, 2)} mm` : "--";
    $("sum-pres").textContent = s.presMin !== null ? `${fmtNum(s.presMin, 1)} – ${fmtNum(s.presMax, 1)} hPa` : "--";
    $("sum-count").textContent = String(s.count || 0);

    $("sub-temp").textContent = dataset.subtitle;
    $("sub-hum").textContent = dataset.subtitle;
    $("sub-wind").textContent = dataset.subtitle;
    $("sub-pres").textContent = dataset.subtitle;
    $("sub-rain").textContent = dataset.mode === "day" ? tr("subRainDay") : tr("subRainCum");
  }

  function syncToolbarInputs() {
    const ymd = state.anchorDate;
    const dayPicker = $("picker-day");
    const monthPicker = $("picker-month");
    const yearPicker = $("picker-year");

    dayPicker.classList.toggle("hidden", state.period !== "day" && state.period !== "week");
    monthPicker.classList.toggle("hidden", state.period !== "month");
    yearPicker.classList.toggle("hidden", state.period !== "year");

    dayPicker.value = ymd;
    monthPicker.value = ymd.slice(0, 7);

    // Populate year select dynamically
    const yearsSet = new Set([Number(ymd.slice(0, 4)), Number(todayAthensYMD().slice(0, 4))]);
    state.daily.forEach((d) => yearsSet.add(Number(d.date.slice(0, 4))));
    const years = [...yearsSet].sort((a, b) => b - a);
    yearPicker.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join("");
    yearPicker.value = ymd.slice(0, 4);

    if (state.period === "day") {
      $("period-label").textContent = formatDisplayDate(ymd);
    } else if (state.period === "week") {
      const mon = getMondayOfWeek(ymd);
      const sun = addDays(mon, 6);
      $("period-label").textContent = `${formatDisplayDate(mon)} – ${formatDisplayDate(sun)}`;
    } else if (state.period === "month") {
      const [y, m] = ymd.split("-");
      $("period-label").textContent = `${tr("monthNames")[Number(m) - 1]} ${y}`;
    } else {
      $("period-label").textContent = `${tr("yearLabel")} ${ymd.slice(0, 4)}`;
    }

    const today = todayAthensYMD();
    let isFutureOrCurrent = false;
    if (state.period === "day") isFutureOrCurrent = ymd >= today;
    else if (state.period === "week") isFutureOrCurrent = getMondayOfWeek(ymd) >= getMondayOfWeek(today);
    else if (state.period === "month") isFutureOrCurrent = ymd.slice(0, 7) >= today.slice(0, 7);
    else isFutureOrCurrent = ymd.slice(0, 4) >= today.slice(0, 4);
    $("btn-next").disabled = isFutureOrCurrent;
  }

  async function renderActivePeriod() {
    syncToolbarInputs();
    let dataset;
    if (state.period === "day") {
      dataset = await buildDayDataset(state.anchorDate);
    } else if (state.period === "week") {
      dataset = await buildWeekDataset(state.anchorDate);
    } else if (state.period === "month") {
      dataset = buildMonthDataset(state.anchorDate.slice(0, 7));
    } else {
      dataset = buildYearDataset(state.anchorDate.slice(0, 4));
    }

    renderSummary(dataset);

    if (typeof Chart === "undefined") {
      $("chartjs-fallback").classList.remove("hidden");
      return;
    }
    $("chartjs-fallback").classList.add("hidden");

    renderLineChart("chart-temp", "temp", dataset.labels, dataset.tempSeries, "°C");
    renderLineChart("chart-hum", "hum", dataset.labels, dataset.humSeries, "%");
    renderLineChart("chart-wind", "wind", dataset.labels, dataset.windSeries, "km/h");
    renderWindRose(dataset.windCounts);
    renderLineChart("chart-pres", "pres", dataset.labels, dataset.presSeries, "hPa");
    renderRainChart(dataset);
  }

  function updateArchiveNotice() {
    const notice = $("archive-notice");
    const daysCount = state.daily.length;
    if (daysCount < 2 && state.index?.first_t) {
      $("archive-notice-text").textContent =
        tr("archiveNotice").replace("{date}", formatDisplayDateTime(state.index.first_t));
      notice.classList.remove("hidden");
    } else {
      notice.classList.add("hidden");
    }
  }

  function stepAnchor(direction) {
    const ymd = state.anchorDate;
    if (state.period === "day") {
      state.anchorDate = addDays(ymd, direction);
    } else if (state.period === "week") {
      state.anchorDate = addDays(ymd, direction * 7);
    } else if (state.period === "month") {
      const [y, m] = ymd.split("-").map(Number);
      const d = new Date(Date.UTC(y, m - 1 + direction, 1));
      state.anchorDate = d.toISOString().slice(0, 10);
    } else {
      const [y, m, day] = ymd.split("-").map(Number);
      state.anchorDate = `${y + direction}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    }
    renderActivePeriod();
  }

  function initTheme() {
    const saved = localStorage.getItem("tavronitis-theme");
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("tavronitis-theme", next);
    renderActivePeriod();
  }

  async function loadAllData() {
    try {
      const [idx, latest, daily] = await Promise.all([
        fetchJson("data/index.json").catch(() => null),
        fetchJson("data/latest.json").catch(() => null),
        fetchJson("data/daily.json").catch(() => ({ days: [] })),
      ]);
      state.index = idx;
      state.latest = latest;
      state.daily = Array.isArray(daily?.days) ? daily.days : [];
      state.monthCache.clear();
    } catch {
      // Ignore transient errors
    }

    await refreshLiveFromSheet();
    if (!state.anchorDate) {
      const eff = getEffectiveLatest();
      state.anchorDate = eff?.t ? eff.t.slice(0, 10) : todayAthensYMD();
    }
    updateArchiveNotice();
    await renderLiveCards();
    await renderActivePeriod();
  }

  function bindEvents() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        state.period = btn.dataset.period;
        renderActivePeriod();
      });
    });

    $("btn-prev").addEventListener("click", () => stepAnchor(-1));
    $("btn-next").addEventListener("click", () => stepAnchor(1));
    $("btn-today").addEventListener("click", () => {
      state.anchorDate = todayAthensYMD();
      renderActivePeriod();
    });

    $("picker-day").addEventListener("change", (e) => {
      if (e.target.value) {
        state.anchorDate = e.target.value;
        renderActivePeriod();
      }
    });
    $("picker-month").addEventListener("change", (e) => {
      if (e.target.value) {
        state.anchorDate = `${e.target.value}-01`;
        renderActivePeriod();
      }
    });
    $("picker-year").addEventListener("change", (e) => {
      if (e.target.value) {
        state.anchorDate = `${e.target.value}-01-01`;
        renderActivePeriod();
      }
    });

    $("btn-lang").addEventListener("click", toggleLanguage);
    $("btn-theme").addEventListener("click", toggleTheme);

    $("btn-refresh").addEventListener("click", async () => {
      const btn = $("btn-refresh");
      btn.classList.add("spinning");
      await loadAllData();
      setTimeout(() => btn.classList.remove("spinning"), 400);
    });
  }

  document.addEventListener("DOMContentLoaded", async () => {
    initTheme();
    initLanguage();
    bindEvents();
    await loadAllData();

    // Auto-refresh live Google Sheet every 5 minutes, full archive every 15 minutes
    setInterval(async () => {
      const ok = await refreshLiveFromSheet();
      if (ok) {
        await renderLiveCards();
        if (state.period === "day") await renderActivePeriod();
      }
    }, 5 * 60 * 1000);

    setInterval(loadAllData, 15 * 60 * 1000);
  });
})();
