const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// GET /api/reviews - Получить отзывы для тура
router.get('/', async (req, res) => {
    try {
        const { tour_id } = req.query;
        let query = `
            SELECT r.*, u.username, u.full_name
            FROM reviews r
            JOIN users u ON r.user_id = u.user_id
        `;
        const params = [];

        if (tour_id) {
            query += ' WHERE r.tour_id = $1';
            params.push(tour_id);
        }

        query += ' ORDER BY r.created_at DESC';

        const result = await pool.query(query, params);
        res.json(result.rows);
    } catch (error) {
        console.error('Ошибка при получении отзывов:', error);
        res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
});

// POST /api/reviews - Добавить новый отзыв
router.post('/', async (req, res) => {
    try {
        const { tour_id, user_id, rating, comment } = req.body;
        
        if (!tour_id || !user_id || !rating) {
            return res.status(400).json({ error: 'Тур, пользователь и оценка обязательны' });
        }

        const query = `
            INSERT INTO reviews (tour_id, user_id, rating, comment)
            VALUES ($1, $2, $3, $4)
            RETURNING *
        `;
        
        const values = [tour_id, user_id, rating, comment];
        const result = await pool.query(query, values);
        
        res.status(201).json({
            message: 'Отзыв успешно добавлен',
            review: result.rows[0]
        });
    } catch (error) {
        console.error('Ошибка при добавлении отзыва:', error);
        res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
});

module.exports = router;