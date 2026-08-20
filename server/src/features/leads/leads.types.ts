export interface MicroLeadInput {
  name: string;
  whatsapp: string;
  budget?: number;
  shape?: string;
  source: string;
}

export interface MicroLeadDTO {
  id: number;
  name: string;
  whatsapp: string;
  budget: number | null;
  shape: string | null;
  source: string;
  createdAt: string;
}
