import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react';
import { googleConfig, getGoogleMapsUrl } from '../../config/googleConfig';
import { ATELIER_INFO } from '../../data/atelierData';
import SpotlightCard from '../ui/SpotlightCard';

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

          if (
            window.google.maps.marker &&
            window.google.maps.marker.AdvancedMarkerElement
          ) {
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
      } catch (err) {
        console.warn('Error al inicializar Google Maps:', err);
        setMapError(true);
      }
    };

    const init = async () => {
      if (googleMapsLoaded && window.google && window.google.maps) {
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
      } else if (window.google && window.google.maps) {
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
    <section className="relative py-24 sm:py-28 bg-[#0E0D0B] text-[#F4EFE6]">
      <div className="stitch-divider-dark absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C8A252]" />
              <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A252]">
                Ubicación del Taller
              </span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-[#F4EFE6] leading-tight">
              Encuéntranos en <span className="italic text-[#E2C686]">Basauri</span>
            </h2>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start md:self-auto rounded-full border border-[#C8A252]/40 bg-[#161411] px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#E2C686] hover:bg-[#C8A252] hover:text-[#0E0D0B] transition-all"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Cómo llegar</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Map Canvas */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-[#C8A252]/25 bg-[#161411] min-h-[360px] sm:min-h-[420px] relative">
            <div ref={mapRef} className="w-full h-full min-h-[360px] sm:min-h-[420px]" />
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

          {/* Atelier Details Panel */}
          <div className="lg:col-span-4">
            <SpotlightCard className="p-7 sm:p-8 h-full flex flex-col justify-between gap-6">
              <div>
                <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-[#C8A252]">
                  Atelier El Costurero
                </span>
                <h3 className="font-editorial text-3xl text-[#F4EFE6] mt-2 mb-6">
                  Te esperamos en nuestro taller
                </h3>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#C8A252] shrink-0 mt-1" />
                    <div>
                      <p className="text-[#F4EFE6] font-medium m-0">Dirección</p>
                      <p className="text-[#A39A8B] m-0 mt-0.5">
                        {googleConfig.DEFAULT_LOCATION.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-4 h-4 text-[#C8A252] shrink-0 mt-1" />
                    <div>
                      <p className="text-[#F4EFE6] font-medium m-0">Horario</p>
                      <p className="text-[#A39A8B] m-0 mt-0.5">
                        {ATELIER_INFO.scheduleWeek}
                        <br />
                        {ATELIER_INFO.scheduleSat}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-[#C8A252] shrink-0 mt-1" />
                    <div>
                      <p className="text-[#F4EFE6] font-medium m-0">Teléfono</p>
                      <p className="text-[#A39A8B] m-0 mt-0.5">
                        {ATELIER_INFO.phonePrimary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-4 h-4 text-[#C8A252] shrink-0 mt-1" />
                    <div>
                      <p className="text-[#F4EFE6] font-medium m-0">Email</p>
                      <p className="text-[#A39A8B] m-0 mt-0.5">{ATELIER_INFO.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#C8A252]/15 text-xs text-[#A39A8B]">
                Zona centro de Basauri · Fácil acceso en transporte público.
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleMap;
