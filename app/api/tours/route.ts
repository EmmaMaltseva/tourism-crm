// app/api/tours/route.ts
import { NextResponse } from 'next/server';
import { query } from '../../lib/db';

// GET - получить все туры
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (id) {
      const result = await query('SELECT * FROM tours WHERE id = $1', [id]);
      if (result.rows.length === 0) {
        return NextResponse.json({ error: 'Тур не найден' }, { status: 404 });
      }
      return NextResponse.json(result.rows[0]);
    }
    
    const result = await query('SELECT * FROM tours ORDER BY start_date DESC');
    return NextResponse.json(result.rows);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - создать новый тур
export async function POST(request: Request) {
  try {
    const { 
      country, 
      city, 
      start_date, 
      end_date, 
      price,
      description,
      attractions,
      images,
      duration_days,
      included_services,
      rating
    } = await request.json();
    
    // Валидация дат
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);
    
    if (endDate <= startDate) {
      return NextResponse.json({ error: 'Дата окончания должна быть позже даты начала' }, { status: 400 });
    }
    
    const result = await query(
      `INSERT INTO tours 
       (country, city, start_date, end_date, price, description, attractions, images, duration_days, included_services, rating) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) 
       RETURNING *`,
      [
        country, 
        city, 
        start_date, 
        end_date, 
        price,
        description,
        attractions || [],
        images || [],
        duration_days,
        included_services || [],
        rating || 0.0
      ]
    );
    
    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT - обновить тур
export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID тура обязателен' }, { status: 400 });
    }
    
    const { 
      country, 
      city, 
      start_date, 
      end_date, 
      price,
      description,
      attractions,
      images,
      duration_days,
      included_services,
      rating
    } = await request.json();
    
    // Валидация дат
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);
    
    if (endDate <= startDate) {
      return NextResponse.json({ error: 'Дата окончания должна быть позже даты начала' }, { status: 400 });
    }
    
    const result = await query(
      `UPDATE tours SET 
        country = $1, city = $2, start_date = $3, end_date = $4, price = $5,
        description = $6, attractions = $7, images = $8, duration_days = $9,
        included_services = $10, rating = $11
       WHERE id = $12 RETURNING *`,
      [
        country, city, start_date, end_date, price,
        description, attractions || [], images || [], duration_days,
        included_services || [], rating || 0.0, id
      ]
    );
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Тур не найден' }, { status: 404 });
    }
    
    return NextResponse.json(result.rows[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE - удалить тур
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID тура обязателен' }, { status: 400 });
    }
    
    const result = await query('DELETE FROM tours WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Тур не найден' }, { status: 404 });
    }
    
    return NextResponse.json({ message: 'Тур удален', tour: result.rows[0] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}