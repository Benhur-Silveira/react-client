import IMask from "imask";

export const mask = {
  phone: (value = "", isDDDActive = true) => {
    const clearValue = value.replace(/[^0-9]/g, "");

    if (!clearValue) {
      return "";
    }
    const masked = IMask.createMask({
      mask: isDDDActive ? "(00) 00000-0000" : "00000-0000",
    });
    masked.resolve(clearValue);
    return masked.value;
  },

  cnpj: (value = "") => {
    const clearValue = value.replace(/[^0-9]/g, "");

    if (!clearValue) {
      return "";
    }
    const masked = IMask.createMask({
      mask: "aa.aaa.aaa/aaaa-aa",
      definitions: {
        a: /[0-9A-Za-z]/,
      },
    });
    masked.resolve(clearValue);
    return masked.value;
  },

  cep: (value = "") => {
    const clearValue = value.replace(/[^0-9]/g, "");

    if (!clearValue) {
      return "";
    }
    const masked = IMask.createMask({
      mask: "00000-000",
    });
    masked.resolve(clearValue);
    return masked.value;
  },

  cpf: (value = "") => {
    const clearValue = value.replace(/[^0-9]/g, "");

    if (!clearValue) {
      return "";
    }
    const masked = IMask.createMask({
      mask: "000.000.000-00",
    });
    masked.resolve(clearValue);
    return masked.value;
  },
  document: (value = "") => {
    const clearValue = value.replace(/[^a-zA-Z0-9]/g, "");
    if (!clearValue) {
      return "";
    }
    if (clearValue.length <= 11) return mask.cpf(clearValue);
    return mask.cnpj(clearValue);
  },
};
