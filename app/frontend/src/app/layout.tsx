import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Produtos",
  description: "Produtos legais",
  
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={process.env.LOCALE}>

      <body className="antialiased" cz-shortcut-listen="true">
        {children}
      </body>
    </html >
  );
}
