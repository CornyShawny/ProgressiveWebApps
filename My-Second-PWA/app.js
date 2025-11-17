let clicks = localStorage.getItem('clickCount') ? parseInt(localStorage.getItem('clickCount')) : 0;
const button = document.getElementById('clickMe');
const display = document.getElementById('clickCount');
const resetButton = document.getElementById('reset');

display.textContent = `Button clicks: ${clicks}`;

button.addEventListener('click', () => {
    clicks++;
    display.textContent = `Button clicks: ${clicks}`;
    localStorage.setItem('clickCount', clicks);
});

resetButton.addEventListener('click', () => {
    clicks = 0;
    display.textContent = `Button clicks: ${clicks}`;
    localStorage.removeItem('clickCount');
});