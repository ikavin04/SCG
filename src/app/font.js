import { Poppins, Space_Grotesk,Sue_Ellen_Francisco } from "next/font/google";

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space",
});

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const sueEllenFrancisco = Sue_Ellen_Francisco({
  subsets: ["latin"],
  weight: [ "400"],
  variable: "--font-sueEllenFrancisco",
});
