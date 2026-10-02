import { useMemo, useState, useEffect, useRef } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useApp } from '@/context/AppContext';
import { Link } from '@/lib/router-compat';
import { Cpu, LocateFixed, MapPin, Navigation, RadioTower, Route as RouteIcon, Map } from 'lucide-react';
import { useI18n } from '@/context/I18nContext';

import L from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import 'leaflet-routing-machine';

// Fix Leaflet's default icon path issues with bundlers
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const boxIcon = new L.Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
  className: 'hue-rotate-[140deg] saturate-150', // Make box markers distinct (greenish)
});

const userIcon = new L.Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
  className: 'hue-rotate-[320deg] saturate-200', // Make user marker distinct (reddish)
});

const DEMO_USER_LOCATION = { lat: 18.9890, lng: 73.1168, label: 'Demo farmer location, Panvel' };

function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return r * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

// Leaflet Routing Machine Component
function RoutingControl({ source, destination, onRouteFound }: { 
  source: {lat: number, lng: number}, 
  destination: {lat: number, lng: number} | null,
  onRouteFound: (distance: string, time: string) => void
}) {
  const map = useMap();
  const routingControlRef = useRef<L.Routing.Control | null>(null);

  useEffect(() => {
    if (!destination) {
      if (routingControlRef.current) {
        map.removeControl(routingControlRef.current);
        routingControlRef.current = null;
      }
      return;
    }

    if (routingControlRef.current) {
      map.removeControl(routingControlRef.current);
    }

    const control = L.Routing.control({
      plan: L.Routing.plan([
        L.latLng(source.lat, source.lng),
        L.latLng(destination.lat, destination.lng)
      ], { createMarker: () => false }),
      waypoints: [
        L.latLng(source.lat, source.lng),
        L.latLng(destination.lat, destination.lng)
      ],
      routeWhileDragging: false,
      show: false, // Hide the default text instructions panel to keep UI clean
      addWaypoints: false,
      fitSelectedRoutes: true,
      lineOptions: {
        styles: [{ color: '#0F5132', weight: 4, opacity: 0.8 }],
        extendToWaypoints: true,
        missingRouteTolerance: 10
      },
      // createMarker removed to satisfy TS
    }).addTo(map);

    control.on('routesfound', (e: any) => {
      const routes = e.routes;
      const summary = routes[0].summary;
      // summary.totalDistance is in meters, summary.totalTime is in seconds
      const dist = (summary.totalDistance / 1000).toFixed(1) + ' km';
      const time = Math.round(summary.totalTime % 3600 / 60) + ' min';
      onRouteFound(dist, time);
    });

    routingControlRef.current = control;

    return () => {
      if (routingControlRef.current) {
        try { map.removeControl(routingControlRef.current); } catch(e) {}
      }
    };
  }, [map, source.lat, source.lng, destination?.lat, destination?.lng]);

  return null;
}

// Map Updater Component to center map on user location change
function MapCenterer({ center }: { center: {lat: number, lng: number} }) {
  const map = useMap();
  useEffect(() => {
    map.setView([center.lat, center.lng], map.getZoom());
  }, [center, map]);
  return null;
}

