// app/page.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface DashboardData {
  totalClients: number;
  totalTours: number;
  totalOrders: number;
  totalEmployees: number;
  recentOrders: any[];
  popularTours: any[];
  ordersByStatus: any[];
  topEmployees: any[];
  upcomingTours: any[];
}

export default function Home() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/dashboard');
      const dashboardData = await response.json();
      setData(dashboardData);
    } catch (error) {
      console.error('Ошибка загрузки данных:', error);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    { 
      label: 'Создать заказ', 
      icon: '➕', 
      href: '/orders', 
      color: '#28a745',
      description: 'Оформить новое бронирование'
    },
    { 
      label: 'Добавить клиента', 
      icon: '👤', 
      href: '/clients', 
      color: '#0070f3',
      description: 'Завести карточку клиента'
    },
    { 
      label: 'Создать тур', 
      icon: '🏝️', 
      href: '/tours', 
      color: '#ff6b35',
      description: 'Добавить новое предложение'
    },
    { 
      label: 'Управление сотрудниками', 
      icon: '👨‍💼', 
      href: '/employees', 
      color: '#6f42c1',
      description: 'Настройка персонала'
    }
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'оплачен': '#28a745',
      'подтвержден': '#17a2b8',
      'забронирован': '#ffc107',
      'отменен': '#dc3545'
    };
    return colors[status] || '#6c757d';
  };

  if (loading) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <p>Загрузка данных...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Заголовок */}
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', color: '#2c3e50' }}>
          Добро пожаловать в ТурФирма CRM
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>
          {new Date().toLocaleDateString('ru-RU', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      {/* Основные метрики */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px',
        marginBottom: '40px'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '25px',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #0070f3'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#666', fontWeight: 'bold' }}>
                Всего клиентов
              </p>
              <p style={{ margin: '0', fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>
                {data?.totalClients.toLocaleString()}
              </p>
            </div>
            <div style={{ fontSize: '40px', opacity: 0.8 }}>👥</div>
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '25px',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #28a745'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#666', fontWeight: 'bold' }}>
                Всего заказов
              </p>
              <p style={{ margin: '0', fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>
                {data?.totalOrders.toLocaleString()}
              </p>
            </div>
            <div style={{ fontSize: '40px', opacity: 0.8 }}>💰</div>
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '25px',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #ff6b35'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#666', fontWeight: 'bold' }}>
                Активных туров
              </p>
              <p style={{ margin: '0', fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>
                {data?.totalTours.toLocaleString()}
              </p>
            </div>
            <div style={{ fontSize: '40px', opacity: 0.8 }}>✈️</div>
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '25px',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #6f42c1'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#666', fontWeight: 'bold' }}>
                Сотрудников
              </p>
              <p style={{ margin: '0', fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>
                {data?.totalEmployees.toLocaleString()}
              </p>
            </div>
            <div style={{ fontSize: '40px', opacity: 0.8 }}>👨‍💼</div>
          </div>
        </div>
      </div>

      {/* Вторая строка - Популярные направления и Последние заказы */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 2fr', 
        gap: '30px',
        marginBottom: '40px'
      }}>
        
        {/* Популярные направления */}
        <div>
          <h3 style={{ marginBottom: '20px', color: '#2c3e50' }}>🎯 Популярные направления</h3>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '10px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            padding: '20px'
          }}>
            {data?.popularTours && data.popularTours.length > 0 ? (
              <div style={{ display: 'grid', gap: '15px' }}>
                {data.popularTours.map((tour, index) => (
                  <div 
                    key={index}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 0',
                      borderBottom: index < data.popularTours.length - 1 ? '1px solid #f8f9fa' : 'none'
                    }}
                  >
                    <div style={{ fontWeight: 'bold' }}>
                      {tour.country}, {tour.city}
                    </div>
                    <div style={{ 
                      backgroundColor: '#0070f3',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {tour.order_count} заказов
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: '#666', padding: '20px' }}>
                Нет данных о заказах
              </div>
            )}
          </div>
        </div>

        {/* Последние заказы */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ color: '#2c3e50', margin: 0 }}>Последние заказы</h2>
            <Link 
              href="/orders" 
              style={{ 
                color: '#0070f3', 
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            >
              Все заказы →
            </Link>
          </div>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '10px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            overflow: 'hidden'
          }}>
            {data?.recentOrders && data.recentOrders.length > 0 ? (
              <div>
                {data.recentOrders.map((order) => (
                  <div 
                    key={order.id}
                    style={{
                      padding: '15px 20px',
                      borderBottom: '1px solid #f8f9fa',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                        {order.first_name} {order.last_name}
                      </div>
                      <div style={{ fontSize: '14px', color: '#666' }}>
                        {order.country}, {order.city}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ 
                        fontSize: '12px', 
                        color: '#666',
                        marginBottom: '5px'
                      }}>
                        {formatDate(order.order_date)}
                      </div>
                      <span 
                        style={{
                          padding: '4px 8px',
                          backgroundColor: getStatusColor(order.status),
                          color: 'white',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ padding: '40px 20px', textAlign: 'center', color: '#666' }}>
                Заказов пока нет
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}