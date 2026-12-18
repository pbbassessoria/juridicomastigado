import { Bricolage_Grotesque, DM_Sans } from "next/font/google";

export const fd = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--f-d" });
export const fb = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-b" });
export const fontClasses = `${fd.variable} ${fb.variable}`;
