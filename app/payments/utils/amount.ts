import currency from "currency.js";

export const formatAmount = (amount: number) =>
  currency(amount, {
    symbol: "€",
    precision: 2,
    decimal: ",",
    separator: " ",
    pattern: "# !",
  }).format();
