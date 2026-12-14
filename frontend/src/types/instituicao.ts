export interface Instituicao {
  id: string;
  nome: string;
  campus: string | null;
  cidade: string | null;
  cnpj: string | null;
  ativo: boolean;
  createdAt: string;
}

// Dados enviados pelo formulário (criar e editar usam o mesmo formato).
export interface InstituicaoPayload {
  nome: string;
  campus: string;
  cidade: string;
  cnpj: string;
}