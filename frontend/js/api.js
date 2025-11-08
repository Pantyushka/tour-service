// API функции для взаимодействия с бэкендом
const API_BASE_URL = 'http://localhost:3000/api';

// Получить все туры
async function fetchTours() {
    try {
        const response = await fetch(`${API_BASE_URL}/tours`);
        if (!response.ok) {
            throw new Error('Ошибка при загрузке туров');
        }
        return await response.json();
    } catch (error) {
        console.error('Ошибка:', error);
        return [];
    }
}

// Получить тур по ID
async function fetchTourById(tourId) {
    try {
        const response = await fetch(`${API_BASE_URL}/tours/${tourId}`);
        if (!response.ok) {
            throw new Error('Ошибка при загрузке тура');
        }
        return await response.json();
    } catch (error) {
        console.error('Ошибка:', error);
        return null;
    }
}

// Фильтровать туры
async function fetchFilteredTours(filters = {}) {
    try {
        const queryParams = new URLSearchParams();
        
        if (filters.city) queryParams.append('city', filters.city);
        if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice);
        
        const response = await fetch(`${API_BASE_URL}/tours/filtered/search?${queryParams}`);
        if (!response.ok) {
            throw new Error('Ошибка при фильтрации туров');
        }
        return await response.json();
    } catch (error) {
        console.error('Ошибка:', error);
        return [];
    }
}

// Создать бронирование
async function createBooking(bookingData) {
    try {
        const response = await fetch(`${API_BASE_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bookingData)
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Ошибка при создании бронирования');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Ошибка:', error);
        throw error;
    }
}

// Получить отзывы
async function fetchReviews(tourId = null) {
    try {
        const queryParams = tourId ? `?tour_id=${tourId}` : '';
        const response = await fetch(`${API_BASE_URL}/reviews${queryParams}`);
        if (!response.ok) {
            throw new Error('Ошибка при загрузке отзывов');
        }
        return await response.json();
    } catch (error) {
        console.error('Ошибка:', error);
        return [];
    }
}