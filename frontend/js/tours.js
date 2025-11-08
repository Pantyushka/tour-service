// Загрузка при старте страницы
document.addEventListener('DOMContentLoaded', async function() {
    await loadToursFromAPI();
    setupFilters();
    initBookingModal();
});

// Загрузка туров из API
async function loadToursFromAPI() {
    try {
        const tours = await fetchTours();
        displayTours(tours);
    } catch (error) {
        console.error('Ошибка загрузки туров:', error);
        displayError('Не удалось загрузить экскурсии. Попробуйте обновить страницу.');
    }
}

// Отображение туров
function displayTours(tours) {
    const container = document.getElementById('tours-container');
    
    if (tours.length === 0) {
        container.innerHTML = '<p class="no-tours">По вашему запросу туров не найдено.</p>';
        return;
    }
    
    container.innerHTML = tours.map(tour => `
        <div class="tour-card" data-city="${tour.city || 'Москва'}" data-price="${tour.price}">
            <img src="${tour.image_url || '/api/placeholder/300/200'}" alt="${tour.title}" onerror="this.src='/api/placeholder/300/200'">
            <div class="tour-info">
                <div class="tour-header">
                    <h3>${tour.title}</h3>
                    ${tour.guide_name ? `<span class="guide-badge">Гид: ${tour.guide_name}</span>` : ''}
                </div>
                <p class="tour-description">${tour.description || 'Описание временно недоступно'}</p>
                <div class="tour-meta">
                    <span class="price">${tour.price} ₽</span>
                    <span class="duration">${tour.duration || 'Не указано'}</span>
                </div>
                <button class="book-button" data-tour-id="${tour.tour_id}">Забронировать</button>
            </div>
        </div>
    `).join('');
    
    attachBookButtonHandlers();
}

// Настройка фильтров
function setupFilters() {
    const cityFilter = document.getElementById('city-filter');
    const priceFilter = document.getElementById('price-filter');
    
    if (cityFilter) {
        cityFilter.addEventListener('change', filterToursAPI);
    }
    
    if (priceFilter) {
        priceFilter.addEventListener('change', filterToursAPI);
    }
}

// Фильтрация туров через API
async function filterToursAPI() {
    const selectedCity = document.getElementById('city-filter').value;
    const selectedPrice = document.getElementById('price-filter').value;
    
    const filters = {};
    if (selectedCity) filters.city = selectedCity;
    if (selectedPrice) {
        switch (selectedPrice) {
            case '0-2000': filters.maxPrice = 2000; break;
            case '2000-3000': filters.maxPrice = 3000; break;
            case '3000+': filters.maxPrice = 10000; break;
        }
    }
    
    try {
        const filteredTours = await fetchFilteredTours(filters);
        displayTours(filteredTours);
    } catch (error) {
        console.error('Ошибка фильтрации:', error);
    }
}

// Отображение ошибки
function displayError(message) {
    const container = document.getElementById('tours-container');
    container.innerHTML = `<div class="error-message">${message}</div>`;
}