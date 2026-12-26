import { HOTEL_CONFIG } from '../config/hotelConfig';

export interface RoomEnquiryPayload {
  name: string;
  phone: string;
  roomPreference: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  message: string;
}

export interface EventEnquiryPayload {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guests: string;
  message?: string;
}

export interface ContactEnquiryPayload {
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
}

export function buildRoomEnquiryMessage(payload: RoomEnquiryPayload): string {
  const lines = [
    `Hello ${HOTEL_CONFIG.name},`,
    '',
    'I would like to make a room enquiry:',
    `Name: ${payload.name.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Enquiry Type: ${payload.roomPreference.trim()}`,
  ];

  if (payload.checkIn) lines.push(`Preferred Check-In: ${payload.checkIn}`);
  if (payload.checkOut) lines.push(`Preferred Check-Out: ${payload.checkOut}`);
  if (payload.guests) lines.push(`Guests: ${payload.guests}`);

  lines.push(`Details: ${payload.message.trim()}`);
  lines.push('');
  lines.push('Please share availability, confirmed room details, and tariff.');

  return lines.join('\n');
}

export function buildEventEnquiryMessage(payload: EventEnquiryPayload): string {
  const lines = [
    `Hello ${HOTEL_CONFIG.name},`,
    '',
    'I would like to enquire about hosting an event:',
    `Name: ${payload.name.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Event Type: ${payload.eventType.trim()}`,
    `Expected Date: ${payload.eventDate}`,
    `Estimated Guests: ${payload.guests.trim()}`,
  ];

  if (payload.message && payload.message.trim()) {
    lines.push(`Additional Notes: ${payload.message.trim()}`);
  }

  lines.push('');
  lines.push('Please share hall availability, confirmed capacity, and package details.');

  return lines.join('\n');
}

export function buildContactEnquiryMessage(payload: ContactEnquiryPayload): string {
  const lines = [
    `Hello ${HOTEL_CONFIG.name},`,
    '',
    'General enquiry from the website:',
    `Name: ${payload.name.trim()}`,
    `Phone: ${payload.phone.trim()}`,
  ];

  if (payload.email && payload.email.trim()) {
    lines.push(`Email: ${payload.email.trim()}`);
  }

  lines.push(`Subject: ${payload.subject.trim()}`);
  lines.push(`Message: ${payload.message.trim()}`);

  return lines.join('\n');
}

/**
 * Returns a valid WhatsApp deep link ONLY when a verified client number is configured.
 * Returns null when the number is still a placeholder so we never open a fake/broken link.
 */
export function getWhatsAppUrl(message?: string): string | null {
  const digits = HOTEL_CONFIG.contact.whatsappDigits;
  if (!digits) return null;
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}

export function validateIndianOrIntlPhone(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'Please enter your phone number.';
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    return 'Please enter a valid 10 to 15 digit phone number.';
  }
  return null;
}

export function validateEmailOptional(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!pattern.test(trimmed)) {
    return 'Please enter a valid email address or leave this field blank.';
  }
  return null;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
