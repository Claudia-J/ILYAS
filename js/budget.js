// --- Budget Calculation Logic ---
function calculateBudget() {
    const productSelect = document.getElementById('producto');
    const plazoInput = document.getElementById('plazo');
    const extras = document.querySelectorAll('input[type="checkbox"]:checked');
    
    let total = parseFloat(productSelect.value) || 0;
    
    // Apply Discount based on deadline
    const months = parseInt(plazoInput.value);
    if (months > 12) {
        total *= 0.80; // 20% discount
    } else if (months > 6) {
        total *= 0.90; // 10% discount
    }

    // Add Extras
    extras.forEach(extra => {
        total += parseFloat(extra.value);
    });

    document.getElementById('total-budget').textContent = total.toFixed(2) + '€';
}

// --- Form Validation Logic ---
function validateForm(event) {
    event.preventDefault(); // Prevent default submission
    
    let isValid = true;
    
    // 1. Validate Name (Letters only, max 15)
    const nombre = document.getElementById('nombre').value;
    const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{1,15}$/;
    const errorNombre = document.getElementById('error-nombre');
    
    if (!nameRegex.test(nombre)) {
        errorNombre.style.display = 'block';
        isValid = false;
    } else {
        errorNombre.style.display = 'none';
    }

    // 2. Validate Surname (Letters only, max 40)
    const apellidos = document.getElementById('apellidos').value;
    const surnameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{1,40}$/;
    const errorApellidos = document.getElementById('error-apellidos');

    if (!surnameRegex.test(apellidos)) {
        errorApellidos.style.display = 'block';
        isValid = false;
    } else {
        errorApellidos.style.display = 'none';
    }

    // 3. Validate Phone (Numbers only, max 9)
    const telefono = document.getElementById('telefono').value;
    const phoneRegex = /^\d{1,9}$/;
    const errorTelefono = document.getElementById('error-telefono');

    if (!phoneRegex.test(telefono)) {
        errorTelefono.style.display = 'block';
        isValid = false;
    } else {
        errorTelefono.style.display = 'none';
    }

    // 4. Validate Email
    const email = document.getElementById('email').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple standard validation
    const errorEmail = document.getElementById('error-email');

    if (!emailRegex.test(email)) {
        errorEmail.style.display = 'block';
        isValid = false;
    } else {
        errorEmail.style.display = 'none';
    }

    // Final check
    if (isValid) {
        alert('Formulario enviado correctamente.');
        // Here you would typically send the data to a server
        document.getElementById('budgetForm').reset(); 
        calculateBudget(); // Reset budget display
    } else {
        alert('Por favor, corrija los errores en el formulario.');
    }
}