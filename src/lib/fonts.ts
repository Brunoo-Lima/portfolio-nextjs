import {
  Instrument_Serif,
  JetBrains_Mono,
  Manrope,
  Roboto,
} from "next/font/google";

export const font__primary = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-primary-next",
});

export const font__secondary = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-secondary-next",
});

export const font__service = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-service-next",
});

export const font__service__secondary = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-service-secondary-next",
});
