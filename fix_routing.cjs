const fs = require('fs');

let text = fs.readFileSync('src/pages/farmer/FindGradingBox.tsx', 'utf8');

text = text.replace(
  '}, [map, source, destination]);',
  '}, [map, source.lat, source.lng, destination?.lat, destination?.lng]);'
);

// We should also make sure the route actually displays nicely.
// Sometimes leaflet-routing-machine text instructions are still generated but hidden,
// but let's make sure the route line options are solid.
// We have `lineOptions: { styles: [{ color: '#0F5132', weight: 4, opacity: 0.8 }] }`.
// Actually, `addWaypoints: false` prevents the route from being draggable and stops blinking on drag.
// And we should use `fitSelectedRoutes: true` to auto-zoom to the route!
text = text.replace(
  'show: false, // Hide the default text instructions panel to keep UI clean',
  'show: false, // Hide the default text instructions panel to keep UI clean\n      addWaypoints: false,\n      fitSelectedRoutes: true,'
);

// We should also make sure onRouteFound doesn't create an infinite loop by wrapping it or checking values.
// In FindGradingBox: onRouteFound={(dist, time) => setRouteInfo({distance: dist, time: time})}
// This is fine because the dependency array no longer changes on every render.

fs.writeFileSync('src/pages/farmer/FindGradingBox.tsx', text);
