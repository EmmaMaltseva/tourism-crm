// app/api/orders/route.ts
import { NextResponse } from 'next/server';
import { query } from '../../lib/db';

// GET - получить все заказы с информацией о клиентах и турах
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    // Если есть ID - возвращаем один заказ
    if (id) {
      const result = await query(`
        SELECT 
          o.*,
          c.last_name as client_last_name,
          c.first_name as client_first_name,
          c.phone as client_phone,
          t.country,
          t.city,
          t.start_date,
          t.end_date,
          t.price as tour_price,
          e.last_name as employee_last_name,
          e.first_name as employee_first_name
        FROM orders o
        LEFT JOIN clients c ON o.client_id = c.id
        LEFT JOIN tours t ON o.tour_id = t.id
        LEFT JOIN employees e ON o.employee_id = e.id
        WHERE o.id = $1
      `, [id]);
      
      if (result.rows.length === 0) {
        return NextResponse.json({ error: 'Заказ не найден' }, { status: 404 });
      }
      return NextResponse.json(result.rows[0]);
    }
    
    // Если нет ID - возвращаем все заказы
    const result = await query(`
      SELECT 
        o.*,
        c.last_name as client_last_name,
        c.first_name as client_first_name,
        c.phone as client_phone,
        t.country,
        t.city,
        t.start_date,
        t.end_date,
        t.price as tour_price,
        e.last_name as employee_last_name,
        e.first_name as employee_first_name
      FROM orders o
      LEFT JOIN clients c ON o.client_id = c.id
      LEFT JOIN tours t ON o.tour_id = t.id
      LEFT JOIN employees e ON o.employee_id = e.id
      ORDER BY o.order_date DESC
    `);
    return NextResponse.json(result.rows);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - создать новый заказ
export async function POST(request: Request) {
  try {
    const { client_id, tour_id, employee_id, status } = await request.json();
    
    // Проверяем существование клиента, тура и сотрудника
    const clientCheck = await query('SELECT id FROM clients WHERE id = $1', [client_id]);
    if (clientCheck.rows.length === 0) {
      return NextResponse.json({ error: 'Клиент не найден' }, { status: 400 });
    }
    
    const tourCheck = await query('SELECT id FROM tours WHERE id = $1', [tour_id]);
    if (tourCheck.rows.length === 0) {
      return NextResponse.json({ error: 'Тур не найден' }, { status: 400 });
    }
    
    const employeeCheck = await query('SELECT id FROM employees WHERE id = $1', [employee_id]);
    if (employeeCheck.rows.length === 0) {
      return NextResponse.json({ error: 'Сотрудник не найден' }, { status: 400 });
    }
    
    const result = await query(
      'INSERT INTO orders (client_id, tour_id, employee_id, status) VALUES ($1, $2, $3, $4) RETURNING *',
      [client_id, tour_id, employee_id, status]
    );
    
    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT - обновить заказ
export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID заказа обязателен' }, { status: 400 });
    }
    
    const { client_id, tour_id, employee_id, status } = await request.json();
    
    // Проверяем существование клиента, тура и сотрудника
    const clientCheck = await query('SELECT id FROM clients WHERE id = $1', [client_id]);
    if (clientCheck.rows.length === 0) {
      return NextResponse.json({ error: 'Клиент не найден' }, { status: 400 });
    }
    
    const tourCheck = await query('SELECT id FROM tours WHERE id = $1', [tour_id]);
    if (tourCheck.rows.length === 0) {
      return NextResponse.json({ error: 'Тур не найден' }, { status: 400 });
    }
    
    const employeeCheck = await query('SELECT id FROM employees WHERE id = $1', [employee_id]);
    if (employeeCheck.rows.length === 0) {
      return NextResponse.json({ error: 'Сотрудник не найден' }, { status: 400 });
    }
    
    const result = await query(
      'UPDATE orders SET client_id = $1, tour_id = $2, employee_id = $3, status = $4 WHERE id = $5 RETURNING *',
      [client_id, tour_id, employee_id, status, id]
    );
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Заказ не найден' }, { status: 404 });
    }
    
    return NextResponse.json(result.rows[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE - удалить заказ
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID заказа обязателен' }, { status: 400 });
    }
    
    const result = await query('DELETE FROM orders WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Заказ не найден' }, { status: 404 });
    }
    
    return NextResponse.json({ message: 'Заказ удален', order: result.rows[0] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}