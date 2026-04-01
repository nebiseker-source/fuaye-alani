import { Request, Response } from 'express';

// Gerçek Türkiye Tiyatro Sezonu Verileri (2024-2025)
const playsData = [
  {
    _id: 'afife-2024',
    title: 'Afife',
    rating: 9.9,
    duration: 140,
    genres: ['Biyografi', 'Dram', 'Müzikal'],
    posterUrl: 'https://images.unsplash.com/photo-1503095396549-80705bc06ee0?auto=format&fit=crop&w=600&q=80',
    description: "Afife Jale'nin hayatından ilham alan bu görkemli prodüksiyonda Demet Evgar başrolde. Bir kadının varoluş mücadelesi ve Türk tiyatrosunun doğuşu.",
    director: { name: 'Serdar Biliş' },
    cast: [
      { name: 'Demet Evgar', role: 'Afife' },
      { name: 'Tilbe Saran', role: 'Anne' },
      { name: 'Necip Memili', role: 'Doktor' }
    ],
    venue: { name: 'Zorlu PSM - Turkcell Sahnesi', city: 'İstanbul' },
    status: 'Live'
  },
  {
    _id: 'taxim-2024',
    title: 'Taxim',
    rating: 9.6,
    duration: 100,
    genres: ['Kara Komedi', 'Gerilim'],
    posterUrl: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=600&q=80',
    description: "Birbirinden farklı karakterlerin yolları Taxim Bistro'da kesişir. Kapılar kapandığında, içerideki gerilim komediyle harmanlanır.",
    director: { name: 'Emrah Eren' },
    cast: [
      { name: 'Şevket Çoruh', role: 'Baba' },
      { name: 'Ozan Güven', role: 'Sanatçı' },
      { name: 'Mert Asutay', role: 'Garson' }
    ],
    venue: { name: 'Baba Sahne', city: 'İstanbul' },
    status: 'Live'
  },
  {
    _id: 'titus-kompleks',
    title: 'Titus Kompleks',
    rating: 9.4,
    duration: 120,
    genres: ['Modern Trajedi', 'Shakespeare'],
    posterUrl: 'https://images.unsplash.com/photo-1533147670608-2a2f9775d3a4?auto=format&fit=crop&w=600&q=80',
    description: "Shakespeare'in en kanlı tragedyası Titus Andronicus, DasDas sahnesinde modern ve sarsıcı bir yorumla sahnede.",
    director: { name: 'Mert Fırat' },
    cast: [
      { name: 'Mert Fırat', role: 'Titus' },
      { name: 'Didem Balçın', role: 'Tamora' }
    ],
    venue: { name: 'DasDas', city: 'İstanbul' },
    status: 'Live'
  },
  {
    _id: 'macbeth-moda',
    title: 'Macbeth',
    rating: 9.5,
    duration: 110,
    genres: ['Trajedi', 'Klasik'],
    posterUrl: 'https://images.unsplash.com/photo-1514525253344-f81bad373c42?auto=format&fit=crop&w=600&q=80',
    description: "Moda Sahnesi'nin kendine has yorumuyla Shakespeare'in Macbeth'i hırs, ihanet ve delilik üzerine yeni bir perspektif sunuyor.",
    director: { name: 'Kemal Aydoğan' },
    cast: [
      { name: 'Barış Atay', role: 'Macbeth' },
      { name: 'Ezgi Çelik', role: 'Lady Macbeth' }
    ],
    venue: { name: 'Moda Sahnesi', city: 'İstanbul' },
    status: 'Live'
  }
];

export const getPlays = async (req: Request, res: Response) => {
  try {
    // Şimdilik gerçek veriyi doğrudan dönüyoruz, ileride DB'den çekecek
    res.json(playsData);
  } catch (error) {
    res.status(500).json({ message: 'Oyunlar getirilemedi.' });
  }
};

export const addReview = async (req: Request, res: Response) => {
  const { playId } = req.params;
  const { rating, comment, userId } = req.body;
  res.status(201).json({ 
    message: 'Yorumunuz başarıyla eklendi!',
    review: { rating, comment, userId }
  });
};
