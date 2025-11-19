// app/api/employees/route.ts
import { NextResponse } from 'next/server';
import { query } from '../../lib/db';

// GET - получить всех сотрудников
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    // Если есть ID - возвращаем одного сотрудника
    if (id) {
      const result = await query('SELECT * FROM employees WHERE id = $1', [id]);
      if (result.rows.length === 0) {
        return NextResponse.json({ error: 'Сотрудник не найден' }, { status: 404 });
      }
      return NextResponse.json(result.rows[0]);
    }
    
    // Если нет ID - возвращаем всех сотрудников
    const result = await query('SELECT * FROM employees ORDER BY id DESC');
    return NextResponse.json(result.rows);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - создать нового сотрудника
export async function POST(request: Request) {
  try {
    const { last_name, first_name, phone, email, position } = await request.json();
    
    const result = await query(
      'INSERT INTO employees (last_name, first_name, phone, email, position) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [last_name, first_name, phone, email, position]
    );
    
    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT - обновить сотрудника
export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID сотрудника обязателен' }, { status: 400 });
    }
    
    const { last_name, first_name, phone, email, position } = await request.json();
    
    const result = await query(
      'UPDATE employees SET last_name = $1, first_name = $2, phone = $3, email = $4, position = $5 WHERE id = $6 RETURNING *',
      [last_name, first_name, phone, email, position, id]
    );
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Сотрудник не найден' }, { status: 404 });
    }
    
    return NextResponse.json(result.rows[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE - удалить сотрудника
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID сотрудника обязателен' }, { status: 400 });
    }
    
    // Проверяем, нет ли заказов у сотрудника
    const ordersCheck = await query('SELECT id FROM orders WHERE employee_id = $1', [id]);
    if (ordersCheck.rows.length > 0) {
      return NextResponse.json({ 
        error: 'Нельзя удалить сотрудника, у которого есть заказы' 
      }, { status: 400 });
    }
    
    const result = await query('DELETE FROM employees WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Сотрудник не найден' }, { status: 404 });
    }
    
    return NextResponse.json({ message: 'Сотрудник удален', employee: result.rows[0] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}