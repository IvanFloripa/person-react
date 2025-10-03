export class CpfFormatter {
  static format(value) {
    const digits = value.replace(/\D/g, '');
    return digits
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
      .slice(0, 14); // ensures max length with mask
  }

  static unformat(value) {
    return value.replace(/\D/g, '');
  }

  static isComplete(value) {
    return this.unformat(value).length === 11;
  }
}