const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// GET /api/tours - Получить все туры
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT t.*, g.name as guide_name, g.bio as guide_bio
            FROM tours t
            LEFT JOIN guides g ON t.guide_id = g.guide_id
            ORDER BY t.tour_id
        `;
        const result = await pool.query(query);
        res.json(result.rows);
    } catch (error) {
        console.error('Ошибка при получении туров:', error);
        res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
});

// GET /api/tours/:id - Получить тур по ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const query = `
            SELECT t.*, g.name as guide_name, g.bio as guide_bio, g.contact_info
            FROM tours t
            LEFT JOIN guides g ON t.guide_id = g.guide_id
            WHERE t.tour_id = $1
        `;
        const result = await pool.query(query, [id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Тур не найден' });
        }
        
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Ошибка при получении тура:', error);
        res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
});

// GET /api/tours/filtered - Фильтрация туров
router.get('/filtered/search', async (req, res) => {
    try {
        const { city, maxPrice } = req.query;
        let query = `
            SELECT t.*, g.name as guide_name
            FROM tours t
            LEFT JOIN guides g ON t.guide_id = g.guide_id
            WHERE 1=1
        `;
        const params = [];
        let paramCount = 0;

        if (city) {
            paramCount++;
            query += ` AND t.city = $${paramCount}`;
            params.push(city);
        }

        if (maxPrice) {
            paramCount++;
            query += ` AND t.price <= $${paramCount}`;
            params.push(parseFloat(maxPrice));
        }

        query += ' ORDER BY t.tour_id';

        const result = await pool.query(query, params);
        res.json(result.rows);
    } catch (error) {
        console.error('Ошибка при фильтрации туров:', error);
        res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
});

module.exports = router;