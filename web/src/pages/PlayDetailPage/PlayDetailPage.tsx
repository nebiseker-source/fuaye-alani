import React from 'react';
import { useParams } from 'react-router-dom';
import { Star, Clock, Calendar, MapPin, Share2, Heart, Play } from 'lucide-react';
import Navbar from '../../components/Navbar';
import SeatMap from '../../components/SeatMap';
import './PlayDetailPage.css';

const PlayDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // Mock Data (Normalde API'den gelecek)
  const playData = {
    title: "Bir Delinin Hatıra Defteri",
    originalTitle: "Diary of a Madman",
    rating: 9.8,
    votes: "12,450",
    duration: "90 dk",
    genre: ["Dram", "Klasik", "Psikolojik"],
    director: "Erdal Beşikçioğlu",
    cast: [
      { name: "Erdal Beşikçioğlu", role: "Poprişçin", photo: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=150&q=80" }
    ],
    description: "Nikolay Vasilyeviç Gogol tarafından yazılan eser, bir memurun günlük hayatından kesitleri, toplumsal baskıları ve deliliğe giden süreci Erdal Beşikçioğlu'nun muazzam performansıyla sahneye taşıyor.",
    venue: "Zorlu PSM - Turkcell Sahnesi",
    dates: ["15 Nisan Salı 20:30", "22 Nisan Salı 20:30"],
    poster: "https://images.unsplash.com/photo-1503095396549-80705bc06ee0?auto=format&fit=crop&w=1000&q=80"
  };

  return (
    <div className="play-detail-page">
      <Navbar />
      
      <div className="detail-hero">
        <div className="detail-overlay"></div>
        <img src={playData.poster} alt={playData.title} className="detail-hero-bg" />
        
        <div className="detail-content">
          <div className="content-left">
            <img src={playData.poster} alt="Poster" className="side-poster" />
          </div>
          <div className="content-right">
            <div className="path">Oyunlar {">"} Klasikler {">"} {playData.title}</div>
            <h1 className="title-large">{playData.title}</h1>
            <div className="meta-row">
              <div className="rating-box">
                <Star size={24} fill="#FFD700" color="#FFD700" />
                <div>
                  <span className="rating-val">{playData.rating}</span>
                  <span className="rating-max">/10</span>
                  <p className="votes">{playData.votes} oy</p>
                </div>
              </div>
              <div className="divider" />
              <button className="rate-btn"><Star size={20} /> Puan Ver</button>
            </div>
            
            <div className="tags">
              {playData.genre.map(g => <span key={g} className="tag">{g}</span>)}
              <span className="tag-outline"><Clock size={16} /> {playData.duration}</span>
            </div>

            <p className="description-text">{playData.description}</p>
            
            <div className="cast-section">
              <h3>Kadro</h3>
              <div className="cast-list">
                {playData.cast.map(c => (
                  <div key={c.name} className="cast-card">
                    <img src={c.photo} alt={c.name} />
                    <div>
                      <p className="cast-name">{c.name}</p>
                      <p className="cast-role">{c.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="booking-container" id="tickets">
        <div className="booking-header">
          <h2><Calendar size={28} /> Bilet Al</h2>
          <div className="venue-info">
            <MapPin size={18} /> {playData.venue}
          </div>
        </div>
        <SeatMap />
      </div>
    </div>
  );
};

export default PlayDetailPage;
