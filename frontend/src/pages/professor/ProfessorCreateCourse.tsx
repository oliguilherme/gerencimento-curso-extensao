import { useEffect, useState, useRef, type DragEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ImagePlus, X, AlertTriangle, Plus } from "lucide-react";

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

const inputClass =
  "w-full rounded-lg border border-[#E5DED6] bg-[#FAF9F7] px-3 py-2.5 text-sm text-[#24201D] outline-none transition placeholder:text-[#9A9189] focus:border-[#C83E08] focus:ring-2 focus:ring-[#C83E08]/10";

const labelClass = "mb-1.5 block text-sm font-medium text-[#29231F]";

const cardClass = "rounded-xl border border-[#E5DED6] bg-white p-5";

export default function ProfessorCreateCourse() {
  const [form, setForm] = useState<CursoFormData>(initialFormData);

  const [imagem, setImagem] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);

  const previewUrlRef = useRef<string | null>(null);

  function handleChange(field: keyof CursoFormData, value: string) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  // Cria uma URL temporária para exibir a imagem selecionada.
  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  // Valida e armazena a imagem escolhida.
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

    // Libera a URL da imagem anterior, se existir.
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    // Cria a URL da nova imagem.
    const url = URL.createObjectURL(file);

    previewUrlRef.current = url;

    setImagem(file);
    setPreviewUrl(url);
    setImageError(null);
  }

  // Permite arrastar uma imagem para a área de capa.
  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();

    const file = event.dataTransfer.files[0];

    handleImage(file);
  }

  function removeImage() {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    previewUrlRef.current = null;

    setImagem(null);
    setPreviewUrl(null);
    setImageError(null);
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-5">
      {/* Cabeçalho */}
      <div>
        <div className="mb-1 flex items-center gap-3">
          <Link
            to="/cursos"
            className="rounded-lg p-1.5 text-[#5B514A] transition hover:bg-[#F0EAE3]"
            aria-label="Voltar para cursos"
          >
            <ArrowLeft size={21} />
          </Link>

          <h1 className="text-[26px] font-semibold tracking-tight text-[#171412]">
            Novo curso
          </h1>
        </div>

        <p className="ml-11 text-sm text-[#6E655E]">
          O curso é criado com status “Em análise”.
        </p>
      </div>

      {/* Aviso institucional */}
      <div className="flex items-center gap-3 rounded-lg border border-[#F2C99F] bg-[#FFF3E8] px-4 py-3">
        <AlertTriangle size={17} className="shrink-0 text-[#B9450B]" />

        <p className="text-xs text-[#A63B0A]">
          A instituição do curso será definida automaticamente conforme a
          instituição vinculada à sua conta.
        </p>
      </div>

      {/* Formulário e capa */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.75fr)_minmax(280px,1fr)]">
        {/* Informações */}
        <section className={cardClass}>
          <h2 className="mb-5 text-base font-semibold text-[#191613]">
            Informações
          </h2>

          <div className="grid grid-cols-1 gap-x-4 gap-y-4 md:grid-cols-2">
            {/* Nome */}
            <div className="md:col-span-2">
              <label htmlFor="titulo" className={labelClass}>
                Nome do curso *
              </label>

              <input
                id="titulo"
                type="text"
                value={form.titulo}
                onChange={(event) => handleChange("titulo", event.target.value)}
                placeholder="Digite o nome do curso"
                className={inputClass}
              />
            </div>

            {/* Instituição */}
            <div className="md:col-span-2">
              <label htmlFor="instituicao" className={labelClass}>
                Instituição
              </label>

              <input
                id="instituicao"
                type="text"
                value="Instituição vinculada à sua conta"
                disabled
                className={`${inputClass} cursor-not-allowed opacity-80`}
              />
            </div>

            {/* Tipo de ação */}
            <div>
              <label htmlFor="tipoAcao" className={labelClass}>
                Tipo de ação *
              </label>

              <select
                id="tipoAcao"
                value={form.tipoAcao}
                onChange={(event) =>
                  handleChange("tipoAcao", event.target.value)
                }
                className={inputClass}
              >
                <option value="">Selecione</option>
                <option value="CURSO">Curso</option>
                <option value="EVENTO">Evento</option>
                <option value="PROJETO">Projeto</option>
                <option value="PROGRAMA">Programa</option>
              </select>
            </div>

            {/* Tipo de formação */}
            <div>
              <label htmlFor="tipo" className={labelClass}>
                Tipo de formação
              </label>

              <select
                id="tipo"
                value={form.tipo}
                onChange={(event) => handleChange("tipo", event.target.value)}
                className={inputClass}
              >
                <option value="">Selecione</option>
                <option value="FORMACAO_INICIAL">Formação inicial</option>
                <option value="FORMACAO_CONTINUADA">Formação continuada</option>
              </select>
            </div>

            {/* Área temática */}
            <div>
              <label htmlFor="areaTematica" className={labelClass}>
                Área temática *
              </label>

              <input
                id="areaTematica"
                type="text"
                value={form.areaTematica}
                onChange={(event) =>
                  handleChange("areaTematica", event.target.value)
                }
                placeholder="Área temática"
                className={inputClass}
              />
            </div>

            {/* Linha de extensão */}
            <div>
              <label htmlFor="linhaExtensao" className={labelClass}>
                Linha de extensão *
              </label>

              <input
                id="linhaExtensao"
                type="text"
                value={form.linhaExtensao}
                onChange={(event) =>
                  handleChange("linhaExtensao", event.target.value)
                }
                placeholder="Linha de extensão"
                className={inputClass}
              />
            </div>

            {/* Local de atuação */}
            <div>
              <label htmlFor="localAtuacao" className={labelClass}>
                Local de atuação *
              </label>

              <select
                id="localAtuacao"
                value={form.localAtuacao}
                onChange={(event) =>
                  handleChange("localAtuacao", event.target.value)
                }
                className={inputClass}
              >
                <option value="">Selecione</option>
                <option value="URBANO">Urbano</option>
                <option value="RURAL">Rural</option>
              </select>
            </div>

            {/* Modelo de oferta */}
            <div>
              <label htmlFor="modeloOferta" className={labelClass}>
                Modelo de oferta *
              </label>

              <select
                id="modeloOferta"
                value={form.modeloOferta}
                onChange={(event) =>
                  handleChange("modeloOferta", event.target.value)
                }
                className={inputClass}
              >
                <option value="">Selecione</option>
                <option value="PRESENCIAL">Presencial</option>
                <option value="ONLINE">Online</option>
                <option value="HIBRIDO">Híbrido</option>
              </select>
            </div>

            {/* Carga horária */}
            <div>
              <label htmlFor="cargaHoraria" className={labelClass}>
                Carga horária (horas) *
              </label>

              <input
                id="cargaHoraria"
                type="number"
                min="1"
                value={form.cargaHoraria}
                onChange={(event) =>
                  handleChange("cargaHoraria", event.target.value)
                }
                placeholder="Ex.: 60"
                className={inputClass}
              />
            </div>

            {/* Vagas */}
            <div>
              <label htmlFor="maxBeneficiados" className={labelClass}>
                Vagas *
              </label>

              <input
                id="maxBeneficiados"
                type="number"
                min="1"
                value={form.maxBeneficiados}
                onChange={(event) =>
                  handleChange("maxBeneficiados", event.target.value)
                }
                placeholder="Ex.: 30"
                className={inputClass}
              />
            </div>

            {/* Data de início */}
            <div>
              <label htmlFor="dataInicio" className={labelClass}>
                Data de início *
              </label>

              <input
                id="dataInicio"
                type="date"
                value={form.dataInicio}
                onChange={(event) =>
                  handleChange("dataInicio", event.target.value)
                }
                className={inputClass}
              />
            </div>

            {/* Data de fim */}
            <div>
              <label htmlFor="dataFim" className={labelClass}>
                Data de fim *
              </label>

              <input
                id="dataFim"
                type="date"
                min={form.dataInicio || undefined}
                value={form.dataFim}
                onChange={(event) =>
                  handleChange("dataFim", event.target.value)
                }
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Capa */}
        <section className={cardClass}>
          <h2 className="mb-4 text-base font-semibold text-[#191613]">Capa</h2>

          {previewUrl ? (
            <div className="relative overflow-hidden rounded-lg border border-[#E5DED6]">
              <img
                src={previewUrl}
                alt="Pré-visualização da capa do curso"
                className="aspect-[3/2] w-full object-cover"
              />

              <button
                type="button"
                onClick={removeImage}
                className="absolute right-2 top-2 rounded-full bg-white p-2 text-[#6B2710] shadow-md transition hover:bg-[#FFF0E9]"
                aria-label="Remover imagem"
              >
                <X size={17} />
              </button>

              <p className="truncate px-3 py-2 text-xs text-[#6E655E]">
                {imagem?.name}
              </p>
            </div>
          ) : (
            <label
              htmlFor="imagem"
              onDragOver={(event) => event.preventDefault()}
              onDrop={handleDrop}
              className="flex min-h-[162px] cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#D9D0C7] bg-white px-4 py-5 text-center transition hover:border-[#C83E08] hover:bg-[#FFFAF6]"
            >
              <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F0EC] text-[#C83E08]">
                <ImagePlus size={23} />
              </span>

              <span className="max-w-[220px] text-sm font-medium text-[#25201C]">
                Arraste a imagem aqui ou{" "}
                <span className="font-semibold text-[#C83E08]">
                  escolha no computador
                </span>
              </span>

              <span className="mt-2 text-xs text-[#766C64]">
                JPG ou PNG · até 5 MB
              </span>

              <input
                id="imagem"
                type="file"
                accept="image/jpeg,image/png"
                className="sr-only"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0];

                  handleImage(file);

                  // Permite selecionar novamente o mesmo arquivo.
                  event.currentTarget.value = "";
                }}
              />
            </label>
          )}

          {imageError && (
            <p className="mt-2 text-xs text-red-600">{imageError}</p>
          )}

          <p className="mt-4 text-xs leading-relaxed text-[#766C64]">
            Sem capa, o curso mostra as iniciais do nome.
          </p>
        </section>
      </div>

      {/* Ações */}
      <div className="flex justify-end gap-2 pb-6">
        <Link
          to="/cursos"
          className="rounded-lg border border-[#D9D1C8] bg-white px-4 py-2.5 text-sm font-medium text-[#28211C] transition hover:bg-[#F7F4F0]"
        >
          Cancelar
        </Link>

        <button
          type="button"
          disabled
          title="O envio será habilitado depois que concluirmos as demais seções."
          className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-[#C83E08] px-4 py-2.5 text-sm font-semibold text-white opacity-60"
        >
          <Plus size={17} />
          Criar curso
        </button>
      </div>
    </div>
  );
}
