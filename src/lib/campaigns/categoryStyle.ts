/** CAMPAIGNS1 — one colour per campaign category (calendar chips, list badges). */
export const CATEGORY_STYLE: Record<string, string> = {
  newsletter: "bg-blue/10 text-blue border-blue/30",
  tutors: "bg-success-light text-success border-success/30",
  families: "bg-[#fff1ec] text-[#c2410c] border-[#fdba74]",
  announcement: "bg-navy text-white border-navy",
  reminder: "bg-[#fef9c3] text-[#854d0e] border-[#fde047]",
};

export function categoryStyle(category: string): string {
  return CATEGORY_STYLE[category] ?? "bg-neutral-100 text-neutral-600 border-neutral-200";
}
