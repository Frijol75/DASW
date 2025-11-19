// cart.js

const itemsContainer = document.getElementById('cartItemsContainer');
const summaryContainer = document.getElementById('cartSummaryContainer');

/**
 * 1. Renderiza los productos del carrito en el DOM.
 */
function renderCart() {
    const cart = loadCart(); 
    itemsContainer.innerHTML = ''; 
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p class="text-center alert alert-info">Tu carrito está vacío. <a href="home.html">Ver productos</a></p>';
        summaryContainer.innerHTML = '';
        return;
    }
    
    const listGroup = document.createElement('div');
    listGroup.className = 'list-group';
    
    itemsContainer.innerHTML = '<h4>Productos en tu carrito:</h4>';
    
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'media mb-3'; 
        
        const itemSubtotal = (item.price * item.quantity).toFixed(2);
        
        itemElement.innerHTML = `
            <img class="align-self-start mr-3 rounded" src="${item.img}" alt="${item.name}" style="width: 100px; height: 100px; object-fit: cover;">
            <div class="media-body">
                <h5 class="mt-0">${item.name}</h5>
                <p class="text-muted mb-1">${item.description.substring(0, 50)}...</p>
                
                <div class="d-flex justify-content-between align-items-center mt-2">
                    <div class="d-flex align-items-center">
                        <input type="number" 
                                class="form-control d-inline-block item-quantity" 
                                data-id="${item.id}" 
                                value="${item.quantity}" 
                                min="1" 
                                style="width: 70px;">
                        <span class="ml-2 text-primary">Precio: $${item.price.toFixed(2)} c/u</span>
                    </div>
                    <div class="text-right">
                        <strong>Subtotal: $${itemSubtotal}</strong>
                        <button class="btn btn-danger btn-sm ml-3 remove-item" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        listGroup.appendChild(itemElement);
    });
    
    itemsContainer.appendChild(listGroup);
    
    renderSummary();
    addEventListeners();
}

/**
 * 2. Renderiza el resumen de la compra y calcula el total.
 */
function renderSummary() {
    const total = calculateTotal();
    summaryContainer.innerHTML = `
        <div class="card shadow-sm">
            <div class="card-header bg-dark text-white">
                <i class="fas fa-file-invoice-dollar"></i> Resumen de Compra
            </div>
            <ul class="list-group list-group-flush">
                <li class="list-group-item d-flex justify-content-between">
                    <span>Subtotal (${loadCart().length} items):</span>
                    <span>$${total.toFixed(2)}</span>
                </li>
                <li class="list-group-item d-flex justify-content-between text-success">
                    <span>Envío:</span>
                    <strong>¡GRATIS!</strong>
                </li>
                <li class="list-group-item d-flex justify-content-between bg-light">
                    <h4>Total a Pagar:</h4>
                    <h4>$${total.toFixed(2)}</h4>
                </li>
            </ul>
            <div class="card-body">
                <button class="btn btn-success btn-lg btn-block">
                    <i class="fas fa-credit-card"></i> Proceder al Pago
                </button>
                <button class="btn btn-outline-secondary btn-block" onclick="window.location.href='home.html'">
                    Seguir Comprando
                </button>
            </div>
        </div>
    `;
}

/**
 * 3. Añadir eventos para editar cantidad y eliminar.
 */
function addEventListeners() {
    // Evento para **Eliminar**
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.currentTarget.dataset.id);
            removeItemFromCart(productId);
            renderCart(); // Volver a dibujar el carrito
        });
    });

    // Evento para **Actualizar Cantidad** (Edición)
    document.querySelectorAll('.item-quantity').forEach(input => {
        input.addEventListener('change', (e) => {
            const productId = parseInt(e.target.dataset.id);
            const newQuantity = parseInt(e.target.value);
            
            if (newQuantity && newQuantity >= 1) {
                updateItemQuantity(productId, newQuantity);
            } else if (newQuantity === 0) {
                removeItemFromCart(productId);
            } else {
                // Si es un valor inválido (ej. negativo o NaN), forzar a 1
                e.target.value = 1; 
                updateItemQuantity(productId, 1);
            }

            renderCart(); // Repintar para mostrar el nuevo subtotal y total
        });
    });
}

// Cargar el carrito al iniciar la página
document.addEventListener('DOMContentLoaded', renderCart);