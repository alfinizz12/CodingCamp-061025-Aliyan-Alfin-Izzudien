// Ganti warna baju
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


// Name input
const nameInput = document.getElementById('nameInput');
const setNameBtn = document.getElementById('setNameBtn');
const greeting = document.getElementById('greeting');

if (setNameBtn) {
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
}

// Form Validation
const form = document.getElementById('messageForm');
const output = document.getElementById('output');
const nameField = document.getElementById('name');

if (nameField) {
    nameField.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
    });
}

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        let isValid = true;

        const name = document.getElementById('name');
        const dob = document.getElementById('dob');
        const phone = document.getElementById('phone');
        const gender = document.querySelector('input[name="gender"]:checked');
        const messageInput = document.getElementById('messageInput');

        function showError(input, message) {
            const error = document.createElement('p');
            error.className = 'error-message text-red-500 text-sm mt-1';
            error.textContent = message;
            input.closest('div').appendChild(error);
            isValid = false;
        }

        if (name.value.trim() === "") {
            showError(name, "Nama tidak boleh kosong.");
        } else if (name.value.length < 3) {
            showError(name, "Nama minimal 3 karakter.");
        } else if (!/^[A-Za-z\s]+$/.test(name.value)) {
            showError(name, "Nama hanya boleh berisi huruf dan spasi.");
        }

        if (dob.value === "") {
            showError(dob, "Tanggal lahir wajib diisi.");
        } else {
            const birthDate = new Date(dob.value);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            if (age < 10) {
                showError(dob, "Umur minimal harus 10 tahun.");
            }
        }

        if (phone.value.trim() === "") {
            showError(phone, "Nomor handphone wajib diisi.");
        } else if (!/^\d+$/.test(phone.value)) {
            showError(phone, "Nomor handphone hanya boleh berisi angka.");
        } else if (phone.value.length < 10 || phone.value.length > 13) {
            showError(phone, "Nomor handphone harus 10–13 digit.");
        }

        const genderContainer = document.querySelector('input[name="gender"]').closest('div');
        if (!gender) {
            const error = document.createElement('p');
            error.className = 'error-message text-red-500 text-sm mt-1';
            error.textContent = 'Pilih jenis kelamin.';
            genderContainer.appendChild(error);
            isValid = false;
        }

        if (messageInput.value.trim() === "") {
            showError(messageInput, "Pesan tidak boleh kosong.");
        } else if (messageInput.value.length < 10) {
            showError(messageInput, "Pesan minimal 10 karakter.");
        }

        if (isValid) {
            const currentTime = new Date().toLocaleString();
            output.innerHTML = `
                <h3 class="font-semibold mb-3">Data Anda:</h3>
                <p><strong>Waktu:</strong> ${currentTime}</p>
                <p><strong>Nama:</strong> ${name.value}</p>
                <p><strong>Tanggal Lahir:</strong> ${dob.value}</p>
                <p><strong>Nomor HP:</strong> ${phone.value}</p>
                <p><strong>Jenis Kelamin:</strong> ${gender.value}</p>
                <p><strong>Pesan:</strong> ${messageInput.value}</p>
            `;
            form.reset();
        }
    });
}


