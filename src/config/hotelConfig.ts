/**
 * Central configuration for Hotel Gulmarg (Aligarh, Uttar Pradesh).
 *
 * IMPORTANT: No phone numbers, WhatsApp numbers, email addresses, room counts,
 * room tariffs, banquet capacities, or unverified claims are hardcoded here.
 * Update the nullable fields below once the client confirms verified details.
 */

const normalizeDigits = (raw?: string | null): string | null => {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 10 ? digits : null;
};

const normalizeText = (raw?: string | null): string | null => {
  if (!raw) return null;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
};

const envPhone = normalizeText(import.meta.env.VITE_HOTEL_PHONE);
const envWhatsApp = normalizeDigits(import.meta.env.VITE_HOTEL_WHATSAPP);
const envEmail = normalizeText(import.meta.env.VITE_HOTEL_EMAIL);
const envSiteUrl = normalizeText(import.meta.env.VITE_SITE_URL);

export const HOTEL_CONFIG = {
  name: 'Hotel Gulmarg',
  shortCity: 'Aligarh',
  locationLabel: 'Aligarh, Uttar Pradesh',
  country: 'India',
  siteUrl: envSiteUrl, // When null, falls back to window.location.origin at runtime.
  ogImagePath: '/og-hotel-gulmarg.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,

  contact: {
    /**
     * Exact street address must be confirmed by the client prior to launch.
     */
    streetAddress: null as string | null,
    addressPlaceholder:
      'Exact street address, landmark, and PIN code pending client confirmation (Aligarh, Uttar Pradesh).',
    cityRegion: 'Aligarh, Uttar Pradesh, India',

    /**
     * Optional public contact channels. Set via env vars or directly here once confirmed.
     */
    phoneDisplay: envPhone,
    phoneTel: envPhone ? `tel:${envPhone.replace(/[^\d+]/g, '')}` : null,
    whatsappDigits: envWhatsApp, // Digits with country code, e.g. '9198XXXXXXXX'
    email: envEmail,

    frontDeskHours: null as string | null,
    checkInCheckOut: null as string | null,
  },

  maps: {
    queryLabel: 'Hotel Gulmarg, Aligarh, Uttar Pradesh, India',
    embedUrl:
      'https://www.google.com/maps?q=Hotel+Gulmarg,+Aligarh,+Uttar+Pradesh,+India&output=embed',
    openUrl:
      'https://www.google.com/maps/search/?api=1&query=Hotel+Gulmarg,+Aligarh,+Uttar+Pradesh,+India',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Hotel+Gulmarg,+Aligarh,+Uttar+Pradesh,+India',
  },

  socials: {
    instagram: null as string | null,
    facebook: null as string | null,
    youtube: null as string | null,
  },

  seoDefaults: {
    siteName: 'Hotel Gulmarg',
    defaultTitle: 'Hotel Gulmarg – Comfortable Stays & Events in Aligarh',
    defaultDescription:
      'Explore Hotel Gulmarg in Aligarh, Uttar Pradesh. Browse room highlights, banquet and event enquiry options, gallery visuals, and directions for your visit.',
  },
} as const;

export const hasVerifiedPhone = Boolean(HOTEL_CONFIG.contact.phoneTel && HOTEL_CONFIG.contact.phoneDisplay);
export const hasVerifiedWhatsApp = Boolean(HOTEL_CONFIG.contact.whatsappDigits);
export const hasVerifiedEmail = Boolean(HOTEL_CONFIG.contact.email);
export const hasVerifiedAddress = Boolean(HOTEL_CONFIG.contact.streetAddress);
export const hasAnyVerifiedSocial = Boolean(
  HOTEL_CONFIG.socials.instagram || HOTEL_CONFIG.socials.facebook || HOTEL_CONFIG.socials.youtube
);
