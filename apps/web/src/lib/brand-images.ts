import type { ArtKey } from '@/components/art/Objects';

/**
 * Which vector brand object represents each service (see components/art/Objects).
 * Plain module so both server pages and client components can import it.
 * (Replaces the old low-resolution JPG crops, which have been removed.)
 */
export const SERVICE_ART: Record<string, { art: ArtKey; alt: string }> = {
  printing: { art: 'cards', alt: 'Inkelse business cards in matte black and stone' },
  'corporate-gifting': { art: 'box', alt: 'Black Inkelse rigid gift box with foil wordmark' },
  signage: { art: 'standee', alt: 'Black Inkelse standee with monogram and wordmark' },
  packaging: { art: 'tag', alt: 'Stone Inkelse swing tag on a black cord' },
  'graphic-design': { art: 'letterhead', alt: 'Inkelse letterhead with wordmark' },
  'event-branding': { art: 'cup', alt: 'Black Inkelse branded coffee cup' },
};
