'use client'

import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1>Туристическая фирма - CRM система</h1>
      <p style={{ fontSize: '18px', color: '#666', marginBottom: '40px' }}>
        Полная система управления клиентами, турами, заказами и сотрудниками
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', maxWidth: '1000px', margin: '0 auto' }}>
        <Link 
          href="/clients"
          style={{
            padding: '30px 20px',
            backgroundColor: '#0070f3',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '10px',
            fontSize: '18px',
            fontWeight: 'bold',
            display: 'block',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          👥 Управление клиентами
        </Link>
        <Link 
          href="/tours"
          style={{
            padding: '30px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '10px',
            fontSize: '18px',
            fontWeight: 'bold',
            display: 'block',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          ✈️ Управление турами
        </Link>
        <Link 
          href="/orders"
          style={{
            padding: '30px 20px',
            backgroundColor: '#ff6b35',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '10px',
            fontSize: '18px',
            fontWeight: 'bold',
            display: 'block',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          📋 Управление заказами
        </Link>
        <Link 
          href="/employees"
          style={{
            padding: '30px 20px',
            backgroundColor: '#6f42c1',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '10px',
            fontSize: '18px',
            fontWeight: 'bold',
            display: 'block',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          👨‍💼 Управление сотрудниками
        </Link>
      </div>
    </div>
  );
}