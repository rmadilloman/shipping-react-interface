export type GuideStatus = "Pendiente" | "En transito" | "Entregado";

export interface HistoryEntry {
  id?: number;
  status: GuideStatus;
  timestamp: string;
  updatedBy: string;
}

export interface Guide {
  id: number;
  trackingNumber: string;
  origin: string;
  destination: string;
  createdAt: string;
  updatedAt: string;
  currentStatus: GuideStatus;
  historial?: HistoryEntry[];
}