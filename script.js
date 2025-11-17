// Medicine Data
const medicines = [
    {
        id: 1,
        name: "باراسيتامول",
        category: "pain",
        price: 15.50,
        description: "مسكن للآلام وخافض للحرارة",
        sideEffects: "نادراً ما يسبب آثار جانبية. قد يسبب طفح جلدي في حالات نادرة.",
        image: "💊"
    },
    {
        id: 2,
        name: "أيبوبروفين",
        category: "pain",
        price: 22.00,
        description: "مسكن قوي للآلام ومضاد للالتهابات",
        sideEffects: "قد يسبب اضطرابات في المعدة، دوخة، أو صداع.",
        image: "💉"
    },
    {
        id: 3,
        name: "أموكسيسيلين",
        category: "antibiotic",
        price: 35.75,
        description: "مضاد حيوي واسع الطيف",
        sideEffects: "قد يسبب إسهال، غثيان، أو طفح جلدي.",
        image: "💊"
    },
    {
        id: 4,
        name: "أزيثروميسين",
        category: "antibiotic",
        price: 45.00,
        description: "مضاد حيوي لعلاج الالتهابات البكتيرية",
        sideEffects: "قد يسبب اضطرابات في المعدة، إسهال، أو دوخة.",
        image: "💉"
    },
    {
        id: 5,
        name: "فيتامين د",
        category: "vitamin",
        price: 28.50,
        description: "مكمل غذائي لفيتامين د",
        sideEffects: "آمن بشكل عام. قد يسبب غثيان في حالات نادرة.",
        image: "💊"
    },
    {
        id: 6,
        name: "فيتامين سي",
        category: "vitamin",
        price: 18.00,
        description: "مكمل غذائي لتقوية المناعة",
        sideEffects: "آمن. قد يسبب إسهال عند الجرعات العالية.",
        image: "💊"
    },
    {
        id: 7,
        name: "أسبيرين",
        category: "pain",
        price: 12.50,
        description: "مسكن للآلام ومضاد للالتهابات",
        sideEffects: "قد يسبب اضطرابات في المعدة أو نزيف.",
        image: "💉"
    },
    {
        id: 8,
        name: "أتينولول",
        category: "heart",
        price: 38.00,
        description: "لعلاج ارتفاع ضغط الدم",
        sideEffects: "قد يسبب دوخة، تعب، أو برودة في الأطراف.",
        image: "💊"
    },
    {
        id: 9,
        name: "أملوديبين",
        category: "heart",
        price: 42.50,
        description: "لعلاج ارتفاع ضغط الدم وأمراض القلب",
        sideEffects: "قد يسبب دوخة، تورم في الكاحلين، أو صداع.",
        image: "💉"
    },
    {
        id: 10,
        name: "أوميبرازول",
        category: "pain",
        price: 32.00,
        description: "لعلاج حموضة المعدة",
        sideEffects: "قد يسبب صداع، إسهال، أو غثيان.",
        image: "💊"
    },
    {
        id: 11,
        name: "سيفالكسين",
        category: "antibiotic",
        price: 40.00,
        description: "مضاد حيوي لعلاج الالتهابات",
        sideEffects: "قد يسبب إسهال، طفح جلدي، أو اضطرابات في المعدة.",
        image: "💉"
    },
    {
        id: 12,
        name: "فيتامين ب12",
        category: "vitamin",
        price: 25.00,
        description: "مكمل غذائي لفيتامين ب12",
        sideEffects: "آمن بشكل عام.",
        image: "💊"
    },
    {
        id: 13,
        name: "ميتفورمين",
        category: "heart",
        price: 20.00,
        description: "لعلاج مرض السكري",
        sideEffects: "قد يسبب اضطرابات في المعدة، إسهال، أو طعم معدني.",
        image: "💉"
    },
    {
        id: 14,
        name: "لوراتادين",
        category: "pain",
        price: 16.50,
        description: "مضاد للهيستامين لعلاج الحساسية",
        sideEffects: "قد يسبب نعاس خفيف أو جفاف الفم.",
        image: "💊"
    },
    {
        id: 15,
        name: "سيمفاستاتين",
        category: "heart",
        price: 48.00,
        description: "لخفض الكوليسترول",
        sideEffects: "قد يسبب آلام في العضلات، صداع، أو غثيان.",
        image: "💉"
    }
];

