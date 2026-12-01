export type GuideStatus = "Pendiente" | "En transito" | "Entregado";

export interface HistoryEntry {
  estado: GuideStatus;
  fecha: string;
}

export interface Guide {
  id: string;
  estado: GuideStatus;
  origen: string;
  destino: string;
  destinatario: string;
  fechaCreacion: string;
  ultimaActualizacion: string;
  historial: HistoryEntry[];
}