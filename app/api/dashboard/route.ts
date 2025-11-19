// app/api/dashboard/route.ts
import { NextResponse } from 'next/server';
import { query } from '../../lib/db';

export async function GET() {
  try {
    // 1. Общее количество клиентов
    const clientsResult = await query('SELECT COUNT(*) as count FROM clients');
    const totalClients = parseInt(clientsResult.rows[0].count);

    // 2. Общее количество туров
    const toursResult = await query('SELECT COUNT(*) as count FROM tours');
    const totalTours = parseInt(toursResult.rows[0].count);

    // 3. Общее количество заказов
    const ordersResult = await query('SELECT COUNT(*) as count FROM orders');
    const totalOrders = parseInt(ordersResult.rows[0].count);

    // 4. Количество сотрудников
    const employeesResult = await query('SELECT COUNT(*) as count FROM employees');
    const totalEmployees = parseInt(employeesResult.rows[0].count);

    // 5. Последние 5 заказов
    const recentOrdersResult = await query(`
      SELECT o.*, c.first_name, c.last_name, t.country, t.city 
      FROM orders o 
      LEFT JOIN clients c ON o.client_id = c.id 
      LEFT JOIN tours t ON o.tour_id = t.id 
      ORDER BY o.order_date DESC 
      LIMIT 5
    `);

    // 6. Популярные направления (топ-5 по количеству заказов)
    const popularToursResult = await query(`
      SELECT t.country, t.city, COUNT(o.id) as order_count
      FROM tours t 
      LEFT JOIN orders o ON t.id = o.tour_id 
      GROUP BY t.country, t.city 
      ORDER BY order_count DESC 
      LIMIT 5
    `);

    // 7. Статистика по статусам заказов
    const ordersByStatusResult = await query(`
      SELECT status, COUNT(*) as count 
      FROM orders 
      GROUP BY status
    `);

    // 8. Самые активные менеджеры (по количеству заказов)
    const topEmployeesResult = await query(`
      SELECT e.first_name, e.last_name, COUNT(o.id) as order_count
      FROM employees e 
      LEFT JOIN orders o ON e.id = o.employee_id 
      GROUP BY e.id, e.first_name, e.last_name 
      ORDER BY order_count DESC 
      LIMIT 5
    `);

    // 9. Ближайшие туры (на следующей неделе)
    const upcomingToursResult = await query(`
      SELECT country, city, start_date, 
             COUNT(o.id) as booked_clients
      FROM tours t 
      LEFT JOIN orders o ON t.id = o.tour_id 
      WHERE start_date BETWEEN NOW() AND NOW() + INTERVAL '7 days'
      GROUP BY t.id, country, city, start_date 
      ORDER BY start_date ASC 
      LIMIT 5
    `);

    return NextResponse.json({
      totalClients,
      totalTours,
      totalOrders,
      totalEmployees,
      recentOrders: recentOrdersResult.rows,
      popularTours: popularToursResult.rows,
      ordersByStatus: ordersByStatusResult.rows,
      topEmployees: topEmployeesResult.rows,
      upcomingTours: upcomingToursResult.rows
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}