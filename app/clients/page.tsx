// app/clients/page.tsx
'use client';
import { useState, useEffect } from 'react';

interface Client {
  id: number;
  last_name: string;
  first_name: string;
  phone: string;
  email: string;
  passport: string;
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    last_name: '',
    first_name: '',
    phone: '',
    email: '',
    passport: ''
  });
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  // Загрузка клиентов
  const fetchClients = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/clients');
      const data = await response.json();
      setClients(data);
    } catch (error) {
      console.error('Ошибка при загрузке клиентов:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // Создание клиента
  const createClient = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/clients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ last_name: '', first_name: '', phone: '', email: '', passport: '' });
        fetchClients();
        alert('Клиент успешно создан!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при создании клиента:', error);
      alert('Ошибка при создании клиента');
    }
  };

  // Обновление клиента
  const updateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClient) return;

    try {
      const response = await fetch(`/api/clients?id=${editingClient.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setEditingClient(null);
        setFormData({ last_name: '', first_name: '', phone: '', email: '', passport: '' });
        fetchClients();
        alert('Клиент успешно обновлен!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при обновлении клиента:', error);
      alert('Ошибка при обновлении клиента');
    }
  };

  // Удаление клиента
  const deleteClient = async (id: number) => {
    if (!confirm('Вы уверены, что хотите удалить этого клиента?')) return;

    try {
      const response = await fetch(`/api/clients?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchClients();
        alert('Клиент успешно удален!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при удалении клиента:', error);
      alert('Ошибка при удалении клиента');
    }
  };

  // Редактирование клиента
  const startEdit = (client: Client) => {
    setEditingClient(client);
    setFormData({
      last_name: client.last_name,
      first_name: client.first_name,
      phone: client.phone,
      email: client.email,
      passport: client.passport
    });
  };

  const cancelEdit = () => {
    setEditingClient(null);
    setFormData({ last_name: '', first_name: '', phone: '', email: '', passport: '' });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Управление клиентами</h1>

      {/* Форма добавления/редактирования */}
      <div style={{ marginBottom: '40px', padding: '20px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h2>{editingClient ? 'Редактировать клиента' : 'Добавить нового клиента'}</h2>
        <form onSubmit={editingClient ? updateClient : createClient} style={{ display: 'grid', gap: '10px', maxWidth: '400px' }}>
          <input
            type="text"
            placeholder="Фамилия"
            value={formData.last_name}
            onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
            required
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <input
            type="text"
            placeholder="Имя"
            value={formData.first_name}
            onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
            required
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <input
            type="tel"
            placeholder="Телефон"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <input
            type="text"
            placeholder="Паспорт (10 цифр)"
            value={formData.passport}
            onChange={(e) => setFormData({ ...formData, passport: e.target.value })}
            required
            pattern="[0-9]{10}"
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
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
              {editingClient ? 'Обновить' : 'Добавить'}
            </button>
            {editingClient && (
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

      {/* Список клиентов */}
      <div>
        <h2>Список клиентов ({clients.length})</h2>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
              <thead>
                <tr style={{ backgroundColor: '#f5f5f5' }}>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Фамилия</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Имя</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Телефон</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Email</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Паспорт</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Действия</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr key={client.id}>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{client.id}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{client.last_name}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{client.first_name}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{client.phone}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{client.email || '-'}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{client.passport}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      <button 
                        onClick={() => startEdit(client)}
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
                        onClick={() => deleteClient(client.id)}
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
        {clients.length === 0 && !loading && (
          <p style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>Клиентов пока нет</p>
        )}
      </div>
    </div>
  );
}