// Cart
let cart = [];
let currentCarouselIndex = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeCarousel();
    renderMedicines();
    setupEventListeners();
    startCarouselAutoPlay();
});

// Setup Event Listeners
function setupEventListeners() {
    // Cart
    document.getElementById('cartIcon').addEventListener('click', toggleCart);
    document.getElementById('closeCart').addEventListener('click', toggleCart);
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            filterMedicines(e.target.dataset.category);
        });
    });
    
    // Carousel navigation
    document.getElementById('prevBtn').addEventListener('click', () => {
        currentCarouselIndex = (currentCarouselIndex - 1 + medicines.length) % medicines.length;
        updateCarousel();
    });
    
    document.getElementById('nextBtn').addEventListener('click', () => {
        currentCarouselIndex = (currentCarouselIndex + 1) % medicines.length;
        updateCarousel();
    });
    
    // Send message
    document.getElementById('sendMessageBtn').addEventListener('click', sendMessage);
    
    // Close modal when clicking outside
    document.getElementById('medicineModal').addEventListener('click', (e) => {
        if (e.target.id === 'medicineModal') {
            closeModal();
        }
    });
    
    document.getElementById('closeModal').addEventListener('click', closeModal);
}

// Initialize Carousel
function initializeCarousel() {
    const carousel = document.getElementById('medicineCarousel');
    carousel.innerHTML = '';
    
    // Show first 4 medicines
    medicines.slice(0, 4).forEach(medicine => {
        carousel.appendChild(createCarouselCard(medicine));
    });
}

// Create Carousel Card
function createCarouselCard(medicine) {
    const card = document.createElement('div');
    card.className = 'medicine-card-carousel';
    card.innerHTML = `
        <div style="font-size: 4rem; text-align: center; margin-bottom: 1rem;">${medicine.image}</div>
        <h3>${medicine.name}</h3>
        <p class="description">${medicine.description}</p>
        <div class="price">${medicine.price.toFixed(2)} ريال</div>
        <button class="add-to-cart-btn" onclick="addToCart(${medicine.id})">
            <i class="fas fa-cart-plus"></i> أضف للسلة
        </button>
    `;
    return card;
}

// Update Carousel
function updateCarousel() {
    const carousel = document.getElementById('medicineCarousel');
    carousel.innerHTML = '';
    
    // Show 4 medicines starting from current index
    for (let i = 0; i < 4; i++) {
        const index = (currentCarouselIndex + i) % medicines.length;
        carousel.appendChild(createCarouselCard(medicines[index]));
    }
    
    // Smooth scroll animation
    carousel.style.transform = 'translateX(0)';
    setTimeout(() => {
        carousel.style.transition = 'transform 0.5s ease';
    }, 10);
}

// Auto Play Carousel
function startCarouselAutoPlay() {
    setInterval(() => {
        currentCarouselIndex = (currentCarouselIndex + 1) % medicines.length;
        updateCarousel();
    }, 4000);
}

// Render Medicines
function renderMedicines(filterCategory = 'all') {
    const grid = document.getElementById('medicinesGrid');
    grid.innerHTML = '';
    
    const filtered = filterCategory === 'all' 
        ? medicines 
        : medicines.filter(m => m.category === filterCategory);
    
    filtered.forEach(medicine => {
        grid.appendChild(createMedicineCard(medicine));
    });
}

// Filter Medicines
function filterMedicines(category) {
    renderMedicines(category);
}

