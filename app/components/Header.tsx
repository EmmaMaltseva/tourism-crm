'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Главная', icon: '🏠' },
    { href: '/clients', label: 'Клиенты', icon: '👥' },
    { href: '/tours', label: 'Туры', icon: '✈️' },
    { href: '/orders', label: 'Заказы', icon: '📋' },
    { href: '/employees', label: 'Сотрудники', icon: '👨‍💼' }
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <header style={{
      backgroundColor: '#2c3e50',
      color: 'white',
      padding: '0 20px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '70px'
      }}>
        {/* Логотип */}
        <Link 
          href="/" 
          style={{
            textDecoration: 'none',
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold'
          }}
        >
          🏝️ ТурФирма CRM
        </Link>

        {/* Навигация */}
        <nav>
          <ul style={{
            display: 'flex',
            listStyle: 'none',
            margin: 0,
            padding: 0,
            gap: '10px'
          }}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 16px',
                    textDecoration: 'none',
                    color: isActive(item.href) ? '#2c3e50' : 'white',
                    backgroundColor: isActive(item.href) ? '#ecf0f1' : 'transparent',
                    borderRadius: '6px',
                    fontWeight: isActive(item.href) ? 'bold' : 'normal',
                    transition: 'all 0.3s ease',
                    fontSize: '14px'
                  }}
                  onMouseOver={(e) => {
                    if (!isActive(item.href)) {
                      e.currentTarget.style.backgroundColor = '#34495e';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isActive(item.href)) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}