export default function FindGradingBox() {
  const { gradingBoxes } = useApp();
  const { t } = useI18n();
  const [userLocation, setUserLocation] = useState(DEMO_USER_LOCATION);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [destinationId, setDestinationId] = useState<string | null>(null);
  const [routeInfo, setRouteInfo] = useState<{distance: string, time: string} | null>(null);
  const [locating, setLocating] = useState(false);

  const boxes = useMemo(() => gradingBoxes
    .map((box) => ({ ...box, distance: distanceKm(userLocation, box) }))
    .sort((a, b) => a.distance - b.distance), [gradingBoxes, userLocation]);

  const selected = boxes.find((box) => box.id === selectedId) ?? boxes[0];
  const destination = boxes.find((box) => box.id === destinationId) ?? null;

  const useBrowserLocation = () => {
    setLocating(true);
    if (!navigator.geolocation) {
      setLocating(false);
      alert('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          label: 'Your current location',
        });
        setLocating(false);
      },
      () => {
        setLocating(false);
        alert('Could not get your location. Using fallback location.');
      },
      { enableHighAccuracy: true, timeout: 5000 },
    );
  };

  const showRoute = (boxId: string) => {
    setDestinationId(boxId);
    setSelectedId(boxId);
    setRouteInfo(null);
  };

  return (
    <DashboardLayout role="FARMER">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="soft" className="mb-3"><RadioTower className="h-3.5 w-3.5" /> Live Map Network</Badge>
          <h1 className="font-display text-3xl font-extrabold">{t('find_box')}</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Find the nearest Stock & Scale grading box using real-time geolocation and interactive routing.
          </p>
        </div>
        <Button variant="outline" onClick={useBrowserLocation} disabled={locating}>
          <LocateFixed className="h-4 w-4" /> {locating ? 'Locating...' : t('use_location')}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <section className="relative min-h-[520px] overflow-hidden rounded-2xl border border-border bg-muted shadow-soft z-0">
          <MapContainer 
            center={[userLocation.lat, userLocation.lng]} 
            zoom={12} 
            scrollWheelZoom={true} 
            className="w-full h-full min-h-[520px]"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            <MapCenterer center={userLocation} />
            
            <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
              <Popup>
                <strong>{userLocation.label}</strong>
              </Popup>
            </Marker>

            {boxes.map(box => (
              <Marker 
                key={box.id} 
                position={[box.lat, box.lng]} 
                icon={boxIcon}
                eventHandlers={{
                  click: () => setSelectedId(box.id),
                }}
              >
                <Popup>
                  <div className="text-sm">
                    <strong className="block mb-1 text-primary">{box.name}</strong>
                    <span className="block text-xs text-muted-foreground">{box.location}</span>
                    <span className="block font-bold mt-1">{box.distance.toFixed(1)} km away</span>
                  </div>
                </Popup>
              </Marker>
            ))}

            <RoutingControl 
              source={userLocation} 
              destination={destination ? {lat: destination.lat, lng: destination.lng} : null}
              onRouteFound={(dist, time) => setRouteInfo({distance: dist, time: time})}
            />
          </MapContainer>

          {routeInfo && destinationId === selectedId && (
            <Card className="absolute top-4 right-4 border-primary/30 shadow-glow bg-white/95 backdrop-blur z-[1000] animate-in fade-in slide-in-from-top-4">
              <CardContent className="p-4">
                <p className="text-xs font-bold uppercase text-muted-foreground tracking-wider mb-1">Route Info</p>
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-2xl font-display font-extrabold text-primary">{routeInfo.time}</p>
                    <p className="text-xs font-medium">{routeInfo.distance}</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="w-full mt-3" onClick={() => setDestinationId(null)}>Clear Route</Button>
              </CardContent>
            </Card>
          )}

        </section>

        <section className="space-y-3 h-[520px] overflow-y-auto pr-2 custom-scrollbar">
          {boxes.map((box, index) => (
            <Card key={box.id} className={`hover-lift transition-all cursor-pointer ${selected.id === box.id ? 'border-primary/40 shadow-glow ring-1 ring-primary/20' : ''}`} onClick={() => setSelectedId(box.id)}>
              <CardContent className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold">{box.name}</p>
                    <p className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {box.location}</p>
                  </div>
                  {index === 0 && <Badge variant="soft">Nearest</Badge>}
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm bg-muted/50 p-2 rounded-lg">
                  <div><p className="text-xs text-muted-foreground">Distance</p><p className="font-bold text-primary">{box.distance.toFixed(1)} km</p></div>
                  <div><p className="text-xs text-muted-foreground">Slots</p><p className="font-bold">{box.slotsAvailable}</p></div>
                  <div><p className="text-xs text-muted-foreground">Health</p><p className="font-bold">{box.sensorHealth}%</p></div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    className="flex-1" 
                    variant={destinationId === box.id ? "secondary" : "default"}
                    disabled={box.status === 'OFFLINE'} 
                    onClick={(e) => { e.stopPropagation(); showRoute(box.id); }}
                  >
                    <RouteIcon className="h-4 w-4 mr-1.5" /> {destinationId === box.id ? 'Updating Route...' : 'Get Directions'}
                  </Button>
                </div>
                {box.status === 'OFFLINE' && <p className="text-xs text-destructive text-center font-semibold">Currently Offline for Maintenance</p>}
              </CardContent>
            </Card>
          ))}
          <div className="pt-4 pb-2 text-center">
            <Link to="/farmer/dashboard" className="text-sm font-semibold text-primary hover:underline">Back to dashboard</Link>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
