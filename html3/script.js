document.addEventListener('DOMContentLoaded', function() {
    const scheduleBody = document.getElementById('schedule-body');
    const eventForm = document.getElementById('event-form');
    const daySelect = document.getElementById('day');
    const timeInput = document.getElementById('time');
    const eventInput = document.getElementById('event');

    // Initialize schedule with time slots from 8 AM to 10 PM
    const times = [];
    for (let hour = 8; hour <= 22; hour++) {
        times.push(`${hour.toString().padStart(2, '0')}:00`);
    }

    times.forEach(time => {
        const row = document.createElement('tr');
        const timeCell = document.createElement('td');
        timeCell.textContent = time;
        row.appendChild(timeCell);

        for (let i = 0; i < 7; i++) {
            const cell = document.createElement('td');
            cell.dataset.day = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][i];
            cell.dataset.time = time;
            row.appendChild(cell);
        }

        scheduleBody.appendChild(row);
    });

    // Add sample events
    addEvent('Monday', '09:00', 'Meeting');
    addEvent('Tuesday', '10:00', 'Workout');
    addEvent('Wednesday', '14:00', 'Lunch with friends');
    addEvent('Friday', '18:00', 'Movie night');

    function addEvent(day, time, eventText) {
        const cells = document.querySelectorAll('td[data-day="' + day + '"][data-time="' + time + '"]');
        if (cells.length > 0) {
            cells[0].textContent = eventText;
            cells[0].classList.add('event');
        }
    }

    // Add event functionality
    eventForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const day = daySelect.value;
        const time = timeInput.value;
        const eventText = eventInput.value;

        addEvent(day, time, eventText);

        // Clear form
        eventInput.value = '';
        timeInput.value = '';
    });
});