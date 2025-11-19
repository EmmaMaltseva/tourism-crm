// app/components/TourModal.tsx
'use client';
import { useEffect } from 'react';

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

interface TourModalProps {
  tour: Tour | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function TourModal({ tour, isOpen, onClose }: TourModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !tour) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB'
    }).format(price);
  };

  const calculateDuration = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Полностью переписанная функция с защитой
  const renderStars = (rating: any) => {
    // Преобразуем rating в число с защитой от всех случаев
    let numericRating: number;
    
    if (typeof rating === 'number') {
      numericRating = rating;
    } else if (typeof rating === 'string') {
      numericRating = parseFloat(rating);
    } else {
      numericRating = 0;
    }
    
    // Проверяем, что получилось валидное число
    if (isNaN(numericRating)) {
      numericRating = 0;
    }
    
    // Ограничиваем диапазон 0-5
    numericRating = Math.max(0, Math.min(5, numericRating));

    return (
      <div style={{ display: 'flex', gap: '2px' }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            style={{
              fontSize: '20px',
              color: star <= numericRating ? '#ffc107' : '#e4e5e9'
            }}
          >
            ★
          </span>
        ))}
        <span style={{ marginLeft: '8px', color: '#666', fontSize: '14px' }}>
          {numericRating.toFixed(1)}
        </span>
      </div>
    );
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      padding: '20px'
    }} onClick={onClose}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        maxWidth: '900px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        position: 'relative'
      }} onClick={(e) => e.stopPropagation()}>
        
        {/* Кнопка закрытия */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'none',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            color: '#666',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f8f9fa'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#e9ecef'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
        >
          ×
        </button>

        {/* Заголовок */}
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ 
            fontSize: '28px', 
            margin: '0 0 10px 0',
            color: '#2c3e50'
          }}>
            {tour.country}, {tour.city}
          </h2>
          {renderStars(tour.rating)}
        </div>

        {/* Галерея изображений */}
        {tour.images && tour.images.length > 0 && (
          <div style={{ marginBottom: '25px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '10px',
              borderRadius: '8px',
              overflow: 'hidden'
            }}>
              {tour.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${tour.city} ${index + 1}`}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                  onClick={() => window.open(image, '_blank')}
                />
              ))}
            </div>
          </div>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '30px'
        }}>
          
          {/* Левая колонка - Основная информация */}
          <div>
            {/* Даты и цена */}
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'grid', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 'bold' }}>Даты:</span>
                  <span>
                    {formatDate(tour.start_date)} - {formatDate(tour.end_date)}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 'bold' }}>Продолжительность:</span>
                  <span>
                    {tour.duration_days || calculateDuration(tour.start_date, tour.end_date)} дней
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '18px' }}>Цена:</span>
                  <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>
                    {formatPrice(tour.price)}
                  </span>
                </div>
              </div>
            </div>

            {/* Описание */}
            {tour.description && (
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '10px', color: '#2c3e50' }}>Описание тура</h3>
                <p style={{ 
                  lineHeight: '1.6', 
                  color: '#555',
                  margin: 0
                }}>
                  {tour.description}
                </p>
              </div>
            )}
          </div>

          {/* Правая колонка - Дополнительная информация */}
          <div>
            {/* Достопримечательности */}
            {tour.attractions && tour.attractions.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '10px', color: '#2c3e50' }}>
                  📍 Достопримечательности
                </h3>
                <ul style={{ 
                  paddingLeft: '20px', 
                  margin: 0,
                  lineHeight: '1.6'
                }}>
                  {tour.attractions.map((attraction, index) => (
                    <li key={index} style={{ marginBottom: '5px', color: '#555' }}>
                      {attraction}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Включенные услуги */}
            {tour.included_services && tour.included_services.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '10px', color: '#2c3e50' }}>
                  ✅ Включено в тур
                </h3>
                <ul style={{ 
                  paddingLeft: '20px', 
                  margin: 0,
                  lineHeight: '1.6'
                }}>
                  {tour.included_services.map((service, index) => (
                    <li key={index} style={{ marginBottom: '5px', color: '#555' }}>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Кнопка бронирования */}
        <div style={{ 
          marginTop: '30px', 
          textAlign: 'center',
          paddingTop: '20px',
          borderTop: '1px solid #e9ecef'
        }}>
          <button
            style={{
              padding: '15px 40px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#218838'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#28a745'}
          >
            🎯 Забронировать тур
          </button>
        </div>
      </div>
    </div>
  );
}