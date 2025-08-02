const vehicles = [
    {
        id: 1,
        make: 'Dodge',
        model: 'RAM',
        year: 2018,
        price: 12000,
        downPayment: 3000,
        mileage: 180000,
        type: 'trucks',
        featured: true,
        images: [
            'images/Dodge ram (1).jpg',
						'images/Dodge ram (4).jpg',
						'images/Dodge ram (3).jpg',
						'images/Dodge ram (2).jpg',
						'images/Dodge ram (5).jpg'
        ],
        description: 'Powerful Dodge RAM 2500 pickup truck with premium features and exceptional towing capacity. Runs with no issues',
        specs: {
            engine: '',
            drivetrain: '',
            seating: '',
            bedLength: '',
            towingCapacity: '',
            fuelEconomy: ''
        }
    },
    {
        id: 2,
        make: 'Honda',
        model: 'Accord',
        year: 2006,
        price: 6000,
        downPayment: 1500,
        mileage: 130000,
        type: 'cars',
        featured: false,
        images: [
            'images/Honda (5).jpg',
						'images/Honda (6).jpg',
						'images/Honda (7).jpg',
						'images/Honda (8).jpg',
						'images/Honda (9).jpg',
						'images/Honda (4).jpg',
						'images/Honda (3).jpg',
						'images/Honda (2).jpg',
						'images/Honda (1).jpg'
        ],
        description: 'Reliable Honda Accord with excellent fuel economy and comfortable interior. No isssues, clean title and financing available',
        specs: {
            engine: '3.0L V6',
            drivetrain: 'FWD',
            seating: '5 passengers',
            fuelTank: '17.1 gal',
            fuelEconomy: '21/30 mpg',
            safety: '5-Star NHTSA'
        }
    },
    {
        id: 3,
        make: 'Dodge',
        model: 'Challenger SRT HELLCAT',
        year: 2018,
        price: 10000,
        downPayment: 2500,
        mileage: 54000,
        fuel: 'Gasoline',
        transmission: 'Automatic',
        type: 'cars',
        featured: true,
        images: [
            'images/Dodge Challenger (2).jpg',
						'images/Dodge Challenger (1).jpg',
						'images/Dodge Challenger (3).jpg',
						'images/Dodge Challenger (4).jpg',
						'images/Dodge Challenger (5).jpg',
						'images/Dodge Challenger (6).jpg',
						'images/Dodge Challenger (7).jpg'
        ],
        description: 'High-performance Dodge Challenger SRT HELLCAT with incredible power and classic muscle car styling. No mechanical issues, fully loaded, backup camera and financing available',
        specs: {
            engine: '6.2L Supercharged HEMI V8',
            drivetrain: 'RWD',
            seating: '5 passengers',
            horsepower: '717 HP',
            acceleration: '0-60 in 3.6s',
            topSpeed: '203 mph'
        }
    },
    {
        id: 4,
        make: 'Audi',
        model: 'Q5',
        year: 2014,
        price: 8000,
        downPayment: 2000,
        mileage: 82700,
        fuel: 'Gasoline',
        transmission: 'Automatic',
        type: 'suvs',
        featured: false,
        images: [
            'images/Audi (9).jpg',
            'images/Audi (8).jpg',
						'images/Audi (7).jpg',
						'images/Audi (6).jpg',
						'images/Audi (5).jpg',
						'images/Audi (4).jpg',
						'images/Audi (3).jpg',
						'images/Audi (2).jpg',
						'images/Audi (1).jpg',
						'images/Audi (11).jpg',
						'images/Audi (12).jpg',
						'images/Audi (13).jpg'
        ],
        description: 'Luxury Audi Q5 SUV with premium interior, advanced technology, and Quattro all-wheel drive.',
        specs: {
            engine: '3.0L Turbodiesel V6',
            drivetrain: '4WD/AWD (Quattro)',
            seating: '5 passengers',
            cargoSpace: '25.1 cu ft',
            fuelEconomy: '23/29 mpg',
            infotainment: 'MMI Navigation Plus'
        }
    }
];

// Shopping Cart
let cart = [];

// DOM Elements
const vehiclesGrid = document.getElementById('vehicles-grid');
const cartSidebar = document.getElementById('shopping-cart');
const cartToggle = document.getElementById('cart-toggle');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const modal = document.getElementById('vehicle-modal');
const modalBody = document.getElementById('modal-body');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    displayVehicles(vehicles);
    updateCartUI();
    initializeEventListeners();
    initializeAnimations();
});

// Display vehicles
function displayVehicles(vehiclesToShow) {
    vehiclesGrid.innerHTML = '';
    
    vehiclesToShow.forEach(vehicle => {
        const vehicleCard = createVehicleCard(vehicle);
        vehiclesGrid.appendChild(vehicleCard);
    });
}

