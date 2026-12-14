// Mantém só os números da string.
export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

// Aplica a máscara 00.000.000/0000-00 conforme o usuário digita
// (funciona também com o CNPJ incompleto).
export function formatCnpj(value: string): string {
  return onlyDigits(value)
    .slice(0, 14)
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}