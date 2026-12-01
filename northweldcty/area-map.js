/* Northern Weld County area map (CO197, page at /northweldcty: ZIPs 80534, 80543, 80546, 80550,
 * 80615, 80620, 80622, 80623, 80631, 80634, 80644, 80645, 80651).
 *
 * Pins:  red = high school, blue = middle school. Hover a pin to see the school
 *        name; click it for the address and directions. Schools serving grades
 *        6-12 (charters) use the high school color and say so in the popup.
 * Area:  AREA_OUTLINE is the outer edge of the 13 ZIP codes above, merged and
 *        simplified. Set SHOW_OUTLINE to false to hide it.
 *
 * To add a school, add it to SCHOOLS below (type "hs" or "ms").
 */
(function () {
  var SHOW_OUTLINE = true;
  var SCHOOLS = [
    { name: "Eaton High School", type: "hs", town: "Eaton", lat: 40.52716, lng: -104.73313, address: "1661 Collins St, Eaton, CO 80615" },
    { name: "Valley High School", type: "hs", town: "Gilcrest", lat: 40.28541, lng: -104.77881, address: "1001 Birch St, Gilcrest, CO 80623" },
    { name: "Early College Academy", type: "hs", town: "Greeley", lat: 40.42001, lng: -104.77130, address: "5509 W 11th St, Greeley, CO 80634" },
    { name: "Frontier Academy (Grades 6–12)", type: "hs", town: "Greeley", lat: 40.41406, lng: -104.78685, address: "6530 W 16th St, Greeley, CO 80634", note: "Charter, grades 6–12" },
    { name: "Greeley Central High School", type: "hs", town: "Greeley", lat: 40.41541, lng: -104.70181, address: "1515 14th Ave, Greeley, CO 80631" },
    { name: "Greeley West High School", type: "hs", town: "Greeley", lat: 40.40272, lng: -104.73508, address: "2401 35th Ave, Greeley, CO 80634" },
    { name: "Northridge High School", type: "hs", town: "Greeley", lat: 40.43627, lng: -104.79244, address: "100 71st Ave, Greeley, CO 80634" },
    { name: "Union Colony Preparatory School", type: "hs", town: "Greeley", lat: 40.40686, lng: -104.76829, address: "2000 Clubhouse Dr, Greeley, CO 80634", note: "Charter, grades 6–12" },
    { name: "University Schools", type: "hs", town: "Greeley", lat: 40.41014, lng: -104.78842, address: "6525 W 18th St, Greeley, CO 80634", note: "Charter, grades K–12" },
    { name: "Roosevelt High School", type: "hs", town: "Johnstown", lat: 40.32635, lng: -104.94791, address: "3349 Roosevelt Pkwy, Johnstown, CO 80534" },
    { name: "Platte Valley High School", type: "hs", town: "Kersey", lat: 40.38943, lng: -104.55285, address: "901 Campbell St, Kersey, CO 80644" },
    { name: "Severance High School", type: "hs", town: "Severance", lat: 40.50109, lng: -104.86106, address: "1200 Hidden Valley Pkwy, Severance, CO 80550" },
    { name: "Windsor Charter Academy Middle & Early College High School", type: "hs", town: "Windsor", lat: 40.47118, lng: -104.88685, address: "810 Automation Dr, Windsor, CO 80550", note: "Charter, grades 6–12" },
    { name: "Windsor High School", type: "hs", town: "Windsor", lat: 40.47985, lng: -104.91391, address: "1100 Main St, Windsor, CO 80550" },
    { name: "Eaton Middle School", type: "ms", town: "Eaton", lat: 40.52608, lng: -104.71793, address: "601 1st St, Eaton, CO 80615" },
    { name: "Prairie Heights Middle School", type: "ms", town: "Evans", lat: 40.37739, lng: -104.78469, address: "3737 65th Ave, Evans, CO 80634" },
    { name: "Valley Middle School", type: "ms", town: "Gilcrest", lat: 40.29095, lng: -104.77536, address: "1175 Birch St, Gilcrest, CO 80623" },
    { name: "Brentwood Middle School", type: "ms", town: "Greeley", lat: 40.39631, lng: -104.72068, address: "2600 24th Avenue Ct, Greeley, CO 80634" },
    { name: "Franklin Middle School", type: "ms", town: "Greeley", lat: 40.42485, lng: -104.73507, address: "818 35th Ave, Greeley, CO 80634" },
    { name: "Heath Middle School", type: "ms", town: "Greeley", lat: 40.41391, lng: -104.71471, address: "2223 16th St, Greeley, CO 80631" },
    { name: "Roosevelt Middle School", type: "ms", town: "Johnstown", lat: 40.33817, lng: -104.91280, address: "616 N 2nd St, Johnstown, CO 80534" },
    { name: "Platte Valley Middle School", type: "ms", town: "Kersey", lat: 40.39201, lng: -104.55845, address: "700 Hill St, Kersey, CO 80644" },
    { name: "Severance Middle School", type: "ms", town: "Severance", lat: 40.49761, lng: -104.86622, address: "1801 Avery Plaza St, Severance, CO 80550" },
    { name: "Ridgeline Middle School", type: "ms", town: "Windsor", lat: 40.50182, lng: -104.92963, address: "1100 N 15th St, Windsor, CO 80550" },
    { name: "Windsor Middle School", type: "ms", town: "Windsor", lat: 40.47997, lng: -104.91030, address: "900 Main St, Windsor, CO 80550" }
  ];
  var AREA_OUTLINE = {"type":"MultiPolygon","coordinates":[[[[-104.9931,40.378],[-104.993,40.4071],[-104.9446,40.4075],[-104.9444,40.4355],[-104.9677,40.436],[-104.9679,40.4372],[-104.9692,40.4375],[-104.9692,40.4399],[-104.9709,40.4404],[-104.9714,40.4424],[-104.9816,40.4433],[-104.9822,40.4648],[-104.9656,40.4648],[-104.9652,40.4637],[-104.963,40.4628],[-104.9628,40.4611],[-104.9609,40.4607],[-104.9606,40.4596],[-104.963,40.4594],[-104.9627,40.4576],[-104.954,40.4579],[-104.9537,40.4715],[-104.9584,40.472],[-104.9583,40.4793],[-104.9569,40.4831],[-104.9579,40.4852],[-104.9623,40.4866],[-104.9585,40.4869],[-104.958,40.494],[-104.957,40.4952],[-104.9629,40.5],[-104.9668,40.5016],[-104.9629,40.5016],[-104.9566,40.4985],[-104.9561,40.4968],[-104.9501,40.4979],[-104.9501,40.5022],[-104.9475,40.503],[-104.9502,40.5084],[-104.9449,40.5083],[-104.9442,40.509],[-104.9441,40.5507],[-104.9419,40.5519],[-104.9272,40.5528],[-104.9268,40.5671],[-104.9079,40.567],[-104.9079,40.5497],[-104.9021,40.5468],[-104.9002,40.5488],[-104.8983,40.5489],[-104.8954,40.5427],[-104.8915,40.5398],[-104.8931,40.5398],[-104.8937,40.5387],[-104.896,40.5381],[-104.8956,40.5347],[-104.897,40.5332],[-104.8962,40.5296],[-104.8885,40.5226],[-104.8836,40.5243],[-104.8832,40.5274],[-104.88,40.5298],[-104.8812,40.5327],[-104.8885,40.5369],[-104.8728,40.5312],[-104.8718,40.5316],[-104.8795,40.5379],[-104.8752,40.5379],[-104.8727,40.536],[-104.8702,40.5365],[-104.8696,40.5669],[-104.8325,40.5669],[-104.8318,40.5816],[-104.7926,40.5823],[-104.7923,40.5679],[-104.7743,40.5679],[-104.7735,40.5686],[-104.7735,40.5825],[-104.7543,40.5825],[-104.7543,40.554],[-104.7535,40.5532],[-104.7355,40.5538],[-104.7353,40.5683],[-104.711,40.5682],[-104.7094,40.5706],[-104.7058,40.5714],[-104.7031,40.5736],[-104.6965,40.5744],[-104.6964,40.5536],[-104.6782,40.5529],[-104.6775,40.5673],[-104.6427,40.5678],[-104.6411,40.5709],[-104.6437,40.5728],[-104.6375,40.5764],[-104.6368,40.578],[-104.6387,40.5788],[-104.6382,40.5809],[-104.5829,40.5801],[-104.5825,40.5657],[-104.5456,40.5658],[-104.545,40.5666],[-104.5448,40.5979],[-104.5437,40.6012],[-104.5447,40.6058],[-104.5442,40.624],[-104.53,40.6365],[-104.5253,40.6385],[-104.525,40.624],[-104.4869,40.6242],[-104.4857,40.6192],[-104.4777,40.6129],[-104.4785,40.6098],[-104.475,40.6067],[-104.4747,40.6042],[-104.469,40.6009],[-104.4672,40.5984],[-104.4633,40.5984],[-104.4626,40.5948],[-104.461,40.5937],[-104.4608,40.5804],[-104.4569,40.5767],[-104.4537,40.577],[-104.4529,40.5732],[-104.4492,40.5726],[-104.448,40.5691],[-104.4457,40.5668],[-104.4129,40.5665],[-104.4131,40.5155],[-104.489,40.5154],[-104.4891,40.5218],[-104.4898,40.5225],[-104.5452,40.5223],[-104.5456,40.5085],[-104.5643,40.5078],[-104.5645,40.4646],[-104.5457,40.4644],[-104.5457,40.4363],[-104.5449,40.4355],[-104.4892,40.4358],[-104.4889,40.4646],[-104.4799,40.4649],[-104.4797,40.472],[-104.4706,40.4723],[-104.4703,40.4792],[-104.3373,40.4797],[-104.337,40.4656],[-104.3187,40.4655],[-104.3185,40.437],[-104.3,40.4368],[-104.3006,40.2619],[-104.4918,40.2619],[-104.4924,40.2611],[-104.4924,40.2037],[-104.6593,40.2037],[-104.66,40.2181],[-104.6961,40.2181],[-104.6968,40.2173],[-104.697,40.1894],[-104.715,40.1892],[-104.7154,40.1746],[-104.7316,40.1746],[-104.7335,40.1768],[-104.7335,40.1795],[-104.7351,40.1809],[-104.735,40.1883],[-104.7357,40.189],[-104.7535,40.1888],[-104.7539,40.1745],[-104.8164,40.174],[-104.8202,40.1883],[-104.8722,40.1893],[-104.8765,40.1877],[-104.8804,40.1894],[-104.9082,40.1897],[-104.9092,40.1879],[-104.913,40.188],[-104.9017,40.203],[-104.9022,40.204],[-104.9047,40.2041],[-104.9049,40.2096],[-104.9056,40.2103],[-104.9071,40.2085],[-104.9068,40.2037],[-104.9086,40.2019],[-104.9129,40.2014],[-104.9201,40.1978],[-104.9201,40.1968],[-104.9183,40.1968],[-104.916,40.1939],[-104.9194,40.1931],[-104.9182,40.1898],[-104.9234,40.1876],[-104.9233,40.2039],[-104.9327,40.2044],[-104.9328,40.2071],[-104.9344,40.208],[-104.9345,40.211],[-104.9391,40.2106],[-104.9417,40.2117],[-104.9421,40.219],[-104.9519,40.219],[-104.9527,40.2202],[-104.9609,40.2191],[-104.9617,40.2215],[-104.9652,40.2209],[-104.9656,40.2191],[-104.9751,40.219],[-104.975,40.226],[-104.9708,40.227],[-104.9707,40.2327],[-104.9714,40.2335],[-104.9791,40.2335],[-104.98,40.2357],[-104.9805,40.3381],[-104.9819,40.3555],[-104.9931,40.378]]]]};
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

  var outline = null;
  if (SHOW_OUTLINE) {
    outline = L.geoJSON(AREA_OUTLINE, {
      interactive: false,
      style: { color: "#1a2f4e", weight: 2, opacity: 0.55, dashArray: "6 5", fillColor: "#6ab42d", fillOpacity: 0.07 }
    }).addTo(map);
  }

  var canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;

  SCHOOLS.forEach(function (s) {
    var t = TYPES[s.type];
    var dir = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(s.name + ", " + s.address);
    s.marker = L.marker([s.lat, s.lng], { icon: pin(t.color), alt: s.name }).addTo(map);
    if (canHover) s.marker.bindTooltip(esc(s.name), { direction: "top", offset: [0, -34], className: "sj-name-tip", opacity: 1 });
    s.marker.bindPopup('<div class="vol-pop"><strong>' + esc(s.name) + '</strong>' +
      '<span class="sj-pop-type" style="color:' + t.color + '">' + (s.note ? esc(s.note) : t.short) + '</span>' +
      '<br>' + esc(s.address) + '<br><a href="' + dir + '" target="_blank" rel="noopener">Directions &rarr;</a></div>');
  });

  var bounds = L.latLngBounds(SCHOOLS.map(function (s) { return [s.lat, s.lng]; }));
  function fit() { map.fitBounds(outline ? outline.getBounds() : bounds, { padding: [24, 24] }); }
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
              '<span>' + esc(s.name) + ' <span class="sj-count">' + esc(s.town) + '</span></span></button></li>';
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
