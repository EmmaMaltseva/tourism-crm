// app/tours/page.tsx
'use client';
import { useState, useEffect } from 'react';

interface Tour {
  id: number;
  country: string;
  city: string;
  start_date: string;
  end_date: string;
  price: number;
}

export default function ToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    country: '',
    city: '',
    start_date: '',
    end_date: '',
    price: ''
  });
  const [editingTour, setEditingTour] = useState<Tour | null>(null);

  // Загрузка туров
  const fetchTours = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/tours');
      const data = await response.json();
      setTours(data);
    } catch (error) {
      console.error('Ошибка при загрузке туров:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTours();
  }, []);

  // Создание тура
  const createTour = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/tours', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price)
        }),
      });

      if (response.ok) {
        setFormData({ country: '', city: '', start_date: '', end_date: '', price: '' });
        fetchTours();
        alert('Тур успешно создан!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при создании тура:', error);
      alert('Ошибка при создании тура');
    }
  };

  // Обновление тура
  const updateTour = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTour) return;

    try {
      const response = await fetch(`/api/tours?id=${editingTour.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price)
        }),
      });

      if (response.ok) {
        setEditingTour(null);
        setFormData({ country: '', city: '', start_date: '', end_date: '', price: '' });
        fetchTours();
        alert('Тур успешно обновлен!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при обновлении тура:', error);
      alert('Ошибка при обновлении тура');
    }
  };

  // Удаление тура
  const deleteTour = async (id: number) => {
    if (!confirm('Вы уверены, что хотите удалить этот тур?')) return;

    try {
      const response = await fetch(`/api/tours?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchTours();
        alert('Тур успешно удален!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при удалении тура:', error);
      alert('Ошибка при удалении тура');
    }
  };

  // Редактирование тура
  const startEdit = (tour: Tour) => {
    setEditingTour(tour);
    setFormData({
      country: tour.country,
      city: tour.city,
      start_date: tour.start_date.split('T')[0], // Форматируем дату для input type="date"
      end_date: tour.end_date.split('T')[0],
      price: tour.price.toString()
    });
  };

  const cancelEdit = () => {
    setEditingTour(null);
    setFormData({ country: '', city: '', start_date: '', end_date: '', price: '' });
  };

  // Расчет продолжительности тура
  const calculateDuration = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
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

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Управление турами</h1>

      {/* Форма добавления/редактирования */}
      <div style={{ marginBottom: '40px', padding: '20px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h2>{editingTour ? 'Редактировать тур' : 'Добавить новый тур'}</h2>
        <form onSubmit={editingTour ? updateTour : createTour} style={{ display: 'grid', gap: '10px', maxWidth: '500px' }}>
          <input
            type="text"
            placeholder="Страна"
            value={formData.country}
            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            required
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <input
            type="text"
            placeholder="Город/курорт"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            required
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Дата начала:</label>
              <input
                type="date"
                value={formData.start_date}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                required
                style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Дата окончания:</label>
              <input
                type="date"
                value={formData.end_date}
                onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                required
                style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' }}
              />
            </div>
          </div>
          <input
            type="number"
            placeholder="Цена"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
            min="0"
            step="0.01"
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          {formData.start_date && formData.end_date && (
            <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
              Продолжительность: {calculateDuration(formData.start_date, formData.end_date)} дней
            </p>
          )}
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
              {editingTour ? 'Обновить' : 'Добавить'}
            </button>
            {editingTour && (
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

      {/* Список туров */}
      <div>
        <h2>Список туров ({tours.length})</h2>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
              <thead>
                <tr style={{ backgroundColor: '#f5f5f5' }}>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Страна</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Город</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Даты</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Продолжительность</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Цена</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Действия</th>
                </tr>
              </thead>
              <tbody>
                {tours.map((tour) => (
                  <tr key={tour.id}>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{tour.id}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{tour.country}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{tour.city}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      {formatDate(tour.start_date)} - {formatDate(tour.end_date)}
                    </td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      {calculateDuration(tour.start_date, tour.end_date)} дней
                    </td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{formatPrice(tour.price)}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      <button 
                        onClick={() => startEdit(tour)}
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
                        onClick={() => deleteTour(tour.id)}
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
        {tours.length === 0 && !loading && (
          <p style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>Туров пока нет</p>
        )}
      </div>
    </div>
  );
}