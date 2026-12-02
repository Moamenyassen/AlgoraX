// How visitors reach AlgoraX: WhatsApp only. Change the number here and every button on the site updates.
// whatsapp: international format, digits only. display: how the number is shown on the page.
// If the number changes, regenerate src/assets/whatsapp-qr.svg (it encodes https://wa.me/<number>).
export const contact = {
    whatsapp: '966563664070',
    display: '+966 56 366 4070',
};

export const whatsappLink = (text) =>
    `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
