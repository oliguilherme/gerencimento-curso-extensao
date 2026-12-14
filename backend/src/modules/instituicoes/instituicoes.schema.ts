import { z } from "zod";

// Aceita o CNPJ com ou sem máscara e guarda só os 14 dígitos.
const cnpjSchema = z
  .string()
  .transform((valor) => valor.replace(/\D/g, ""))
  .pipe(z.string().length(14, "CNPJ incompleto — informe os 14 dígitos"));

export const createInstituicaoSchema = z.object({
  nome: z.string().trim().min(2, "Nome inválido"),
  campus: z.string().trim().min(2, "Campus inválido"),
  cidade: z.string().trim().min(2, "Cidade inválida"),
  cnpj: cnpjSchema,
  sigla: z.string().trim().min(2, "Sigla inválida").optional(),
  endereco: z.string().optional(),
});

export const updateInstituicaoSchema = z.object({
  nome: z.string().trim().min(2, "Nome inválido").optional(),
  campus: z.string().trim().min(2, "Campus inválido").optional(),
  cidade: z.string().trim().min(2, "Cidade inválida").optional(),
  cnpj: cnpjSchema.optional(),
  sigla: z.string().trim().min(2, "Sigla inválida").optional(),
  endereco: z.string().optional(),
  ativo: z.boolean().optional(),
});

export const toggleAtivoSchema = z.object({
  ativo: z.boolean(),
});

export const instituicaoIdParamSchema = z.object({
  id: z.string().uuid("ID inválido"),
});

export type CreateInstituicaoDTO = z.infer<typeof createInstituicaoSchema>;
export type UpdateInstituicaoDTO = z.infer<typeof updateInstituicaoSchema>;