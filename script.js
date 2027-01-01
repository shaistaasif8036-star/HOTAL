// ======================================
// HOTELS.COM CLONE - SCRIPT.JS
// Modern Functional Hotel Booking
// ======================================

// HOTEL DATA

const hotels = [
    {
        id: 1,
        name: "Grand Luxury Hotel",
        city: "Riyadh",
        country: "Saudi Arabia",
        price: 120,
        rating: 5,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
        description: "Luxury rooms with swimming pool and premium services."
    },
    {
        id: 2,
        name: "Royal Palace Hotel",
        city: "Jeddah",
        country: "Saudi Arabia",
        price: 90,
        rating: 4,
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
        description: "Beautiful hotel with comfortable rooms and sea views."
    },
    {
        id: 3,
        name: "Madinah Comfort Suites",
        city: "Madinah",
        country: "Saudi Arabia",
        price: 150,
        rating: 5,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
        description: "Elegant accommodation for a peaceful stay."
    },
    {
        id: 4,
        name: "Dubai Grand Resort",
        city: "Dubai",
        country: "UAE",
        price: 180,
        rating: 5,
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
        description: "Modern resort with excellent facilities."
    },
    {
        id: 5,
        name: "City View Hotel",
        city: "Makkah",
        country: "Saudi Arabia",
        price: 110,
        rating: 4,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
        description: "Comfortable rooms and convenient location."
    },
    {
        id: 6,
        name: "Ocean View Resort",
        city: "Karachi",
        country: "Pakistan",
        price: 75,
        rating: 3,
        image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
        description: "Relaxing stay with beautiful ocean views."
    }
];

// ELEMENTS

const hotelContainer = document.getElementById("hotelContainer");
const searchForm = document.getElementById("searchForm");
const destinationInput = document.getElementById("destination");
const checkinInput = document.getElementById("checkin");
const checkoutInput = document.getElementById("checkout");
const guestsInput = document.getElementById("guests");
const priceFilter = document.getElementById("priceFilter");
const ratingFilter = document.getElementById("ratingFilter");
const searchMessage = document.getElementById("searchMessage");

const bookingContainer = document.getElementById("bookingContainer");

const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

// BOOKING STORAGE

let bookings = JSON.parse(localStorage.getItem("hotelBookings")) || [];

let currentHotels = [...hotels];

// DISPLAY HOTELS

function displayHotels(hotelList) {

    hotelContainer.innerHTML = "";

    if (hotelList.length === 0) {
        hotelContainer.innerHTML =
            "<p>No hotels found. Try another destination.</p>";
        return;
    }

    hotelList.forEach(hotel => {

        const card = document.createElement("div");

        card.className = "hotel-card";

        card.innerHTML = `
            <img src="${hotel.image}" alt="${hotel.name}">

            <div class="hotel-info">

                <h3>${hotel.name}</h3>

                <p>📍 ${hotel.city}, ${hotel.country}</p>

                <p class="hotel-rating">
                    ⭐ ${hotel.rating} / 5 Rating
                </p>

                <p>${hotel.description}</p>

                <div class="hotel-price">
                    $${hotel.price} <small>/ night</small>
                </div>

                <button class="book-btn" data-id="${hotel.id}">
                    Book Now
                </button>

            </div>
        `;

        hotelContainer.appendChild(card);

    });

}

// INITIAL DISPLAY

displayHotels(hotels);

// SEARCH HOTELS

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const destination = destinationInput.value.trim().toLowerCase();

    const checkin = checkinInput.value;
    const checkout = checkoutInput.value;

    if (new Date(checkout) <= new Date(checkin)) {
        searchMessage.textContent =
            "Check-out date must be after check-in date.";
        return;
    }

    const selectedGuests = guestsInput.value;

    currentHotels = hotels.filter(hotel => {

        return (
            hotel.city.toLowerCase().includes(destination) ||
            hotel.country.toLowerCase().includes(destination)
        );

    });

    searchMessage.textContent =
        `Showing hotels for ${destinationInput.value} | ${selectedGuests} Guests`;

    applyFilters();

    document.getElementById("hotels").scrollIntoView({
        behavior: "smooth"
    });

});

