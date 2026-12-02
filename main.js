const popup = document.createElement('div');
popup.innerHTML = `
    <button class="vlg-close-button">&times;</button>
    <h2 class="vlg-title">Suscríbete a la newsletter</h2>
    <p class="vlg-description">Lorem ipsum no se que</p>
    <input type="email" class="vlg-email" placeholder="ejemplo@correo.com">
    <a href="https://www.vueling.com/es/servicios-vueling/mas-servicios-vueling/newsletter-vuela" class="vlg-link">Más</a>
`;
popup.id = 'vlg-popup';
const style = document.createElement('style');
style.textContent =`
    #vlg-popup {
        position: fixed;
        right: 24px;
        bottom: 24px;
        padding: 20px;
        background-color: #ffffff;
        border-radius: 16px;
        z-index: 9999;
    }
    
`;
document.head.appendChild(style);
document.body.appendChild(popup);



