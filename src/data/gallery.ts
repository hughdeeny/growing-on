import { photos } from './photos';

export type GalleryCategory =
  | 'Gardens'
  | 'Nature-Based Support'
  | 'Wildlife and Ponds'
  | 'Before and After'
  | 'Native Gardens'
  | 'Food Gardens'
  | 'Community';

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  caption: string;
};

/** Replace these placeholders with your own photos in /public/images/ */
export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    src: photos.planting,
    alt: 'Hands planting seedlings in garden soil',
    category: 'Gardens',
    caption: 'Planting together in a home garden',
  },
  {
    id: 'g2',
    src: photos.gardenPath,
    alt: 'Lush green garden path bordered by plants',
    category: 'Gardens',
    caption: 'A cared-for garden corridor',
  },
  {
    id: 'g3',
    src: photos.hero,
    alt: 'People gardening outdoors among leafy plants',
    category: 'Nature-Based Support',
    caption: 'Outdoor support through shared gardening',
  },
  {
    id: 'g4',
    src: photos.bushwalk,
    alt: 'People walking on a bush track through native forest',
    category: 'Nature-Based Support',
    caption: 'Bushwalking and nature connection',
  },
  {
    id: 'g5',
    src: photos.pond,
    alt: 'Small garden pond surrounded by rocks and greenery',
    category: 'Wildlife and Ponds',
    caption: 'A wildlife-friendly water feature',
  },
  {
    id: 'g6',
    src: photos.wildlife,
    alt: 'Natural habitat near water supporting local wildlife',
    category: 'Wildlife and Ponds',
    caption: 'Habitat for frogs and insects',
  },
  {
    id: 'g7',
    src: photos.before,
    alt: 'Garden bed before tidy-up work',
    category: 'Before and After',
    caption: 'Before seasonal garden care',
  },
  {
    id: 'g8',
    src: photos.after,
    alt: 'Neatly maintained garden beds after pruning and planting',
    category: 'Before and After',
    caption: 'After pruning and planting',
  },
  {
    id: 'g9',
    src: photos.native,
    alt: 'Native shrubs and dry climate planting',
    category: 'Native Gardens',
    caption: 'Native planting suited to local conditions',
  },
  {
    id: 'g10',
    src: photos.foliage,
    alt: 'Native greenery and textured foliage in a garden',
    category: 'Native Gardens',
    caption: 'Biodiversity-friendly native garden',
  },
  {
    id: 'g11',
    src: photos.foodGarden,
    alt: 'Fresh vegetables growing in a food garden bed',
    category: 'Food Gardens',
    caption: 'Productive food garden beds',
  },
  {
    id: 'g12',
    src: photos.seedling,
    alt: 'Young plants ready for a productive garden',
    category: 'Food Gardens',
    caption: 'Growing food at home',
  },
  {
    id: 'g13',
    src: photos.community,
    alt: 'Community outdoor space with shared planting',
    category: 'Community',
    caption: 'Visiting community garden spaces',
  },
  {
    id: 'g14',
    src: photos.nursery,
    alt: 'Plants and nursery setting for community participation',
    category: 'Community',
    caption: 'Nursery and community participation',
  },
];

export const galleryCategories: Array<GalleryCategory | 'All'> = [
  'All',
  'Gardens',
  'Nature-Based Support',
  'Wildlife and Ponds',
  'Before and After',
  'Native Gardens',
  'Food Gardens',
  'Community',
];
