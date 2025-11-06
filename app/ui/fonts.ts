import { Quicksand } from "next/font/google";
import { Lusitana } from "next/font/google";

export const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

export const lusitana = Lusitana({
  subsets: ["latin"],
  weight: ["400", "700"],
});
