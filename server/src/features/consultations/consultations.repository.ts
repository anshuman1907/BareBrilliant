import type { Pool } from "pg";
import type { ConsultationDTO, ConsultationInput } from "./consultations.types.js";

interface ConsultationRow {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  consultation_type: string;
  slot: string;
  product_context: string | null;
  source: string;
  created_at: Date;
}

function toConsultationDTO(row: ConsultationRow): ConsultationDTO {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email,
    consultationType: row.consultation_type,
    slot: row.slot,
    productContext: row.product_context,
    source: row.source,
    createdAt: row.created_at.toISOString()
  };
}

export async function insertConsultation(pool: Pool, input: ConsultationInput): Promise<ConsultationDTO> {
  const result = await pool.query<ConsultationRow>(
    `INSERT INTO consultation (name, phone, email, consultation_type, slot, product_context, source)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [
      input.name,
      input.phone,
      input.email ?? null,
      input.consultationType,
      input.slot,
      input.productContext ?? null,
      input.source
    ]
  );
  return toConsultationDTO(result.rows[0]!);
}
