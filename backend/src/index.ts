import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import playRoutes from './routes/playRoutes';

// Çevresel değişkenleri yükle
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware (Ara Yazılımlar)
app.use(cors({ origin: '*', methods: ['GET', 'POST'] }));
app.use(express.json());

// Rotolar
app.use('/api/plays', playRoutes);

// Ana Rota (Root Route)
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: "Tiyatro ve Etkinlik Platformu API'sine Hoş Geldiniz!",
    status: "Active",
    version: "1.0.0",
    description: "IMDb + Passo hibrit platformunun merkezi motoru."
  });
});

// Sunucuyu başlat
app.listen(PORT, () => {
  console.log(`🚀 Sunucu http://localhost:${PORT} adresinde çalışıyor.`);
});
