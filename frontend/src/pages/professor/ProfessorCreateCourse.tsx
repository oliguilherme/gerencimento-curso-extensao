import { Fragment, useEffect, useState, type DragEvent } from "react";
import { AlertTriangle, Upload } from "lucide-react";
import "./ProfessorCreateCourse.css";

type CursoFormData = {
  titulo: string;
  tipoAcao: string;
  tipo: string;
  areaTematica: string;
  linhaExtensao: string;
  localAtuacao: string;
  modeloOferta: string;
  cargaHoraria: string;
  maxBeneficiados: string;
  dataInicio: string;
  dataFim: string;
};


const initialFormData: CursoFormData = {
  titulo: "",
  tipoAcao: "",
  tipo: "",
  areaTematica: "",
  linhaExtensao: "",
  localAtuacao: "",
  modeloOferta: "",
  cargaHoraria: "",
  maxBeneficiados: "",
  dataInicio: "",
  dataFim: "",
};

const steps = [
  {
    title: "Identificação",
    description: "Dados da ação e capa",
  },
  {
    title: "Descrição",
    description: "Apresentação e público",
  },
  {
    title: "Planejamento",
    description: "Objetivos e metodologia",
  },
];

function OptionalBadge() {
  return <span className="course-optional">Opcional</span>;
}

function RequiredMark() {
  return (
    <span className="course-required" aria-hidden="true">
      *
    </span>
  );
}

