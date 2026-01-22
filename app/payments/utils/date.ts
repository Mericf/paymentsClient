import { format, fromUnixTime, parseISO } from "date-fns";
import { fr } from "date-fns/locale";

export const formatDate = (unixSeconds: number) =>
  format(fromUnixTime(unixSeconds), "dd MMM yyyy", { locale: fr });

export const formatIsoDate = (isoDate: string) =>
  format(parseISO(isoDate), "dd MMM yyyy", { locale: fr });
