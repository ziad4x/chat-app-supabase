import { DM_Serif_Display, Manrope } from "next/font/google";

export const displayFont = DM_Serif_Display({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-display",
});

export const uiFont = Manrope({
    subsets: ["latin"],
    variable: "--font-ui",
});