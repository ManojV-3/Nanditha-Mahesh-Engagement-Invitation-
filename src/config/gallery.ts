export interface GalleryItem {
  id: number;
  /** Public URL. Drop your photo at this path (see README → Replacing gallery photos). */
  src: string;
  alt: string;
  caption: string;
  /** Make a tile span two columns (use for the best landscape photo). */
  wide?: boolean;
  /** Optional: keep the photo's own proportions (e.g. "16 / 9"). Omit for the standard tile shapes. */
  aspect?: string;
  /** Optional: 'contain' shows the whole photo without cropping. Default 'cover' (fills the tile). */
  fit?: 'cover' | 'contain';
}

/**
 * Only genuine uploaded photographs appear in the gallery. Each entry must point to a real file
 * in public/images/gallery/. Add a new photo by saving the file there and adding an entry below.
 */
export const GALLERY: GalleryItem[] = [
  { id: 8, src: '/images/gallery/photo-8.jpg', alt: 'Engagement invitation card in pink roses, for Nanditha and Mahesh', caption: 'Our Special Invitation', wide: true, aspect: '1280 / 720', fit: 'contain' },
  { id: 9, src: '/images/gallery/photo-9.jpg', alt: 'Engagement invitation card in burgundy and gold, for Nanditha and Mahesh', caption: 'A Beautiful Beginning', aspect: '853 / 1280', fit: 'contain' },
];
