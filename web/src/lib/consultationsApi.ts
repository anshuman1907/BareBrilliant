import { sendJson } from "./apiClient.js";

export type ConsultationType = "quick-question" | "ring-consultation" | "private-commission";

export interface ConsultationInput {
  name: string;
  phone: string;
  email?: string;
  consultationType: ConsultationType;
  slot: string;
  productContext?: string;
  source: string;
}

export interface ConsultationDTO {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  consultationType: string;
  slot: string;
  productContext: string | null;
  source: string;
  createdAt: string;
}

export function bookConsultation(input: ConsultationInput): Promise<ConsultationDTO> {
  return sendJson<ConsultationDTO>("POST", "/api/consultations", input);
}
