const form = document.getElementById('runForm');

// Function 1: Convert seconds into MM:SS
function formatPace(totalSeconds) {
    const rounded = Math.round(totalSeconds);
    const minutes = Math.floor(rounded / 60);
    const seconds = rounded % 60;

    return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

// Function 2: Process the running calculation
form.addEventListener('submit', function(event) {

    event.preventDefault();

    // Get user input
    const name = document.getElementById('runner').value.trim() || 'Runner';
    const miles = Number(document.getElementById('distance').value);
    const hours = Number(document.getElementById('hours').value);
    const minutes = Number(document.getElementById('minutes').value);
    const seconds = Number(document.getElementById('seconds').value);

    // Calculate total running time
    const totalSeconds =
        hours * 3600 +
        minutes * 60 +
        seconds;

    // Validate input
    if (
        !Number.isFinite(miles) ||
        miles <= 0 ||
        totalSeconds <= 0 ||
        !Number.isInteger(hours) ||
        !Number.isInteger(minutes) ||
        !Number.isInteger(seconds) ||
        hours < 0 ||
        minutes < 0 || minutes > 59 ||
        seconds < 0 || seconds > 59
    ) {
        alert('Please enter a valid distance and duration.');
        return;
    }

    // Convert miles into kilometers
    const kilometers = miles * 1.60934;

    // Calculate running pace
    const pacePerMile = totalSeconds / miles;
    const pacePerKm = totalSeconds / kilometers;

    // Display results
    document.getElementById('greeting').textContent =
        `Great run, ${name}!`;

    document.getElementById('summary').textContent =
        `You ran ${miles} miles in ${hours}h ${minutes}m ${seconds}s.`;

    document.getElementById('milePace').textContent =
        formatPace(pacePerMile) + ' min/mile';

    document.getElementById('kmPace').textContent =
        formatPace(pacePerKm) + ' min/km';

    document.getElementById('kmDistance').textContent =
        kilometers.toFixed(2) + ' km';

    document.getElementById('totalTime').textContent =
        `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    document.getElementById('results').style.display = 'block';
});
