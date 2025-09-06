// Selección de elementos con los IDs correctos
const products = document.querySelector('#contenedorCards');
const productName = document.querySelector('#nombre');
const productPrice = document.querySelector('#precio');
const productDescription = document.querySelector('#descripcion');
const productImage = document.querySelector('#imagen');
const addProductButton = document.querySelector('#btnGuardar');

// Verificar sesión (si el usuario no está autenticado, redirigirlo a login)
document.addEventListener("DOMContentLoaded", () => {
  const userId = localStorage.getItem('usuarioId');
  if (!userId) {
    window.location.href = "login.html";
  }
  loadProducts();
});

// Cargar productos desde el servidor
async function loadProducts() {
  try {
    const response = await fetch('http://localhost:3000/api/productos'); // <-- Cambia a productos si tu backend está en español
    const productsData = await response.json();
    products.innerHTML = '';
    productsData.forEach(product => {
      const productDiv = document.createElement('div');
      productDiv.classList.add('product');
      productDiv.innerHTML = `
        <img src="${product.imagen}" alt="${product.nombre}">
        <h2>${product.nombre}</h2>
        <p>${product.descripcion}</p>
        <p>Precio: $${product.precio}</p>
        <button onclick="editProduct(${product.id_producto})">Editar</button>
        <button onclick="deleteProduct(${product.id_producto})">Eliminar</button>
      `;
      products.appendChild(productDiv);
    });
  } catch (error) {
    console.error('Error al cargar los productos:', error);
  }
}

// Añadir un nuevo producto
addProductButton.addEventListener('click', async (e) => {
  e.preventDefault();
  try {
    const formData = new FormData();
    formData.append('nombre', productName.value);
    formData.append('descripcion', productDescription.value);
    formData.append('precio', productPrice.value);
    formData.append('imagen', productImage.files[0]);

    const response = await fetch('http://localhost:3000/api/productos', {
      method: 'POST',
      body: formData
    });

    const result = await response.json();
    if (result.success) {
      loadProducts(); // Reload products after adding a new one
    }
  } catch (error) {
    console.error('Error al agregar producto:', error);
  }
});

// Editar un producto
async function editProduct(productId) {
  try {
    const product = await fetch(`http://localhost:3000/api/productos/${productId}`);
    const productData = await product.json();

    productName.value = productData.nombre;
    productDescription.value = productData.descripcion;
    productPrice.value = productData.precio;

    addProductButton.innerHTML = 'Actualizar Producto';
    addProductButton.removeEventListener('click', addProduct);
    addProductButton.addEventListener('click', () => updateProduct(productId));
  } catch (error) {
    console.error('Error al editar producto:', error);
  }
}

// Actualizar un producto
async function updateProduct(productId) {
  try {
    const updatedProduct = {
      nombre: productName.value,
      descripcion: productDescription.value,
      precio: productPrice.value,
      imagen: productImage.files[0]
    };

    const formData = new FormData();
    formData.append('nombre', updatedProduct.nombre);
    formData.append('descripcion', updatedProduct.descripcion);
    formData.append('precio', updatedProduct.precio);
    formData.append('imagen', updatedProduct.imagen);

    const response = await fetch(`http://localhost:3000/api/productos/${productId}`, {
      method: 'PUT',
      body: formData
    });

    const result = await response.json();
    if (result.success) {
      loadProducts(); // Reload products after updating
    }
  } catch (error) {
    console.error('Error al actualizar el producto:', error);
  }
}

// Eliminar un producto
async function deleteProduct(productId) {
  try {
    const response = await fetch(`http://localhost:3000/api/productos/${productId}`, {
      method: 'DELETE'
    });
    
    const result = await response.json();
    if (result.success) {
      loadProducts(); // Reload products after deletion
    }
  } catch (error) {
    console.error('Error al eliminar producto:', error);
  }
}

// Función para mostrar mensajes
function showMessage(message, isSuccess) {
  const messageDiv = document.querySelector('#message');
  messageDiv.textContent = message;
  messageDiv.style.display = 'block';
  
  if (isSuccess) {
    messageDiv.style.backgroundColor = '#4dd44a';
    messageDiv.style.color = "#155724";
  } else {
    messageDiv.style.backgroundColor = '#ffb7da';
    messageDiv.style.color = "#721c24";
  }
}
