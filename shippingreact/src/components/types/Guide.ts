export interface HistoryEntry {
  estado: string;
  fecha: string;
}

export interface Guide {
  id: string;
  estado: string;
  origen: string;
  destino: string;
  destinatario: string;
  fechaCreacion: string;
  ultimaActualizacion: string;
  historial: HistoryEntry[];
}