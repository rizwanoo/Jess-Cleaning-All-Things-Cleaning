import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { BUSINESS_INFO } from '../data/businessData';

interface ServiceAreaMarkerProps {
  area: (typeof BUSINESS_INFO.serviceAreas)[number];
  isSelected: boolean;
  onSelect: () => void;
  onClose: () => void;
}

const ServiceAreaMarker: React.FC<ServiceAreaMarkerProps> = ({
  area,
  isSelected,
  onSelect,
  onClose,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const isHomeBase = area.name === 'Sooke';

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={area.coordinates}
        title={`${area.name} — ${area.region}`}
        onClick={onSelect}
      >
        <Pin
          background={isHomeBase ? '#258B83' : '#9BC5A8'}
          borderColor="#344740"
          glyphColor={isHomeBase ? '#FFFDF6' : '#344740'}
          scale={isHomeBase ? 1.2 : 1.0}
        />
      </AdvancedMarker>
      {isSelected && marker && (
        <InfoWindow anchor={marker} onCloseClick={onClose} maxWidth={260}>
          <div className="p-1 text-[#344740] font-sans">
            <p className="font-display font-bold text-base leading-snug">{area.name}</p>
            <p className="text-xs font-semibold text-[#258B83] mt-0.5">{area.region}</p>
            <p className="text-xs text-[#344740]/85 mt-1.5 leading-relaxed">{area.note}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const ServiceAreaMap: React.FC = () => {
  const envKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const [apiKey, setApiKey] = useState<string>(envKey);
  const [selectedName, setSelectedName] = useState<string>('Sooke');
  const [loadingKey, setLoadingKey] = useState<boolean>(!envKey);

  useEffect(() => {
    if (envKey) return;
    let active = true;
    fetch('/api/maps-config')
      .then((res) => (res.ok ? res.json() : { apiKey: '' }))
      .then((data) => {
        if (active && data?.apiKey) {
          setApiKey(data.apiKey);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingKey(false);
      });
    return () => {
      active = false;
    };
  }, [envKey]);

  const activeArea =
    BUSINESS_INFO.serviceAreas.find((a) => a.name === selectedName) ||
    BUSINESS_INFO.serviceAreas[0];

  return (
    <div className="w-full">
      {/* Interactive Area Selector Bar (unboxed editorial tabs) */}
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pb-6 border-b border-[#344740]/15">
        {BUSINESS_INFO.serviceAreas.map((area) => {
          const active = area.name === selectedName;
          return (
            <button
              key={area.name}
              type="button"
              onClick={() => setSelectedName(area.name)}
              className={`py-2 text-left bg-transparent border-0 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'text-[#258B83] font-bold underline underline-offset-8 decoration-2'
                  : 'text-[#344740]/70 hover:text-[#344740] font-medium'
              }`}
            >
              {area.name}
            </button>
          );
        })}
      </div>

      {/* Selected Area Summary */}
      <div className="py-5 flex flex-col md:flex-row md:items-baseline justify-between gap-2 text-sm text-[#344740]/85">
        <p className="font-semibold text-[#344740]">{activeArea.region}</p>
        <p className="max-w-xl">{activeArea.note}</p>
      </div>

      {/* Interactive Google Map Container (explicit height to avoid 0x0 collapse) */}
      <div className="w-full h-[420px] md:h-[500px] bg-[#EAF3F2] relative overflow-hidden">
        {loadingKey ? (
          <div className="w-full h-full flex items-center justify-center text-sm text-[#344740]/70">
            Loading Greater Victoria service area map…
          </div>
        ) : !apiKey ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#344740]">
            <p className="font-display text-2xl font-bold">
              Sooke &amp; Greater Victoria Coverage
            </p>
            <p className="text-sm text-[#344740]/80 mt-2 max-w-md">
              Serving residential homes across Sooke, Langford, Victoria, and Sidney, BC.
              Configure a Google Maps API key in your environment to enable the live interactive map.
            </p>
          </div>
        ) : (
          <APIProvider
            apiKey={apiKey}
            libraries={['marker']}
            language="en"
            region="CA"
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              center={activeArea.coordinates}
              defaultZoom={11}
              gestureHandling="cooperative"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              {BUSINESS_INFO.serviceAreas.map((area) => (
                <ServiceAreaMarker
                  key={area.name}
                  area={area}
                  isSelected={selectedName === area.name}
                  onSelect={() => setSelectedName(area.name)}
                  onClose={() => setSelectedName('')}
                />
              ))}
            </GoogleMap>
          </APIProvider>
        )}
      </div>
    </div>
  );
};
