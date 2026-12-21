import { surahList as mockSurahList } from './mock-data';

export interface Surah {
  number: number;
  name: string;
  arabicName: string;
  translation: string;
  revelation: string;
  ayahs: number;
}

export interface Verse {
  number: number;
  arabic: string;
  latin: string;
  translation: string;
  audio: Record<string, string>; // e.g., { "01": "url", "02": "url" }
}

export interface SurahDetail {
  number: number;
  name: string;
  arabicName: string;
  translation: string;
  revelation: string;
  ayahs: number;
  description: string;
  audioFull: Record<string, string>; // e.g., { "01": "url", "02": "url" }
  verses: Verse[];
}

export interface Reciter {
  id: string; // "01", "02", etc.
  name: string;
}

export class QuranService {
  private static readonly API_BASE_URL = 'https://equran.id/api/v2';

  static getMockSurahList(): Surah[] {
    return mockSurahList;
  }

  static getRecitations(): Reciter[] {
    return [
      { id: '01', name: 'Abdullah Al-Juhany' },
      { id: '02', name: 'Abdul Muhsin Al-Qasim' },
      { id: '03', name: 'Abdurrahman as-Sudais' },
      { id: '04', name: 'Ibrahim Al-Akhdar' },
      { id: '05', name: 'Misyari Rasyid Al-Afasi' },
    ];
  }

  static async getSurahList(): Promise<Surah[]> {
    const response = await fetch(`${this.API_BASE_URL}/surat`);
    if (!response.ok) {
      throw new Error(`Gagal memuat daftar surah: ${response.statusText}`);
    }
    const data = await response.json();
    if (data.code !== 200 || !Array.isArray(data.data)) {
        throw new Error('Format data surah tidak valid');
    }
    return data.data.map((surah: any) => ({
      number: surah.nomor,
      name: surah.namaLatin,
      arabicName: surah.nama,
      translation: surah.arti,
      revelation: surah.tempatTurun,
      ayahs: surah.jumlahAyat,
    }));
  }

  static async getSurahDetail(surahNumber: number): Promise<SurahDetail> {
    const response = await fetch(`${this.API_BASE_URL}/surat/${surahNumber}`);
    if (!response.ok) {
        throw new Error(`Gagal memuat detail Surah ${surahNumber}: ${response.statusText}`);
    }
    const data = await response.json();
    if (data.code !== 200 || !data.data) {
        throw new Error('Format data detail surah tidak valid');
    }
    const surahData = data.data;
    return {
      number: surahData.nomor,
      name: surahData.namaLatin,
      arabicName: surahData.nama,
      translation: surahData.arti,
      revelation: surahData.tempatTurun,
      ayahs: surahData.jumlahAyat,
      description: surahData.deskripsi,
      audioFull: surahData.audioFull,
      verses: surahData.ayat.map((ayat: any) => ({
        number: ayat.nomorAyat,
        arabic: ayat.teksArab,
        latin: ayat.teksLatin,
        translation: ayat.teksIndonesia,
        audio: ayat.audio,
      })),
    };
  }
}