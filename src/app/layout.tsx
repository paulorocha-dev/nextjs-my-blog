import Header from './components/Header';
import Footer from './components/Footer';
import "@/app/styles/globals.css";

export const metadata = {
  title: 'Meu Blog',
  description: 'Um blog simples usando Next.js 15 com App Router',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head />
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}