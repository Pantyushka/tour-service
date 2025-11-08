// Обработка формы бронирования
async function handleBookingForm(event) {
    event.preventDefault();
    
    const formData = {
        customer_name: document.getElementById('customerName').value,
        customer_email: document.getElementById('customerEmail').value,
        booking_date: document.getElementById('bookingDate').value,
        participants: parseInt(document.getElementById('participants').value),
        tour_id: parseInt(currentTourId) // currentTourId должен быть установлен при открытии модального окна
    };
    
    try {
        const result = await createBooking(formData);
        alert(`Спасибо, ${formData.customer_name}! Ваша заявка на экскурсию принята. Номер брони: ${result.booking.booking_id}`);
        
        document.getElementById('bookingModal').style.display = 'none';
        event.target.reset();
    } catch (error) {
        alert(`Ошибка: ${error.message}`);
    }
    
    return false;
}

// Обновляем функцию открытия модального окна
let currentTourId = null;

function openBookingModal(tourTitle, tourPrice, tourId) {
    currentTourId = tourId;
    const modal = document.getElementById('bookingModal');
    const modalTitle = document.getElementById('modalTourTitle');
    const modalPrice = document.getElementById('modalTourPrice');
    
    modalTitle.textContent = tourTitle;
    modalPrice.textContent = tourPrice;
    modal.style.display = 'block';
}

// Обновляем прикрепление обработчиков
function attachBookButtonHandlers() {
    document.querySelectorAll('.book-button').forEach(button => {
        button.addEventListener('click', function() {
            const tourId = this.getAttribute('data-tour-id');
            const tourCard = this.closest('.tour-card');
            const tourTitle = tourCard.querySelector('h3').textContent;
            const tourPrice = tourCard.querySelector('.price').textContent;
            
            openBookingModal(tourTitle, tourPrice, tourId);
        });
    });
}