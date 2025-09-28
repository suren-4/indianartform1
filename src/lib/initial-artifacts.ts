import { PlaceHolderImages } from './placeholder-images';
import type { Artifact } from './types';

export const initialArtifacts: Artifact[] = [
  {
    id: PlaceHolderImages[0].id,
    name: 'Harappan Seal',
    period: 'Indus Valley Civilization',
    origin: 'Indus Valley',
    imageUrl: PlaceHolderImages[0].imageUrl,
    imageHint: PlaceHolderImages[0].imageHint,
    description:
      'A square steatite seal depicting a unicorn-like animal and script. These seals were likely used for trade and administrative purposes, showcasing the advanced urban culture of the Harappan civilization.',
    historicalContext:
      'The Indus Valley Civilization was one of the world\'s earliest urban civilizations. Their seals are a hallmark of their sophisticated craftsmanship and an undeciphered script.',
  },
  {
    id: PlaceHolderImages[1].id,
    name: 'Lion Capital of Ashoka',
    period: 'Mauryan Empire',
    origin: 'Sarnath',
    imageUrl: PlaceHolderImages[1].imageUrl,
    imageHint: PlaceHolderImages[1].imageHint,
    description:
      'A sculpture of four Asiatic lions standing back to back, on an elaborate base that includes other animals. It was originally mounted on a pillar and is the national emblem of India.',
    historicalContext:
      'Erected by the Mauryan emperor Ashoka, these pillars and their capitals are monumental examples of Mauryan art and represent the first large-scale use of stone in Indian monuments.',
  },
  {
    id: PlaceHolderImages[4].id,
    name: 'Ajanta Cave Painting',
    period: 'Gupta Empire',
    origin: 'Ajanta Caves, Maharashtra',
    imageUrl: PlaceHolderImages[4].imageUrl,
    imageHint: PlaceHolderImages[4].imageHint,
    description:
      'The murals in the Ajanta Caves are masterpieces of Buddhist religious art. They depict the Jataka tales, which are stories of the Buddha\'s former lives.',
    historicalContext:
      'The Gupta period is often referred to as the "Golden Age of India," marked by extensive inventions and discoveries in science, technology, engineering, art, dialectic, literature, logic, mathematics, astronomy, religion, and philosophy.',
  },
  {
    id: PlaceHolderImages[2].id,
    name: 'Nataraja Bronze Statue',
    period: 'Medieval Period',
    origin: 'Tamil Nadu (Chola Dynasty)',
    imageUrl: PlaceHolderImages[2].imageUrl,
    imageHint: PlaceHolderImages[2].imageHint,
    description:
      'A bronze sculpture of the Hindu god Shiva as the divine cosmic dancer. This iconic form represents Shiva as the creator, preserver, and destroyer of the universe.',
    historicalContext:
      'The Chola dynasty was renowned for its patronage of the arts. Their bronze sculptures are considered among the finest in the world, known for their elegance and detailed craftsmanship.',
  },
  {
    id: PlaceHolderImages[5].id,
    name: 'Qutub Minar',
    period: 'Medieval Period',
    origin: 'Delhi',
    imageUrl: PlaceHolderImages[5].imageUrl,
    imageHint: PlaceHolderImages[5].imageHint,
    description: 'A 73-meter tall tapering tower of five storeys. The first three storeys are made of red sandstone; the fourth and fifth storeys are of marble and sandstone.',
    historicalContext: 'Part of the Qutb complex, a UNESCO World Heritage Site in Delhi, its construction was started by Qutb-ud-din Aibak, founder of the Delhi Sultanate.',
  },
  {
    id: PlaceHolderImages[3].id,
    name: 'Taj Mahal',
    period: 'Mughal Empire',
    origin: 'Agra',
    imageUrl: PlaceHolderImages[3].imageUrl,
    imageHint: PlaceHolderImages[3].imageHint,
    description:
      'An immense mausoleum of white marble, built in Agra between 1631 and 1648 by order of the Mughal emperor Shah Jahan in memory of his favourite wife.',
    historicalContext:
      'The Taj Mahal is the jewel of Muslim art in India and one of the universally admired masterpieces of the world\'s heritage. It represents the pinnacle of Mughal architecture.',
  },
  {
    id: 'bengal-school-painting',
    name: 'Bengal School Painting',
    period: 'Colonial Period',
    origin: 'Bengal',
    imageUrl: 'https://picsum.photos/seed/bengal/600/400',
    imageHint: 'Indian painting',
    description:
      'Characterized by a rejection of the academic art styles previously promoted in India, artists of the Bengal School drew inspiration from Mughal miniatures, Ajanta murals, and folk art.',
    historicalContext:
      'The Bengal School of Art was an art movement and a style of Indian painting that originated in Bengal, primarily Kolkata and Shantiniketan, and flourished throughout the Indian subcontinent during the British Raj in the early 20th century.',
  },
  {
    id: 'progressive-artists-group',
    name: 'Progressive Artists\' Group',
    period: 'Modern & Contemporary',
    origin: 'Mumbai',
    imageUrl: 'https://picsum.photos/seed/progressive/600/400',
    imageHint: 'abstract painting',
    description:
      'A group of modern artists in India who sought to break with the nationalist traditions established by the Bengal School of Art and to encourage an Indian avant-garde, engaged at an international level.',
    historicalContext:
      'Founded in 1947, the group was instrumental in shaping the course of modern art in India. Its members fused Indian themes with post-impressionist, cubist, and expressionist styles.',
  },
];
