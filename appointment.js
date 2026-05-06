const form = document.getElementById('bookForm');
const list = document.getElementById('appointmentList');
const countDisplay = document.getElementById('count');
let appointments = [];

form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Create new appointment object
    const newAppt = {
        name: document.getElementById('name').value,
        service: document.getElementById('service').value,
        date: document.getElementById('date').value
    };

    appointments.push(newAppt);
    updateUI();
    form.reset();
});

function updateUI() {
    countDisplay.innerText = appointments.length;

    if (appointments.length > 0) {
        list.classList.remove('empty-state');
        list.innerHTML = appointments.map(appt => `
            <div class="appointment-item">
                <strong>${appt.name}</strong> - ${appt.service} 
                <br><small>${appt.date}</small>
            </div>
        `).join('');
    }
}