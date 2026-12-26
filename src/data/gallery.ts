import heroCourtyardImg from '../assets/images/hero_hotel_courtyard_1798306666402.jpg';
import roomKingSuiteImg from '../assets/images/room_king_suite_1798306666991.jpg';
import roomTwinComfortImg from '../assets/images/room_twin_comfort_1798306667235.jpg';
import banquetHallImg from '../assets/images/banquet_hall_interior_1798306668641.jpg';
import diningLoungeImg from '../assets/images/dining_lounge_morning_1798306668535.jpg';
import hotelExteriorImg from '../assets/images/hotel_exterior_dusk_1798306668854.jpg';

export type GalleryCategory = 'all' | 'property' | 'rooms' | 'banquet' | 'dining';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  disclosure: string;
  width: number;
  height: number;
}

export const HOTEL_MEDIA = {
  heroCourtyard: heroCourtyardImg,
  roomKingSuite: roomKingSuiteImg,
  roomTwinComfort: roomTwinComfortImg,
  banquetHall: banquetHallImg,
  diningLounge: diningLoungeImg,
  hotelExterior: hotelExteriorImg,
} as const;

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Visuals' },
  { id: 'property', label: 'Property' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'banquet', label: 'Banquet' },
  { id: 'dining', label: 'Dining' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'courtyard-lobby',
    src: heroCourtyardImg,
    alt: 'Illustrative architectural visual of a sunlit boutique hotel courtyard lobby with limestone arches and green palms',
    title: 'Arrival Lobby & Courtyard Concept',
    caption: 'Illustrative hospitality interior showing the warm ivory and forest-green visual direction.',
    category: 'property',
    categoryLabel: 'Property',
    disclosure: 'Illustrative visual · Replace with client photograph',
    width: 1408,
    height: 768,
  },
  {
    id: 'exterior-dusk',
    src: hotelExteriorImg,
    alt: 'Illustrative architectural visual of a warm ivory hotel facade at dusk with landscaped green entrance planters',
    title: 'Evening Exterior Direction',
    caption: 'Illustrative exterior concept framed in warm architectural lighting at twilight.',
    category: 'property',
    categoryLabel: 'Property',
    disclosure: 'Illustrative visual · Replace with client photograph',
    width: 1200,
    height: 896,
  },
  {
    id: 'double-room-visual',
    src: roomKingSuiteImg,
    alt: 'Illustrative interior visual of a serene double hotel room with ivory linens, teak headboard, and forest-green drapery',
    title: 'Double Occupancy Room Presentation',
    caption: 'Sample presentation slot for a verified double-occupancy room photograph.',
    category: 'rooms',
    categoryLabel: 'Rooms',
    disclosure: 'Illustrative visual · Replace with client photograph',
    width: 1200,
    height: 896,
  },
  {
    id: 'twin-room-visual',
    src: roomTwinComfortImg,
    alt: 'Illustrative interior visual of a sunlit twin hotel room with two beds, wooden writing desk, and olive-green throws',
    title: 'Twin Bed Room Presentation',
    caption: 'Sample presentation slot for a verified twin-bed room photograph.',
    category: 'rooms',
    categoryLabel: 'Rooms',
    disclosure: 'Illustrative visual · Replace with client photograph',
    width: 1200,
    height: 896,
  },
  {
    id: 'banquet-hall-visual',
    src: banquetHallImg,
    alt: 'Illustrative wide visual of a refined banquet hall prepared with ivory-draped round tables and brass chandeliers',
    title: 'Banquet Hall Setup Direction',
    caption: 'Illustrative venue setup; actual seating layout and hall photos to be provided by Hotel Gulmarg.',
    category: 'banquet',
    categoryLabel: 'Banquet',
    disclosure: 'Illustrative visual · Replace with client photograph',
    width: 1408,
    height: 768,
  },
  {
    id: 'dining-lounge-visual',
    src: diningLoungeImg,
    alt: 'Illustrative interior visual of a morning dining lounge with stone tables and forest-green chairs',
    title: 'Dining & Refreshments Lounge',
    caption: 'Illustrative lounge visual pending confirmation of on-site dining facilities and photography.',
    category: 'dining',
    categoryLabel: 'Dining',
    disclosure: 'Illustrative visual · Replace with client photograph',
    width: 1200,
    height: 896,
  },
];

export interface RoomShowcaseItem {
  id: string;
  /** Exact name dynamically inserted into the WhatsApp booking message */
  roomName: string;
  label: string;
  summary: string;
  image: string;
  imageAlt: string;
  galleryId: string;
  rateNote: string;
  amenityHighlights: string[];
  details: { label: string; value: string }[];
}

