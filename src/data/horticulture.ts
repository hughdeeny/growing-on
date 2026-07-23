import { photos } from './photos';

export type HortService = {
  id: string;
  title: string;
  description: string;
  suits: string;
  image: string;
  alt: string;
};

export const hortServices: HortService[] = [
  {
    id: 'garden-maintenance',
    title: 'Garden maintenance',
    description:
      'Regular care to keep gardens tidy, healthy and enjoyable—weeding, mulching, tidy-ups and general upkeep suited to your space.',
    suits: 'Home gardens needing reliable ongoing or seasonal care.',
    image: photos.gardenBeds,
    alt: 'Maintained garden beds with mulch and healthy plants',
  },
  {
    id: 'pruning',
    title: 'Pruning',
    description:
      'Thoughtful pruning to support plant health, shape and flowering, without harsh or unnecessary cutting.',
    suits: 'Shrubs, fruit trees and established plantings that need careful attention.',
    image: photos.planting,
    alt: 'Gardener carefully pruning leafy plants',
  },
  {
    id: 'planting',
    title: 'Planting',
    description:
      'Plant selection and installation matched to your soil, sunlight and goals, with an eye toward longevity and local conditions.',
    suits: 'New beds, refreshes and garden upgrades.',
    image: photos.seedling,
    alt: 'Hands planting a young plant into garden soil',
  },
  {
    id: 'seasonal-care',
    title: 'Seasonal garden care',
    description:
      'Season-by-season support so gardens stay resilient through Adelaide’s hot summers and cooler months.',
    suits: 'Gardens that benefit from planned care across the year.',
    image: photos.gardenPath,
    alt: 'Garden pathway showing seasonal planting and greenery',
  },
  {
    id: 'native-gardens',
    title: 'Native gardens',
    description:
      'Gardens built around Australian native plants that suit the local climate and reduce unnecessary maintenance.',
    suits: 'Clients wanting resilient, place-appropriate planting.',
    image: photos.native,
    alt: 'Australian native shrubs in a dry climate garden',
  },
  {
    id: 'biodiversity-gardens',
    title: 'Biodiversity gardens',
    description:
      'Planting designed to welcome birds, insects and other wildlife while remaining practical for everyday living.',
    suits: 'Households and spaces wanting gardens that support local ecology.',
    image: photos.foliage,
    alt: 'Layered garden foliage supporting birds and insects',
  },
  {
    id: 'wildlife-gardens',
    title: 'Wildlife gardens',
    description:
      'Habitat-focused planting and features that offer food, shelter and water for local wildlife.',
    suits: 'Gardens where nature connection and wildlife are a priority.',
    image: photos.wildlife,
    alt: 'Sunlit garden foliage offering shelter for wildlife',
  },
  {
    id: 'biodiversity-improvements',
    title: 'Biodiversity improvements',
    description:
      'Targeted upgrades—plants, mulch, water and structure—to strengthen habitat value in an existing garden.',
    suits: 'Established gardens ready for wildlife-friendly improvements.',
    image: photos.bushwalk,
    alt: 'Native bushland plants that support local biodiversity',
  },
  {
    id: 'food-gardens',
    title: 'Productive food gardens',
    description:
      'Practical edible gardens for herbs, vegetables and fruit, designed around your space and how you like to cook and share.',
    suits: 'Households wanting fresh produce and hands-on growing.',
    image: photos.foodGarden,
    alt: 'Raised vegetable beds in a productive food garden',
  },
  {
    id: 'sensory-gardens',
    title: 'Sensory gardens',
    description:
      'Gardens that invite touch, scent, sound and colour—calm, engaging spaces for wellbeing and exploration.',
    suits: 'Homes, support settings and gardens designed for sensory experience.',
    image: photos.hero,
    alt: 'Soft textured plants in a sensory-friendly garden',
  },
  {
    id: 'wildlife-ponds',
    title: 'Wildlife ponds',
    description:
      'Ponds planned for frogs, insects and birds, with planting and edges that support habitat rather than decoration alone.',
    suits: 'Gardens seeking a natural water feature for wildlife.',
    image: photos.pond,
    alt: 'Natural garden pond edged with rocks and plants',
  },
  {
    id: 'sensory-ponds',
    title: 'Sensory ponds',
    description:
      'Water features designed for calm observation, gentle sound and safe sensory engagement.',
    suits: 'Spaces where water supports wellbeing and quiet outdoor time.',
    image: photos.pond,
    alt: 'Still water reflecting plants in a calm garden setting',
  },
  {
    id: 'consultation',
    title: 'Garden consultation and planning',
    description:
      'A clear conversation about your garden, priorities and budget, followed by practical recommendations you can act on.',
    suits: 'Anyone wanting guidance before planting, redesigning or maintaining a garden.',
    image: photos.nursery,
    alt: 'Garden consultation notes beside plants and tools',
  },
];
