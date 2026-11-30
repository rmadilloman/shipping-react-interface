import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import GuideForm from './components/GuideForm';
import StatsPanel from './components/StatsPanel';
import GuideList from './components/GuideList';
import HistoryModal from './components/HistoryModal';
import Footer from './components/Footer';
import { Guide } from './components/types/Guide';
import './App.css';

const initialGuides: Guide[] = [
  {
    id: "HE-458921",
    estado: "En transito",
    origen: "Ciudad de Mexico",
    destino: "Guadalajara",
    destinatario: "Juan Perez",
    fechaCreacion: "2026-11-20",
    ultimaActualizacion: "2026-11-25",
    historial: [
      { estado: "Pendiente", fecha: "2026-11-20 10:00" },
      { estado: "En transito", fecha: "2026-11-25 14:30" }
    ]
  },
  {
    id: "HE-332107",
    estado: "Pendiente",
    origen: "Monterrey",
    destino: "Puebla",
    destinatario: "Maria Lopez",
    fechaCreacion: "2026-11-24",
    ultimaActualizacion: "2026-11-24",
    historial: [
      { estado: "Pendiente", fecha: "2026-11-24 09:15" }
    ]
  },
  {
    id: "HE-981244",
    estado: "Entregado",
    origen: "Queretaro",
    destino: "Leon",
    destinatario: "Carlos Ruiz",
    fechaCreacion: "2026-11-18",
    ultimaActualizacion: "2026-11-23",
    historial: [
      { estado: "Pendiente", fecha: "2026-11-18 11:00" },
      { estado: "En transito", fecha: "2026-11-20 16:45" },
      { estado: "Entregado", fecha: "2026-11-23 12:20" }
    ]
  }
];

function App() {
  const [guides, setGuides] = useState<Guide[]>(initialGuides);
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    console.log('El estado de guias ha cambiado:', guides);
  }, [guides]);

  const addGuide = (newGuide: Guide) => {
    setGuides(prev => [...prev, newGuide]);
  };

  const updateGuideStatus = (id: string) => {
    setGuides(prev =>
      prev.map(guide => {
        if (guide.id !== id) return guide;

        let nextStatus = "";
        if (guide.estado === "Pendiente") nextStatus = "En transito";
        else if (guide.estado === "En transito") nextStatus = "Entregado";
        else return guide; // it means already delivered

        const now = new Date().toISOString().slice(0, 16).replace("T", " ");

        return {
          ...guide,
          estado: nextStatus,
          ultimaActualizacion: now.split(" ")[0],
          historial: [...guide.historial, { estado: nextStatus, fecha: now }]
        };
      })
    );
  };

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
        <GuideForm onAddGuide={addGuide} existingGuides={guides} />
        <StatsPanel guides={guides} />
        <GuideList
          guides={guides}
          onUpdateStatus={updateGuideStatus}
          onViewHistory={openHistory}
        />
      </main>
      {isModalOpen && selectedGuide && (
        <HistoryModal guide={selectedGuide} onClose={closeModal} />
      )}
      <Footer />

    </div>
  );
}

export default App;