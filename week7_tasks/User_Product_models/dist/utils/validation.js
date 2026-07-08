export const emailRegex = /^[^\s@]+@[^\s@]+\.[^s@]+$/;
export const phoneRegex = /^[0-9]{10,15}$/;
export const isValidEmail = (email) => {
    return emailRegex.test(email);
};
export const isValidPhone = (phone) => {
    return phoneRegex.test(phone);
};
export const isValidPrice = (price) => {
    return price > 0 && price <= 999999.99;
};
export const isValidStock = (stock) => {
    return stock > 0 && stock <= 999999;
};
export const isValidId = (id) => {
    const numId = Number(id);
    return !isNaN(numId) && numId > 0;
};
//# sourceMappingURL=validation.js.map