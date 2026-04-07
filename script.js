// Product Data
const products = [
    {
        id: 1,
        name: 'Aura Watch Series X',
        price: '299',
        image: 'images/smartwatch.png',
        desc: 'ساعة ذكية بشاشة هولوغرافية'
    },
    {
        id: 2,
        name: 'Aura Sound Pro',
        price: '199',
        image: 'images/headphones.png',
        desc: 'سماعات إلغاء ضوضاء لا سلكية'
    },
    {
        id: 3,
        name: 'Aura Vision VR',
        price: '499',
        image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        desc: 'نظارة واقع افتراضي متقدمة'
    },
    {
        id: 4,
        name: 'Aura Mech Keyboard',
        price: '149',
        image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80',
        desc: 'لوحة مفاتيح ميكانيكية بإضاءة RGB'
    }
];

let cart = [];

// DOM Elements
const productContainer = document.getElementById('product-container');
const cartToggle = document.getElementById('cart-toggle');
const closeCart = document.getElementById('close-cart');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalPriceEl = document.getElementById('total-price');

// Render Products
function renderProducts() {
    productContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <div class="product-img-container">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p style="color: var(--text-secondary); margin-bottom: 0.5rem; font-size: 0.9rem;">${product.desc}</p>
                <div class="product-price">$ ${product.price}</div>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    <ion-icon name="cart-outline"></ion-icon> أضف للحقيبة
                </button>
            </div>
        `;
        productContainer.appendChild(productCard);
    });
}

// Cart Logic
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    
    // Add satisfying feedback for the user
    document.body.classList.add('cart-active');
}

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;
    
    // Update Items Container
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">الحقيبة فارغة، أضف بعض المنتجات!</p>';
        totalPriceEl.innerText = '0 $';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += parseInt(item.price) * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <h4>${item.name}</h4>
                <div class="item-price">$ ${item.price} x ${item.quantity}</div>
            </div>
            <ion-icon name="trash-outline" class="remove-item" onclick="removeFromCart(${item.id})"></ion-icon>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    totalPriceEl.innerText = total.toLocaleString() + ' $';
}

// Event Listeners for Cart Drawer
cartToggle.addEventListener('click', () => {
    document.body.classList.add('cart-active');
});

closeCart.addEventListener('click', () => {
    document.body.classList.remove('cart-active');
});

cartOverlay.addEventListener('click', () => {
    document.body.classList.remove('cart-active');
});

// Initialize
renderProducts();
