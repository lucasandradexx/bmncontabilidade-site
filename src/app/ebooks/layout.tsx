import { Lato, Poppins } from "next/font/google";
import Header from "@/components/header";
import CookieNotice from "@/components/landing/cookieNotice";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--fonte-poppins",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--fonte-lato",
});

export default function EbooksLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Fora do wrapper para o cabeçalho manter a fonte do resto do site. */}
      <Header />
      <div
        className={`${poppins.variable} ${lato.variable} bg-white font-ebook-texto text-[17px] leading-[1.6] text-ebook-tinta antialiased`}
      >
        {children}
        <CookieNotice />
      </div>
    </>
  );
}
