/** Valida una cédula ecuatoriana de 10 dígitos (algoritmo de módulo 10). */
export function validarCedula(cedula) {
  if (!/^\d{10}$/.test(cedula)) return false;
  const provincia = Number(cedula.slice(0, 2));
  if (provincia < 1 || (provincia > 24 && provincia !== 30)) return false;
  if (Number(cedula[2]) >= 6) return false;
  const coef = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  const suma = coef.reduce((acc, c, i) => {
    let p = Number(cedula[i]) * c;
    if (p > 9) p -= 9;
    return acc + p;
  }, 0);
  const verificador = (10 - (suma % 10)) % 10;
  return verificador === Number(cedula[9]);
}

/** Valida el formato de un RUC de persona natural (cédula + 001). */
export function validarRuc(ruc) {
  return /^\d{13}$/.test(ruc) && ruc.endsWith("001") && validarCedula(ruc.slice(0, 10));
}
