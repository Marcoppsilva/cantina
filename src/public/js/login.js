
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');
const eyeIcon = document.getElementById('eyeIcon');

if (togglePassword && passwordInput) {

    togglePassword.addEventListener('click', () => {

        const isPassword = passwordInput.type === 'password';

        passwordInput.type = isPassword ? 'text' : 'password';

        togglePassword.setAttribute(
            'aria-pressed',
            String(isPassword)
        );

        togglePassword.setAttribute(
            'aria-label',
            isPassword
                ? 'Ocultar palavra-passe'
                : 'Mostrar palavra-passe'
        );

        eyeIcon.innerHTML = isPassword
            ? `<path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
               <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5
               c6.5 0 10 7 10 7a15 15 0 0 1-3 3.8
               M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7
               c1.4 0 2.6-.3 3.7-.8"/>`
            : `<path d="M2 12s3.5-7 10-7 10 7 10 7
               -3.5 7-10 7S2 12 2 12Z"/>
               <circle cx="12" cy="12" r="3"/>`;

    });

}