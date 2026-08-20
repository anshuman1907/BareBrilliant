import type { Pool } from "pg";
import { ValidationError } from "../../shared/errors/index.js";
import { insertMicroLead } from "./leads.repository.js";
import type { MicroLeadDTO, MicroLeadInput } from "./leads.types.js";

function parseMicroLeadInput(body: unknown): MicroLeadInput {
  const record = (body ?? {}) as Record<string, unknown>;

  const name = typeof record["name"] === "string" ? record["name"].trim() : "";
  const whatsapp = typeof record["whatsapp"] === "string" ? record["whatsapp"].trim() : "";
  const source = typeof record["source"] === "string" ? record["source"].trim() : "";

  if (!name) throw new ValidationError("name is required");
  if (!whatsapp) throw new ValidationError("whatsapp is required");
  if (!source) throw new ValidationError("source is required");

  const budgetRaw = record["budget"];
  const budget = typeof budgetRaw === "number" && Number.isFinite(budgetRaw) ? budgetRaw : undefined;

  const shape = typeof record["shape"] === "string" && record["shape"].trim() ? record["shape"].trim() : undefined;

  return { name, whatsapp, budget, shape, source };
}

export async function createMicroLead(pool: Pool, body: unknown): Promise<MicroLeadDTO> {
  const input = parseMicroLeadInput(body);
  return insertMicroLead(pool, input);
}
