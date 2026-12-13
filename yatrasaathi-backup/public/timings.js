// SAMPLE DATA ONLY: first and last arrival, and gap in minutes
let lines = [
  { name: "🚌 Bus 101", first: "05:30", last: "22:30", every: 15 },
  { name: "🚌 Bus 202", first: "06:00", last: "21:00", every: 25 },
  { name: "🚆 Metro", first: "05:00", last: "23:00", every: 8 }
];

const label = {
  en: { head: "Next arrivals (sample timings)", in: "Next in", min: "min", then: "Then", left: "Arrivals left today", done: "No more today. First one tomorrow:" },
  hi: { head: "अगली बस और मेट्रो (नमूना समय)", in: "अगली", min: "मिनट में", then: "उसके बाद", left: "आज बाकी", done: "आज और नहीं। कल पहली:" },
  kn: { head: "ಮುಂದಿನ ಆಗಮನಗಳು (ಮಾದರಿ ಸಮಯ)", in: "ಮುಂದಿನದು", min: "ನಿಮಿಷಗಳಲ್ಲಿ", then: "ನಂತರ", left: "ಇಂದು ಉಳಿದವು", done: "ಇಂದು ಇನ್ನಿಲ್ಲ. ನಾಳೆ ಮೊದಲನೆಯದು:" },
  ta: { head: "அடுத்த வருகைகள் (மாதிரி நேரம்)", in: "அடுத்தது", min: "நிமிடத்தில்", then: "பிறகு", left: "இன்று மீதம்", done: "இன்று இனி இல்லை. நாளை முதல்:" }
};

const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const toTime = n => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;

function showTimings() {
  const d = new Date();
  const now = d.getHours() * 60 + d.getMinutes();
  const t = label[lang];
  $("timings").innerHTML = `<h2>${t.head}</h2>` + lines.map(line => {
    const upcoming = [];
    for (let m = toMin(line.first); m <= toMin(line.last); m += line.every) {
      if (m >= now) upcoming.push(m);
    }
    const info = upcoming.length
      ? `<p>${t.in} <b>${upcoming[0] - now} ${t.min}</b> (${toTime(upcoming[0])})</p>
         <p>${t.then}: ${upcoming.slice(1, 3).map(toTime).join(", ") || "–"}</p>
         <p>${t.left}: ${upcoming.length}</p>`
      : `<p>${t.done} ${line.first}</p>`;
    return `<div class="line"><strong>${line.name}</strong>${info}</div>`;
  }).join("");
}

$("lang").addEventListener("change", showTimings);
showTimings();
setInterval(showTimings, 30000);

// Load timings from the backend; keeps the sample list if it fails
fetch("/api/lines")
  .then(res => { if (!res.ok) throw new Error(res.status); return res.json(); })
  .then(data => { lines = data; showTimings(); })
  .catch(err => console.error("Could not load timings:", err));
