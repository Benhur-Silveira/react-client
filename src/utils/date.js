import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isBetween from "dayjs/plugin/isBetween";
import localeData from "dayjs/plugin/localeData";
import ptBr from "dayjs/locale/pt-br";
import updateLocale from "dayjs/plugin/updateLocale";

dayjs.extend(updateLocale);
dayjs.extend(utc);
dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);
dayjs.extend(isBetween);
dayjs.extend(localeData);
dayjs.locale(ptBr);

dayjs.updateLocale("pt-br", {
  months: [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ],
  weekdays: [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
  ],
  weekdaysShort: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
  weekdaysMin: ["Do", "Se", "Te", "Qu", "Qu", "Se", "Sá"],
});

/**
 * Utilitário para manipulação e formatação de datas utilizando Day.js.
 * Centraliza as configurações de locale (pt-br) e extensões necessárias.
 *
 * @namespace date
 *
 * @property {function(string|number|Date=, string=, boolean=): string} format - Formata uma data para o formato especificado.
 * @property {function(): string[]} monthsFull - Retorna a lista completa dos nomes dos meses.
 * @property {function(): string[]} monthsShort - Retorna a lista abreviada dos nomes dos meses.
 * @property {function(): string[]} weekdays - Retorna a lista completa dos nomes dos dias da semana.
 * @property {function(): string[]} weekdaysShort - Retorna a lista abreviada (3 letras) dos dias da semana.
 * @property {function(): string[]} weekdaysMin - Retorna a lista mínima (2 letras) dos dias da semana.
 * @property {function(string|number|Date=, string|number|Date=): boolean} isSameOrBefore - Verifica se a primeira data é igual ou anterior à segunda.
 * @property {function(string|number|Date=, string|number|Date=): boolean} isSameOrAfter - Verifica se a primeira data é igual ou posterior à segunda.
 * @property {function(string|number|Date=, string|number|Date=, string|number|Date=): boolean} isBetween - Verifica se uma data está dentro de um intervalo.
 */
const date = {
  format: (date = "", format = "DD/MM/YYYY", utc = false) =>
    dayjs(date).utc(utc).format(format),
  monthsFull: () => dayjs.months(),
  monthsShort: () => dayjs.monthsShort(),
  weekdays: () => dayjs.weekdays(),
  weekdaysShort: () => dayjs.weekdaysShort(),
  weekdaysMin: () => dayjs.weekdaysMin(),
  isSameOrBefore: (date = "", dateToCompare = "") =>
    dayjs(date).isSameOrBefore(dateToCompare),
  isSameOrAfter: (date = "", dateToCompare = "") =>
    dayjs(date).isSameOrAfter(dateToCompare),
  isBetween: (date = "", firstDate = "", secondDate = "") =>
    dayjs(date).isBetween(firstDate, secondDate),
};

export { date, dayjs };
