// Farm boundary map. The boundary is the polygon from the project's KML (docs/data/boundary.geojson).
(function () {
  if (!window.L) return;
  var map = L.map('map', { scrollWheelZoom: false }).setView([24.5792, 68.2226], 13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18, attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
  fetch('data/boundary.geojson').then(function (r) { return r.json(); }).then(function (g) {
    var layer = L.geoJSON(g, { style: { color: '#4A7526', weight: 3, fillColor: '#76AD41', fillOpacity: 0.2 } })
      .bindTooltip('Farm boundary · 19.65 km² (deck)').addTo(map);
    map.fitBounds(layer.getBounds(), { padding: [20, 20] });
  });
  L.circleMarker([24.5792, 68.2226], { radius: 5, color: '#18231e', weight: 2, fillColor: '#fff', fillOpacity: 1 })
    .bindTooltip('Centroid 24.5792° N, 68.2226° E').addTo(map);
})();
