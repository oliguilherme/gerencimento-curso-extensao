import { API_URL } from "../config/api";
import { apiFetch } from "../lib/apiFetch";

import type { Instituicao } from "../types/instituicao";

// A API devolve { error: "texto" } ou, em erro de validação (zod),
// { error: { fieldErrors: { campo: ["mensagem"] } } }.
export function extractErrorMessage(result: unknown, fallback: string): string {
  if (typeof result !== "object" || result === null) {
    return fallback;
  }

  const body = result as Record<string, unknown>;

  if (typeof body.error === "string") {
    return body.error;
  }

  if (typeof body.message === "string") {
    return body.message;
  }

  if (typeof body.error === "object" && body.error !== null) {
    const { fieldErrors } = body.error as {
      fieldErrors?: Record<string, string[] | undefined>;
    };

    const first = Object.values(fieldErrors ?? {})
      .flat()
      .find((message) => typeof message === "string");

    if (first) {
      return first;
    }
  }

  return fallback;
}

export async function listarInstituicoes(): Promise<Instituicao[]> {
  const response = await apiFetch(`${API_URL}/instituicoes`);

  const result: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      extractErrorMessage(result, "Não foi possível carregar as instituições."),
    );
  }

  if (!Array.isArray(result)) {
    throw new Error("A API retornou uma resposta inesperada.");
  }

  return result as Instituicao[];
}