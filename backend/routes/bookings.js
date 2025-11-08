const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// POST /api/bookings - Создать новое бронирование
router.post('/', async (req, res) => {
    try {
        const { tour_id, customer_name, customer_email, booking_date, participants } = req.body;
        
        // Валидация данных
        if (!tour_id || !customer_name || !customer_email || !booking_date) {
            return res.status(400).json({ error: 'Все обязательные поля должны быть заполнены' });
        }

        const query = `
            INSERT INTO bookings (tour_id, customer_name, customer_email, booking_date, participants, status)
            VALUES ($1, $2, $3, $4, $5, 'pending')
            RETURNING *
        `;
        
        const values = [tour_id, customer_name, customer_email, booking_date, participants || 1];
        const result = await pool.query(query, values);
        
        res.status(201).json({
            message: 'Бронирование успешно создано',
            booking: result.rows[0]
        });
    } catch (error) {
        console.error('Ошибка при создании бронирования:', error);
        res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
});

// GET /api/bookings - Получить все бронирования (для админки)
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT b.*, t.title as tour_title, t.price
            FROM bookings b
            JOIN tours t ON b.tour_id = t.tour_id
            ORDER BY b.created_at DESC
        `;
        const result = await pool.query(query);
        res.json(result.rows);
    } catch (error) {
        console.error('Ошибка при получении бронирований:', error);
        res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
});

module.exports = router;