// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from './components/Header';
import Breadcrumbs from './components/Breadcrumbs';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Туристическая фирма - CRM система',
  description: 'Система управления клиентами, турами и заказами',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={inter.className} style={{ margin: 0, padding: 0, minHeight: '100vh' }}>
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000 }}>
          <Header />
          <Breadcrumbs />
        </div>
        <main style={{ 
          marginTop: '140px', // Высота Header + Breadcrumbs
          minHeight: 'calc(100vh - 140px)',
          paddingBottom: '60px' // Место для footer
        }}>
          {children}
        </main>
        <footer style={{
          backgroundColor: '#2c3e50',
          color: 'white',
          textAlign: 'center',
          padding: '20px',
          marginTop: '40px'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <p>© 2024 Туристическая фирма. Все права защищены.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}