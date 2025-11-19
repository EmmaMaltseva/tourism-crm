// app/components/Breadcrumbs.tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Breadcrumbs() {
  const pathname = usePathname();

  // Разбиваем путь на части и создаем хлебные крошки
  const generateBreadcrumbs = () => {
    const paths = pathname.split('/').filter(path => path);
    
    const breadcrumbs = [
      { href: '/', label: 'Главная' }
    ];

    let currentPath = '';
    paths.forEach(path => {
      currentPath += `/${path}`;
      
      // Преобразуем путь в читаемое название
      let label = path;
      switch (path) {
        case 'clients':
          label = 'Клиенты';
          break;
        case 'tours':
          label = 'Туры';
          break;
        case 'orders':
          label = 'Заказы';
          break;
        case 'employees':
          label = 'Сотрудники';
          break;
        default:
          label = path.charAt(0).toUpperCase() + path.slice(1);
      }

      breadcrumbs.push({
        href: currentPath,
        label: label
      });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  return (
    <nav style={{
      backgroundColor: '#f8f9fa',
      padding: '15px 20px',
      borderBottom: '1px solid #dee2e6'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '14px'
      }}>
        {breadcrumbs.map((breadcrumb, index) => (
          <div key={breadcrumb.href} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {index > 0 && (
              <span style={{ color: '#6c757d' }}>/</span>
            )}
            {index === breadcrumbs.length - 1 ? (
              <span style={{ 
                color: '#495057', 
                fontWeight: 'bold' 
              }}>
                {breadcrumb.label}
              </span>
            ) : (
              <Link 
                href={breadcrumb.href}
                style={{
                  color: '#0070f3',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.color = '#0056b3'}
                onMouseOut={(e) => e.currentTarget.style.color = '#0070f3'}
              >
                {breadcrumb.label}
              </Link>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}