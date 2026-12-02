const popup = document.createElement('div');
popup.textContent = 'Hola';
popup.id = 'vlg-popup';
const style = document.createElement('style');
style.textContent =`
    #vlg-popup {
        position: fixed;
        right: 24px;
        bottom: 24px;
        padding: 20px;
        background-color: #FFCC00;
        border-radius: 16px;
        z-index: 9999;
    }
`;
document.body.appendChild(popup);
document.head.appendChild(style);


