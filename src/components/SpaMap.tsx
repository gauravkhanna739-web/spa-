import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';

interface SpaMapProps {
  businessName: string;
  address: string;
  timing: string;
  phoneDisplay: string;
}

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  location: LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

const BENGALURU_DEFAULT_CENTER: LatLngLiteral = {
  lat: 12.9716,
  lng: 77.5946,
};

function SpaPlaceMarker({
  businessName,
  address,
  timing,
  phoneDisplay,
}: SpaMapProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (!placesLib || !map) return;

    const queryKey = address.trim();
    if (!queryKey || lastFetchedKeyRef.current === queryKey) return;
    lastFetchedKeyRef.current = queryKey;
    const reqId = ++requestIdRef.current;

    let cancelled = false;

    const resolveLocation = async () => {
      try {
        const response = await placesLib.Place.searchByText({
          textQuery: queryKey,
          fields: ['location', 'displayName', 'formattedAddress'],
          region: 'in',
          language: 'en',
          maxResultCount: 1,
        });

        if (cancelled || reqId !== requestIdRef.current) return;

        const first = response.places?.[0];
        if (first?.location) {
          const lat =
            typeof first.location.lat === 'function'
              ? first.location.lat()
              : Number(first.location.lat);
          const lng =
            typeof first.location.lng === 'function'
              ? first.location.lng()
              : Number(first.location.lng);

          if (Number.isFinite(lat) && Number.isFinite(lng)) {
            const coords = { lat, lng };
            setResolvedPlace({
              location: coords,
              displayName: businessName,
              formattedAddress: first.formattedAddress ?? address,
            });
            map.panTo(coords);
            map.setZoom(16);
          }
        }
      } catch (err: unknown) {
        if (cancelled || reqId !== requestIdRef.current) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    };

    void resolveLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map, address, businessName]);

  if (!resolvedPlace) return null;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={resolvedPlace.location}
        title={resolvedPlace.displayName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#C9A45C"
          borderColor="#0B0A08"
          glyphColor="#0B0A08"
          scale={1.2}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#0B0A08]">
            <p className="font-semibold text-sm leading-snug">
              {resolvedPlace.displayName}
            </p>
            <p className="text-xs text-[#4A4236] mt-1 leading-relaxed">
              {resolvedPlace.formattedAddress}
            </p>
            <p className="text-xs font-medium text-[#8C6B2D] mt-1.5 tabular-nums">
              {timing} · {phoneDisplay}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapStatusAwareContainer(props: SpaMapProps) {
  const status = useApiLoadingStatus();
  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${props.businessName}, ${props.address}`
  )}`;

  if (
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="h-[340px] w-full flex flex-col items-center justify-center bg-[#15120E] border border-[#C9A45C]/25 p-6 text-center">
        <MapPin className="w-8 h-8 text-[#C9A45C] mb-3" />
        <p className="font-display text-xl text-[#F7F2E8] mb-1">
          {props.businessName}
        </p>
        <p className="text-sm text-[#A99E8D] max-w-sm mb-4">{props.address}</p>
        <a
          href={mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] text-[#0B0A08] text-xs font-semibold tracking-wide hover:bg-[#E2C585] transition-colors whitespace-nowrap"
        >
          Open in Google Maps
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[340px] w-full border border-[#C9A45C]/25 overflow-hidden bg-[#15120E]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={BENGALURU_DEFAULT_CENTER}
        defaultZoom={12}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <SpaPlaceMarker {...props} />
      </GoogleMap>
    </div>
  );
}

export function SpaMap(props: SpaMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${props.businessName}, ${props.address}`
  )}`;

  if (!apiKey) {
    return (
      <div className="h-[340px] w-full flex flex-col items-center justify-center bg-[#15120E] border border-[#C9A45C]/25 p-6 text-center">
        <MapPin className="w-8 h-8 text-[#C9A45C] mb-3" />
        <p className="font-display text-xl text-[#F7F2E8] mb-1">
          {props.businessName}
        </p>
        <p className="text-sm text-[#A99E8D] max-w-sm mb-4">{props.address}</p>
        <a
          href={mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] text-[#0B0A08] text-xs font-semibold tracking-wide hover:bg-[#E2C585] transition-colors whitespace-nowrap"
        >
          Open in Google Maps
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="en"
      region="IN"
      libraries={['places', 'marker']}
    >
      <MapStatusAwareContainer {...props} />
    </APIProvider>
  );
}
