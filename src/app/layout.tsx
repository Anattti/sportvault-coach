import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SportVault Coach",
  description: "SportVault valmentajan ohjauspaneeli",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Mobiilisovelluksen vanhat versiot eivät lähetä vahvistuslinkille omaa osoitetta,
// joten linkki avautuu tähän sovellukseen. Ohjataan se vahvistussivulle ennen kuin
// sivun sisältöä näytetään. Tunnisteita ei välitetä eteenpäin.
const SIGNUP_LINK_SCRIPT = `
(function () {
  var hash = new URLSearchParams(location.hash.slice(1));
  if (hash.get('type') === 'signup' && hash.get('access_token')) {
    document.documentElement.style.display = 'none';
    location.replace('/email-confirmed?status=confirmed');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fi" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans min-h-full flex flex-col antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: SIGNUP_LINK_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
