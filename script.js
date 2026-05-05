document.addEventListener('DOMContentLoaded', () => {
    const planCards = document.querySelectorAll('.plan-card');
    const checkoutSection = document.getElementById('checkoutSection');
    const paymentForm = document.getElementById('paymentForm');

    // 1. Manejo de Selección de Plan
    planCards.forEach(card => {
        card.querySelector('.select-plan').addEventListener('click', () => {
            planCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            document.getElementById('planName').textContent = card.dataset.plan;
            document.getElementById('planPrice').textContent = `$${card.dataset.price}`;
            
            checkoutSection.classList.remove('hidden');
            checkoutSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // 2. Máscaras Automáticas
    const tarjetaInput = document.getElementById('tarjeta');
    const expInput = document.getElementById('expiracion');

    // Formato Tarjeta: 0000 0000 0000 0000
    tarjetaInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, ''); 
        e.target.value = val.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    });

    // Formato Expiración: MM/AA
    expInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length >= 2) {
            e.target.value = val.slice(0, 2) + '/' + val.slice(2, 4);
        } else {
            e.target.value = val;
        }
    });

    // 3. Validación de los 4 Inputs
    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        const rules = [
            { id: 'nombre', reg: /^[a-zA-ZÀ-ÿ\s]{3,}$/ }, // Al menos 3 letras
            { id: 'email', reg: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ }, // Robusto para Gmail
            { id: 'tarjeta', reg: /^(\d{4}\s){3}\d{4}$|^\d{16}$/ }, // 16 dígitos con o sin espacios
            { id: 'expiracion', reg: /^(0[1-9]|1[0-2])\/([0-9]{2})$/ } // Formato MM/AA
        ];

        rules.forEach(rule => {
            const input = document.getElementById(rule.id);
            const group = input.parentElement;
            
            if (!rule.reg.test(input.value.trim())) {
                group.classList.add('error');
                isFormValid = false;
            } else {
                group.classList.remove('error');
            }
        });

        if (isFormValid) {
            // Reemplazar contenido por pantalla de éxito
            document.querySelector('main').innerHTML = document.getElementById('finalSuccess').innerHTML;
            window.scrollTo(0, 0);
        }
    });
});