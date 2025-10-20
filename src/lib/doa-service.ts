export interface Doa {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  category: string;
}

// Interface baru sesuai dengan respons dari open-api.my.id
export interface DoaApiResponse {
  id: string;
  judul: string;
  arab: string;
  latin: string;
  terjemah: string;
}

export class DoaService {
  // URL API baru yang lebih stabil dan tidak ada masalah CORS
  private static readonly API_BASE_URL = 'https://open-api.my.id/api/doa';

  private static categorizeDoa(title: string): string {
    const lowerCaseTitle = title.toLowerCase();
    if (lowerCaseTitle.includes('tidur')) return 'Tidur';
    if (lowerCaseTitle.includes('makan') || lowerCaseTitle.includes('minum')) return 'Makan';
    if (lowerCaseTitle.includes('pagi')) return 'Pagi';
    if (lowerCaseTitle.includes('sore') || lowerCaseTitle.includes('malam')) return 'Malam';
    if (lowerCaseTitle.includes('perjalanan') || lowerCaseTitle.includes('kendaraan') || lowerCaseTitle.includes('keluar') || lowerCaseTitle.includes('masuk')) return 'Perjalanan';
    if (lowerCaseTitle.includes('belajar')) return 'Belajar';
    if (lowerCaseTitle.includes('selamat')) return 'Ucapan Selamat';
    return 'Lainnya';
  }
  
  static async getAllDoa(): Promise<Doa[]> {
    try {
      const response = await fetch(this.API_BASE_URL);
      if (!response.ok) {
        throw new Error(`Gagal mengambil data doa: ${response.statusText}`);
      }
      const data: DoaApiResponse[] = await response.json();
      
      // Transformasi data dari API baru ke format Doa yang kita gunakan
      return data.map(item => ({
        id: item.id,
        title: item.judul,
        arabic: item.arab,
        latin: item.latin,
        translation: item.terjemah,
        category: this.categorizeDoa(item.judul),
      }));

    } catch (error) {
      console.error("Gagal mengambil doa dari API baru, menggunakan data cadangan.", error);
      // Fallback ke data mock jika API gagal
      return this.getMockDoa();
    }
  }

  // Data cadangan jika API tidak bisa diakses
  private static getMockDoa(): Doa[] {
    return [
        { id: '1', title: 'Doa Sebelum Tidur (Cadangan)', arabic: 'بِاسْمِكَ اللَّهُمَّ أَحْيَا وَأَمُوتُ', latin: 'Bismika allahumma ahya wa amut', translation: 'Dengan nama-Mu, ya Allah, aku hidup dan aku mati.', category: 'Tidur' },
        { id: '2', title: 'Doa Bangun Tidur (Cadangan)', arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', latin: 'Alhamdulillahil ladzi ahyana ba\'da ma amatana wa ilaihin nusyur', translation: 'Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami dan kepada-Nyalah kami akan dibangkitkan.', category: 'Tidur' },
    ];
  }
}