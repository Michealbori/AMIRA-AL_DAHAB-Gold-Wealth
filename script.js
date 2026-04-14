window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    window.scrollY > 50 ? nav.classList.add('nav-scrolled') : nav.classList.remove('nav-scrolled');
});

// Clone ticker items
const ticker = document.getElementById('ticker-slider');
ticker.innerHTML += ticker.innerHTML;

function toggleMenu() {
    // We can add a mobile menu drawer logic here later
    alert("Menu coming soon!");
}




let currentPriceUSD = 2350.50; // Current global gold price per ounce

async function getLivePrices() {
    // Simulating live USD feed
    const variation = (Math.random() - 0.5) * 2;
    currentPriceUSD = (2350.50 + variation).toFixed(2);
    
    document.getElementById('live-24k').innerText = "$" + currentPriceUSD;
    document.getElementById('live-22k').innerText = "$" + (currentPriceUSD * 0.916).toFixed(2);
    document.getElementById('live-21k').innerText = "$" + (currentPriceUSD * 0.875).toFixed(2);
    document.getElementById('live-18k').innerText = "$" + (currentPriceUSD * 0.750).toFixed(2);
}

function calculateGold() {
    const amount = document.getElementById('investAmount').value;
    const resultElement = document.getElementById('goldResult');
    if (amount > 0) {
        resultElement.innerHTML = (amount / currentPriceUSD).toFixed(4) + " oz";
    } else {
        resultElement.innerHTML = "0.00 oz";
    }
}

// Search Logic
function searchProducts() {
    let input = document.getElementById('productSearch').value.toLowerCase();
    let items = document.getElementsByClassName('product-item');
    for (let i = 0; i < items.length; i++) {
        let name = items[i].getAttribute('data-name').toLowerCase();
        items[i].style.display = name.includes(input) ? "block" : "none";
    }
}

setInterval(getLivePrices, 30000);
getLivePrices();



// Reveal animations on scroll
const revealElements = document.querySelectorAll('.feature-card');

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight / 5 * 4;
    
    revealElements.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < triggerBottom) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
};

// Set initial state for cards
revealElements.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease-out";
});

window.addEventListener('scroll', revealOnScroll);




document.getElementById('enquiryForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = "SENDING...";
    btn.disabled = true;

    setTimeout(() => {
        btn.innerText = "MESSAGE SENT";
        btn.style.background = "#10b981"; // Success Green
        this.reset();
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = ""; // Back to Gold
            btn.disabled = false;
        }, 3000);
    }, 1500);
});