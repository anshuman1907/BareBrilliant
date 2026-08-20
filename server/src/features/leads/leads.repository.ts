import type { Pool } from "pg";
import type { MicroLeadDTO, MicroLeadInput } from "./leads.types.js";

interface MicroLeadRow {
  id: number;
  name: string;
  whatsapp: string;
  budget: string | null;
  shape: string | null;
  source: string;
  created_at: string;
}

function toMicroLeadDTO(row: MicroLeadRow): MicroLeadDTO {
  return {
    id: row.id,
    name: row.name,
    whatsapp: row.whatsapp,
    budget: row.budget === null ? null : Number(row.budget),
    shape: row.shape,
    source: row.source,
    createdAt: row.created_at
  };
}

export async function insertMicroLead(pool: Pool, input: MicroLeadInput): Promise<MicroLeadDTO> {
  const result = await pool.query<MicroLeadRow>(
    `INSERT INTO micro_lead (name, whatsapp, budget, shape, source)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, whatsapp, budget::text AS budget, shape, source, created_at`,
    [input.name, input.whatsapp, input.budget ?? null, input.shape ?? null, input.source]
  );

  return toMicroLeadDTO(result.rows[0]!);
}
