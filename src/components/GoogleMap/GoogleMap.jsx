import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react';
import { googleConfig, getGoogleMapsUrl } from '../../config/googleConfig';
import { ATELIER_INFO } from '../../data/atelierData';

let googleMapsLoaded = false;
let googleMapsLoading = false;
let loadPromise = null;

const GoogleMap = () => {
  const mapRef = useRef(null);
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    let mapInstance = null;

    const loadGoogleMap = () => {
      try {
        if (window.google && window.google.maps && mapRef.current) {
          mapInstance = new window.google.maps.Map(mapRef.current, {
            center: {
              lat: googleConfig.DEFAULT_LOCATION.lat,
              lng: googleConfig.DEFAULT_LOCATION.lng,
            },
            zoom: googleConfig.MAP_CONFIG.zoom,
            mapId: googleConfig.MAP_CONFIG.mapId,
            mapTypeControl: false,
            fullscreenControl: true,
            streetViewControl: false,
            zoomControl: true,
          });

          if (window.google.maps.marker?.AdvancedMarkerElement) {
            new window.google.maps.marker.AdvancedMarkerElement({
              position: {
                lat: googleConfig.DEFAULT_LOCATION.lat,
                lng: googleConfig.DEFAULT_LOCATION.lng,
              },
              map: mapInstance,
              title: 'El Costurero',
            });
          } else {
            new window.google.maps.Marker({
              position: {
                lat: googleConfig.DEFAULT_LOCATION.lat,
                lng: googleConfig.DEFAULT_LOCATION.lng,
              },
              map: mapInstance,
              title: 'El Costurero',
            });
          }
        }
      } catch {
        setMapError(true);
      }
    };

    const init = async () => {
      if (googleMapsLoaded && window.google?.maps) {
        loadGoogleMap();
        return;
      }
      if (googleMapsLoading && loadPromise) {
        try {
          await loadPromise;
          loadGoogleMap();
        } catch {
          setMapError(true);
        }
        return;
      }

      let script = document.querySelector('script[src*="maps.googleapis.com"]');
      if (!script) {
        googleMapsLoading = true;
        script = document.createElement('script');
        script.src = getGoogleMapsUrl();
        script.async = true;
        script.defer = true;

        loadPromise = new Promise((resolve, reject) => {
          script.onload = () => {
            googleMapsLoaded = true;
            googleMapsLoading = false;
            resolve();
          };
          script.onerror = () => {
            googleMapsLoading = false;
            reject(new Error('Failed to load Google Maps'));
          };
        });

        document.head.appendChild(script);
        try {
          await loadPromise;
          loadGoogleMap();
        } catch {
          setMapError(true);
        }
      } else if (window.google?.maps) {
        googleMapsLoaded = true;
        loadGoogleMap();
      }
    };

    init();

    return () => {
      if (mapInstance && window.google?.maps?.event) {
        window.google.maps.event.clearInstanceListeners(mapInstance);
      }
    };
  }, []);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination_place_id=${
    googleConfig.PLACE_ID
  }&destination=${encodeURIComponent(googleConfig.DEFAULT_LOCATION.address)}`;

  return (
    <section className="py-20 sm:py-24 bg-[#FBF9F5] text-[#17211E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
              Visítanos en el Taller
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-[#17211E] mt-2 mb-0">
              Encuéntranos en <span className="italic text-[#B85334]">Basauri</span>
            </h2>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-xl border border-[#17211E]/18 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#17211E] hover:border-[#B85334] hover:text-[#B85334] transition-colors"
          >
            <Navigation className="w-4 h-4 text-[#B85334]" />
            <span>Cómo llegar</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 rounded-3xl overflow-hidden bg-white p-2.5 border border-[#17211E]/10 shadow-[0_16px_44px_rgba(23,33,30,0.06)]">
            <div className="relative rounded-2xl overflow-hidden min-h-[340px] sm:min-h-[400px] h-full bg-[#F3EFE6]">
              <div ref={mapRef} className="w-full h-full min-h-[340px] sm:min-h-[400px]" />
              {mapError && (
                <iframe
                  title="Mapa de El Costurero en Basauri"
                  src={`https://maps.google.com/maps?q=${googleConfig.DEFAULT_LOCATION.lat},${googleConfig.DEFAULT_LOCATION.lng}&z=16&output=embed`}
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl bg-white border border-[#17211E]/10 p-7 sm:p-8 shadow-[0_16px_44px_rgba(23,33,30,0.05)] flex flex-col justify-between gap-6">
            <div>
              <span className="font-tech text-[10px] uppercase tracking-[0.22em] text-[#B85334]">
                Atelier El Costurero
              </span>
              <h3 className="font-editorial text-3xl text-[#17211E] mt-1.5 mb-6">
                Trae tu prenda sin compromiso
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B85334] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#17211E] m-0">Dirección</p>
                    <p className="text-[#58635E] m-0 mt-0.5">
                      {googleConfig.DEFAULT_LOCATION.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B85334] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#17211E] m-0">Horario</p>
                    <p className="text-[#58635E] m-0 mt-0.5">
                      {ATELIER_INFO.scheduleWeek}
                      <br />
                      {ATELIER_INFO.scheduleSat}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#B85334] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#17211E] m-0">Teléfono</p>
                    <p className="text-[#58635E] m-0 mt-0.5">{ATELIER_INFO.phonePrimary}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#B85334] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#17211E] m-0">Email</p>
                    <p className="text-[#58635E] m-0 mt-0.5">{ATELIER_INFO.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#17211E]/10 text-xs text-[#58635E]">
              Zona centro de Basauri · Fácil acceso a pie o en metro.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleMap;
