/**
 * TRATAMENTOS. Para detalhar um procedimento, preencha `detalhes` (aparece em "Saiba mais")
 * e `img` (foto em /public/images). O conteúdo de saúde deve vir do profissional responsável.
 */
export type Treatment = {
  slug: string; nome: string; desc: string; img?: string;
  detalhes?: Partial<Record<"beneficios" | "indicacoes" | "como" | "cuidados", string>>;
};

export const facial: Treatment[] = [
  { slug: "limpeza-de-pele", img: "https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=1200", nome: "Limpeza de pele profunda", desc: "Remove impurezas, cravos, miliuns e células mortas, promovendo a renovação e melhorando o aspecto da pele." },
  { slug: "toxina-botulinica", img: "https://images.pexels.com/photos/3985311/pexels-photo-3985311.jpeg?auto=compress&cs=tinysrgb&w=1200", nome: "Toxina botulínica (Botox)", desc: "Suaviza rugas e linhas de expressão por meio do relaxamento temporário dos músculos responsáveis por determinadas expressões faciais." },
  { slug: "preenchimento", img: "https://images.pexels.com/photos/27666913/pexels-photo-27666913.jpeg?auto=compress&cs=tinysrgb&w=1200", nome: "Preenchimento com ácido hialurônico", desc: "Auxilia na restauração de volume e na definição de contornos faciais, podendo ser utilizado em regiões como lábios, olheiras e sulcos nasolabiais, conforme avaliação profissional." },
  { slug: "peeling-quimico", img: "https://images.pexels.com/photos/3985330/pexels-photo-3985330.jpeg?auto=compress&cs=tinysrgb&w=1200", nome: "Peeling químico", desc: "Utiliza substâncias específicas para promover a renovação da pele, auxiliando na melhora de manchas, textura, cicatrizes de acne e linhas finas." },
  { slug: "microagulhamento", img: "https://images.pexels.com/photos/39303923/pexels-photo-39303923.jpeg?auto=compress&cs=tinysrgb&w=1200", nome: "Microagulhamento", desc: "Estimula os processos naturais de renovação da pele e produção de colágeno, auxiliando na melhora da textura e de cicatrizes." },
  { slug: "bioestimuladores", img: "https://images.pexels.com/photos/34220525/pexels-photo-34220525.jpeg?auto=compress&cs=tinysrgb&w=1200", nome: "Bioestimuladores de colágeno e Skinbooster", desc: "Tratamentos destinados a estimular a produção de colágeno ou melhorar a hidratação e qualidade da pele, conforme a indicação de cada técnica." },
  { slug: "harmonizacao-facial", img: "https://images.pexels.com/photos/4586724/pexels-photo-4586724.jpeg?auto=compress&cs=tinysrgb&w=1200", nome: "Harmonização facial", desc: "Combina técnicas estéticas individualizadas para buscar equilíbrio, proporção e valorização dos traços naturais do rosto." },
];

export const corporal: Treatment[] = [
  { slug: "drenagem-linfatica", img: "https://images.pexels.com/photos/7233269/pexels-photo-7233269.jpeg?auto=compress&cs=tinysrgb&w=1200", nome: "Drenagem linfática e massagem modeladora", desc: "Técnicas manuais que auxiliam na circulação, no manejo da retenção de líquidos e na melhora da sensação de inchaço e contorno corporal." },
  { slug: "criolipolise", img: "https://images.pexels.com/photos/7772685/pexels-photo-7772685.jpeg?auto=compress&cs=tinysrgb&w=1200", nome: "Criolipólise", desc: "Procedimento que utiliza resfriamento controlado para atuar sobre células de gordura localizada, conforme indicação e avaliação profissional." },
  { slug: "radiofrequencia", img: "https://images.pexels.com/photos/33327686/pexels-photo-33327686.jpeg?auto=compress&cs=tinysrgb&w=1200", nome: "Radiofrequência e Criofrequência", desc: "Tecnologias que utilizam energia para promover aquecimento controlado dos tecidos, estimulando processos relacionados à produção de colágeno e à qualidade da pele." },
  { slug: "celulite-gordura", img: "https://images.pexels.com/photos/33327683/pexels-photo-33327683.jpeg?auto=compress&cs=tinysrgb&w=1200", nome: "Tratamentos para celulite e gordura localizada", desc: "Protocolos individualizados que podem combinar tecnologias e técnicas estéticas para melhorar o aspecto da pele e tratar alterações do contorno corporal." },
];
