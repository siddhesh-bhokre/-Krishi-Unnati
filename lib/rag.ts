import { schemesData, Scheme } from './schemes-data';

/**
 * Simulates a RAG query against the local schemes data.
 * In a real-world scenario, this would involve embedding the query and
 * performing a vector search against an indexed database of schemes,
 * then potentially using an LLM to generate a summary.
 * For this simulation, we use a simple keyword-based search.
 * @param query The user's search query in Marathi or English.
 * @returns A promise that resolves to an array of matching schemes.
 */
export const findMatchingSchemes = async (query: string): Promise<Scheme[]> => {
  const queryWords = query.toLowerCase().split(/\s+/);

  // Simple filtering logic
  const matchingSchemes = schemesData.filter(scheme => {
    const schemeText = [
      scheme.title.toLowerCase(),
      scheme.summary.toLowerCase(),
      ...scheme.keywords.map(k => k.toLowerCase()),
    ].join(' ');

    // Return true if any of the query words are found in the scheme's text
    return queryWords.some(word => schemeText.includes(word));
  });

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  return matchingSchemes;
};
