import React from 'react';
import Navbar from '../../components/Navbar';
import { QrCode, Ticket, MapPin, Calendar, CreditCard, ChevronRight } from 'lucide-react';
import './CheckoutPage.css';

const CheckoutPage: React.FC = () => {
  return (
    <div className="checkout-page">
      <Navbar />
      
      <main className="checkout-content">
        <div className="checkout-grid">
          {/* Sol: Bilet Tasarımı */}
          <div className="ticket-visual-section">
            <h2 className="section-title">Hatıra Biletin</h2>
            <div className="collector-ticket">
              <div className="ticket-poster">
                <img src="https://images.unsplash.com/photo-1503095396549-80705bc06ee0?auto=format&fit=crop&w=600&q=80" alt="Play" />
                <div className="ticket-badge">VIP</div>
              </div>
              <div className="ticket-info-card">
                <div className="ticket-logo">FUAYE <span className="logo-dot">ALANI</span></div>
                <h3 className="ticket-play">Bir Delinin Hatıra Defteri</h3>
                <div className="ticket-details">
                  <div className="detail-item"><Calendar size={14} /> 15 Nisan, 20:30</div>
                  <div className="detail-item"><MapPin size={14} /> Zorlu PSM - Turkcell Sahnesi</div>
                  <div className="detail-item"><Ticket size={14} /> Koltuk: A-1, A-2</div>
                </div>
                <div className="ticket-footer">
                  <div className="qr-container">
                    <QrCode size={60} color="#fff" />
                    <p className="qr-text">Dijital Cüzdanına Ekle</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="ticket-hint">Biletin hem QR kod hem de koleksiyonluk kart olarak kaydedilecektir.</p>
          </div>

          {/* Sağ: Ödeme Formu */}
          <div className="payment-form-section">
            <div className="summary-box">
              <h3>Ödeme Özeti</h3>
              <div className="summary-row">
                <span>2 x Parter Bilet</span>
                <span>1200 TL</span>
              </div>
              <div className="summary-row">
                <span>Hizmet Bedeli</span>
                <span>45 TL</span>
              </div>
              <div className="summary-total">
                <span>Toplam</span>
                <span>1245 TL</span>
              </div>
            </div>

            <div className="card-input-box">
              <label>Kart Üzerindeki İsim</label>
              <input type="text" placeholder="Ad Soyad" />
              
              <label>Kart Numarası</label>
              <div className="card-num-input">
                <CreditCard size={18} />
                <input type="text" placeholder="XXXX XXXX XXXX XXXX" />
              </div>

              <div className="input-row">
                <div className="input-group">
                  <label>Son Kullanma</label>
                  <input type="text" placeholder="MM/YY" />
                </div>
                <div className="input-group">
                  <label>CVC</label>
                  <input type="text" placeholder="***" />
                </div>
              </div>

              <button className="checkout-submit-btn">
                Güvenli Ödeme Yap <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CheckoutPage;
