// app/api/clients/route.ts
import { NextResponse } from 'next/server';
import { query } from '../../lib/db';

// GET - получить всех клиентов
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    // Если есть ID - возвращаем одного клиента
    if (id) {
      const result = await query('SELECT * FROM clients WHERE id = $1', [id]);
      if (result.rows.length === 0) {
        return NextResponse.json({ error: 'Клиент не найден' }, { status: 404 });
      }
      return NextResponse.json(result.rows[0]);
    }
    
    // Если нет ID - возвращаем всех клиентов
    const result = await query('SELECT * FROM clients ORDER BY id DESC');
    return NextResponse.json(result.rows);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - создать нового клиента
export async function POST(request: Request) {
  try {
    const { last_name, first_name, phone, email, passport } = await request.json();
    
    const result = await query(
      'INSERT INTO clients (last_name, first_name, phone, email, passport) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [last_name, first_name, phone, email, passport]
    );
    
    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT - обновить клиента
export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID клиента обязателен' }, { status: 400 });
    }
    
    const { last_name, first_name, phone, email, passport } = await request.json();
    
    const result = await query(
      'UPDATE clients SET last_name = $1, first_name = $2, phone = $3, email = $4, passport = $5 WHERE id = $6 RETURNING *',
      [last_name, first_name, phone, email, passport, id]
    );
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Клиент не найден' }, { status: 404 });
    }
    
    return NextResponse.json(result.rows[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE - удалить клиента
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID клиента обязателен' }, { status: 400 });
    }
    
    const result = await query('DELETE FROM clients WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Клиент не найден' }, { status: 404 });
    }
    
    return NextResponse.json({ message: 'Клиент удален', client: result.rows[0] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}