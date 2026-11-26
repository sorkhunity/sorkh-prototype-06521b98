export interface CareInstructions {
  watering: string;
  sunlight: string;
  humidity: string;
  soil: string;
  temperature: string;
}

export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  category: string;
  description: string;
  fullDescription: string;
  price: string;
  imageUrl: string;
  difficulty: 'Easy' | 'Moderate' | 'Advanced';
  lightNeeds: string;
  waterNeeds: string;
  tags: string[];
  care: CareInstructions;
}
