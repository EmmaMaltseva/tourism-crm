// app/tours/page.tsx
'use client';
import { useState, useEffect } from 'react';
import TourModal from '../components/TourModal';

interface Tour {
  id: number;
  country: string;
  city: string;
  start_date: string;
  end_date: string;
  price: number;
  description?: string;
  attractions?: string[];
  images?: string[];
  duration_days?: number;
  included_services?: string[];
  rating?: number;
}

export default function ToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    country: '',
    city: '',
    start_date: '',
    end_date: '',
    price: '',
    description: '',
    attractions: '',
    images: '',
    duration_days: '',
    included_services: '',
    rating: '0.0'
  });
  const [editingTour, setEditingTour] = useState<Tour | null>(null);
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  // Открыть модальное окно с информацией о туре
  const openTourDetails = (tour: Tour) => {
    setSelectedTour(tour);
    setIsModalOpen(true);
  };

  // Закрыть модальное окно
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTour(null);
  };

  // Создание тура (обновленная версия)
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
          price: parseFloat(formData.price),
          duration_days: parseInt(formData.duration_days) || undefined,
          rating: parseFloat(formData.rating),
          attractions: formData.attractions ? formData.attractions.split(',').map(a => a.trim()) : [],
          images: formData.images ? formData.images.split(',').map(img => img.trim()) : [],
          included_services: formData.included_services ? formData.included_services.split(',').map(s => s.trim()) : []
        }),
      });

      if (response.ok) {
        setFormData({ 
          country: '', city: '', start_date: '', end_date: '', price: '',
          description: '', attractions: '', images: '', duration_days: '',
          included_services: '', rating: '0.0'
        });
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

  // Обновление тура (обновленная версия)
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
          price: parseFloat(formData.price),
          duration_days: parseInt(formData.duration_days) || undefined,
          rating: parseFloat(formData.rating),
          attractions: formData.attractions ? formData.attractions.split(',').map(a => a.trim()) : [],
          images: formData.images ? formData.images.split(',').map(img => img.trim()) : [],
          included_services: formData.included_services ? formData.included_services.split(',').map(s => s.trim()) : []
        }),
      });

      if (response.ok) {
        setEditingTour(null);
        setFormData({ 
          country: '', city: '', start_date: '', end_date: '', price: '',
          description: '', attractions: '', images: '', duration_days: '',
          included_services: '', rating: '0.0'
        });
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
      start_date: tour.start_date.split('T')[0],
      end_date: tour.end_date.split('T')[0],
      price: tour.price.toString(),
      description: tour.description || '',
      attractions: tour.attractions?.join(', ') || '',
      images: tour.images?.join(', ') || '',
      duration_days: tour.duration_days?.toString() || '',
      included_services: tour.included_services?.join(', ') || '',
      rating: tour.rating?.toString() || '0.0'
    });
  };

  const cancelEdit = () => {
    setEditingTour(null);
    setFormData({ 
      country: '', city: '', start_date: '', end_date: '', price: '',
      description: '', attractions: '', images: '', duration_days: '',
      included_services: '', rating: '0.0'
    });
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

  // Рендер рейтинга звездами
  const renderStars = (rating: number = 0) => {
    const safeRating = rating || 0;
    return (
      <div style={{ display: 'flex', gap: '1px' }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            style={{
              fontSize: '14px',
              color: star <= safeRating ? '#ffc107' : '#e4e5e9'
            }}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div style={{ padding: '0 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Управление турами</h1>

      {/* Форма добавления/редактирования */}
      <div style={{ marginBottom: '40px', padding: '20px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h2>{editingTour ? 'Редактировать тур' : 'Добавить новый тур'}</h2>
        <form onSubmit={editingTour ? updateTour : createTour} style={{ display: 'grid', gap: '10px', maxWidth: '600px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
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
          </div>
          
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

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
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
            <input
              type="number"
              placeholder="Продолжительность (дней)"
              value={formData.duration_days}
              onChange={(e) => setFormData({ ...formData, duration_days: e.target.value })}
              min="1"
              style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>

          <textarea
            placeholder="Описание тура"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', resize: 'vertical' }}
          />

          <input
            type="text"
            placeholder="Достопримечательности (через запятую)"
            value={formData.attractions}
            onChange={(e) => setFormData({ ...formData, attractions: e.target.value })}
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />

          <input
            type="text"
            placeholder="URL изображений (через запятую)"
            value={formData.images}
            onChange={(e) => setFormData({ ...formData, images: e.target.value })}
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />

          <input
            type="text"
            placeholder="Включенные услуги (через запятую)"
            value={formData.included_services}
            onChange={(e) => setFormData({ ...formData, included_services: e.target.value })}
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Рейтинг (0.0 - 5.0):</label>
            <input
              type="number"
              placeholder="Рейтинг"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
              min="0"
              max="5"
              step="0.1"
              style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' }}
            />
          </div>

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
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
            {tours.map((tour) => (
              <div 
                key={tour.id}
                style={{
                  border: '1px solid #ddd',
                  borderRadius: '10px',
                  padding: '20px',
                  backgroundColor: 'white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => openTourDetails(tour)}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                }}
              >
                {/* Превью изображения */}
                {tour.images && tour.images.length > 0 && (
                  <img
                    src={tour.images[0]}
                    alt={tour.city}
                    style={{
                      width: '100%',
                      height: '200px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      marginBottom: '15px'
                    }}
                  />
                )}
                
                <h3 style={{ margin: '0 0 10px 0', fontSize: '20px', color: '#2c3e50' }}>
                  {tour.country}, {tour.city}
                </h3>
                
                {tour.rating && (
                  <div style={{ marginBottom: '10px' }}>
                    {renderStars(tour.rating)}
                  </div>
                )}

                <div style={{ marginBottom: '15px', color: '#666', fontSize: '14px' }}>
                  <div>📅 {formatDate(tour.start_date)} - {formatDate(tour.end_date)}</div>
                  <div>⏱️ {tour.duration_days || calculateDuration(tour.start_date, tour.end_date)} дней</div>
                </div>

                {tour.description && (
                  <p style={{ 
                    color: '#555', 
                    fontSize: '14px', 
                    lineHeight: '1.4',
                    marginBottom: '15px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {tour.description}
                  </p>
                )}

                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginBottom: '15px'
                }}>
                  <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#28a745' }}>
                    {formatPrice(tour.price)}
                  </span>
                  <span style={{ 
                    fontSize: '12px', 
                    color: '#666',
                    backgroundColor: '#f8f9fa',
                    padding: '4px 8px',
                    borderRadius: '12px'
                  }}>
                    {tour.attractions?.length || 0} достопримечательностей
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      startEdit(tour);
                    }}
                    style={{ 
                      padding: '8px 16px', 
                      backgroundColor: '#28a745', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Редактировать
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteTour(tour.id);
                    }}
                    style={{ 
                      padding: '8px 16px', 
                      backgroundColor: '#dc3545', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        {tours.length === 0 && !loading && (
          <p style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>Туров пока нет</p>
        )}
      </div>

      {/* Модальное окно */}
      <TourModal 
        tour={selectedTour} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </div>
  );
}