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

// API response wrapper for range endpoint
export interface HadithRangeApiResponse {
  code: number;
  message: string;
  data: {
    name: string;
    id: string;
    available: number;
    requested: string;
    hadiths: {
      number: number;
      arab: string;
      id: string; // Indonesian translation
    }[];
  };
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

// Category keyword mapping for filtering hadiths by theme
export const CATEGORY_KEYWORDS: Record<string, string[]> = {
  'Adab': ['adab', 'sopan', 'hormat', 'etika', 'akhlak', 'ucap', 'salam'],
  'Ibadah': ['sholat', 'puasa', 'zakat', 'haji', 'ibadah', 'salat', 'wudhu', 'rukuk', 'sujud', 'doa'],
  'Akhlak': ['akhlak', 'jujur', 'amanah', 'sabar', 'ikhlas', 'tawakkal', 'syukur', 'dermawan'],
  'Pahala': ['pahala', 'surga', 'ganjaran', 'amal', 'kebaikan', 'sedekah', 'infak'],
  'Ilmu': ['ilmu', 'belajar', 'mengajar', 'pengetahuan', 'hikmah', 'ulama', 'hafal', 'quran'],
};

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
 * Clear today's cached hadith and get a fresh random one.
 * Use this for the "Hadits Baru" / refresh button.
 */
export async function refreshDailyHadith(): Promise<{ hadith: Hadith; book: string } | null> {
  const today = new Date().toISOString().split('T')[0];
  const cacheKey = `daily-hadith-${today}`;
  localStorage.removeItem(cacheKey);
  return getDailyHadith();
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
 * Get multiple hadiths from a book using range
 */
export async function getHadiths(bookId: string, range: string = '1-10'): Promise<Hadith[]> {
  try {
    const response = await fetch(`${API_BASE}/books/${bookId}?range=${range}`);
    if (!response.ok) return [];
    // API wraps response in { code, message, data: { hadiths: [...] } }
    const parsed: HadithRangeApiResponse = await response.json();
    const hadiths = parsed?.data?.hadiths;
    if (!hadiths || !Array.isArray(hadiths)) return [];
    return hadiths.map(h => ({
      id: `${bookId}-${h.number}`,
      arab: h.arab,
      number: h.number,
      translation: h.id ?? undefined, // `id` field = Indonesian translation
    }));
  } catch (error) {
    console.error('Error fetching hadiths:', error);
    return [];
  }
}

/**
 * Get hadiths from a book starting at a specific number, for pagination
 */
export async function getHadithsByRange(
  bookId: string,
  startNum: number,
  count: number = 10
): Promise<Hadith[]> {
  const endNum = startNum + count - 1;
  return getHadiths(bookId, `${startNum}-${endNum}`);
}

/**
 * Search hadiths by keyword in Indonesian translation
 * Samples random hadiths and filters by keyword
 */
export async function searchHadiths(
  keyword: string,
  bookId: string = 'bukhari',
  maxResults: number = 10
): Promise<{ hadith: Hadith; book: string }[]> {
  const results: { hadith: Hadith; book: string }[] = [];
  const book = HADITH_BOOKS.find(b => b.id === bookId);
  if (!book) return results;

  const kw = keyword.toLowerCase();
  // Sample multiple batches until we have enough results (max 5 batches of 20)
  const batchSize = 20;
  const maxBatches = 5;

  for (let batch = 0; batch < maxBatches && results.length < maxResults; batch++) {
    const startNum = Math.floor(Math.random() * (book.total - batchSize)) + 1;
    const hadiths = await getHadithsByRange(bookId, startNum, batchSize);
    for (const h of hadiths) {
      const searchable = `${h.arab} ${h.translation ?? ''}`.toLowerCase();
      if (searchable.includes(kw) && results.length < maxResults) {
        results.push({ hadith: h, book: book.name });
      }
    }
  }

  return results;
}