// FILTER HOTELS

function applyFilters() {

    const maxPrice = priceFilter.value;
    const minRating = Number(ratingFilter.value);

    const filteredHotels = currentHotels.filter(hotel => {

        const priceMatch =
            maxPrice === "all" || hotel.price < Number(maxPrice);

        const ratingMatch = hotel.rating >= minRating;

        return priceMatch && ratingMatch;

    });

    displayHotels(filteredHotels);

}

priceFilter.addEventListener("change", applyFilters);

ratingFilter.addEventListener("change", applyFilters);

// BOOK HOTEL

hotelContainer.addEventListener("click", function(event) {

    if (!event.target.classList.contains("book-btn")) {
        return;
    }

    const hotelId = Number(event.target.dataset.id);

    const hotel = hotels.find(item => item.id === hotelId);

    const checkin = checkinInput.value;
    const checkout = checkoutInput.value;

    if (!checkin || !checkout) {
        alert("Please select check-in and check-out dates first.");
        checkinInput.focus();
        return;
    }

    if (new Date(checkout) <= new Date(checkin)) {
        alert("Please select valid booking dates.");
        return;
    }

    const guests = guestsInput.value;

    const booking = {
        bookingId: Date.now(),
        hotelName: hotel.name,
        city: hotel.city,
        price: hotel.price,
        checkin: checkin,
        checkout: checkout,
        guests: guests
    };

    bookings.push(booking);

    localStorage.setItem(
        "hotelBookings",
        JSON.stringify(bookings)
    );

    displayBookings();

    alert("Your demo booking has been saved successfully!");

    document.getElementById("bookings").scrollIntoView({
        behavior: "smooth"
    });

});

// DISPLAY BOOKINGS

function displayBookings() {

    bookingContainer.innerHTML = "";

    if (bookings.length === 0) {
        bookingContainer.innerHTML =
            "<p>Your bookings will appear here.</p>";
        return;
    }

    bookings.forEach(booking => {

        const bookingCard = document.createElement("div");

        bookingCard.className = "hotel-card";

        bookingCard.style.padding = "20px";
        bookingCard.style.marginBottom = "20px";

        bookingCard.innerHTML = `
            <h3>${booking.hotelName}</h3>

            <p>📍 ${booking.city}</p>

            <p>Check-in: ${booking.checkin}</p>

            <p>Check-out: ${booking.checkout}</p>

            <p>Guests: ${booking.guests}</p>

            <p class="hotel-price">$${booking.price} / night</p>

            <button class="cancel-btn" data-id="${booking.bookingId}">
                Cancel Booking
            </button>
        `;

        bookingContainer.appendChild(bookingCard);

    });

}

// CANCEL BOOKING

bookingContainer.addEventListener("click", function(event) {

    if (!event.target.classList.contains("cancel-btn")) {
        return;
    }

    const bookingId = Number(event.target.dataset.id);

    if (confirm("Are you sure you want to cancel this booking?")) {

        bookings = bookings.filter(
            booking => booking.bookingId !== bookingId
        );

        localStorage.setItem(
            "hotelBookings",
            JSON.stringify(bookings)
        );

        displayBookings();

    }

});

// INITIALIZE BOOKINGS

displayBookings();

// LOGIN MODAL

loginBtn.addEventListener("click", function() {

    loginModal.style.display = "flex";

});

closeLogin.addEventListener("click", function() {

    loginModal.style.display = "none";

});

loginModal.addEventListener("click", function(event) {

    if (event.target === loginModal) {
        loginModal.style.display = "none";
    }

});

// LOGIN FORM

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;

    loginMessage.textContent =
        "Demo login submitted for " + email;

    loginMessage.style.color = "green";

    loginForm.reset();

});

// CURRENT YEAR

console.log("Hotels.com Clone Loaded Successfully!");
console.log("Hotel Search, Filters and Demo Booking Ready!");