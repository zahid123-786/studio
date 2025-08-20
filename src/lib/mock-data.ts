import type { Person } from '@/lib/types';

// Mock face encodings. In a real application, these would be generated
// by a face recognition library. Each encoding is a vector of 128 numbers.
const generateMockEncoding = (): number[] => {
  return Array.from({ length: 128 }, () => Math.random() * 2 - 1);
};

export const initialKnownPeople: Person[] = [
  { name: 'Elon Musk', encoding: generateMockEncoding() },
  { name: 'Satya Nadella', encoding: generateMockEncoding() },
  { name: 'Sundar Pichai', encoding: generateMockEncoding() },
];