// Create vehicle card
function createVehicleCard(vehicle) {
    const card = document.createElement('div');
    card.className = 'vehicle-card fade-in';
    card.dataset.type = vehicle.type;
    
    card.innerHTML = `
        ${vehicle.featured ? '<div class="featured-badge">Featured</div>' : ''}
        <img src="${vehicle.images[0]}" alt="${vehicle.year} ${vehicle.make} ${vehicle.model}" 
             class="vehicle-image" onclick="showVehicleModal(${vehicle.id})">
        <div class="vehicle-info">
            <div class="vehicle-header">
                <div>
                    <h3 class="vehicle-title">${vehicle.year} ${vehicle.make} ${vehicle.model}</h3>
                </div>
                <div class="vehicle-price">$${vehicle.price.toLocaleString()}</div>
            </div>
            <div class="vehicle-details">
                <div class="detail-item">
                    <i class="fas fa-tachometer-alt"></i>
                    <span>${vehicle.mileage.toLocaleString()} miles</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-gas-pump"></i>
                    <span>${vehicle.fuel}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-cogs"></i>
                    <span>${vehicle.transmission}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-dollar-sign"></i>
                    <span>Down: $${vehicle.downPayment.toLocaleString()}</span>
                </div>
            </div>
            <div class="vehicle-actions">
                <button class="btn btn-primary" onclick="addToCart(${vehicle.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="btn btn-secondary" onclick="showVehicleModal(${vehicle.id})">
                    <i class="fas fa-eye"></i> View Details
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Show vehicle modal
function showVehicleModal(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (!vehicle) return;
    
    modalBody.innerHTML = `
        <div class="modal-images">
            <img src="${vehicle.images[0]}" alt="${vehicle.year} ${vehicle.make} ${vehicle.model}" 
                 class="main-image" id="main-image">
            <div class="thumbnail-images">
                ${vehicle.images.map((img, index) => `
                    <img src="${img}" alt="Image ${index + 1}" class="thumbnail ${index === 0 ? 'active' : ''}" 
                         onclick="changeMainImage('${img}', this)">
                `).join('')}
            </div>
        </div>
        <div class="modal-info">
            <div class="modal-details">
                <h2>${vehicle.year} ${vehicle.make} ${vehicle.model}</h2>
                <p>${vehicle.description}</p>
                
                <div class="modal-specs">
                    ${Object.entries(vehicle.specs).map(([key, value]) => `
                        <div class="spec-item">
                            <i class="fas fa-check-circle"></i>
                            <span><strong>${formatSpecKey(key)}:</strong> ${value}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="vehicle-details">
                    <div class="detail-item">
                        <i class="fas fa-tachometer-alt"></i>
                        <span>${vehicle.mileage.toLocaleString()} miles</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-gas-pump"></i>
                        <span>${vehicle.fuel}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-cogs"></i>
                        <span>${vehicle.transmission}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-calendar-alt"></i>
                        <span>${vehicle.year}</span>
                    </div>
                </div>
            </div>
            
            <div class="modal-price">
                <h3>$${vehicle.price.toLocaleString()}</h3>
                <div class="down-payment">
                    <strong>Down Payment: $${vehicle.downPayment.toLocaleString()}</strong>
                </div>
                <button class="btn btn-primary" onclick="addToCart(${vehicle.id})" style="width: 100%; margin-bottom: 1rem;">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="btn btn-secondary" onclick="proceedToPayment([${vehicle.id}])" style="width: 100%;">
                    <i class="fas fa-credit-card"></i> Buy Now
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Change main image in modal
function changeMainImage(newSrc, thumbnail) {
    document.getElementById('main-image').src = newSrc;
    document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
    thumbnail.classList.add('active');
}

// Format specification keys
function formatSpecKey(key) {
    return key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
}

// Add to cart
function addToCart(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    const existingItem = cart.find(item => item.id === vehicleId);
    
    if (existingItem) {
        showNotification('Vehicle already in cart!', 'warning');
        return;
    }
    
    cart.push({
        id: vehicle.id,
        make: vehicle.make,
        model: vehicle.model,
        year: vehicle.year,
        price: vehicle.price,
        image: vehicle.images[0]
    });
    
    updateCartUI();
    showNotification('Vehicle added to cart!', 'success');
}

// Remove from cart
function removeFromCart(vehicleId) {
    cart = cart.filter(item => item.id !== vehicleId);
    updateCartUI();
    showNotification('Vehicle removed from cart!', 'info');
}

// Update cart UI
function updateCartUI() {
    cartCount.textContent = cart.length;
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #64748b; padding: 2rem;">Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    let total = 0;
    cart.forEach(item => {
        total += item.price;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.year} ${item.make} ${item.model}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.year} ${item.make} ${item.model}</div>
                <div class="cart-item-price">$${item.price.toLocaleString()}</div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = total.toLocaleString();
}

// Proceed to payment
function proceedToPayment(vehicleIds = null) {
    const itemsToBuy = vehicleIds || cart.map(item => item.id);
    
    if (itemsToBuy.length === 0) {
        showNotification('Please add vehicles to cart first!', 'warning');
        return;
    }
    
    // Create payment page content
    const paymentPage = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Payment - AutoMarket</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f8fafc; }
                .container { max-width: 800px; margin: 2rem auto; padding: 2rem; background: white; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); }
                h1 { color: #1a202c; margin-bottom: 2rem; text-align: center; }
                .seller-info { background: #4f46e5; color: white; padding: 2rem; border-radius: 12px; margin-bottom: 2rem; }
                .contact-item { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; font-size: 1.1rem; }
                .contact-item i { font-size: 1.2rem; }
                .selected-vehicles { margin-bottom: 2rem; }
                .vehicle-item { display: flex; justify-content: space-between; padding: 1rem; background: #f8fafc; border-radius: 8px; margin-bottom: 1rem; }
                .total { font-size: 1.5rem; font-weight: bold; text-align: center; color: #4f46e5; margin-bottom: 2rem; }
                .back-btn { background: #64748b; color: white; padding: 1rem 2rem; border: none; border-radius: 8px; cursor: pointer; font-size: 1rem; }
                .back-btn:hover { background: #475569; }
            </style>
            <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
        </head>
        <body>
            <div class="container">
                <h1>Complete Your Purchase</h1>
                
                <div class="seller-info">
                    <h2 style="margin-bottom: 1rem;">Seller Information</h2>
                    <div class="contact-item">
                        <i class="fas fa-user"></i>
                        <span>James - Sales Manager</span>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <span>2514445168</span>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <span>weezwayn@gmail.com</span>
                    </div>
                </div>
                
                <div class="selected-vehicles">
                    <h3 style="margin-bottom: 1rem; color: #1a202c;">Selected Vehicles:</h3>
                    ${itemsToBuy.map(id => {
                        const vehicle = vehicles.find(v => v.id === id);
                        return `
                            <div class="vehicle-item">
                                <span>${vehicle.year} ${vehicle.make} ${vehicle.model}</span>
                                <span>$${vehicle.price.toLocaleString()}</span>
                            </div>
                        `;
                    }).join('')}
                </div>
                
                <div class="total">
                    Total: $${itemsToBuy.reduce((sum, id) => sum + vehicles.find(v => v.id === id).price, 0).toLocaleString()}
                </div>
                
                <p style="text-align: center; color: #64748b; margin-bottom: 2rem;">
                    Please contact James using the information above to complete your purchase and arrange payment details.
                </p>
                
                <div style="text-align: center;">
                    <button class="back-btn" onclick="window.history.back()">
                        <i class="fas fa-arrow-left"></i> Back to Vehicles
                    </button>
                </div>
            </div>
        </body>
        </html>
    `;
    
    // Open payment page in new window
    const paymentWindow = window.open('', '_blank');
    paymentWindow.document.write(paymentPage);
    paymentWindow.document.close();
}

// Filter vehicles
function filterVehicles(type) {
    const filteredVehicles = type === 'all' ? vehicles : vehicles.filter(v => v.type === type);
    displayVehicles(filteredVehicles);
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-filter="${type}"]`).classList.add('active');
    
    // Trigger animation
    setTimeout(() => {
        document.querySelectorAll('.vehicle-card').forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 100);
        });
    }, 50);
}

// Initialize event listeners
function initializeEventListeners() {
    // Navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Cart toggle
    cartToggle.addEventListener('click', () => {
        cartSidebar.classList.toggle('open');
    });
    
    // Close cart
    document.getElementById('close-cart').addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });
    
    // Checkout button
    document.getElementById('checkout-btn').addEventListener('click', () => {
        proceedToPayment();
    });
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filterVehicles(btn.dataset.filter);
        });
    });
    
    // Modal close
    document.querySelector('.modal .close').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize animations
function initializeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Search functionality (optional enhancement)
function searchVehicles(query) {
    const filteredVehicles = vehicles.filter(vehicle =>
        vehicle.make.toLowerCase().includes(query.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(query.toLowerCase()) ||
        vehicle.year.toString().includes(query)
    );
    displayVehicles(filteredVehicles);
}

// Initialize page
window.addEventListener('load', () => {
    // Trigger initial animations
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 200);
        });
    }, 500);
});