// main.js

const mainList = document.getElementById('mainList');
const paginationContainer = document.getElementById('paginationContainer');

// ** CONFIGURACIÓN DE LA API **
// URL base de tu API (¡AJUSTA ESTA URL a tu Back-End cuando lo tengas!)
const API_URL = 'http://localhost:3000/api/products'; 
const PRODUCTS_PER_PAGE = 4; // Productos por página

let currentPage = 1; // Página actual

/**
 * Genera la data simulada para los productos (Mock Data).
 * Aquí se incluyen imágenes y datos para simular 9 productos en 3 páginas.
 */
function generateMockProducts(page) {
    const mockProducts = [
        // Página 1 (Productos 1-4)
        { id: 1, name: 'Tenis Deportivos Premium', price: 100.00, img: 'https://images.ctfassets.net/hnk2vsx53n6l/7CwHyKf11fgjYWpQBSN3HB/9a0ee1f237104fb6cb336c1f8ba669f1/pbwudlg3ejelwypszxox.png?fm=webp', description: 'Tenis ligeros y cómodos para correr, alta amortiguación.' },
        { id: 2, name: 'Auriculares Inalámbricos', price: 110.00, img: 'https://m.media-amazon.com/images/I/81jqUPkIVRL._AC_UF894,1000_QL80_.jpg', description: 'Sonido HD, cancelación de ruido y batería de larga duración.' },
        { id: 3, name: 'Camiseta de Algodón Pima', price: 120.00, img: 'https://m.media-amazon.com/images/I/61EGKtVe25L._AC_SL1500_.jpg', description: 'Suave y transpirable, ideal para uso diario o ejercicio.' },
        { id: 4, name: 'Cámara Instantánea Vintage', price: 130.00, img: 'https://doto.vtexassets.com/arquivos/ids/364474-800-800?v=638877737218000000&width=800&height=800&aspect=true', description: 'Captura momentos con el encanto instantáneo del pasado.' },
        
        // Página 2 (Productos 5-8)
        { id: 5, name: 'Mochila Urbana Antirrobo', price: 140.00, img: 'https://ss327.liverpool.com.mx/xl/1131742831.jpg', description: 'Diseño elegante con compartimentos ocultos y puerto USB.' },
        { id: 6, name: 'Reloj Inteligente Deportivo', price: 150.00, img: 'https://www.costco.com.mx/medias/sys_master/products/h96/h4a/275713253900318.jpg', description: 'Monitoreo de ritmo cardíaco y GPS integrado para ejercicios.' },
        { id: 7, name: 'Libro Clásico de Ciencia Ficción', price: 160.00, img: 'https://i.blogs.es/016242/dune/450_1000.jpg', description: 'Una obra maestra de la literatura moderna.' },
        { id: 8, name: 'Vela Aromática de Lavanda', price: 170.00, img: 'https://lefortune.com.mx/cdn/shop/products/LAVANDAWEB_Mesadetrabajo1.png?v=1662231964', description: 'Relajante aroma de lavanda con cera de soya natural.' },
        
        // Página 3 (Producto 9)
        { id: 9, name: 'Taza de Café de Cerámica', price: 180.00, img: 'https://i.etsystatic.com/31752652/r/il/bfe472/4563098635/il_fullxfull.4563098635_angx.jpg', description: 'Diseño minimalista, perfecta para tu café de la mañana.' },
    ];
    
    // Calcula los índices de inicio y fin para la página actual
    const startIndex = (page - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;
    
    // Devuelve solo los productos correspondientes a la página
    return {
        totalItems: mockProducts.length,
        totalPages: Math.ceil(mockProducts.length / PRODUCTS_PER_PAGE),
        products: mockProducts.slice(startIndex, endIndex)
    };
}


/**
 * 1. Obtener datos de productos del Back-End con paginación
 */
async function fetchProducts(page = 1, limit = PRODUCTS_PER_PAGE) {
    try {
        // En un escenario real, usarías fetch aquí:
        // const url = `${API_URL}?page=${page}&limit=${limit}`;
        // const response = await fetch(url);
        // const data = await response.json(); 
        
        // Usamos la data simulada para la práctica
        const data = generateMockProducts(page);
        
        currentPage = page; 
        renderProducts(data.products);
        renderPagination(data.totalPages);
        
    } catch (error) {
        console.error('Error fetching products:', error);
        mainList.innerHTML = '<p class="text-danger text-center">Error al cargar productos. Verifique la URL de su API.</p>';
        paginationContainer.innerHTML = '';
    }
}

/**
 * 2. Manipular el DOM: Renderizar la lista de productos (en formato Card)
 */
function renderProducts(products) {
    mainList.innerHTML = ''; 
    
    const row = document.createElement('div');
    row.className = 'row';
    
    products.forEach(product => {
        const cardCol = document.createElement('div');
        cardCol.className = 'col-lg-3 col-md-6 mb-4';
        
        cardCol.innerHTML = `
            <div class="card h-100 shadow-sm">
                <img class="card-img-top p-3" src="${product.img}" alt="${product.name}" style="object-fit: contain;">
                <div class="card-body">
                    <h4 class="card-title">${product.name}</h4>
                    <h5 class="text-danger">$${product.price.toFixed(2)}</h5>
                    <p class="card-text text-muted">${product.description}</p>
                </div>
                <div class="card-footer bg-white border-0">
                    <button class="btn btn-primary btn-block add-to-cart" 
                            data-id="${product.id}" 
                            data-name="${product.name}"
                            data-price="${product.price}"
                            data-img="${product.img}"
                            data-description="${product.description}"
                    >
                        Añadir al Carrito
                    </button>
                </div>
            </div>
        `;
        row.appendChild(cardCol);
    });
    
    mainList.appendChild(row);
    
    // 3. Añadir evento a los botones "Añadir al Carrito"
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productData = {
                id: parseInt(button.dataset.id),
                name: button.dataset.name,
                price: parseFloat(button.dataset.price),
                img: button.dataset.img,
                description: button.dataset.description
            };
            
            // Llama a la función del manager (sessionStorageManager.js)
            addToCart(productData);
            
            // Mostrar una alerta simple (reemplazar con un modal o toast de Bootstrap)
            alert(`${productData.name} ha sido añadido al carrito!`);
        });
    });
}

/**
 * 4. Manipular el DOM: Renderizar la paginación
 */
function renderPagination(totalPages) {
    const ul = document.querySelector('#paginationContainer .pagination');
    ul.innerHTML = ''; 

    // Botón "Previous"
    ul.innerHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" data-page="${currentPage - 1}" tabindex="-1">Previous</a>
        </li>
    `;

    // Botones de número de página
    for (let i = 1; i <= totalPages; i++) {
        ul.innerHTML += `
            <li class="page-item ${i === currentPage ? 'active' : ''}">
                <a class="page-link" href="#" data-page="${i}">${i}</a>
            </li>
        `;
    }

    // Botón "Next"
    ul.innerHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" data-page="${currentPage + 1}">Next</a>
        </li>
    `;

    // Añadir evento a los enlaces de paginación
    document.querySelectorAll('#paginationContainer .page-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = parseInt(e.target.dataset.page);
            if (page > 0 && page <= totalPages) {
                fetchProducts(page);
            }
        });
    });
}

// Cargar la primera página al iniciar
document.addEventListener('DOMContentLoaded', () => {
    fetchProducts(currentPage);
});