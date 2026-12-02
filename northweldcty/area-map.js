/* Northern Weld County area map (CO197, page at /northweldcty).
 *
 * Pins:  red = high school with Young Life, blue = middle school with Young Life,
 *        gray = no Young Life ministry yet. Hover a pin for the school name and
 *        its volunteer leaders (on a phone, tap the pin); click for the address.
 *
 * To update: edit SCHOOLS below. Set active: true/false to switch a school's
 * pin between color and gray, and list leaders' first names in leaders: [].
 * AREA_OUTLINE is the 13-ZIP area boundary; set SHOW_OUTLINE to true to draw it.
 */
(function () {
  var SHOW_OUTLINE = false;
  var SCHOOLS = [
    { name: "Greeley Central High School", type: "hs", active: true, lat: 40.41495, lng: -104.70342, address: "1515 14th Ave, Greeley, CO 80631", leaders: ["Christa", "D'Angelo", "Anais", "Sebastian", "Connor"] },
    { name: "Greeley West High School", type: "hs", active: true, lat: 40.40135, lng: -104.73803, address: "2401 35th Ave, Greeley, CO 80634", leaders: ["D'Shawn"] },
    { name: "Frontier Academy High School", type: "hs", active: true, lat: 40.41298, lng: -104.78834, address: "6530 W 16th St, Greeley, CO 80634", note: "Charter school", leaders: ["Lisa", "Makenzie"] },
    { name: "Heath Middle School", type: "ms", active: true, lat: 40.41578, lng: -104.71448, address: "2223 16th St, Greeley, CO 80631", leaders: [] },
    { name: "Northridge High School", type: "hs", active: false, lat: 40.43340, lng: -104.78910, address: "100 71st Ave, Greeley, CO 80634", leaders: [] },
    { name: "Jefferson Junior/Senior High School", type: "hs", active: false, lat: 40.41767, lng: -104.68487, address: "1315 4th Ave, Greeley, CO 80631", note: "Grades 7–12", leaders: [] },
    { name: "Brentwood Middle School", type: "ms", active: false, lat: 40.39538, lng: -104.72064, address: "2600 24th Avenue Ct, Greeley, CO 80634", leaders: [] },
    { name: "Franklin Middle School", type: "ms", active: false, lat: 40.42485, lng: -104.73507, address: "818 35th Ave, Greeley, CO 80634", leaders: [] },
    { name: "Prairie Heights Middle School", type: "ms", active: false, lat: 40.37529, lng: -104.78615, address: "3737 65th Ave, Evans, CO 80634", leaders: [] },
    { name: "Bella Romero Academy (Grades 4–8)", type: "ms", active: false, lat: 40.40556, lng: -104.65657, address: "1400 E 20th St, Greeley, CO 80631", note: "K–8 school", leaders: [] },
    { name: "Chappelow K-8 Magnet School", type: "ms", active: false, lat: 40.38193, lng: -104.71000, address: "2001 34th St, Evans, CO 80620", note: "K–8 school", leaders: [] },
    { name: "S. Christa McAuliffe STEM Academy", type: "ms", active: false, lat: 40.42831, lng: -104.76510, address: "600 51st Ave, Greeley, CO 80634", note: "K–8 school", leaders: [] },
    { name: "Tointon Academy of Pre-Engineering", type: "ms", active: false, lat: 40.42572, lng: -104.79633, address: "717 71st Ave, Greeley, CO 80634", note: "K–8 school", leaders: [] },
    { name: "Winograd K-8 School", type: "ms", active: false, lat: 40.43605, lng: -104.79020, address: "320 N 71st Ave, Greeley, CO 80634", note: "K–8 school", leaders: [] }
  ];
  var AREA_OUTLINE = {"type":"MultiPolygon","coordinates":[[[[-104.9931,40.378],[-104.993,40.4071],[-104.9446,40.4075],[-104.9444,40.4355],[-104.9677,40.436],[-104.9679,40.4372],[-104.9692,40.4375],[-104.9692,40.4399],[-104.9709,40.4404],[-104.9714,40.4424],[-104.9816,40.4433],[-104.9822,40.4648],[-104.9656,40.4648],[-104.9652,40.4637],[-104.963,40.4628],[-104.9628,40.4611],[-104.9609,40.4607],[-104.9606,40.4596],[-104.963,40.4594],[-104.9627,40.4576],[-104.954,40.4579],[-104.9537,40.4715],[-104.9584,40.472],[-104.9583,40.4793],[-104.9569,40.4831],[-104.9579,40.4852],[-104.9623,40.4866],[-104.9585,40.4869],[-104.958,40.494],[-104.957,40.4952],[-104.9629,40.5],[-104.9668,40.5016],[-104.9629,40.5016],[-104.9566,40.4985],[-104.9561,40.4968],[-104.9501,40.4979],[-104.9501,40.5022],[-104.9475,40.503],[-104.9502,40.5084],[-104.9449,40.5083],[-104.9442,40.509],[-104.9441,40.5507],[-104.9419,40.5519],[-104.9272,40.5528],[-104.9268,40.5671],[-104.9079,40.567],[-104.9079,40.5497],[-104.9021,40.5468],[-104.9002,40.5488],[-104.8983,40.5489],[-104.8954,40.5427],[-104.8915,40.5398],[-104.8931,40.5398],[-104.8937,40.5387],[-104.896,40.5381],[-104.8956,40.5347],[-104.897,40.5332],[-104.8962,40.5296],[-104.8885,40.5226],[-104.8836,40.5243],[-104.8832,40.5274],[-104.88,40.5298],[-104.8812,40.5327],[-104.8885,40.5369],[-104.8728,40.5312],[-104.8718,40.5316],[-104.8795,40.5379],[-104.8752,40.5379],[-104.8727,40.536],[-104.8702,40.5365],[-104.8696,40.5669],[-104.8325,40.5669],[-104.8318,40.5816],[-104.7926,40.5823],[-104.7923,40.5679],[-104.7743,40.5679],[-104.7735,40.5686],[-104.7735,40.5825],[-104.7543,40.5825],[-104.7543,40.554],[-104.7535,40.5532],[-104.7355,40.5538],[-104.7353,40.5683],[-104.711,40.5682],[-104.7094,40.5706],[-104.7058,40.5714],[-104.7031,40.5736],[-104.6965,40.5744],[-104.6964,40.5536],[-104.6782,40.5529],[-104.6775,40.5673],[-104.6427,40.5678],[-104.6411,40.5709],[-104.6437,40.5728],[-104.6375,40.5764],[-104.6368,40.578],[-104.6387,40.5788],[-104.6382,40.5809],[-104.5829,40.5801],[-104.5825,40.5657],[-104.5456,40.5658],[-104.545,40.5666],[-104.5448,40.5979],[-104.5437,40.6012],[-104.5447,40.6058],[-104.5442,40.624],[-104.53,40.6365],[-104.5253,40.6385],[-104.525,40.624],[-104.4869,40.6242],[-104.4857,40.6192],[-104.4777,40.6129],[-104.4785,40.6098],[-104.475,40.6067],[-104.4747,40.6042],[-104.469,40.6009],[-104.4672,40.5984],[-104.4633,40.5984],[-104.4626,40.5948],[-104.461,40.5937],[-104.4608,40.5804],[-104.4569,40.5767],[-104.4537,40.577],[-104.4529,40.5732],[-104.4492,40.5726],[-104.448,40.5691],[-104.4457,40.5668],[-104.4129,40.5665],[-104.4131,40.5155],[-104.489,40.5154],[-104.4891,40.5218],[-104.4898,40.5225],[-104.5452,40.5223],[-104.5456,40.5085],[-104.5643,40.5078],[-104.5645,40.4646],[-104.5457,40.4644],[-104.5457,40.4363],[-104.5449,40.4355],[-104.4892,40.4358],[-104.4889,40.4646],[-104.4799,40.4649],[-104.4797,40.472],[-104.4706,40.4723],[-104.4703,40.4792],[-104.3373,40.4797],[-104.337,40.4656],[-104.3187,40.4655],[-104.3185,40.437],[-104.3,40.4368],[-104.3006,40.2619],[-104.4918,40.2619],[-104.4924,40.2611],[-104.4924,40.2037],[-104.6593,40.2037],[-104.66,40.2181],[-104.6961,40.2181],[-104.6968,40.2173],[-104.697,40.1894],[-104.715,40.1892],[-104.7154,40.1746],[-104.7316,40.1746],[-104.7335,40.1768],[-104.7335,40.1795],[-104.7351,40.1809],[-104.735,40.1883],[-104.7357,40.189],[-104.7535,40.1888],[-104.7539,40.1745],[-104.8164,40.174],[-104.8202,40.1883],[-104.8722,40.1893],[-104.8765,40.1877],[-104.8804,40.1894],[-104.9082,40.1897],[-104.9092,40.1879],[-104.913,40.188],[-104.9017,40.203],[-104.9022,40.204],[-104.9047,40.2041],[-104.9049,40.2096],[-104.9056,40.2103],[-104.9071,40.2085],[-104.9068,40.2037],[-104.9086,40.2019],[-104.9129,40.2014],[-104.9201,40.1978],[-104.9201,40.1968],[-104.9183,40.1968],[-104.916,40.1939],[-104.9194,40.1931],[-104.9182,40.1898],[-104.9234,40.1876],[-104.9233,40.2039],[-104.9327,40.2044],[-104.9328,40.2071],[-104.9344,40.208],[-104.9345,40.211],[-104.9391,40.2106],[-104.9417,40.2117],[-104.9421,40.219],[-104.9519,40.219],[-104.9527,40.2202],[-104.9609,40.2191],[-104.9617,40.2215],[-104.9652,40.2209],[-104.9656,40.2191],[-104.9751,40.219],[-104.975,40.226],[-104.9708,40.227],[-104.9707,40.2327],[-104.9714,40.2335],[-104.9791,40.2335],[-104.98,40.2357],[-104.9805,40.3381],[-104.9819,40.3555],[-104.9931,40.378]]]]};
  var TYPES = {
    hs: { label: "High Schools",   short: "High school",   color: "#d92d20" },
    ms: { label: "Middle Schools", short: "Middle school", color: "#1f5fbf" }
  };
  var GRAY = "#9aa3ae";

  var el = document.getElementById("area-map");
  if (!el || typeof L === "undefined") return;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pin(color, small) {
    var w = small ? 22 : 28, h = small ? 32 : 40;
    return L.divIcon({
      className: "sj-pin", iconSize: [w, h], iconAnchor: [w / 2, h - 1], popupAnchor: [0, -(h - 6)], tooltipAnchor: [0, -(h - 6)],
      html: '<svg viewBox="0 0 28 40" width="' + w + '" height="' + h + '" aria-hidden="true">' +
            '<path d="M14 1C6.8 1 1 6.7 1 13.8 1 23.5 14 39 14 39s13-15.5 13-25.2C27 6.7 21.2 1 14 1z" fill="' + color + '" stroke="#fff" stroke-width="2"/>' +
            '<circle cx="14" cy="14" r="5" fill="#fff"/></svg>'
    });
  }
  function leadersHtml(s) {
    if (!s.active) return "";
    return '<span class="vol-label">Leaders</span>' + (s.leaders.length ? s.leaders.map(esc).join(", ") : "None yet");
  }

  var map = L.map(el, { scrollWheelZoom: false, zoomControl: true });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  if (SHOW_OUTLINE) {
    L.geoJSON(AREA_OUTLINE, {
      interactive: false,
      style: { color: "#1a2f4e", weight: 2, opacity: 0.55, dashArray: "6 5", fillColor: "#6ab42d", fillOpacity: 0.07 }
    }).addTo(map);
  }

  // Gray pins first so the colored pins sit on top where they overlap.
  SCHOOLS.slice().sort(function (a, b) { return (a.active ? 1 : 0) - (b.active ? 1 : 0); }).forEach(function (s) {
    var t = TYPES[s.type], color = s.active ? t.color : GRAY;
    var dir = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(s.name + ", " + s.address);
    var label = (s.active ? t.short : t.short + " &middot; no ministry yet") + (s.note ? " &middot; " + esc(s.note) : "");
    s.marker = L.marker([s.lat, s.lng], { icon: pin(color, !s.active), alt: s.name, zIndexOffset: s.active ? 500 : 0 }).addTo(map);
    s.marker.bindTooltip('<strong>' + esc(s.name) + '</strong>' + leadersHtml(s), { direction: "top", className: "vol-tip", opacity: 1 });
    s.marker.bindPopup('<div class="vol-pop"><strong>' + esc(s.name) + '</strong>' +
      '<span class="sj-pop-type" style="color:' + (s.active ? t.color : "#6b7280") + '">' + label + '</span>' +
      leadersHtml(s) +
      '<br>' + esc(s.address) + '<br><a href="' + dir + '" target="_blank" rel="noopener">Directions &rarr;</a></div>');
    // On touch screens the tap opens the popup, which already lists the leaders.
    s.marker.on("popupopen", function () { s.marker.closeTooltip(); });
  });

  var bounds = L.latLngBounds(SCHOOLS.map(function (s) { return [s.lat, s.lng]; }));
  function fit() { map.fitBounds(bounds, { padding: [30, 30] }); }
  fit();
  map.on("click", function () { map.scrollWheelZoom.enable(); });
  map.on("mouseout", function () { map.scrollWheelZoom.disable(); });

  var list = document.getElementById("area-map-list");
  if (!list) return;
  var html = '<div class="sj-key">' +
    '<span><span class="sj-dot" style="background:' + TYPES.hs.color + '"></span>High school with Young Life</span>' +
    '<span><span class="sj-dot" style="background:' + TYPES.ms.color + '"></span>Middle school with Young Life</span>' +
    '<span><span class="sj-dot" style="background:' + GRAY + '"></span>No ministry yet</span></div>';
  ["hs", "ms"].forEach(function (k) {
    html += '<div class="sj-group"><h4>' + TYPES[k].label + '</h4><ul>';
    SCHOOLS.map(function (s, i) { return { s: s, i: i }; })
      .filter(function (o) { return o.s.type === k; })
      .sort(function (a, b) { return (b.s.active - a.s.active) || a.s.name.localeCompare(b.s.name); })
      .forEach(function (o) {
        var s = o.s, n = s.leaders.length;
        html += '<li><button type="button" data-i="' + o.i + '"><span class="sj-dot" style="background:' + (s.active ? TYPES[k].color : GRAY) + '"></span>' +
                '<span>' + esc(s.name) + (s.active && n ? ' <span class="sj-count">' + n + (n === 1 ? " leader" : " leaders") + '</span>' : "") + '</span></button></li>';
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
