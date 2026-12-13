const tipText = {
  en: { head: "Ways to reach sooner", walk: "Walk", cycle: "Cycle", cab: "Auto or taxi", bus: "Bus or metro: check the next arrival before you leave", min: "min", best: "Quickest" },
  hi: { head: "जल्दी पहुँचने के तरीके", walk: "पैदल", cycle: "साइकिल", cab: "ऑटो या टैक्सी", bus: "बस या मेट्रो: निकलने से पहले अगला समय देखें", min: "मिनट", best: "सबसे तेज़" },
  kn: { head: "ಬೇಗ ತಲುಪುವ ದಾರಿಗಳು", walk: "ನಡಿಗೆ", cycle: "ಸೈಕಲ್", cab: "ಆಟೋ ಅಥವಾ ಟ್ಯಾಕ್ಸಿ", bus: "ಬಸ್ ಅಥವಾ ಮೆಟ್ರೋ: ಹೊರಡುವ ಮೊದಲು ಮುಂದಿನ ಸಮಯ ನೋಡಿ", min: "ನಿಮಿಷ", best: "ಅತಿ ವೇಗ" },
  ta: { head: "விரைவாகச் செல்ல வழிகள்", walk: "நடை", cycle: "சைக்கிள்", cab: "ஆட்டோ அல்லது டாக்ஸி", bus: "பேருந்து அல்லது மெட்ரோ: புறப்படும் முன் அடுத்த நேரத்தைப் பாருங்கள்", min: "நிமிடம்", best: "மிக விரைவு" }
};
let lastRoute = null;

function showTips() {
  if (!lastRoute) return $("tips").innerHTML = "";
  const t = tipText[lang];
  const { km, min } = lastRoute;
  const options = [{ name: "🛺 " + t.cab, time: min + 5 }]; // +5 min to get a ride
  if (km <= 3) options.push({ name: "🚶 " + t.walk, time: km * 12 });    // 5 km/h
  if (km <= 10) options.push({ name: "🚲 " + t.cycle, time: km * 4 });   // 15 km/h
  options.sort((a, b) => a.time - b.time);
  $("tips").innerHTML = `<h2>${t.head}</h2>` + options.map((o, i) =>
    `<div class="line">${o.name}: <b>${Math.round(o.time)} ${t.min}</b> ${i ? "" : "⭐ " + t.best}</div>`
  ).join("") + `<p>🚌 ${t.bus}</p>`;
}

document.addEventListener("route", e => { lastRoute = e.detail; showTips(); });
$("search").addEventListener("submit", () => { lastRoute = null; showTips(); });
$("lang").addEventListener("change", showTips);
