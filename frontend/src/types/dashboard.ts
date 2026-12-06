export interface DashboardStats {
  usuarios: number
  alunos: number
  professores: number
  cursos: number
  inscricoes: number
  instituicoes: number
  vagasRestantes: number
}

export interface EnrollmentDistribution {
  status: string
  quantidade: number
}

export interface CourseDistribution {
  status: string
  quantidade: number
}

export type EnrollmentStatus =
  | 'PENDENTE'
  | 'APROVADA'
  | 'REJEITADA'
  | 'CANCELADA'
  | 'LISTA_ESPERA'

export type CourseStatus =
  | 'RASCUNHO'
  | 'PUBLICADO'
  | 'EM_ANDAMENTO'
  | 'ENCERRADO'
  | 'CANCELADO'

export interface AdminDashboardResponse {
  estatisticas: {
    usuarios: number
    alunos: number
    professores: number
    cursos: number
    inscricoes: number
    instituicoes: number
    vagasRestantes: number
  }

  inscricoesPorSituacao: {
    situacao: EnrollmentStatus
    quantidade: number
  }[]

  cursosPorSituacao: {
    situacao: CourseStatus
    quantidade: number
  }[]
}

export type TipoAcao =
  | "CURSO"
  | "EVENTO"
  | "PROJETO"
  | "PROGRAMA";

export type TipoCurso =
  | "FORMACAO_INICIAL"
  | "FORMACAO_CONTINUADA";

export type LocalAtuacao = "URBANO" | "RURAL";

export type ModeloOferta =
  | "PRESENCIAL"
  | "ONLINE"
  | "HIBRIDO";

export interface CreateCursoPayload {
  titulo: string;
  tipoAcao: TipoAcao;
  tipo?: TipoCurso;
  areaTematica: string;
  linhaExtensao: string;
  localAtuacao: LocalAtuacao;
  modeloOferta: ModeloOferta;

  cargaHoraria: number;
  dataInicio: string;
  dataFim: string;
  minBeneficiados: number;
  maxBeneficiados: number;

  fomento?: string;
  programaInstitucional?: string;

  apresentacao: string;
  justificativa: string;
  publicoAlvo: string;
  objetivoGeral: string;
  objetivosEspecificos: string;
  metodologia: string;
}

export interface CursoCriado {
  id: string;
}