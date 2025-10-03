export class CpfValidator {
  static isValid(cpf) {
    if (!cpf) return false;

    cpf = cpf.replace(/\D/g, '');

    if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;

    const calcDigit = (factor) => {
      let total = 0;
      for (let i = 0; i < factor - 1; i++) {
        total += parseInt(cpf[i]) * (factor - i);
      }
      const rest = total % 11;
      return rest < 2 ? 0 : 11 - rest;
    };

    const digit1 = calcDigit(10);
    const digit2 = calcDigit(11);

    return digit1 === parseInt(cpf[9]) && digit2 === parseInt(cpf[10]);
  }
}
