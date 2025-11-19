// app/employees/page.tsx
'use client';
import { useState, useEffect } from 'react';

interface Employee {
  id: number;
  last_name: string;
  first_name: string;
  phone: string;
  email: string;
  position: string;
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    last_name: '',
    first_name: '',
    phone: '',
    email: '',
    position: ''
  });
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  // Должности сотрудников
  const positionOptions = [
    'Менеджер по продажам',
    'Старший менеджер',
    'Руководитель отдела',
    'Менеджер по туризму',
    'Консультант',
    'Администратор'
  ];

  // Загрузка сотрудников
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/employees');
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      console.error('Ошибка при загрузке сотрудников:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Создание сотрудника
  const createEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/employees', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ last_name: '', first_name: '', phone: '', email: '', position: '' });
        fetchEmployees();
        alert('Сотрудник успешно создан!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при создании сотрудника:', error);
      alert('Ошибка при создании сотрудника');
    }
  };

  // Обновление сотрудника
  const updateEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEmployee) return;

    try {
      const response = await fetch(`/api/employees?id=${editingEmployee.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setEditingEmployee(null);
        setFormData({ last_name: '', first_name: '', phone: '', email: '', position: '' });
        fetchEmployees();
        alert('Сотрудник успешно обновлен!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при обновлении сотрудника:', error);
      alert('Ошибка при обновлении сотрудника');
    }
  };

  // Удаление сотрудника
  const deleteEmployee = async (id: number) => {
    if (!confirm('Вы уверены, что хотите удалить этого сотрудника?')) return;

    try {
      const response = await fetch(`/api/employees?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchEmployees();
        alert('Сотрудник успешно удален!');
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Ошибка при удалении сотрудника:', error);
      alert('Ошибка при удалении сотрудника');
    }
  };

  // Редактирование сотрудника
  const startEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setFormData({
      last_name: employee.last_name,
      first_name: employee.first_name,
      phone: employee.phone,
      email: employee.email,
      position: employee.position
    });
  };

  const cancelEdit = () => {
    setEditingEmployee(null);
    setFormData({ last_name: '', first_name: '', phone: '', email: '', position: '' });
  };

  // Получение цвета должности
  const getPositionColor = (position: string) => {
    const colors: { [key: string]: string } = {
      'Руководитель отдела': '#dc3545',
      'Старший менеджер': '#fd7e14',
      'Менеджер по продажам': '#20c997',
      'Менеджер по туризму': '#0dcaf0',
      'Консультант': '#6f42c1',
      'Администратор': '#6c757d'
    };
    return colors[position] || '#6c757d';
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Управление сотрудниками</h1>

      {/* Форма добавления/редактирования */}
      <div style={{ marginBottom: '40px', padding: '20px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h2>{editingEmployee ? 'Редактировать сотрудника' : 'Добавить нового сотрудника'}</h2>
        <form onSubmit={editingEmployee ? updateEmployee : createEmployee} style={{ display: 'grid', gap: '10px', maxWidth: '500px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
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
          </div>
          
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
          
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Должность:</label>
            <select
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              required
              style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' }}
            >
              <option value="">Выберите должность</option>
              {positionOptions.map(position => (
                <option key={position} value={position}>
                  {position}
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
              {editingEmployee ? 'Обновить' : 'Добавить'}
            </button>
            {editingEmployee && (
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

      {/* Список сотрудников */}
      <div>
        <h2>Список сотрудников ({employees.length})</h2>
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
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Должность</th>
                  <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Действия</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{employee.id}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{employee.last_name}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{employee.first_name}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{employee.phone}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{employee.email || '-'}</td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      <span 
                        style={{
                          padding: '4px 8px',
                          backgroundColor: getPositionColor(employee.position),
                          color: 'white',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}
                      >
                        {employee.position}
                      </span>
                    </td>
                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                      <button 
                        onClick={() => startEdit(employee)}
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
                        onClick={() => deleteEmployee(employee.id)}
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
        {employees.length === 0 && !loading && (
          <p style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>Сотрудников пока нет</p>
        )}
      </div>

      {/* Статистика */}
      <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
        <h3>Статистика по должностям</h3>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {positionOptions.map(position => {
            const count = employees.filter(emp => emp.position === position).length;
            return (
              <div key={position} style={{ textAlign: 'center' }}>
                <div style={{ 
                  padding: '10px 20px', 
                  backgroundColor: getPositionColor(position),
                  color: 'white',
                  borderRadius: '5px',
                  fontWeight: 'bold'
                }}>
                  {count}
                </div>
                <div style={{ fontSize: '12px', marginTop: '5px' }}>{position}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}