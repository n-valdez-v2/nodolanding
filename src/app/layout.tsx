import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'NODOLANDING | Diseño Web y Páginas que Venden',
  description:
    'Creamos landing pages modernas, rápidas y pensadas para convertir visitas en consultas y pedidos por WhatsApp.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${jakarta.className} bg-[#060D1A] text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}