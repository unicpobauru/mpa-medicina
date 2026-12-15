export interface CurriculumTopic {
  title: string;
  description: string;
}

/** Seção "O que você vai aprender": 3 tópicos em destaque do currículo (PPT do MPA,
 *  slides 24–27) + o bloco "e muito mais". A matriz completa tem 9 módulos. */
export const curriculumTopics: CurriculumTopic[] = [
  {
    title: "Emagrecimento e obesidade",
    description:
      "Farmacoterapia moderna do emagrecimento (GLP-1, tirzepatida), metabolismo e preservação de massa muscular.",
  },
  {
    title: "Reposição hormonal",
    description:
      "Terapias de reposição hormonal masculina e feminina, com performance, monitorização e segurança.",
  },
  {
    title: "Terapias injetáveis (IM/EV)",
    description:
      "Protocolos intramusculares e endovenosos, com prescrição e segurança do paciente.",
  },
];

/** Destaque de Gestão de Clínicas — PPT do MPA, slide 23. */
export const gestaoClinica = {
  title: "Gestão, posicionamento e modelos de negócio para clínicas",
  intro:
    "Ser um excelente médico é apenas parte do sucesso. Aqui você transforma conhecimento médico em um negócio mais estratégico e sustentável.",
  pillars: [
    "Vender melhor — comunicar valor e aumentar a conversão.",
    "Fidelizar mais — experiência, recorrência e indicação.",
    "Posicionar-se no mercado — autoridade e percepção de valor.",
    "Gerir com indicadores — KPIs, rentabilidade e ticket médio.",
  ],
};

export const curriculumMore = {
  title: "E muito mais",
  summary:
    "Lipedema, saúde feminina e masculina, estética íntima, evidência e segurança (ética, regulação e uso off-label) e gestão, posicionamento e modelos de negócio para clínicas.",
  bigNumber: "360h",
  bigNumberLabel: "de imersão",
  closing:
    "Você não termina a pós apenas com mais conhecimento. Termina sabendo como transformar conhecimento em prática.",
  formula: ["Clínica", "Terapêutica", "Procedimentos", "Gestão", "Negócio"],
};
