'use server';

import { automaticFacialRecognition } from '@/ai/flows/facial-recognition-attendance';
import type { Person } from '@/lib/types';

export async function handleRecognition(
  photoDataUri: string,
  knownPeople: Person[]
): Promise<string | null> {
  if (!photoDataUri || knownPeople.length === 0) {
    return null;
  }

  try {
    const result = await automaticFacialRecognition({
      photoDataUri,
      knownEncodings: knownPeople.map(p => p.encoding),
      knownNames: knownPeople.map(p => p.name),
    });

    return result.name;
  } catch (error) {
    console.error('Error in facial recognition flow:', error);
    return null;
  }
}
