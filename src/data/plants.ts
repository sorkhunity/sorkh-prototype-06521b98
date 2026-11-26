import { Plant } from '../types';

export const PLANTS: Plant[] = [
  {
    id: 'monstera-deliciosa',
    name: 'Monstera Deliciosa',
    scientificName: 'Monstera deliciosa',
    category: 'Tropical Foliage',
    description: 'Iconic Swiss cheese plant with natural leaf splits and lush green aura.',
    fullDescription: 'The Monstera Deliciosa, often referred to as the Swiss Cheese Plant, is famous for its quirky natural leaf holes and dramatic tropical presence. Native to the tropical rainforests of southern Mexico, it thrives in bright indirect light and brings instant jungle serenity into any indoor space.',
    price: '$38.00',
    imageUrl: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg', // Using supplied hosted image fitting botanical/leafy theme
    difficulty: 'Easy',
    lightNeeds: 'Bright indirect light',
    waterNeeds: 'Every 1-2 weeks',
    tags: ['Tropical', 'Air Purifying', 'Large Leaf', 'Popular'],
    care: {
      watering: 'Allow top 2-3 inches of soil to dry out completely between waterings. Reduce frequency during winter months.',
      sunlight: 'Prefers medium to bright indirect sunlight. Direct harsh sun can scorch the glossy leaves.',
      humidity: 'Enjoys high humidity levels. Regular misting or placing near a humidifier keeps leaves vibrant.',
      soil: 'Well-draining chunky arum soil mix containing perlite, orchid bark, and peat moss.',
      temperature: 'Best maintained between 18°C and 27°C (65°F–80°F). Protect from cold drafts.'
    }
  },
  {
    id: 'fiddle-leaf-fig',
    name: 'Fiddle Leaf Fig',
    scientificName: 'Ficus lyrata',
    category: 'Artsy Trees',
    description: 'Stunning violin-shaped glossy leaves that create an architectural masterpiece.',
    fullDescription: 'Ficus lyrata features heavily veined, violin-shaped leaves that grow upright on a graceful trunk. It serves as an exquisite living sculpture in modern living rooms, sunrooms, and entryways, rewarding attentive care with breathtaking vertical growth.',
    price: '$54.00',
    imageUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg', // Using supplied hosted image suitable for stylish indoor greenery
    difficulty: 'Moderate',
    lightNeeds: 'Bright filtered light',
    waterNeeds: 'When topsoil is dry',
    tags: ['Architectural', 'Statement', 'Tree', 'Bright Light'],
    care: {
      watering: 'Water thoroughly when the top 2 inches of soil feel dry. Ensure proper drainage to prevent root rot.',
      sunlight: 'Requires several hours of bright, filtered daily sunlight near a south or east-facing window.',
      humidity: 'Moderate indoor humidity (40-50%). Wipe dust from leaves monthly to optimize photosynthesis.',
      soil: 'Rich, moisture-retentive yet free-draining potting mix with organic compost.',
      temperature: 'Keep in warm, stable room temperatures away from AC vents and heaters.'
    }
  },
  {
    id: 'peace-lily',
    name: 'Peace Lily',
    scientificName: 'Spathiphyllum wallisii',
    category: 'Blooming Classics',
    description: 'Graceful white hoods and glossy dark emerald leaves known for calming energy.',
    fullDescription: 'The Peace Lily is cherished for its glossy dark foliage and pristine white spathes that bloom repeatedly. Renowned for its resilience and exceptional air-purifying qualities, it dramaticaly droops when thirsty and perks right back up within hours of watering.',
    price: '$29.00',
    imageUrl: '/__l5e/assets-v1/ee055612-0d60-456e-b148-d6c54a724bcf/prototype-food.jpg', // Using supplied hosted image with vibrant lush greenery
    difficulty: 'Easy',
    lightNeeds: 'Low to medium shade',
    waterNeeds: 'Keep consistently moist',
    tags: ['Blooming', 'Low Light', 'Air Purifying', 'Resilient'],
    care: {
      watering: 'Keep soil evenly moist. If the plant droops slightly from thirst, it will quickly revive after a thorough soak.',
      sunlight: 'Adapts wonderfully to low or medium indirect light. Direct sun will turn leaves yellow.',
      humidity: 'Thrives in higher humidity spaces like bright bathrooms or kitchens.',
      soil: 'Standard peat-based potting mix that retains moisture without becoming waterlogged.',
      temperature: 'Thrives in normal household temperatures between 16°C and 24°C.'
    }
  }
];
