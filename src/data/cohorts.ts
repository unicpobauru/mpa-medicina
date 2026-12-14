export interface FormatHighlight {
  icon: "calendar" | "map-pin" | "clock";
  label: string;
  detail: string;
}

export const formatHighlights: FormatHighlight[] = [
  { icon: "clock", label: "360 horas", detail: "De conhecimento em ciência, prática e estratégia para transformar sua atuação médica" },
  { icon: "calendar", label: "Início em 06/02/2027", detail: "Turma de fundadores — vagas limitadas" },
  { icon: "map-pin", label: "2 encontros presenciais", detail: "Em São Paulo, com aprofundamento e interação direta com o corpo docente" },
];
