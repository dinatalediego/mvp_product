import "./globals.css";

export const metadata = {
  title: "DecideCasa – Recomendador (Demo)",
  description: "Demo end-to-end: filtros → recomendación → lead → snapshot (Supabase)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
