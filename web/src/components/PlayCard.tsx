import React from 'react';
import { Star, Clock, ShoppingCart } from 'lucide-react';
import './PlayCard.css';

interface PlayCardProps {
  play: {
    id: string;
    title: string;
    posterUrl: string;
    rating: number;
    duration: number;
    genres: string[];
  };
}

const PlayCard: React.FC<PlayCardProps> = ({ play }) => {
  return (
    <div className="play-card">
      <div className="play-poster-container">
        <img src={play.posterUrl} alt={play.title} className="play-poster" />
        <div className="play-overlay">
          <button className="book-btn">
            <ShoppingCart size={18} />
            <span>Bilet Al</span>
          </button>
        </div>
        <div className="play-badge">
          <Star size={14} fill="#FFD700" color="#FFD700" />
          <span>{play.rating}</span>
        </div>
      </div>
      
      <div className="play-info">
        <h3 className="play-title">{play.title}</h3>
        <div className="play-meta">
          <div className="play-genres">
            {play.genres.slice(0, 2).map(g => (
              <span key={g} className="genre-tag">{g}</span>
            ))}
          </div>
          <div className="play-duration">
            <Clock size={14} />
            <span>{play.duration} dk</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayCard;
