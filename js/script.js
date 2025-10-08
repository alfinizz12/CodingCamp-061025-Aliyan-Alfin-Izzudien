const shirtDisplay = document.querySelector('.shirt-display');

const shirtColors = {
    black: 'assets/images/black-shirt.png',
    red: 'assets/images/red-shirt.png',
    green: 'assets/images/green-shirt.png',
    yellow: 'assets/images/yellow-shirt.png',
    white: 'assets/images/white-shirt.png'
};

const options = document.querySelectorAll('[class^="option-"]');

options.forEach(option => {
    option.addEventListener('click', () => {
        const color = option.classList[0].split('-')[1];

        shirtDisplay.src = shirtColors[color];
        options.forEach(opt => opt.classList.remove('ring-4', 'ring-white', 'scale-110'));
        option.classList.add('ring-4', 'ring-white', 'scale-110');
    });
});


// fungsi ganti nama pengguna
const nameInput = document.getElementById('nameInput');
const setNameBtn = document.getElementById('setNameBtn');
const greeting = document.getElementById('greeting');

setNameBtn.addEventListener('click', () => {
    const userName = nameInput.value.trim();

    if (userName !== "") {
        greeting.textContent = `Hi, ${userName}, Welcome to website!`;
    } else {
        greeting.textContent = "Hi, Guest, Welcome to website!";
    }
});

nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        setNameBtn.click();
    }
});


const form = document.getElementById('messageForm');
const output = document.getElementById('output');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const dob = document.getElementById('dob').value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value;
    const message = document.getElementById('messageInput').value;
    const currentTime = new Date().toString();

    output.innerHTML = `
      <p><strong>Current time:</strong> ${currentTime}</p>
      <p><strong>Nama:</strong> ${name}</p>
      <p><strong>Tanggal Lahir:</strong> ${dob}</p>
      <p><strong>Jenis Kelamin:</strong> ${gender}</p>
      <p><strong>Pesan:</strong> ${message}</p>
    `;
});



