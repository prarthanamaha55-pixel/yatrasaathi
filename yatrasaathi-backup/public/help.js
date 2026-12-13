const help = {
  en: { btn: "❓ Help", qa: [
    ["How do I find a route?", "Type where you are and where you want to go, with the city name. Then press Find routes."],
    ["How do I use my location?", "Press Use my location and allow access when your browser asks."],
    ["The place is not found", "Check the spelling, add the city name, or try a nearby landmark."],
    ["The text is too small", "Press A+ at the top."]] },
  hi: { btn: "❓ मदद", qa: [
    ["रास्ता कैसे खोजें?", "शहर के नाम के साथ 'कहाँ से' और 'कहाँ तक' लिखें। फिर 'रास्ता खोजें' दबाएँ।"],
    ["अपनी लोकेशन कैसे डालें?", "'मेरी लोकेशन इस्तेमाल करें' दबाएँ और ब्राउज़र को अनुमति दें।"],
    ["जगह नहीं मिल रही", "वर्तनी जाँचें, शहर का नाम जोड़ें या पास की कोई मशहूर जगह लिखें।"],
    ["अक्षर बहुत छोटे हैं", "ऊपर A+ दबाएँ।"]] },
  kn: { btn: "❓ ಸಹಾಯ", qa: [
    ["ಮಾರ್ಗ ಹುಡುಕುವುದು ಹೇಗೆ?", "ನಗರದ ಹೆಸರಿನೊಂದಿಗೆ ಎಲ್ಲಿಂದ ಮತ್ತು ಎಲ್ಲಿಗೆ ಎಂದು ಟೈಪ್ ಮಾಡಿ. ನಂತರ 'ಮಾರ್ಗ ಹುಡುಕಿ' ಒತ್ತಿ."],
    ["ನನ್ನ ಸ್ಥಳ ಬಳಸುವುದು ಹೇಗೆ?", "'ನನ್ನ ಸ್ಥಳ ಬಳಸಿ' ಒತ್ತಿ ಮತ್ತು ಬ್ರೌಸರ್‌ಗೆ ಅನುಮತಿ ನೀಡಿ."],
    ["ಸ್ಥಳ ಸಿಗುತ್ತಿಲ್ಲ", "ಕಾಗುಣಿತ ಪರಿಶೀಲಿಸಿ, ನಗರದ ಹೆಸರು ಸೇರಿಸಿ ಅಥವಾ ಹತ್ತಿರದ ಗುರುತನ್ನು ಟೈಪ್ ಮಾಡಿ."],
    ["ಅಕ್ಷರಗಳು ಚಿಕ್ಕದಾಗಿವೆ", "ಮೇಲಿರುವ A+ ಒತ್ತಿ."]] },
  ta: { btn: "❓ உதவி", qa: [
    ["வழியைத் தேடுவது எப்படி?", "நகரத்தின் பெயருடன் எங்கிருந்து, எங்கே என்று தட்டச்சு செய்து 'வழிகளைத் தேடு' அழுத்தவும்."],
    ["என் இருப்பிடத்தைப் பயன்படுத்துவது எப்படி?", "'என் இருப்பிடத்தைப் பயன்படுத்து' அழுத்தி உலாவிக்கு அனுமதி தரவும்."],
    ["இடம் கிடைக்கவில்லை", "எழுத்துப்பிழை பார்க்கவும், நகரத்தின் பெயரைச் சேர்க்கவும் அல்லது அருகிலுள்ள அடையாளத்தை எழுதவும்."],
    ["எழுத்து சிறியதாக உள்ளது", "மேலே உள்ள A+ அழுத்தவும்."]] }
};

document.body.insertAdjacentHTML("beforeend",
  '<div id="helpBox" hidden></div><button id="helpBtn" aria-expanded="false"></button>');

function showHelp() {
  $("helpBtn").textContent = help[lang].btn;
  $("helpBox").innerHTML = help[lang].qa
    .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
}

$("helpBtn").onclick = () => {
  $("helpBox").hidden = !$("helpBox").hidden;
  $("helpBtn").setAttribute("aria-expanded", !$("helpBox").hidden);
};
$("lang").addEventListener("change", showHelp);
showHelp();
