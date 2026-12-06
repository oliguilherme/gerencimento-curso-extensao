export type StatusCurso =
  | "RASCUNHO"
  | "PUBLICADO"
  | "EM_ANDAMENTO"
  | "ENCERRADO"
  | "CANCELADO";

export type TipoCurso =
  | "FORMACAO_INICIAL"
  | "FORMACAO_CONTINUADA";

export type TipoAcao =
  | "CURSO"
  | "EVENTO"
  | "PROJETO"
  | "PROGRAMA";

export type LocalAtuacao = "URBANO" | "RURAL";

export type ModeloOferta =
  | "PRESENCIAL"
  | "ONLINE"
  | "HIBRIDO";

export interface CreateCursoPayload {
  id: string;
  createdAt: string;

  titulo: string;
  tipoAcao: TipoAcao;
  tipo: TipoCurso;

  areaTematica: string;
  linhaExtensao: string;
  localAtuacao: LocalAtuacao;
  modeloOferta: ModeloOferta;

  status: StatusCurso;
  imagemCapa: string | null;

  cargaHoraria: number;
  dataInicio: string;
  dataFim: string;

  minBeneficiados: number;
  maxBeneficiados: number;

  fomento: string | null;
  programaInstitucional: string | null;

  apresentacao: string;
  justificativa: string;
  publicoAlvo: string;
  objetivoGeral: string;
  objetivosEspecificos: string;
  metodologia: string;

  professorId: string;
  instituicaoId: string;
}

export interface CursoCriado {
  id: string;
}

export interface CursosPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ListarMeusCursosResponse {
  data: CreateCursoPayload[];
  pagination: CursosPagination;
}