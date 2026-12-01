/* Arvada area map (CO185: ZIPs 80001-80007, 80030).
 *
 * Pins:  red = high school, blue = middle school. Hover a pin to see the school
 *        name; click it for the address and directions.
 *
 * To add a school, add it to SCHOOLS below (type "hs" or "ms").
 */
(function () {
  var SCHOOLS = [
    { name: "Arvada High School",         type: "hs", lat: 39.81652, lng: -105.08526, address: "7951 W 65th Ave, Arvada, CO 80004" },
    { name: "Arvada West High School",    type: "hs", lat: 39.81056, lng: -105.12611, address: "11595 Allendale Dr, Arvada, CO 80004" },
    { name: "Pomona High School",         type: "hs", lat: 39.84944, lng: -105.08833, address: "8101 W Pomona Dr, Arvada, CO 80005" },
    { name: "Ralston Valley High School", type: "hs", lat: 39.84353, lng: -105.15088, address: "13355 W 80th Ave, Arvada, CO 80005" },
    { name: "Westminster High School",    type: "hs", lat: 39.82190, lng: -105.04185, address: "6933 Raleigh St, Westminster, CO 80030" },
    { name: "Drake Middle School",        type: "ms", lat: 39.79022, lng: -105.14113, address: "12550 W 52nd Ave, Arvada, CO 80002" },
    { name: "Lincoln Academy",            type: "ms", lat: 39.82640, lng: -105.11906, address: "7180 Oak St, Arvada, CO 80004" },
    { name: "North Arvada Middle School", type: "ms", lat: 39.82869, lng: -105.07391, address: "7285 Pierce St, Arvada, CO 80003" },
    { name: "Oberon Middle School",       type: "ms", lat: 39.82955, lng: -105.12149, address: "7300 Quail St, Arvada, CO 80005" },
    { name: "Two Roads Charter School",   type: "ms", lat: 39.82340, lng: -105.07194, address: "6980 Pierce St, Arvada, CO 80003" }
  ];
  var TYPES = {
    hs: { label: "High Schools",   short: "High school",   color: "#d92d20" },
    ms: { label: "Middle Schools", short: "Middle school", color: "#1f5fbf" }
  };

  var el = document.getElementById("area-map");
  if (!el || typeof L === "undefined") return;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pin(color) {
    return L.divIcon({
      className: "sj-pin", iconSize: [28, 40], iconAnchor: [14, 39], popupAnchor: [0, -34],
      html: '<svg viewBox="0 0 28 40" width="28" height="40" aria-hidden="true">' +
            '<path d="M14 1C6.8 1 1 6.7 1 13.8 1 23.5 14 39 14 39s13-15.5 13-25.2C27 6.7 21.2 1 14 1z" fill="' + color + '" stroke="#fff" stroke-width="2"/>' +
            '<circle cx="14" cy="14" r="5" fill="#fff"/></svg>'
    });
  }

  var map = L.map(el, { scrollWheelZoom: false, zoomControl: true });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  var canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;

  SCHOOLS.forEach(function (s) {
    var t = TYPES[s.type];
    var dir = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(s.name + ", " + s.address);
    s.marker = L.marker([s.lat, s.lng], { icon: pin(t.color), alt: s.name }).addTo(map);
    if (canHover) s.marker.bindTooltip(esc(s.name), { direction: "top", offset: [0, -34], className: "sj-name-tip", opacity: 1 });
    s.marker.bindPopup('<div class="vol-pop"><strong>' + esc(s.name) + '</strong>' +
      '<span class="sj-pop-type" style="color:' + t.color + '">' + t.short + '</span>' +
      '<br>' + esc(s.address) + '<br><a href="' + dir + '" target="_blank" rel="noopener">Directions &rarr;</a></div>');
  });

  var bounds = L.latLngBounds(SCHOOLS.map(function (s) { return [s.lat, s.lng]; }));
  function fit() { map.fitBounds(bounds, { padding: [36, 36] }); }
  fit();
  map.on("click", function () { map.scrollWheelZoom.enable(); });
  map.on("mouseout", function () { map.scrollWheelZoom.disable(); });

  var list = document.getElementById("area-map-list");
  if (!list) return;
  var html = '<div class="sj-key">' +
    '<span><span class="sj-dot" style="background:' + TYPES.hs.color + '"></span>High school</span>' +
    '<span><span class="sj-dot" style="background:' + TYPES.ms.color + '"></span>Middle school</span></div>';
  ["hs", "ms"].forEach(function (k) {
    html += '<div class="sj-group"><h4>' + TYPES[k].label + '</h4><ul>';
    SCHOOLS.forEach(function (s, i) {
      if (s.type !== k) return;
      html += '<li><button type="button" data-i="' + i + '"><span class="sj-dot" style="background:' + TYPES[k].color + '"></span>' +
              '<span>' + esc(s.name) + '</span></button></li>';
    });
    html += "</ul></div>";
  });
  html += '<button type="button" class="sj-reset">Show all schools</button>';
  list.innerHTML = html;
  list.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.classList.contains("sj-reset")) { map.closePopup(); fit(); return; }
    var s = SCHOOLS[+b.getAttribute("data-i")];
    map.setView([s.lat, s.lng], 15);
    s.marker.openPopup();
    el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
})();
