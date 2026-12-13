const words = {
  en: { title: "Where do you want to go?", from: "From", to: "To",
        locate: "Use my location", find: "Find routes",
        soon: "Route results are coming in step 2.",
        fail: "Location not available. Please type it.", mine: "My location" },
  hi: { title: "आप कहाँ जाना चाहते हैं?", from: "कहाँ से", to: "कहाँ तक",
        locate: "मेरी लोकेशन इस्तेमाल करें", find: "रास्ता खोजें",
        soon: "रास्ते के नतीजे अगले चरण में आएँगे।",
        fail: "लोकेशन नहीं मिली। कृपया लिखें।", mine: "मेरी लोकेशन" },
  kn: { title: "ನೀವು ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?", from: "ಎಲ್ಲಿಂದ", to: "ಎಲ್ಲಿಗೆ",
        locate: "ನನ್ನ ಸ್ಥಳ ಬಳಸಿ", find: "ಮಾರ್ಗ ಹುಡುಕಿ",
        soon: "ಮಾರ್ಗದ ಫಲಿತಾಂಶಗಳು ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಬರುತ್ತವೆ.",
        fail: "ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಟೈಪ್ ಮಾಡಿ.", mine: "ನನ್ನ ಸ್ಥಳ" },
  ta: { title: "நீங்கள் எங்கே செல்ல வேண்டும்?", from: "எங்கிருந்து", to: "எங்கே",
        locate: "என் இருப்பிடத்தைப் பயன்படுத்து", find: "வழிகளைத் தேடு",
        soon: "வழி முடிவுகள் அடுத்த கட்டத்தில் வரும்.",
        fail: "இருப்பிடம் கிடைக்கவில்லை. தட்டச்சு செய்யவும்.", mine: "என் இருப்பிடம்" }
};

const $ = id => document.getElementById(id);
const root = document.documentElement;
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const load = k => { try { return localStorage.getItem(k); } catch { return null; } };
let lang = load("lang") || "en";

function setLang(l) {
  lang = l;
  root.lang = $("lang").value = l;
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = words[l][el.dataset.t]);
  $("status").textContent = "";
  save("lang", l);
}

$("lang").onchange = e => setLang(e.target.value);

root.dataset.theme = load("theme") ||
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
$("theme").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  save("theme", root.dataset.theme);
};

$("size").onclick = () => root.classList.toggle("large");

$("locate").onclick = () => {
  const fail = () => $("status").textContent = words[lang].fail;
  if (!navigator.geolocation) return fail();
  navigator.geolocation.getCurrentPosition(p => {
    const { latitude, longitude } = p.coords;
    $("from").value = `${words[lang].mine} (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`;
  }, fail);
};

$("search").onsubmit = e => {
  e.preventDefault();
  $("status").textContent = words[lang].soon;
};

setLang(lang);
