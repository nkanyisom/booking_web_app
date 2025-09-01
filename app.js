const bookings = [];

const bookingForm = document.getElementById('bookingForm');
const bookingsList = document.getElementById('bookingsList');

bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    if (name && date && time) {
        bookings.push({ name, date, time });
        renderBookings();
        bookingForm.reset();
    }
});

function renderBookings() {
    bookingsList.innerHTML = '';
    bookings.forEach((booking, idx) => {
        const li = document.createElement('li');
        li.textContent = `${booking.name} - ${booking.date} at ${booking.time}`;
        bookingsList.appendChild(li);
    });
}
