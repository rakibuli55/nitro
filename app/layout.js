import Header from "@/components/shared/Header";
import { Outfit } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const outFit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const sakana = localFont({
  src: "../public/fonts/Sakana.ttf",
  variable: "--font-sakana",
  display: "swap",
});

export const metadata = {
  title: "Nitro",
  description: "Boost your Energy",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${outFit.variable} ${sakana.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div>
          {/* Header  */}
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}