export default function ProfessorCreateCourse() {
  const [form, setForm] = useState<CursoFormData>(initialFormData);
  const [imagem, setImagem] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);

  // Por enquanto, somente a primeira etapa está implementada.
  // Quando as demais etapas forem construídas, este valor poderá voltar a ser um useState.
  const currentStep = 1;

  function handleChange(field: keyof CursoFormData, value: string) {
    setForm((previous) => {
      // Se a data inicial avançar para depois da data final, limpa a data final.
      if (
        field === "dataInicio" &&
        previous.dataFim &&
        value &&
        previous.dataFim < value
      ) {
        return { ...previous, dataInicio: value, dataFim: "" };
      }

      return { ...previous, [field]: value };
    });
  }

  // A URL temporária é liberada quando a imagem muda ou o componente desmonta.
  useEffect(() => {
    if (!previewUrl) return;

    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function handleImage(file?: File) {
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      setImageError("Selecione uma imagem JPG ou PNG.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError("A imagem deve ter no máximo 5 MB.");
      return;
    }

    setImagem(file);
    setPreviewUrl(URL.createObjectURL(file));
    setImageError(null);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    handleImage(event.dataTransfer.files[0]);
  }

  function removeImage() {
    setImagem(null);
    setPreviewUrl(null);
    setImageError(null);
  }

  return (
    <main className="course-page">
      <header className="course-page__header">
        <h1>Novo curso</h1>
        <p>Preencha os dados iniciais da ação de extensão.</p>
      </header>

      <div className="course-notice" role="note">
        <AlertTriangle className="course-notice__icon" aria-hidden="true" />
        <span>
          A instituição do curso será definida automaticamente conforme a
          instituição vinculada à sua conta.
        </span>
      </div>

      <section className="course-stepper" aria-label="Etapas do cadastro">
        <p className="course-stepper__progress">
          Etapa {currentStep} de {steps.length}
        </p>

        <div className="course-stepper__items">
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isCurrent = currentStep === stepNumber;
            const isCompleted = currentStep > stepNumber;

            return (
              <Fragment key={step.title}>
                <div
                  className={`course-step ${isCurrent ? "is-current" : ""} ${isCompleted ? "is-completed" : ""}`}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  <div className="course-step__number">
                    {isCompleted ? "✓" : stepNumber}
                  </div>

                  <div className="course-step__text">
                    <p className="course-step__title">{step.title}</p>
                    <p className="course-step__description">
                      {step.description}
                    </p>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div
                    className={`course-stepper__connector ${isCompleted ? "is-completed" : ""}`}
                    aria-hidden="true"
                  />
                )}
              </Fragment>
            );
          })}
        </div>
      </section>

      {currentStep === 1 && (
        <div className="course-form-grid">
          <section className="course-card">
            <h2 className="course-card-title">Informações</h2>

            <div className="course-fields-grid">
              <div className="course-field course-field--full">
                <label htmlFor="titulo" className="course-label">
                  Nome do curso <RequiredMark />
                </label>
                <input
                  id="titulo"
                  type="text"
                  className="course-input"
                  placeholder="Digite o nome do curso"
                  value={form.titulo}
                  onChange={(event) =>
                    handleChange("titulo", event.target.value)
                  }
                />
              </div>

              <div className="course-field">
                <label htmlFor="tipoAcao" className="course-label">
                  Tipo de ação <RequiredMark />
                </label>
                <select
                  id="tipoAcao"
                  className="course-input"
                  value={form.tipoAcao}
                  onChange={(event) =>
                    handleChange("tipoAcao", event.target.value)
                  }
                >
                  <option value="">Selecione</option>
                  <option value="CURSO">Curso</option>
                  <option value="EVENTO">Evento</option>
                  <option value="PROJETO">Projeto</option>
                  <option value="PROGRAMA">Programa</option>
                </select>
              </div>

              <div className="course-field">
                <label htmlFor="tipo" className="course-label">
                  Tipo de formação <OptionalBadge />
                </label>
                <select
                  id="tipo"
                  className="course-input"
                  value={form.tipo}
                  onChange={(event) => handleChange("tipo", event.target.value)}
                >
                  <option value="">Selecione</option>
                  <option value="FORMACAO_INICIAL">Formação inicial</option>
                  <option value="FORMACAO_CONTINUADA">
                    Formação continuada
                  </option>
                </select>
              </div>

              <div className="course-field">
                <label htmlFor="areaTematica" className="course-label">
                  Área temática <RequiredMark />
                </label>
                <input
                  id="areaTematica"
                  type="text"
                  className="course-input"
                  placeholder="Informe a área temática"
                  value={form.areaTematica}
                  onChange={(event) =>
                    handleChange("areaTematica", event.target.value)
                  }
                />
              </div>

              <div className="course-field">
                <label htmlFor="linhaExtensao" className="course-label">
                  Linha de extensão <RequiredMark />
                </label>
                <input
                  id="linhaExtensao"
                  type="text"
                  className="course-input"
                  placeholder="Informe a linha de extensão"
                  value={form.linhaExtensao}
                  onChange={(event) =>
                    handleChange("linhaExtensao", event.target.value)
                  }
                />
              </div>

              <div className="course-field">
                <label htmlFor="localAtuacao" className="course-label">
                  Local de atuação <RequiredMark />
                </label>
                <select
                  id="localAtuacao"
                  className="course-input"
                  value={form.localAtuacao}
                  onChange={(event) =>
                    handleChange("localAtuacao", event.target.value)
                  }
                >
                  <option value="">Selecione</option>
                  <option value="URBANO">Urbano</option>
                  <option value="RURAL">Rural</option>
                </select>
              </div>

              <div className="course-field">
                <label htmlFor="modeloOferta" className="course-label">
                  Modelo de oferta <RequiredMark />
                </label>
                <select
                  id="modeloOferta"
                  className="course-input"
                  value={form.modeloOferta}
                  onChange={(event) =>
                    handleChange("modeloOferta", event.target.value)
                  }
                >
                  <option value="">Selecione</option>
                  <option value="PRESENCIAL">Presencial</option>
                  <option value="ONLINE">Online</option>
                  <option value="HIBRIDO">Híbrido</option>
                </select>
              </div>

              <div className="course-field">
                <label htmlFor="cargaHoraria" className="course-label">
                  Carga horária <RequiredMark />
                </label>
                <div className="course-input-wrapper">
                  <input
                    id="cargaHoraria"
                    type="number"
                    min="1"
                    step="1"
                    className="course-input course-input--with-suffix"
                    placeholder="0"
                    value={form.cargaHoraria}
                    onChange={(event) =>
                      handleChange("cargaHoraria", event.target.value)
                    }
                  />
                  <span className="course-input-suffix">horas</span>
                </div>
              </div>

              <div className="course-field">
                <label htmlFor="maxBeneficiados" className="course-label">
                  Número máximo de vagas <RequiredMark />
                </label>
                <input
                  id="maxBeneficiados"
                  type="number"
                  min="1"
                  step="1"
                  className="course-input"
                  placeholder="0"
                  value={form.maxBeneficiados}
                  onChange={(event) =>
                    handleChange("maxBeneficiados", event.target.value)
                  }
                />
              </div>

              <div className="course-field">
                <label htmlFor="dataInicio" className="course-label">
                  Data de início <RequiredMark />
                </label>
                <input
                  id="dataInicio"
                  type="date"
                  className="course-input course-input--date"
                  value={form.dataInicio}
                  onChange={(event) =>
                    handleChange("dataInicio", event.target.value)
                  }
                />
              </div>

              <div className="course-field">
                <label htmlFor="dataFim" className="course-label">
                  Data de fim <RequiredMark />
                </label>
                <input
                  id="dataFim"
                  type="date"
                  min={form.dataInicio || undefined}
                  className="course-input course-input--date"
                  value={form.dataFim}
                  onChange={(event) =>
                    handleChange("dataFim", event.target.value)
                  }
                />
              </div>
            </div>
          </section>

          <section className="course-card">
            <h2 className="course-card-title course-card-title--with-badge">
              Capa <OptionalBadge />
            </h2>

            {previewUrl ? (
              <div className="course-image-preview">
                <img
                  src={previewUrl}
                  alt="Pré-visualização da capa do curso"
                  className="course-image-preview__image"
                />

                <div className="course-image-preview__actions">
                  <span
                    className="course-image-preview__filename"
                    title={imagem?.name}
                  >
                    {imagem?.name}
                  </span>

                  <div className="course-image-preview__buttons">
                    <label
                      htmlFor="imagem"
                      className="course-button course-button--secondary"
                    >
                      Substituir
                    </label>
                    <button
                      type="button"
                      onClick={removeImage}
                      className="course-button course-button--danger"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <label
                htmlFor="imagem"
                onDragOver={(event) => event.preventDefault()}
                onDrop={handleDrop}
                className="course-upload-area"
              >
                <span className="course-upload-area__icon">
                  <Upload aria-hidden="true" />
                </span>
                <span className="course-upload-area__main-text">
                  Arraste a imagem aqui ou{" "}
                  <strong>escolha no computador</strong>
                </span>
                <span className="course-upload-area__help-text">
                  JPG ou PNG · até 5 MB
                </span>
              </label>
            )}

            <input
              id="imagem"
              type="file"
              accept="image/jpeg,image/png"
              className="course-file-input"
              aria-describedby={imageError ? "image-error" : undefined}
              onChange={(event) => {
                handleImage(event.currentTarget.files?.[0]);
                // Permite selecionar novamente o mesmo arquivo.
                event.currentTarget.value = "";
              }}
            />

            {imageError && (
              <p id="image-error" className="course-image-error" role="alert">
                {imageError}
              </p>
            )}

            {!previewUrl && (
              <p className="course-image-help">
                Sem capa, o curso mostra as iniciais do nome.
              </p>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
