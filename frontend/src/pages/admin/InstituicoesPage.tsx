import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import PageHeader from "../../components/dashboard/PageHeader";
import InstituicoesTable from "../../components/instituicoes/InstituicoesTable";

import { listarInstituicoes } from "../../services/instituicoesService";

import type { Instituicao } from "../../types/instituicao";

export default function InstituicoesPage() {
  const [instituicoes, setInstituicoes] = useState<Instituicao[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let active = true;

    async function carregar() {
      setLoading(true);
      setError(null);

      try {
        const result = await listarInstituicoes();

        if (active) {
          setInstituicoes(result);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Erro inesperado ao carregar as instituições.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void carregar();

    return () => {
      active = false;
    };
  }, [reload]);

  const total = instituicoes.length;

  const subtitle = loading
    ? "Carregando cadastros..."
    : `${total} ${total === 1 ? "instituição cadastrada" : "instituições cadastradas"}`;

  return (
    <section className="flex flex-col gap-6">
      <PageHeader
        title="Instituições"
        subtitle={subtitle}
        action={
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <Plus size={16} strokeWidth={2} />
            Nova instituição
          </button>
        }
      />

      {!error && (
        <InstituicoesTable instituicoes={instituicoes} loading={loading} />
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-surface p-5">
          <p className="font-medium text-danger">
            Não foi possível carregar as instituições.
          </p>

          <p className="mt-2 text-sm text-ink-2">{error}</p>

          <button
            type="button"
            onClick={() => setReload((current) => current + 1)}
            className="mt-4 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white"
          >
            Tentar novamente
          </button>
        </div>
      )}
    </section>
  );
}