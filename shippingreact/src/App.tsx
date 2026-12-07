import React, { useState } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import GuideForm from './components/GuideForm';
import StatsPanel from './components/StatsPanel';
import GuideList from './components/GuideList';
import HistoryModal from './components/HistoryModal';
import Footer from './components/Footer';
import { Guide } from './components/types/Guide';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchGuides } from './store/guidesSlice';
import { AppDispatch } from './store/store';

import './App.css';
function App() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchGuides());
  }, [dispatch]);
  
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openHistory = (guide: Guide) => {
    setSelectedGuide(guide);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedGuide(null);
  };

  return (
    <div className="App">
      <Header />
      <Banner />

      <main className="main">
        <GuideForm />
        <StatsPanel />
        <GuideList onViewHistory={openHistory} />
      </main>
      {isModalOpen && selectedGuide && (
        <HistoryModal guide={selectedGuide} onClose={closeModal} />
      )}
      <Footer />

    </div>
  );
}

export default App;