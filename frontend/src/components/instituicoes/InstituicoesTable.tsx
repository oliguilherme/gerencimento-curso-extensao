import { Pencil, Trash2 } from "lucide-react";

import { formatCnpj } from "../../lib/cnpj";

import type { Instituicao } from "../../types/instituicao";

interface InstituicoesTableProps {
  instituicoes: Instituicao[];
  loading: boolean;
  onEdit?: (instituicao: Instituicao) => void;
  onDelete?: (instituicao: Instituicao) => void;
}

const headerCell =
  "px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-ink-2";

export default function InstituicoesTable({
  instituicoes,
  loading,
  onEdit,
  onDelete,
}: InstituicoesTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-surface">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <thead className="border-b border-line bg-surface-2">
          <tr>
            <th className={headerCell}>Nome</th>
            <th className={headerCell}>Campus</th>
            <th className={headerCell}>Cidade</th>
            <th className={headerCell}>CNPJ</th>
            <th className={`${headerCell} text-right`}>Ações</th>
          </tr>
        </thead>

        <tbody>
          {loading && (
            <tr>
              <td colSpan={5} className="px-4 py-10 text-center text-ink-2">
                Carregando instituições...
              </td>
            </tr>
          )}

          {!loading && instituicoes.length === 0 && (
            <tr>
              <td colSpan={5} className="px-4 py-10 text-center text-ink-2">
                Nenhuma instituição encontrada.
              </td>
            </tr>
          )}

          {!loading &&
            instituicoes.map((item) => (
              <tr
                key={item.id}
                className="border-b border-line last:border-b-0 hover:bg-page"
              >
                <td className="px-4 py-3 font-medium text-ink">{item.nome}</td>
                <td className="px-4 py-3 text-ink">{item.campus ?? "—"}</td>
                <td className="px-4 py-3 text-ink">{item.cidade ?? "—"}</td>
                <td className="px-4 py-3 font-mono text-[13px] text-ink-2">
                  {item.cnpj ? formatCnpj(item.cnpj) : "—"}
                </td>

                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit?.(item)}
                      aria-label={`Editar ${item.nome} ${item.campus ?? ""}`.trim()}
                      className="grid size-8 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
                    >
                      <Pencil size={16} strokeWidth={1.8} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete?.(item)}
                      aria-label={`Excluir ${item.nome} ${item.campus ?? ""}`.trim()}
                      className="grid size-8 place-items-center rounded-md text-ink-2 transition-colors hover:bg-red-50 hover:text-danger"
                    >
                      <Trash2 size={16} strokeWidth={1.8} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}