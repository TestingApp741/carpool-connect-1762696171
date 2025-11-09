document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');
    const ridePostForm = document.getElementById('ridePostForm');
    const messageForm = document.getElementById('messageForm');
    const rideList = document.getElementById('rideList');

    const apiUrl = '/api/rides';

    const showError = (message) => {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        document.body.appendChild(errorDiv);
        setTimeout(() => errorDiv.remove(), 3000);
    };

    const fetchRides = async () => {
        try {
            const response = await fetch(apiUrl);
            if (!response.ok) throw new Error('Failed to fetch rides');
            const rides = await response.json();
            renderRides(rides);
        } catch (error) {
            showError(error.message);
        }
    };

    const renderRides = (rides) => {
        rideList.innerHTML = '';
        rides.forEach(ride => {
            const rideItem = document.createElement('div');
            rideItem.className = 'ride-item';
            rideItem.innerHTML = `
                <h3>${ride.title}</h3>
                <p>${ride.description}</p>
                <p><strong>Driver:</strong> ${ride.driver}</p>
                <p><strong>Seats Available:</strong> ${ride.seats}</p>
                <button class="join-ride" data-id="${ride.id}">Join Ride</button>
            `;
            rideList.appendChild(rideItem);
        });
    };

    const handleFormSubmit = async (event, form) => {
        event.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error('Submission failed');
            form.reset();
            fetchRides();
        } catch (error) {
            showError(error.message);
        }
    };

    registrationForm.addEventListener('submit', (event) => handleFormSubmit(event, registrationForm));
    ridePostForm.addEventListener('submit', (event) => handleFormSubmit(event, ridePostForm));
    messageForm.addEventListener('submit', (event) => handleFormSubmit(event, messageForm));

    rideList.addEventListener('click', (event) => {
        if (event.target.classList.contains('join-ride')) {
            const rideId = event.target.dataset.id;
            // Logic to join the ride
            alert(`Joined ride with ID: ${rideId}`);
        }
    });

    fetchRides();
});

// CSS for styling
const style = document.createElement('style');
style.textContent = `
    body {
        font-family: 'Arial', sans-serif;
        background-color: #f9f9f9;
        color: #333;
        margin: 0;
        padding: 20px;
    }
    h3 {
        margin: 0;
        font-size: 1.5em;
    }
    .ride-item {
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 15px;
        margin: 10px 0;
        transition: transform 0.2s;
    }
    .ride-item:hover {
        transform: scale(1.02);
    }
    button {
        background-color: #007bff;
        color: white;
        border: none;
        border-radius: 5px;
        padding: 10px 15px;
        cursor: pointer;
        transition: background-color 0.3s;
    }
    button:hover {
        background-color: #0056b3;
    }
    .error-message {
        background-color: #f44336;
        color: white;
        padding: 10px;
        border-radius: 5px;
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
    }
`;
document.head.appendChild(style);