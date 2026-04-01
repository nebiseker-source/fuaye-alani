import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import PlayDetailPage from './pages/PlayDetailPage/PlayDetailPage';
import CheckoutPage from './pages/CheckoutPage/CheckoutPage';
import Spotlight from './components/Spotlight';
import { AppProvider } from './context/AppContext';
import './App.css';

const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="app-container">
        <Spotlight />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/play/:id" element={<PlayDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          {/* Gelecekte eklenecek rotalar */}
          {/* <Route path="/artist/:id" element={<ArtistDetailPage />} /> */}
          {/* <Route path="/checkout" element={<CheckoutPage />} /> */}
        </Routes>
      </div>
    </AppProvider>
  );
};

export default App;
