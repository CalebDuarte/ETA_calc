function calculateSpeed() {
    let distanceInput = document.getElementById("travelDistance").value;
    let speedInput = document.getElementById("milesHour").value;
    let result = document.getElementById("result");
    let distance = distanceInput;
    let speed = speedInput;
    if (distance <= 0 || speed <= 0) {
        result.innerHTML = `<p>Please enter valid numbers greater than 0.</p>`;
        return;
    }
    let travelHours = distance / speed;
    let travelMinutes = travelHours * 60;
    let now = new Date();
    let travelMilliseconds = travelMinutes * 60 * 1000;
    let etaMilliseconds = now.getTime() + travelMilliseconds;
    let eta = new Date(etaMilliseconds);
    let newMinutes = Math.round(travelMinutes);
    let newTime = eta.toLocaleTimeString();

    let html = `
        <p><strong>Travel Time:</strong> ${newMinutes} minutes</p>
        <p><strong>Estimated Arrival:</strong> ${newTime}</p>
    `;

    result.innerHTML = html;
}
