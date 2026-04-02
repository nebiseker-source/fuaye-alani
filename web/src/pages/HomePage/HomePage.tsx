import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Navbar from '../../components/Navbar';
import PlayCard from '../../components/PlayCard';
import SeatMap from '../../components/SeatMap';
import { Star, ChevronRight, MapPin, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '/api').replace(/\/$/, '');

// API'den verileri çeken merkezi fonksiyon (Global Fetch)
const fetchPlays = async () => {
  const response = await fetch(`${API_BASE_URL}/plays`);
  if (!response.ok) throw new Error('Sahne Hazırlanamadı! API Bağlantısı Hatası.');
  return response.json();
};

const HomePage: React.FC = () => {
  // TanStack Query ile Profesyonel Veri Çekme (IMDb Tiyatrolar Tarzı)
  const { data: plays, isLoading, isError, error } = useQuery({
    queryKey: ['plays'],
    queryFn: fetchPlays,
  });

  return (
    <div className="home-page">
      <Navbar />
      
      {/* 1. Gündem: Dev Hero (Hala Yükleniyorsa Fallback Göster) */}
      <header className="hero-section">
        <div className="hero-overlay"></div>
        <img 
          src="https://images.unsplash.com/photo-1503095396549-80705bc06ee0?auto=format&fit=crop&w=1600&q=80" 
          alt="Featured Play" 
          className="hero-bg"
        />
        <div className="hero-content">
          <div className="hero-badge"><Award size={14} /> SEZONUN EN ÇOK KONUŞULANI</div>
          <h1 className="hero-title">{plays?.[0]?.title || 'Afife'}</h1>
          <p className="hero-desc">{plays?.[0]?.description || 'Demet Evgar başrolünde tiyatro tarihimizin en büyük prodüksiyonu.'}</p>
          <div className="hero-meta">
            <span className="hero-rating"><Star size={18} fill="#FFD700" color="#FFD700" /> {plays?.[0]?.rating || '9.9'}</span>
            <span className="hero-tag">Biyografi</span>
            <span className="hero-tag">Müzikal</span>
          </div>
          <div className="hero-btns">
            <Link to={`/play/${plays?.[0]?._id || 'afife-2024'}`} className="btn-primary">Bilet Al</Link>
            <button className="btn-secondary">İncele</button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* 2. Oyun Grid: Hata veya Yüklenme Durumlarını Şık Göster */}
        <section className="featured-section">
          <div className="section-header">
            <h2>Sezonun Yıldızları</h2>
            <Link to="/plays" className="view-all">Tüm Oyunlar <ChevronRight size={14} /></Link>
          </div>
          
          {isLoading && <div className="loading-state">Sahne Hazırlanıyor...</div>}
          
          {isError && (
            <div className="error-state">
              <h3>Bir Sorun Oluştu</h3>
              <p>Perdeyi Açamadık: {(error as Error).message}</p>
            </div>
          )}

          {!isLoading && !isError && plays && (
            <div className="play-grid">
              {plays.map((play: any) => (
                <Link key={play._id} to={`/play/${play._id}`} className="card-link">
                  <PlayCard play={{
                    id: play._id,
                    title: play.title,
                    posterUrl: play.posterUrl,
                    rating: play.rating,
                    duration: play.duration,
                    genres: play.genres
                  }} />
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* 3. Fuaye'den Haberler (Tiyatrolar.com.tr Gündem) */}
        <section className="agenda-section">
          <div className="section-header">
            <h2>Fuaye'den Haberler</h2>
          </div>
          <div className="news-grid">
            {[1, 2, 3].map(i => (
              <div key={i} className="news-card">
                <div className="news-image">
                  <img src={`https://images.unsplash.com/photo-1514525253344-f81bad373c42?auto=format&fit=crop&w=400&q=80`} alt="News" />
                </div>
                <div className="news-info">
                  <span className="news-tag">HABER</span>
                  <h3>79. Afife Tiyatro Ödülleri Adayları Açıklandı</h3>
                  <p>Tiyatro dünyasının kalbi bu akşam Zorlu PSM'de atacak...</p>
                  <span className="news-date">1 Nisan 2026</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Sahneler */}
        <section className="venues-section">
          <div className="section-header">
            <h2>Tiyatrolar & Sahneler</h2>
            <Link to="/venues" className="view-all">Tüm Sahneler <ChevronRight size={14} /></Link>
          </div>
          <div className="venue-grid">
            {[
              { name: 'Zorlu PSM', city: 'İstanbul', count: 12 },
              { name: 'DasDas', city: 'İstanbul', count: 8 },
              { name: 'Baba Sahne', city: 'İstanbul', count: 5 },
              { name: 'Moda Sahnesi', city: 'İstanbul', count: 7 }
            ].map(venue => (
              <div key={venue.name} className="venue-card">
                <div className="venue-icon"><MapPin size={24} /></div>
                <div className="venue-info">
                  <h3>{venue.name}</h3>
                  <p>{venue.city} • {venue.count} Oyun</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Hızlı Bilet (Passo Katmanı) */}
        <section className="quick-booking">
          <div className="booking-content">
            <div className="booking-text">
              <span className="booking-badge">HIZLI BİLET</span>
              <h2>Koltuk Seçimi: {plays?.[0]?.title || 'Afife'}</h2>
              <p>Sahne: {plays?.[0]?.venue?.name || 'Zorlu PSM'}</p>
            </div>
            <SeatMap />
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>© 2026 fuayealani.com.tr - Türkiye'nin En Büyük Dijital Fuayesi</p>
      </footer>
    </div>
  );
};

export default HomePage;