export const ROOM_SHOWCASE_ITEMS: RoomShowcaseItem[] = [
  {
    id: 'double-occupancy-room',
    roomName: 'Double Occupancy Room',
    label: 'Sample Listing · Category Pending Confirmation',
    summary:
      'Calm double-bed accommodation presentation ready for Hotel Gulmarg’s verified photography, bed specifications, and room dimensions.',
    image: roomKingSuiteImg,
    imageAlt: 'Illustrative visual of a double hotel guest room prepared as a placeholder for Hotel Gulmarg photography',
    galleryId: 'double-room-visual',
    rateNote: 'Tariff shared on enquiry',
    amenityHighlights: ['Double bed layout', 'Climate control (confirm)', 'Attached bath (confirm)'],
    details: [
      { label: 'Category Status', value: 'Pending client confirmation' },
      { label: 'Tariff / Night', value: 'Shared on direct enquiry' },
      { label: 'Room Count', value: 'Confirm with front desk' },
    ],
  },
  {
    id: 'twin-bed-room',
    roomName: 'Twin Bed Guest Room',
    label: 'Sample Listing · Category Pending Confirmation',
    summary:
      'Presentation slot for colleagues, friends, or family members preferring separate beds. Exact layout and inclusions are confirmed directly.',
    image: roomTwinComfortImg,
    imageAlt: 'Illustrative visual of a twin-bed guest room prepared as a placeholder for Hotel Gulmarg photography',
    galleryId: 'twin-room-visual',
    rateNote: 'Tariff shared on enquiry',
    amenityHighlights: ['Separate twin beds', 'Work desk (confirm)', 'Housekeeping (confirm)'],
    details: [
      { label: 'Category Status', value: 'Pending client confirmation' },
      { label: 'Tariff / Night', value: 'Shared on direct enquiry' },
      { label: 'Extra Bedding', value: 'Subject to availability' },
    ],
  },
  {
    id: 'family-group-stay',
    roomName: 'Family / Group Stay',
    label: 'Sample Listing · Multi-Room Enquiry',
    summary:
      'Flexible enquiry option for visiting families, academic groups, or wedding guests needing multiple rooms together on preferred dates.',
    image: heroCourtyardImg,
    imageAlt: 'Illustrative architectural hotel lobby and courtyard visual prepared for multi-room family stay enquiries',
    galleryId: 'courtyard-lobby',
    rateNote: 'Custom quote on enquiry',
    amenityHighlights: ['Multiple room request', 'Adjacent rooms (confirm)', 'Group desk assistance'],
    details: [
      { label: 'Category Status', value: 'Pending client confirmation' },
      { label: 'Group Tariff', value: 'Shared on direct enquiry' },
      { label: 'Availability', value: 'Verified directly on WhatsApp' },
    ],
  },
];

export interface AmenityGroup {
  number: string;
  title: string;
  note: string;
  items: { name: string; status: string }[];
}

export const AMENITY_GROUPS: AmenityGroup[] = [
  {
    number: '01',
    title: 'Room Comforts',
    note: 'Items listed below are enquiry topics awaiting final confirmation from Hotel Gulmarg.',
    items: [
      { name: 'Climate Control (AC / Non-AC options)', status: 'Confirm availability' },
      { name: 'Attached Washroom & Hot Water', status: 'Confirm availability' },
      { name: 'Fresh Linen & Housekeeping', status: 'Confirm schedule' },
      { name: 'Seating Area or Work Desk', status: 'Confirm by room' },
    ],
  },
  {
    number: '02',
    title: 'Guest Connectivity & Access',
    note: 'Exact service availability, speeds, and timings should be verified prior to arrival.',
    items: [
      { name: 'Wi-Fi Connectivity', status: 'Confirm availability' },
      { name: 'Television & Entertainment', status: 'Confirm availability' },
      { name: 'Power Backup', status: 'Confirm availability' },
      { name: 'Parking Area', status: 'Confirm availability' },
    ],
  },
  {
    number: '03',
    title: 'Front Desk & Hospitality',
    note: 'Standard guest assistance requests can be raised directly during your WhatsApp enquiry.',
    items: [
      { name: 'Check-In / Check-Out Timings', status: 'Confirm with desk' },
      { name: 'Early Check-In / Late Check-Out', status: 'Subject to approval' },
      { name: 'Food & Refreshment Service', status: 'Confirm menu & hours' },
      { name: 'Local Directions & Travel Help', status: 'Enquire at desk' },
    ],
  },
];

export const BANQUET_EVENT_TYPES = [
  'Wedding / Reception',
  'Engagement / Pre-Wedding Ceremony',
  'Birthday / Family Celebration',
  'Corporate / Institutional Meeting',
  'Community Gathering / Other',
] as const;

export const BANQUET_SPEC_ROWS = [
  { label: 'Hall / Lawn Capacity', value: 'Pending client confirmation' },
  { label: 'Seating Layouts Available', value: 'Pending client confirmation' },
  { label: 'In-House or Outside Catering', value: 'Pending client confirmation' },
  { label: 'Stage, Lighting & Audio Setup', value: 'Pending client confirmation' },
  { label: 'Décor Policy & Vendors', value: 'Pending client confirmation' },
  { label: 'Event Package Pricing', value: 'Quoted directly on enquiry' },
  { label: 'Guest Rooms with Event Block', value: 'Subject to availability & confirmation' },
] as const;
