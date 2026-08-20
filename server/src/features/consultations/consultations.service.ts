import type { Pool } from "pg";
import { ValidationError } from "../../shared/errors/index.js";
import { insertConsultation } from "./consultations.repository.js";
import type { ConsultationDTO, ConsultationInput, ConsultationType } from "./consultations.types.js";

const CONSULTATION_TYPES: readonly ConsultationType[] = ["quick-question", "ring-consultation", "private-commission"];

function parseConsultationInput(body: unknown): ConsultationInput {
  const record = (body ?? {}) as Record<string, unknown>;

  const name = typeof record["name"] === "string" ? record["name"].trim() : "";
  const phone = typeof record["phone"] === "string" ? record["phone"].trim() : "";
  const consultationType = record["consultationType"];
  const slot = typeof record["slot"] === "string" ? record["slot"].trim() : "";
  const source = typeof record["source"] === "string" ? record["source"].trim() : "";

  if (!name) throw new ValidationError("name is required");
  if (!phone) throw new ValidationError("phone is required");
  if (!CONSULTATION_TYPES.includes(consultationType as ConsultationType)) {
    throw new ValidationError(`consultationType must be one of: ${CONSULTATION_TYPES.join(", ")}`);
  }
  if (!slot) throw new ValidationError("slot is required");
  if (!source) throw new ValidationError("source is required");

  const email = typeof record["email"] === "string" && record["email"].trim() ? record["email"].trim() : undefined;
  const productContext =
    typeof record["productContext"] === "string" && record["productContext"].trim()
      ? record["productContext"].trim()
      : undefined;

  return { name, phone, email, consultationType: consultationType as ConsultationType, slot, productContext, source };
}

export async function createConsultation(pool: Pool, body: unknown): Promise<ConsultationDTO> {
  const input = parseConsultationInput(body);
  return insertConsultation(pool, input);
}
