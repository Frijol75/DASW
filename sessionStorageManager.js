// sessionStorageManager.js

const CART_KEY = 'shopping_cart';

/**
 * Carga el carrito desde sessionStorage.
 * @returns {Array<Object>} El arreglo de productos en el carrito.
 */
function loadCart() {
    const cartString = sessionStorage.getItem(CART_KEY);
    try {
        return cartString ? JSON.parse(cartString) : [];
    } catch (e) {
        console.error("Error al parsear el carrito desde sessionStorage", e);
        return [];
    }
}

/**
 * Guarda el carrito en sessionStorage.
 * @param {Array<Object>} cart El arreglo de productos a guardar.
 */
function saveCart(cart) {
    sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge(cart.length); // Actualizar el contador en el Navbar
}

/**
 * Agrega un producto al carrito o incrementa su cantidad.
 * @param {Object} product El objeto producto a agregar.
 */
function addToCart(product) {
    const cart = loadCart();
    const productId = parseInt(product.id); 
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, id: productId, quantity: 1 }); 
    }
    
    saveCart(cart);
}

/**
 * Actualiza la cantidad de un producto específico.
 * @param {number} productId El ID del producto.
 * @param {number} newQuantity La nueva cantidad.
 */
function updateItemQuantity(productId, newQuantity) {
    let cart = loadCart();
    const index = cart.findIndex(item => item.id === productId);

    if (index !== -1) {
        if (newQuantity > 0) {
            cart[index].quantity = newQuantity;
        } else {
            // Eliminar si la cantidad es 0 o menos
            cart.splice(index, 1);
        }
    }
    
    saveCart(cart);
}

/**
 * Elimina un producto del carrito.
 * @param {number} productId El ID del producto a eliminar.
 */
function removeItemFromCart(productId) {
    let cart = loadCart();
    cart = cart.filter(item => item.id !== productId); 
    saveCart(cart);
}

/**
 * Calcula y devuelve el total de la compra.
 * @returns {number} El total de la compra.
 */
function calculateTotal() {
    const cart = loadCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Actualiza el contador de items en el ícono del carrito (badge).
 * @param {number} count El número de items distintos en el carrito.
 */
function updateCartBadge(count) {
    const badgeElement = document.querySelector('.navbar-nav .nav-item .badge'); 
    if (badgeElement) {
        badgeElement.textContent = count;
    }
}

// Inicializa el badge al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge(loadCart().length);
});