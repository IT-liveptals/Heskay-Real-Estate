const properties = [
    {
        title: "Modern Villa",
        price: "$1,250,000",
        location: "Lekki, Lagos",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=500&q=60"
    },
    {
        title: "Urban Loft",
        price: "$850,000",
        location: "Maitama, Abuja",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=500&q=60"
    },
    {
        title: "Countryside Cottage",
        price: "$450,000",
        location: "Guzape, Abuja",
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=500&q=60"
    }
];

function displayProperties() {
    const grid = document.getElementById('propertyGrid');
    
    properties.forEach(prop => {
        const card = `
            <div class="card">
                <img src="${prop.image}" alt="${prop.title}">
                <div class="card-info">
                    <h3>${prop.title}</h3>
                    <p>${prop.location}</p>
                    <p class="price">${prop.price}</p>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

function searchProperty() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    alert("Searching for: " + input + ". (This would connect to your database!)");
}

// Initialize display
window.onload = displayProperties;
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // In a real app, you would use 'fetch' to send this data to a server
    const name = this.querySelectorAll('input')[0].value;
    
    alert(`Thank you, ${name}! Your message has been sent. Our team will contact you shortly.`);
    this.reset(); // Clears the form
});
window.addEventListener('scroll', function() {
    const nav = document.getElementById('mainNav');
    
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});