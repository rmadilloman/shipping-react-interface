import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Guide, GuideStatus } from '../components/types/Guide';

interface GuidesState {
  guides: Guide[];
}

const initialState: GuidesState = {
  guides: [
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
  ]
};

const guidesSlice = createSlice({
  name: 'guides',
  initialState,
  reducers: {
    addGuide: (state, action: PayloadAction<Guide>) => {
      state.guides.push(action.payload);
    },

    updateGuideStatus: (state, action: PayloadAction<string>) => {
      const guide = state.guides.find(g => g.id === action.payload);
      if (!guide) return;

      let nextStatus: GuideStatus | null = null;

      if (guide.estado === "Pendiente") nextStatus = "En transito";
      else if (guide.estado === "En transito") nextStatus = "Entregado";

      if (!nextStatus) return;

      const now = new Date().toISOString().slice(0, 16).replace("T", " ");

      guide.estado = nextStatus;
      guide.ultimaActualizacion = now.split(" ")[0];
      guide.historial.push({
        estado: nextStatus,
        fecha: now
      });
    }
  }
});

export const { addGuide, updateGuideStatus } = guidesSlice.actions;
export default guidesSlice.reducer;