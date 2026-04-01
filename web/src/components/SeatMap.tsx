import React, { useState } from 'react';
import './SeatMap.css';

interface Seat {
  id: string;
  row: string;
  col: number;
  status: 'available' | 'booked' | 'selected';
  category: 'VIP' | 'Parter' | 'Balkon';
}

const SeatMap: React.FC = () => {
  // Demo veri: 5 satır, 10 sütun
  const [seats, setSeats] = useState<Seat[]>(
    Array.from({ length: 50 }, (_, i) => ({
      id: `${Math.floor(i / 10) + 1}-${(i % 10) + 1}`,
      row: String.fromCharCode(65 + Math.floor(i / 10)),
      col: (i % 10) + 1,
      status: Math.random() > 0.8 ? 'booked' : 'available',
      category: Math.floor(i / 10) < 2 ? 'VIP' : 'Parter'
    }))
  );

  const [hoveredSeat, setHoveredSeat] = useState<string | null>(null);

  const toggleSeat = (id: string) => {
    setSeats(prev => prev.map(seat => {
      if (seat.id === id && seat.status !== 'booked') {
        return {
          ...seat,
          status: seat.status === 'selected' ? 'available' : 'selected'
        };
      }
      return seat;
    }));
  };

  const selectedCount = seats.filter(s => s.status === 'selected').length;

  return (
    <div className="seat-map-container">
      <div className="stage">SAHNE</div>
      
      <div className="seats-grid">
        {seats.map(seat => (
          <div
            key={seat.id}
            className={`seat ${seat.status} ${seat.category}`}
            onClick={() => toggleSeat(seat.id)}
            onMouseEnter={() => setHoveredSeat(seat.id)}
            onMouseLeave={() => setHoveredSeat(null)}
          >
            {hoveredSeat === seat.id && seat.status !== 'booked' && (
              <div className="seat-preview">
                <img src={`https://images.unsplash.com/photo-1503095396549-80705bc06ee0?auto=format&fit=crop&w=150&q=80`} alt="View" />
                <span>Görüş: %95</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="seat-legend">
        <div className="legend-item"><span className="dot available"></span> Uygun</div>
        <div className="legend-item"><span className="dot selected"></span> Seçili</div>
        <div className="legend-item"><span className="dot booked"></span> Dolu</div>
      </div>

      {selectedCount > 0 && (
        <div className="selection-summary">
          <p>{selectedCount} Koltuk Seçildi</p>
          <button className="confirm-btn">Ödemeye Geç</button>
        </div>
      )}
    </div>
  );
};

export default SeatMap;
