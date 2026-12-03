(() => {
    
    
    if (document.getElementById('vlg-popup') || window.vlgPopupScheduled) {
            console.log('El pop-up ya existe o ya está programado.');
            return;
        }
        window.vlgPopupScheduled = true;

    const popup = document.createElement('div');
    popup.innerHTML = `
        <button class="vlg-close-button">&times;</button>
        <h2 class="vlg-title">Vuela más, paga menos</h2>
        <p class="vlg-description">Suscríbete a nuestra newsletter y recibe antes que nadie ofertas exclusivas, descuentos y novedades sobre nuestros destinos.</p>
        <input type="email" class="vlg-email" placeholder="ejemplo@correo.com">
        <p class="vlg-error"></p>
        <a href="https://www.vueling.com/es/servicios-vueling/mas-servicios-vueling/newsletter-vuela" class="vlg-link">Suscribirme</a>
    `;
    popup.id = 'vlg-popup';

    const closeButton = popup.querySelector('.vlg-close-button');
    const emailInput = popup.querySelector('.vlg-email');
    const errorMessage = popup.querySelector('.vlg-error');
    const subscribe = popup.querySelector('.vlg-link');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    subscribe.addEventListener('click', (event) => {
        const email = emailInput.value.trim();
        if (!emailRegex.test(email)) {
            event.preventDefault();
            errorMessage.textContent = 'Introduce un email válido (ej.: nombre@correo.com)';
        } else {
            errorMessage.textContent = '';
        }
    });

    emailInput.addEventListener('input', () => {
            errorMessage.textContent = '';
        });

    closeButton.addEventListener('click', () => {
            popup.classList.remove('vlg-visible');
            setTimeout(() => {
                popup.remove();
                style.remove();
                window.vlgPopupScheduled = false;
            }, 500);
        });

    const style = document.createElement('style');
    style.textContent =`
        #vlg-popup,
        #vlg-popup * {
            box-sizing: border-box;
        }
        
        #vlg-popup {
            position: fixed;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 24px;
            width: 380px;
            right: 24px;
            bottom: 24px;
            padding: 20px;
            font-family: VuelingPilcrow, Arial, sans-serif;
            background-color: #ffffff;
            border-radius: 16px;
            box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);
            z-index: 9999;
            transform: translateX(calc(100% + 24px));
            opacity: 0;
            transition: transform 0.5s ease-out, opacity 0.5s ease-out;
        }

        #vlg-popup.vlg-visible {
            transform: translateX(0);
            opacity: 1;
        }

        #vlg-popup input,
        #vlg-popup button {
            font-family: inherit;
        }
        
        .vlg-close-button {
            position: absolute;
            top: 10px;
            right: 20px;
            font-size: 1.2rem;
            color: #333333;
            border: none;
            background-color: transparent;
            cursor: pointer;
        }

        .vlg-title {
            color: #333333;
            font-weight: 500;
            font-size: 1.5rem;
            text-transform: uppercase;
            margin: 0;
        }

        .vlg-description {
            color: rgb(51, 51, 51);
            font-family: SourceSansPro, Arial, sans-serif;
            font-size: 18px;
        }

        .vlg-email {
            padding: 20px;
            border-radius: 16px;
            border: 1px solid #898989;
            width: 100%;
        }

        .vlg-error {
            color: #C8102E;
            font-size: 0.85rem;
            margin: -16px 0 0;
            min-height: 1em;
        }

        .vlg-link {
            display: block;
            text-align: center;
            background-color: rgb(255, 240, 0);
            color: #333333;
            font-weight: 500;
            text-decoration: none;
            text-transform: uppercase;
            padding: 20px;
            border-radius: 22px;  
            width: 100%;
        }
        
        .vlg-link:hover {
            background-color: rgb(250, 243, 146);
        }
    `;
    document.head.appendChild(style);

    setTimeout(() => {
            document.body.appendChild(popup);
            popup.offsetWidth;

            popup.classList.add('vlg-visible');
        }, 3000);

})();