// Create Medicine Card
function createMedicineCard(medicine) {
    const card = document.createElement('div');
    card.className = 'medicine-card';
    card.innerHTML = `
        <div style="font-size: 4rem; text-align: center; margin-bottom: 1rem;">${medicine.image}</div>
        <h3>${medicine.name}</h3>
        <p class="category">${getCategoryName(medicine.category)}</p>
        <p class="description">${medicine.description}</p>
        <div class="price">${medicine.price.toFixed(2)} ريال</div>
        <button class="add-to-cart-btn" onclick="addToCart(${medicine.id})">
            <i class="fas fa-cart-plus"></i> أضف للسلة
        </button>
    `;
    
    card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('add-to-cart-btn')) {
            showMedicineDetails(medicine);
        }
    });
    
    return card;
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        'pain': 'مسكنات',
        'antibiotic': 'مضادات حيوية',
        'vitamin': 'فيتامينات',
        'heart': 'قلب وأوعية'
    };
    return names[category] || category;
}

// Add to Cart
function addToCart(medicineId) {
    const medicine = medicines.find(m => m.id === medicineId);
    const existingItem = cart.find(item => item.id === medicineId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...medicine, quantity: 1 });
    }
    
    updateCartUI();
    animateCartIcon();
}

// Remove from Cart
function removeFromCart(medicineId) {
    cart = cart.filter(item => item.id !== medicineId);
    updateCartUI();
}

// Update Quantity
function updateQuantity(medicineId, change) {
    const item = cart.find(item => item.id === medicineId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(medicineId);
            return;
        }
        updateCartUI();
    }
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.style.display = cart.length > 0 ? 'flex' : 'none';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">السلة فارغة</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div style="font-size: 2rem;">${item.image}</div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="price">${item.price.toFixed(2)} ريال</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">إزالة</button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Toggle Cart
function toggleCart() {
    const overlay = document.getElementById('cartOverlay');
    overlay.classList.toggle('active');
}

// Animate Cart Icon
function animateCartIcon() {
    const icon = document.getElementById('cartIcon');
    icon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        icon.style.transform = 'scale(1)';
    }, 300);
}

// Show Medicine Details
function showMedicineDetails(medicine) {
    const modal = document.getElementById('medicineModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div style="font-size: 5rem; text-align: center; margin-bottom: 1rem;">${medicine.image}</div>
        <h2>${medicine.name}</h2>
        <p class="category">${getCategoryName(medicine.category)}</p>
        <div class="price">${medicine.price.toFixed(2)} ريال</div>
        <div class="description">
            <strong>الوصف:</strong> ${medicine.description}
        </div>
        <div class="side-effects">
            <h3>الأعراض الجانبية:</h3>
            <p>${medicine.sideEffects}</p>
        </div>
        <button class="add-to-cart-btn" onclick="addToCart(${medicine.id}); closeModal();" style="margin-top: 1rem;">
            <i class="fas fa-cart-plus"></i> أضف للسلة
        </button>
    `;
    
    modal.classList.add('active');
}

// Close Modal
function closeModal() {
    document.getElementById('medicineModal').classList.remove('active');
}

// Send Message
function sendMessage() {
    const message = document.getElementById('messageInput').value;
    const doctorName = document.getElementById('doctorName').value;
    const patientName = document.getElementById('patientName').value;
    
    if (!message.trim()) {
        alert('يرجى كتابة رسالة');
        return;
    }
    
    // Animate send button
    const btn = document.getElementById('sendMessageBtn');
    btn.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
        
        // Show success message
        const paper = document.getElementById('messagePaper');
        const originalHTML = paper.innerHTML;
        
        paper.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--pharmacy-green); margin-bottom: 1rem;"></i>
                <h2 style="color: var(--pharmacy-green); margin-bottom: 1rem;">تم إرسال الرسالة بنجاح!</h2>
                <p style="color: var(--pharmacy-gray);">سيتم التواصل معك قريباً</p>
            </div>
        `;
        
        setTimeout(() => {
            paper.innerHTML = originalHTML;
            document.getElementById('messageInput').value = '';
            document.getElementById('doctorName').value = '';
            document.getElementById('patientName').value = '';
        }, 3000);
    }, 200);
}

// Make functions globally available
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;

