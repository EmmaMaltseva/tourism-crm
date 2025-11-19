// app/orders/page.tsx
'use client';
import { useState, useEffect } from 'react';

interface Order {
  id: number;
  client_id: number;
  tour_id: number;
  employee_id: number;
  order_date: string;
  status: string;
  client_last_name: string;
  client_first_name: string;
  client_phone: string;
  country: string;
  city: string;
  start_date: string;
  end_date: string;
  tour_price: number;
  employee_last_name: string;
  employee_first_name: string;
}

interface Client {
  id: number;
  last_name: string;
  first_name: string;
}

interface Tour {
  id: number;
  country: string;
  city: string;
  start_date: string;
  end_date: string;
  price: number;
}

interface Employee {
  id: number;
  last_name: string;
  first_name: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [tours, setTours] = useState<Tour[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    client_id: '',
    tour_id: '',
    employee_id: '',
    status: 'забронирован'
  });
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);

  // Статусы заказов
  const statusOptions = [
    'забронирован',
    'оплачен',
    'подтвержден',
    'выполнен',
    'отменен'
  ];

  // Загрузка данных
  const fetchData = async () => {
    setLoading(true);
    try {
      const [ordersRes, clientsRes, toursRes, employeesRes] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/clients'),
        fetch('/api/tours'),
        fetch('/api/employees')
      ]);

      const ordersData = await ordersRes.json();
      const clientsData = await clientsRes.json();
      const toursData = await toursRes.json();
      const employeesData = await employeesRes.json();

      setOrders(ordersData);
      setClients(clientsData);
      setTours(toursData);
      setEmployees(employeesData);
    } catch (error) {
      console.error('Ошибка при загрузке данных:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Создание заказа
  const createOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          client_id: parseInt(formData.client_id),
          tour_id: parseInt(formData.tour_id),
          employee_id: parseInt(formData.employee_id)
        }),
      });

      if (response.ok) {
        setFormData({ client_id: '', tour_id: '', employee_id: '', status: 'забронирован' });
        fetchData();
        alert('Заказ успешно создан!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при создании заказа:', error);
      alert('Ошибка при создании заказа');
    }
  };

  // Обновление заказа
  const updateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;

    try {
      const response = await fetch(`/api/orders?id=${editingOrder.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          client_id: parseInt(formData.client_id),
          tour_id: parseInt(formData.tour_id),
          employee_id: parseInt(formData.employee_id)
        }),
      });

      if (response.ok) {
        setEditingOrder(null);
        setFormData({ client_id: '', tour_id: '', employee_id: '', status: 'забронирован' });
        fetchData();
        alert('Заказ успешно обновлен!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при обновлении заказа:', error);
      alert('Ошибка при обновлении заказа');
    }
  };

  // Удаление заказа
  const deleteOrder = async (id: number) => {
    if (!confirm('Вы уверены, что хотите удалить этот заказ?')) return;

    try {
      const response = await fetch(`/api/orders?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchData();
        alert('Заказ успешно удален!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при удалении заказа:', error);
      alert('Ошибка при удалении заказа');
    }
  };

  // Редактирование заказа
  const startEdit = (order: Order) => {
    setEditingOrder(order);
    setFormData({
      client_id: order.client_id.toString(),
      tour_id: order.tour_id.toString(),
      employee_id: order.employee_id.toString(),
      status: order.status
    });
  };

  const cancelEdit = () => {
    setEditingOrder(null);
    setFormData({ client_id: '', tour_id: '', employee_id: '', status: 'забронирован' });
  };

  // Форматирование даты
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  // Форматирование цены
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB'
    }).format(price);
  };

  // Получение цвета статуса
  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'забронирован': '#ffc107',
      'оплачен': '#17a2b8',
      'подтвержден': '#28a745',
      'выполнен': '#6c757d',
      'отменен': '#dc3545'
    };
    return colors[status] || '#6c757d';
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1>Управление заказами</h1>

      {/* Форма добавления/редактирования */}
      <div style={{ marginBottom: '40px', padding: '20px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h2>{editingOrder ? 'Редактировать заказ' : 'Создать новый заказ'}</h2>
        <form onSubmit={editingOrder ? updateOrder : createOrder} style={{ display: 'grid', gap: '10px', maxWidth: '500px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Клиент:</label>
            <select
              value={formData.client_id}
              onChange={(e) => setFormData({ ...formData, client_id: e.target.value })}
              required
              style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' }}
            >
              <option value="">Выберите клиента</option>
              {clients.map(client => (
                <option key={client.id} value={client.id}>
                  {client.last_name} {client.first_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Тур:</label>
            <select
              value={formData.tour_id}
              onChange={(e) => setFormData({ ...formData, tour_id: e.target.value })}
              required
              style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' }}
            >
              <option value="">Выберите тур</option>
              {tours.map(tour => (
                <option key={tour.id} value={tour.id}>
                  {tour.country}, {tour.city} ({formatDate(tour.start_date)}) - {formatPrice(tour.price)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Сотрудник:</label>
            <select
              value={formData.employee_id}
              onChange={(e) => setFormData({ ...formData, employee_id: e.target.value })}
              required
              style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' }}
            >
              <option value="">Выберите сотрудника</option>
              {employees.map(employee => (
                <option key={employee.id} value={employee.id}>
                  {employee.last_name} {employee.first_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Статус:</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              required
              style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' }}
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              type="submit"
              style={{ 
                padding: '10px 20px', 
                backgroundColor: '#0070f3', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              {editingOrder ? 'Обновить' : 'Создать'}
            </button>
            {editingOrder && (
              <button 
                type="button"
                onClick={cancelEdit}
                style={{ 
                  padding: '10px 20px', 
                  backgroundColor: '#6c757d', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Отмена
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Список заказов */}
      <div>
        <h2>Список заказов ({orders.length})</h2>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
              <thead>
                <tr style={{ backgroundColor: '#f5f5f5' }}>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Клиент</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Тур</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Даты тура</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Сотрудник</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Статус</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Дата заказа</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Действия</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{order.id}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      <div>{order.client_last_name} {order.client_first_name}</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>{order.client_phone}</div>
                    </td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      <div>{order.country}, {order.city}</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>{formatPrice(order.tour_price)}</div>
                    </td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      {formatDate(order.start_date)} - {formatDate(order.end_date)}
                    </td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      {order.employee_last_name} {order.employee_first_name}
                    </td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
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
                    </td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      {formatDate(order.order_date)}
                    </td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      <button 
                        onClick={() => startEdit(order)}
                        style={{ 
                          marginRight: '8px', 
                          padding: '6px 12px', 
                          backgroundColor: '#28a745', 
                          color: 'white', 
                          border: 'none', 
                          borderRadius: '3px',
                          cursor: 'pointer'
                        }}
                      >
                        Редакт.
                      </button>
                      <button 
                        onClick={() => deleteOrder(order.id)}
                        style={{ 
                          padding: '6px 12px', 
                          backgroundColor: '#dc3545', 
                          color: 'white', 
                          border: 'none', 
                          borderRadius: '3px',
                          cursor: 'pointer'
                        }}
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {orders.length === 0 && !loading && (
          <p style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>Заказов пока нет</p>
        )}
      </div>
    </div>
  );
}