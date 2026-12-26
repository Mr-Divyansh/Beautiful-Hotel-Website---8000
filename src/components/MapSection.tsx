import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { HOTEL_CONFIG, hasVerifiedAddress } from '../config/hotelConfig';

interface MapSectionProps {
  compact?: boolean;
}

export function MapSection({ compact = false }: MapSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
      <div className="lg:col-span-5 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
            Location &amp; Directions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
            Finding {HOTEL_CONFIG.name} in {HOTEL_CONFIG.shortCity}
          </h2>
          <p className="text-base leading-relaxed text-[#526058]">
            {hasVerifiedAddress
              ? HOTEL_CONFIG.contact.streetAddress
              : 'The map preview points to Hotel Gulmarg in Aligarh, Uttar Pradesh. Please confirm the exact street address, building landmark, and PIN code directly with the hotel before travelling.'}
          </p>

          <div className="border-t border-[#DDD3C2] pt-4 text-sm text-[#1A231E] space-y-1">
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 mt-1 shrink-0 text-[#8F6E34]" aria-hidden="true" />
              <span>
                {hasVerifiedAddress
                  ? `${HOTEL_CONFIG.contact.streetAddress}, ${HOTEL_CONFIG.contact.cityRegion}`
                  : HOTEL_CONFIG.contact.addressPlaceholder}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={HOTEL_CONFIG.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#163024] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F4131]"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
          <a
            href={HOTEL_CONFIG.maps.openUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#163024] px-5 py-2.5 text-sm font-medium text-[#163024] transition-colors hover:bg-[#163024] hover:text-[#FAF7F2]"
          >
            <span>Open Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div
          className={`w-full overflow-hidden rounded-sm border border-[#DDD3C2] bg-[#F3EDE2] ${
            compact ? 'h-[320px] sm:h-[360px]' : 'h-[360px] sm:h-[420px] lg:h-full'
          }`}
        >
          <iframe
            title="Google Maps location preview for Hotel Gulmarg, Aligarh, Uttar Pradesh"
            src={HOTEL_CONFIG.maps.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
