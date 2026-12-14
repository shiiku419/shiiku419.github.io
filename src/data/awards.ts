export interface Award {
  title: string;
  organization: string;
  year: number;
  detail?: string;
}

export const awards: Award[] = [
  {
    title: "JSAI Annual Conference Award",
    organization: "Japanese Society for Artificial Intelligence (JSAI)",
    year: 2026,
    detail:
      "For the oral presentation 人とAIの共創社会における集団的創造性 (Collective Creativity in Human–AI Co-Creative Societies)."
  },
  {
    title: "26th Human Interface Society Best Paper Award (第26回ヒューマンインタフェース学会論文賞)",
    organization: "Human Interface Society (ヒューマンインタフェース学会)",
    year: 2026,
    detail:
      "For 異文化コミュニケーションにおける指示詞の空間認識の違い (王斌宇, 市川雅也, 椎久翔太, 市川淳, 前川知行, 竹内勇剛), ヒューマンインタフェース学会論文誌 27(3)."
  },
  {
    title: "Full Repayment Exemption for Particularly Outstanding Achievements (特に優れた業績による返還免除・全額免除)",
    organization: "Japan Student Services Organization (JASSO)",
    year: 2025
  },
  {
    title: "Interactive Presentation Award",
    organization: "Interaction 2024 (IPSJ Symposium)",
    year: 2024,
    detail: "For 自己効力感の獲得による不快音の認知的マスキング (Shota Shiiku and Yugo Takeuchi)."
  }
];
