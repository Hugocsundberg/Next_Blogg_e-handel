import "../styles/globals.css";
import type { AppProps } from "next/app";
import { Open_Sans, Trirong } from "next/font/google";
import Script from "next/script";

const openSans = Open_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  variable: "--font-open-sans",
});

const trirong = Trirong({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  variable: "--font-trirong",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${openSans.variable} ${trirong.variable}`}>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-PMZJ3N9JGY"
        strategy="afterInteractive"
      />
      <Script id="ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-PMZJ3N9JGY');
        `}
      </Script>
      <Component {...pageProps} />
    </div>
  );
}
