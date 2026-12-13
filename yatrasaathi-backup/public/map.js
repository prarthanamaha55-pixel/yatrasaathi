const map = L.map("map").setView([20, 0], 2);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19, attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);
const layer = L.featureGroup().addTo(map);

const msg = {
  en: { wait: "Searching…", none: "Place or route not found. Add the city name and try again.", road: "By road", min: "min" },
  hi: { wait: "खोज रहे हैं…", none: "जगह या रास्ता नहीं मिला। शहर का नाम जोड़कर दोबारा कोशिश करें।", road: "सड़क से", min: "मिनट" },
  kn: { wait: "ಹುಡುಕಲಾಗುತ್ತಿದೆ…", none: "ಸ್ಥಳ ಅಥವಾ ಮಾರ್ಗ ಸಿಗಲಿಲ್ಲ. ನಗರದ ಹೆಸರು ಸೇರಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", road: "ರಸ್ತೆ ಮೂಲಕ", min: "ನಿಮಿಷ" },
  ta: { wait: "தேடுகிறது…", none: "இடம் அல்லது வழி கிடைக்கவில்லை. நகரத்தின் பெயரைச் சேர்த்து மீண்டும் முயலவும்.", road: "சாலை வழியாக", min: "நிமிடம்" }
};

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(res.status);
  return res.json();
}

// Returns [latitude, longitude] for a typed place or "My location (lat, lon)"
async function findPlace(text) {
  const c = text.match(/\((-?[\d.]+), (-?[\d.]+)\)/);
  if (c) return [+c[1], +c[2]];
  const data = await getJSON("https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language="
    + lang + "&q=" + encodeURIComponent(text));
  if (!data.length) throw new Error("not found");
  return [+data[0].lat, +data[0].lon];
}

$("search").onsubmit = async e => {
  e.preventDefault();
  const button = e.target.querySelector(".primary");
  button.disabled = true;
  $("status").textContent = msg[lang].wait;
  layer.clearLayers();
  try {
    const a = await findPlace($("from").value);
    await new Promise(r => setTimeout(r, 1100)); // free search allows 1 request a second
    const b = await findPlace($("to").value);
    const data = await getJSON(`https://router.project-osrm.org/route/v1/driving/${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`);
    const route = data.routes[0];
    L.marker(a).addTo(layer);
    L.marker(b).addTo(layer);
    L.geoJSON(route.geometry, { style: { color: "#e6007a", weight: 6 } }).addTo(layer);
    map.fitBounds(layer.getBounds(), { padding: [30, 30] });
    $("status").textContent = `${msg[lang].road}: ${(route.distance / 1000).toFixed(1)} km, ${Math.round(route.duration / 60)} ${msg[lang].min}`;
    document.dispatchEvent(new CustomEvent("route", { detail: { km: route.distance / 1000, min: route.duration / 60 } }));
  } catch {
    $("status").textContent = msg[lang].none;
  }
  button.disabled = false;
};
