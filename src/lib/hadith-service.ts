/**
 * Hadith Service
 * API: https://api.hadith.gading.dev
 * 9 Books: Abu Dawud, Ahmad, Bukhari, Darimi, Ibnu Majah, Malik, Muslim, Nasai, Tirmidzi
 */

export interface Hadith {
  id: string;
  arab: string;
  number: number;
  translation?: string; // Indonesian translation
}

export interface HadithBook {
  id: string;
  name: string;
  available: number;
  requested: number;
  hadiths: Hadith[];
}

// Actual API response structure
export interface HadithApiResponse {
  code: number;
  message: string;
  data: {
    name: string;
    id: string;
    available: number;
    contents: {
      number: number;
      arab: string;
      id: string; // This is actually the Indonesian translation!
    };
  };
}

export interface HadithResponse {
  name: string;
  id: string;
  available: number;
  requested: number;
  hadiths: Hadith[];
}

const API_BASE = 'https://api.hadith.gading.dev';

// Available books (using very conservative counts to avoid 404)
// Based on API response "available" field
export const HADITH_BOOKS = [
  { id: 'abu-daud', name: 'Abu Dawud', total: 3500 },
  { id: 'ahmad', name: 'Ahmad', total: 5000 },
  { id: 'bukhari', name: 'Bukhari', total: 6500 },
  { id: 'darimi', name: 'Darimi', total: 2500 },
  { id: 'ibnu-majah', name: 'Ibnu Majah', total: 3500 },
  { id: 'malik', name: 'Malik', total: 1400 },
  { id: 'muslim', name: 'Muslim', total: 4500 },
  { id: 'nasai', name: 'Nasai', total: 4500 },
  { id: 'tirmidzi', name: 'Tirmidzi', total: 3000 },
];

/**
 * Get random hadith from a specific book
 */
export async function getRandomHadith(bookId: string = 'bukhari'): Promise<Hadith | null> {
  try {
    const book = HADITH_BOOKS.find(b => b.id === bookId);
    if (!book) return null;

    // Get random hadith number
    const randomNumber = Math.floor(Math.random() * book.total) + 1;
    
    // Correct API format: /books/{name}/{number}
    const response = await fetch(`${API_BASE}/books/${bookId}/${randomNumber}`);
    
    if (!response.ok) {
      console.error(`API error: ${response.status}`);
      return null;
    }
    
    const apiResponse: HadithApiResponse = await response.json();
    
    // Parse actual API structure
    if (apiResponse.data && apiResponse.data.contents) {
      return {
        id: `${bookId}-${apiResponse.data.contents.number}`,
        arab: apiResponse.data.contents.arab,
        number: apiResponse.data.contents.number,
        translation: apiResponse.data.contents.id // Indonesian translation
      };
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching hadith:', error);
    return null;
  }
}

/**
 * Get daily hadith (cached by date)
 */
export async function getDailyHadith(): Promise<{ hadith: Hadith; book: string } | null> {
  try {
    const today = new Date().toISOString().split('T')[0];
    const cacheKey = `daily-hadith-${today}`;
    
    // Check cache
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }
    
    // Try to get random hadith, with fallback to Bukhari
    let hadith: Hadith | null = null;
    let bookName = '';
    
    // Try random book first
    const randomBook = HADITH_BOOKS[Math.floor(Math.random() * HADITH_BOOKS.length)];
    hadith = await getRandomHadith(randomBook.id);
    bookName = randomBook.name;
    
    // If failed, fallback to Bukhari (most reliable)
    if (!hadith) {
      console.log('Fallback to Bukhari');
      hadith = await getRandomHadith('bukhari');
      bookName = 'Bukhari';
    }
    
    // If still failed, try with lower number
    if (!hadith) {
      console.log('Trying with lower number');
      const response = await fetch(`${API_BASE}/books/bukhari/1`);
      if (response.ok) {
        const apiResponse: HadithApiResponse = await response.json();
        if (apiResponse.data && apiResponse.data.contents) {
          hadith = {
            id: `bukhari-1`,
            arab: apiResponse.data.contents.arab,
            number: apiResponse.data.contents.number,
            translation: apiResponse.data.contents.id
          };
          bookName = 'Bukhari';
        }
      }
    }
    
    if (hadith) {
      const result = {
        hadith,
        book: bookName
      };
      
      // Cache for today
      localStorage.setItem(cacheKey, JSON.stringify(result));
      return result;
    }
    
    return null;
  } catch (error) {
    console.error('Error getting daily hadith:', error);
    return null;
  }
}

/**
 * Get specific hadith by book and number
 */
export async function getHadith(bookId: string, number: number): Promise<Hadith | null> {
  try {
    // Correct API format: /books/{name}/{number}
    const response = await fetch(`${API_BASE}/books/${bookId}/${number}`);
    
    if (!response.ok) {
      return null;
    }
    
    const apiResponse: HadithApiResponse = await response.json();
    
    if (apiResponse.data && apiResponse.data.contents) {
      return {
        id: `${bookId}-${apiResponse.data.contents.number}`,
        arab: apiResponse.data.contents.arab,
        number: apiResponse.data.contents.number,
        translation: apiResponse.data.contents.id
      };
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching hadith:', error);
    return null;
  }
}

/**
 * Get multiple hadiths from a book
 */
export async function getHadiths(bookId: string, range: string = '1-10'): Promise<Hadith[]> {
  try {
    const response = await fetch(`${API_BASE}/books/${bookId}?range=${range}`);
    const data: HadithResponse = await response.json();
    
    return data.hadiths.map(h => ({
      ...h,
      id: `${bookId}-${h.number}`
    }));
  } catch (error) {
    console.error('Error fetching hadiths:', error);
    return [];
  }
}
