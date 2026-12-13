const near = {
  en: { btn: "🚏 Show nearby stops", wait: "Searching…", none: "No stops found within 1 km.", fail: "Could not get nearby stops. Allow location and try again.", bus: "Bus stop", train: "Station", taxi: "Taxi or auto stand" },
  hi: { btn: "🚏 पास के स्टॉप देखें", wait: "खोज रहे हैं…", none: "1 किमी में कोई स्टॉप नहीं मिला।", fail: "पास के स्टॉप नहीं मिले। लोकेशन की अनुमति देकर दोबारा कोशिश करें।", bus: "बस स्टॉप", train: "स्टेशन", taxi: "टैक्सी या ऑटो स्टैंड" },
  kn: { btn: "🚏 ಹತ್ತಿರದ ನಿಲ್ದಾಣಗಳನ್ನು ತೋರಿಸಿ", wait: "ಹುಡುಕಲಾಗುತ್ತಿದೆ…", none: "1 ಕಿ.ಮೀ ಒಳಗೆ ನಿಲ್ದಾಣಗಳಿಲ್ಲ.", fail: "ನಿಲ್ದಾಣಗಳು ಸಿಗಲಿಲ್ಲ. ಸ್ಥಳದ ಅನುಮತಿ ನೀಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", bus: "ಬಸ್ ನಿಲ್ದಾಣ", train: "ರೈಲು ಅಥವಾ ಮೆಟ್ರೋ ನಿಲ್ದಾಣ", taxi: "ಟ್ಯಾಕ್ಸಿ ಅಥವಾ ಆಟೋ ನಿಲ್ದಾಣ" },
  ta: { btn: "🚏 அருகிலுள்ள நிறுத்தங்களைக் காட்டு", wait: "தேடுகிறது…", none: "1 கி.மீக்குள் நிறுத்தங்கள் இல்லை.", fail: "நிறுத்தங்கள் கிடைக்கவில்லை. இருப்பிட அனுமதி அளித்து மீண்டும் முயலவும்.", bus: "பேருந்து நிறுத்தம்", train: "நிலையம்", taxi: "டாக்ஸி அல்லது ஆட்டோ நிறுத்தம்" }
};

$("map").insertAdjacentHTML("beforebegin", '<button id="nearBtn"></button><ul id="nearList"></ul>');
const stops = L.featureGroup().addTo(map);
const nearLabel = () => { $("nearBtn").textContent = near[lang].btn; $("nearList").innerHTML = ""; stops.clearLayers(); };

$("nearBtn").onclick = () => {
  const fail = () => $("status").textContent = near[lang].fail;
  if (!navigator.geolocation) return fail();
  $("status").textContent = near[lang].wait;
  navigator.geolocation.getCurrentPosition(async p => {
    const here = [p.coords.latitude, p.coords.longitude];
    const around = `node(around:1000,${here})`;
    const query = `[out:json][timeout:25];(${around}[highway=bus_stop];${around}[railway=station];${around}[amenity=taxi];);out 200;`;
    try {
      const res = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", body: new URLSearchParams({ data: query }) });
      if (!res.ok) return fail();
      const found = (await res.json()).elements
        .map(s => ({ ...s, far: map.distance(here, [s.lat, s.lon]) }))
        .sort((a, b) => a.far - b.far).slice(0, 8);
      stops.clearLayers();
      $("nearList").innerHTML = "";
      L.circleMarker(here, { color: "#e6007a" }).addTo(stops);
      found.forEach(s => {
        const type = s.tags.highway ? near[lang].bus : s.tags.railway ? near[lang].train : near[lang].taxi;
        const li = document.createElement("li");
        li.textContent = `${s.tags.name || type} (${type}), ${Math.round(s.far)} m`;
        $("nearList").append(li);
        L.marker([s.lat, s.lon]).bindPopup(li.cloneNode(true)).addTo(stops);
      });
      map.fitBounds(stops.getBounds(), { padding: [30, 30], maxZoom: 16 });
      $("status").textContent = found.length ? "" : near[lang].none;
    } catch { fail(); }
  }, fail);
};

$("lang").addEventListener("change", nearLabel);
nearLabel();
