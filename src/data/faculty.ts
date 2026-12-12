export interface FacultyMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  instagram: string;
}

/** Professores do MPA — conforme o PDF oficial (slide "Professores", na mesma ordem). O Dr. Glauco
 *  Melo (coordenador) tem seção própria em CoordinatorVideo.tsx. */
export const faculty: FacultyMember[] = [
  {
    name: "Dra. Beatriz Tupinambá",
    role: "Professora · Ginecologia Regenerativa",
    bio: "Médica especialista em Ginecologia e Obstetrícia, com pós-graduações em Medicina Ortomolecular, Reprodução Humana Assistida, Longevidade Humana e Ginecologia Regenerativa. Professora de Ginecologia Endócrina pela SOGIMA-RJ, com curso em Saúde da Mulher e Menopausa pela Harvard. Fundadora do Método Ressignifique, com mais de 20 mil alunas e premiação internacional pelo impacto social. Embaixadora da Nestlé, palestrante e coautora de livros. CRM-RJ 5282962-5 | RQE 18916.",
    image: "images/esp-beatriz-tupinamba.jpg",
    instagram: "https://www.instagram.com/drabeatriztupinamba/",
  },
  {
    name: "Dr. Maurício Mosna",
    role: "Professor · Lipedema",
    bio: "Médico pela Universidade Federal de Santa Catarina (UFSC), com residência em Nefrologia pela Fundação Pró-Rim de Santa Catarina e título de especialista pela SBN e AMB. MBA em Gestão Estratégica de Negócios (UNOESC). Formação complementar em Lipedema, Reposição Hormonal, Tratamento da Obesidade e Medicina da Longevidade, com atuação em saúde metabólica, composição corporal e longevidade baseada em evidências. CRM-SC 9503 | RQE 7375.",
    image: "images/esp-mauricio-mosna.jpg",
    instagram: "https://www.instagram.com/dr.mauriciomosna/",
  },
  {
    name: "Prof. Victor Tóffoli",
    role: "Professor · Gestão para Clínicas",
    bio: "Engenheiro eletricista pela UFES, com MBAs em Gestão de Clínicas Médicas e Gestão 5.0. Cofundador e diretor executivo da Clínica Mariana Rocha e fundador do ClinScale, consultoria em gestão e estruturação financeira para clínicas médicas. Une engenharia e gestão à experiência prática na operação e consultoria do setor de saúde.",
    image: "images/esp-victor-toffoli.jpg",
    instagram: "https://www.instagram.com/victor.toffoli/",
  },
  {
    name: "Dr. Tiago Vilela Santos",
    role: "Professor · Estética Íntima Masculina",
    bio: "Médico urologista pela Universidade Federal da Grande Dourados (UFGD), com residências em Cirurgia Geral (Santa Casa de Campo Grande–MS) e em Urologia (Hospital Regional da Asa Norte–HRAN, Brasília). Membro da ABEMSS, CEO e coordenador do Intimate Growth. Atua em assistência, ensino e capacitação médica em saúde sexual masculina e procedimentos regenerativos, com cursos de pós-graduação e treinamentos. CRM 22944 | RQE 17282.",
    image: "images/esp-tiago-vilela.jpg",
    instagram: "https://www.instagram.com/drtiagovilela/",
  },
];
