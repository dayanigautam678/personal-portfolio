const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
        const isOpen = navLinks.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
    document.addEventListener("click", function (event) {
        if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim().toLowerCase();
        const message = document.getElementById("contactMessageInput").value.trim();
        const status = document.getElementById("contactStatus");
        if (!name || !email || !message) {
            status.textContent = "Please fill in all fields.";
            return;
        }
        const contactData = {
            name: name,
            email: email,
            message: message,
            date: new Date().toISOString()
        };
        try {
            const messages = JSON.parse(localStorage.getItem("stayease_messages") || "[]");
            messages.push(contactData);
            localStorage.setItem("stayease_messages", JSON.stringify(messages));
            status.textContent = "Thank you! Your message has been saved successfully.";
            contactForm.reset();
        } catch (error) {
            status.textContent = "Unable to save your message. Please try again.";
        }
    });
}
const currencies = {
    INR: { symbol: "₹", locale: "en-IN" },
    PKR: { symbol: "PKR ", locale: "en-PK" }
};
const facilityIcons = {
    "Free Wi-Fi": "📶",
    "Swimming Pool": "🏊",
    "Free Parking": "🚗",
    "Parking": "🚗",
    "Restaurant": "🍽️",
    "Air Conditioning": "❄️",
    "Room Service": "🛎️",
    "Spa": "💆",
    "Garden": "🌿",
    "Fitness Centre": "🏋️",
    "Room Heater": "🔥",
    "Valley View": "🏔️",
    "Private Balcony": "🌅"
};
const defaultGallery = [
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800"
];
const hotels = [
    {
        id: "azure",
        name: "Azure Bay Resort",
        city: "Goa",
        country: "India",
        location: "Goa, India",
        rating: 4.9,
        price: 6500,
        currency: "INR",
        description: "A relaxing coastal resort with ocean views, a swimming pool and spa facilities.",
        images: ["https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200"].concat(defaultGallery),
        facilities: ["Free Wi-Fi", "Swimming Pool", "Spa", "Restaurant", "Air Conditioning", "Room Service"],
        rooms: [
            { id: 401, name: "Standard Room", description: "Comfortable room with modern facilities.", price: 6500 },
            { id: 402, name: "Deluxe Ocean View Room", description: "Spacious room with a relaxing ocean view.", price: 8500 },
            { id: 403, name: "Luxury Suite", description: "Premium suite with extra space and spa access.", price: 12500 }
        ]
    },
    {
        id: "royal",
        name: "The Royal Courtyard",
        city: "Jaipur",
        country: "India",
        location: "Jaipur, India",
        rating: 4.8,
        price: 8200,
        currency: "INR",
        description: "A heritage-inspired stay with elegant rooms, dining and a peaceful garden.",
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200"].concat(defaultGallery),
        facilities: ["Free Wi-Fi", "Garden", "Free Parking", "Restaurant", "Air Conditioning", "Room Service"],
        rooms: [
            { id: 501, name: "Standard Room", description: "Elegant room with heritage-inspired interiors.", price: 8200 },
            { id: 502, name: "Deluxe Room", description: "Spacious room with a view of the garden.", price: 10500 },
            { id: 503, name: "Heritage Suite", description: "Luxury suite with royal decor and additional space.", price: 15500 }
        ]
    },
    {
        id: "serenity",
        name: "Serenity Palm Retreat",
        city: "Kerala",
        country: "India",
        location: "Kerala, India",
        rating: 4.7,
        price: 5400,
        currency: "INR",
        description: "A peaceful nature retreat with beautiful views, balconies and dining.",
        images: ["https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200"].concat(defaultGallery),
        facilities: ["Free Wi-Fi", "Free Parking", "Restaurant", "Air Conditioning", "Room Service", "Private Balcony"],
        rooms: [
            { id: 601, name: "Standard Room", description: "Peaceful room with essential comforts.", price: 5400 },
            { id: 602, name: "Deluxe Room", description: "Spacious room surrounded by nature views.", price: 7000 },
            { id: 603, name: "Balcony Suite", description: "Premium suite with a private balcony.", price: 10500 }
        ]
    },
    {
        id: "himalayan",
        name: "Himalayan Grand Resort",
        city: "Manali",
        country: "India",
        location: "Manali, India",
        rating: 4.8,
        price: 7200,
        currency: "INR",
        description: "A beautiful mountain resort with scenic valley views, comfortable rooms and peaceful surroundings.",
        images: ["https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1200"].concat(defaultGallery),
        facilities: ["Free Wi-Fi", "Free Parking", "Restaurant", "Room Heater", "Room Service", "Valley View"],
        rooms: [
            { id: 701, name: "Standard Room", description: "Cozy room with comfortable mountain-resort facilities.", price: 7200 },
            { id: 702, name: "Deluxe Room", description: "Spacious room with scenic surroundings.", price: 9500 },
            { id: 703, name: "Valley View Suite", description: "Luxury suite with panoramic valley views.", price: 14000 }
        ]
    },
    {
        id: "mumbai",
        name: "The Mumbai Skyline",
        city: "Mumbai",
        country: "India",
        location: "Mumbai, India",
        rating: 4.9,
        price: 9500,
        currency: "INR",
        description: "A luxury city hotel featuring elegant rooms, modern facilities and stunning city views.",
        images: ["https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200"].concat(defaultGallery),
        facilities: ["Free Wi-Fi", "Swimming Pool", "Fitness Centre", "Restaurant", "Air Conditioning", "Room Service"],
        rooms: [
            { id: 801, name: "Standard Room", description: "Modern room with essential city-hotel facilities.", price: 9500 },
            { id: 802, name: "Deluxe Room", description: "Elegant room with extra amenities.", price: 12500 },
            { id: 803, name: "Skyline Suite", description: "Luxury suite with stunning city views.", price: 18500 }
        ]
    },
    {
        id: "pearl",
        name: "Pearl Continental Lahore",
        city: "Lahore",
        country: "Pakistan",
        location: "Mall Road, Lahore, Pakistan",
        rating: 4.5,
        price: 15000,
        currency: "PKR",
        summary: "Experience luxury and comfort at Pearl Continental Lahore.",
        description: "Experience luxury and comfort at Pearl Continental Lahore. Enjoy elegant rooms, excellent hospitality, delicious dining and modern facilities. It is an excellent choice for families and business travellers.",
        images: [
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200",
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800"
        ],
        facilities: ["Free Wi-Fi", "Swimming Pool", "Free Parking", "Restaurant", "Air Conditioning", "Room Service"],
        rooms: [
            { id: 101, name: "Standard Room", description: "Comfortable room with modern facilities.", price: 15000 },
            { id: 102, name: "Deluxe Room", description: "Spacious room with premium comfort.", price: 20000 },
            { id: 103, name: "Executive Suite", description: "Luxury suite with additional space.", price: 30000 }
        ]
    },
    {
        id: "avari",
        name: "Avari Hotel Lahore",
        city: "Lahore",
        country: "Pakistan",
        location: "Mall Road, Lahore, Pakistan",
        rating: 4.3,
        price: 12000,
        currency: "PKR",
        summary: "Avari Hotel Lahore offers a relaxing experience with comfortable accommodation, beautiful interiors and quality dining.",
        description: "Avari Hotel Lahore offers a relaxing experience with comfortable accommodation, beautiful interiors and quality dining. Enjoy convenient access to popular attractions and business areas.",
        images: [
            "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200",
            "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
            "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800"
        ],
        facilities: ["Free Wi-Fi", "Swimming Pool", "Parking", "Restaurant", "Air Conditioning", "Room Service"],
        rooms: [
            { id: 201, name: "Standard Room", description: "Simple and comfortable accommodation.", price: 12000 },
            { id: 202, name: "Deluxe Room", description: "Elegant room with extra amenities.", price: 18000 },
            { id: 203, name: "Luxury Suite", description: "Premium suite for a luxurious stay.", price: 25000 }
        ]
    },
    {
        id: "royal-swiss",
        name: "Royal Swiss Lahore",
        city: "Lahore",
        country: "Pakistan",
        location: "Airport Road, Lahore, Pakistan",
        rating: 4.4,
        price: 18000,
        currency: "PKR",
        summary: "Royal Swiss Lahore provides stylish accommodation, modern interiors and convenient services.",
        description: "Royal Swiss Lahore provides stylish accommodation, modern interiors and convenient services. Enjoy a comfortable stay with quality hospitality and easy access to the airport.",
        images: [
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200",
            "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800",
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800"
        ],
        facilities: ["Free Wi-Fi", "Swimming Pool", "Free Parking", "Restaurant", "Air Conditioning", "Room Service"],
        rooms: [
            { id: 301, name: "Standard Room", description: "Modern room with essential facilities.", price: 18000 },
            { id: 302, name: "Deluxe Room", description: "Spacious room with beautiful interiors.", price: 24000 },
            { id: 303, name: "Premium Suite", description: "Premium accommodation and extra comfort.", price: 35000 }
        ]
    }
];
hotels.forEach(function (hotel) {
    hotel.foodRatePerGuestNight = hotel.currency === "INR" ? 750 : 2500;
    hotel.serviceRatePerRoomNight = hotel.currency === "INR" ? 500 : 1500;
    hotel.taxRate = 0.05;
});
const motionAllowed = "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealObserver = motionAllowed ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 }) : null;
function revealElements(elements, stagger) {
    if (!revealObserver) return;
    Array.from(elements).forEach(function (element, index) {
        element.classList.add("reveal");
        element.style.setProperty("--delay", stagger ? (index % 3) * 0.12 + "s" : "0s");
        revealObserver.observe(element);
    });
}
const hotelSearch = document.getElementById("hotelSearch");
const sortHotels = document.getElementById("sortHotels");
const hotelGrid = document.getElementById("hotelGrid");
const hotelMessage = document.getElementById("hotelMessage");
const noResults = document.getElementById("noResults");
const hotelDetails = document.getElementById("hotelDetails");
const roomContainer = document.getElementById("roomContainer");
let currentHotel = null;
let selectedRoom = null;
function formatPrice(price, currency) {
    const info = currencies[currency];
    return info.symbol + Number(price).toLocaleString(info.locale);
}
function createHotelCard(hotel) {
    const tags = (hotel.facilities || []).slice(0, 3).map(function (facility) {
        return `<span>${facility}</span>`;
    }).join("");
    return `
        <div class="hotel-card" data-id="${hotel.id}">
            <div class="hotel-image">
                <img src="${hotel.images[0].replace("w=1200", "w=800")}" alt="${hotel.name}">
                <span class="hotel-rating">★ ${hotel.rating}</span>
                <span class="hotel-price-badge">${formatPrice(hotel.price, hotel.currency)} <small>/ night</small></span>
            </div>
            <div class="hotel-info">
                <div class="hotel-meta">
                    <span>${(hotel.city + ", " + hotel.country).toUpperCase()}</span>
                    <span>${hotel.rooms ? hotel.rooms.length + " room types" : ""}</span>
                </div>
                <h3>${hotel.name}</h3>
                <p>${hotel.summary || hotel.description}</p>
                <div class="hotel-tags">${tags}</div>
                <div class="hotel-actions">
                    <button class="hotel-btn hotel-btn-dark details-btn" type="button">View Details</button>
                    <button class="hotel-btn hotel-btn-gold book-btn" type="button">Book Now →</button>
                </div>
            </div>
        </div>
    `;
}
function comparePrice(a, b, direction) {
    if (a.currency !== b.currency) {
        return a.currency < b.currency ? -1 : 1;
    }
    return direction * (a.price - b.price);
}
function displayHotels() {
    if (!hotelGrid || !hotelSearch || !sortHotels) return;
    const searchValue = hotelSearch.value.toLowerCase().trim();
    const sortValue = sortHotels.value;
    const filteredHotels = hotels.filter(function (hotel) {
        return hotel.name.toLowerCase().includes(searchValue) ||
            hotel.city.toLowerCase().includes(searchValue);
    });
    if (sortValue === "low") {
        filteredHotels.sort(function (a, b) {
            return comparePrice(a, b, 1);
        });
    }
    if (sortValue === "high") {
        filteredHotels.sort(function (a, b) {
            return comparePrice(a, b, -1);
        });
    }
    hotelGrid.innerHTML = filteredHotels.map(createHotelCard).join("");
    revealElements(hotelGrid.querySelectorAll(".hotel-card"), true);
    hotelMessage.textContent = filteredHotels.length + " hotels found.";
    noResults.hidden = filteredHotels.length !== 0;
}
function saveBookingDraft() {
    if (!currentHotel) return;
    const draft = {
        hotelId: currentHotel.id,
        hotelName: currentHotel.name,
        roomId: selectedRoom ? selectedRoom.id : null,
        roomName: selectedRoom ? selectedRoom.name : null,
        pricePerNight: selectedRoom ? selectedRoom.price : currentHotel.price,
        currency: currentHotel.currency
    };
    try {
        localStorage.setItem("selectedHotelId", currentHotel.id);
        localStorage.setItem("selectedRoomId", draft.roomId === null ? "" : draft.roomId);
        localStorage.setItem("bookingDraft", JSON.stringify(draft));
    } catch (error) {
        return;
    }
}
function displayFacilities(hotel) {
    const facilitiesContainer = document.getElementById("facilities");
    if (!facilitiesContainer) return;
    facilitiesContainer.innerHTML = "";
    hotel.facilities.forEach(function (facility) {
        const div = document.createElement("div");
        div.className = "facility";
        div.innerHTML = `
            <span>${facilityIcons[facility] || "✓"}</span>
            <p>${facility}</p>
        `;
        facilitiesContainer.appendChild(div);
    });
}
function displayRooms(hotel) {
    if (!roomContainer) return;
    roomContainer.innerHTML = "";
    hotel.rooms.forEach(function (room) {
        const roomCard = document.createElement("div");
        roomCard.className = "room-card";
        roomCard.id = "room-" + room.id;
        roomCard.innerHTML = `
            <div class="room-info">
                <h3>${room.name}</h3>
                <p>${room.description}</p>
            </div>
            <div class="room-price">
                <strong>${formatPrice(room.price, hotel.currency)}</strong>
                <small>per night</small>
                <button class="select-room-btn" type="button" data-room-id="${room.id}">Select Room</button>
            </div>
        `;
        roomContainer.appendChild(roomCard);
    });
}
function selectRoom(roomId) {
    if (!currentHotel || !currentHotel.rooms) return;
    selectedRoom = currentHotel.rooms.find(function (room) {
        return room.id === roomId;
    });
    if (!selectedRoom) return;
    roomContainer.querySelectorAll(".room-card").forEach(function (card) {
        card.classList.remove("selected");
    });
    const selectedCard = document.getElementById("room-" + roomId);
    if (selectedCard) selectedCard.classList.add("selected");
    document.getElementById("selectedRoomName").textContent = selectedRoom.name;
    document.getElementById("selectedRoomPrice").textContent =
        formatPrice(selectedRoom.price, currentHotel.currency);
    const calculator = document.getElementById("expenditureCalculator");
    if (calculator) {
        calculator.hidden = false;
        document.getElementById("expenseHotelName").textContent = currentHotel.name;
        document.getElementById("expenseRoomName").textContent = selectedRoom.name;
        document.getElementById("expenseRoomPrice").textContent =
            formatPrice(selectedRoom.price, currentHotel.currency);
        document.getElementById("expenseBookingMessage").textContent = "";
        calculateExpenditure();
    }
    saveBookingDraft();
}
function openDetails(hotelId) {
    const hotel = hotels.find(function (item) {
        return item.id === hotelId;
    });
    if (!hotel || !hotelDetails) return;
    currentHotel = hotel;
    selectedRoom = null;
    document.getElementById("hotelName").textContent = hotel.name;
    document.getElementById("hotelLocation").textContent = "📍 " + hotel.location;
    document.getElementById("hotelRating").textContent = hotel.rating;
    document.getElementById("startingPrice").textContent =
        formatPrice(hotel.price, hotel.currency);
    document.getElementById("hotelDescription").textContent = hotel.description;
    document.getElementById("mainImage").src = hotel.images[0];
    document.getElementById("sideImage1").src = hotel.images[1];
    document.getElementById("sideImage2").src = hotel.images[2];
    document.getElementById("sideImage3").src = hotel.images[3];
    document.getElementById("facilitiesCard").hidden = !hotel.facilities;
    document.getElementById("roomsCard").hidden = !hotel.rooms;
    document.getElementById("selectedRoomBlock").hidden = !hotel.rooms;
    if (hotel.facilities) displayFacilities(hotel);
    const expenditureCalculator = document.getElementById("expenditureCalculator");
    if (expenditureCalculator) expenditureCalculator.hidden = true;
    document.getElementById("expenseBookingMessage").textContent = "";
    guestCountInput.value = 1;
    nightCountInput.value = 1;
    document.getElementById("selectedRoomName").textContent = "Select a room";
    document.getElementById("selectedRoomPrice").textContent = "-";
    if (hotel.rooms) {
        displayRooms(hotel);
    } else {
        document.getElementById("selectedRoomPrice").textContent =
            formatPrice(hotel.price, hotel.currency);
    }
    document.body.classList.add("details-open");
    window.scrollTo({ top: 0, behavior: "instant" });
}
function closeDetails() {
    document.body.classList.remove("details-open");
    currentHotel = null;
    selectedRoom = null;
}
if (hotelSearch) {
    hotelSearch.addEventListener("input", displayHotels);
}
if (sortHotels) {
    sortHotels.addEventListener("change", displayHotels);
}
if (hotelGrid) {
    hotelGrid.addEventListener("click", function (event) {
        const card = event.target.closest(".hotel-card");
        if (!card) return;
        const hotel = hotels.find(function (item) {
            return item.id === card.dataset.id;
        });
        if (!hotel) return;
        if (event.target.closest(".details-btn") || event.target.closest(".book-btn")) {
            openDetails(hotel.id);
            if (event.target.closest(".book-btn")) {
                document.getElementById("roomsCard").scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }
    });
}
if (roomContainer) {
    roomContainer.addEventListener("click", function (event) {
        const button = event.target.closest(".select-room-btn");
        if (button) {
            selectRoom(Number(button.dataset.roomId));
        }
    });
}
function openAuth() {
    closeDetails();
    document.body.classList.add("auth-open");
    window.scrollTo({ top: 0, behavior: "instant" });
}
function closeAuth() {
    document.body.classList.remove("auth-open");
}
document.addEventListener("click", function (event) {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.closest("#login")) return;
    closeDetails();
    closeAuth();
    if (link.getAttribute("href") === "#login") openAuth();
});
const guestCountInput = document.getElementById("guestCount");
const nightCountInput = document.getElementById("nightCount");
const expenseBookNow = document.getElementById("expenseBookNow");
let latestExpenditure = null;
function calculateExpenditure() {
    if (!currentHotel || !selectedRoom || !guestCountInput || !nightCountInput) {
        return;
    }
    const guests = Number(guestCountInput.value);
    const nights = Number(nightCountInput.value);
    const message = document.getElementById("expenseBookingMessage");
    if (
        !Number.isInteger(guests) || guests < 1 || guests > 20 ||
        !Number.isInteger(nights) || nights < 1 || nights > 30
    ) {
        latestExpenditure = null;
        message.textContent = "Please enter 1–20 guests and 1–30 nights using whole numbers.";
        return;
    }
    message.textContent = "";
    const rooms = Math.ceil(guests / 2);
    const roomTotal = selectedRoom.price * rooms * nights;
    const foodTotal = currentHotel.foodRatePerGuestNight * guests * nights;
    const serviceTotal = currentHotel.serviceRatePerRoomNight * rooms * nights;
    const subtotal = roomTotal + foodTotal + serviceTotal;
    const taxTotal = subtotal * currentHotel.taxRate;
    const grandTotal = subtotal + taxTotal;
    document.getElementById("requiredRooms").textContent = rooms;
    document.getElementById("foodLabel").textContent =
        "Food (" + formatPrice(currentHotel.foodRatePerGuestNight, currentHotel.currency) +
        " / guest / night)";
    document.getElementById("serviceLabel").textContent =
        "Service (" + formatPrice(currentHotel.serviceRatePerRoomNight, currentHotel.currency) +
        " / room / night)";
    document.getElementById("roomTotal").textContent =
        formatPrice(roomTotal, currentHotel.currency);
    document.getElementById("foodTotal").textContent =
        formatPrice(foodTotal, currentHotel.currency);
    document.getElementById("serviceTotal").textContent =
        formatPrice(serviceTotal, currentHotel.currency);
    document.getElementById("taxTotal").textContent =
        formatPrice(taxTotal, currentHotel.currency);
    document.getElementById("grandTotal").textContent =
        formatPrice(grandTotal, currentHotel.currency);
    latestExpenditure = {
        hotelId: currentHotel.id,
        hotelName: currentHotel.name,
        roomId: selectedRoom.id,
        roomName: selectedRoom.name,
        currency: currentHotel.currency,
        guests: guests,
        nights: nights,
        roomsRequired: rooms,
        roomCharges: roomTotal,
        foodExpenses: foodTotal,
        serviceCharges: serviceTotal,
        taxes: taxTotal,
        taxRate: currentHotel.taxRate,
        foodRatePerGuestNight: currentHotel.foodRatePerGuestNight,
        serviceRatePerRoomNight: currentHotel.serviceRatePerRoomNight,
        grandTotal: grandTotal
    };
}
if (guestCountInput) {
    guestCountInput.addEventListener("input", calculateExpenditure);
}
if (nightCountInput) {
    nightCountInput.addEventListener("input", calculateExpenditure);
}
if (expenseBookNow) {
    expenseBookNow.addEventListener("click", function () {
        if (!currentHotel || !selectedRoom) {
            document.getElementById("expenseBookingMessage").textContent =
                "Please select a room first.";
            return;
        }
        calculateExpenditure();
        if (!latestExpenditure) return;
        try {
            localStorage.setItem(
                "stayease_expenditure",
                JSON.stringify({
                    ...latestExpenditure,
                    savedAt: new Date().toISOString(),
                    status: "Demo estimate only"
                })
            );
            document.getElementById("expenseBookingMessage").textContent =
                "Your estimate has been saved in this browser. This is not a confirmed booking.";
        } catch (error) {
            document.getElementById("expenseBookingMessage").textContent =
                "Unable to save the estimate in this browser.";
        }
    });
}
const authBox = document.getElementById("authBox");
const signupLink = document.getElementById("signupLink");
const loginLink = document.getElementById("loginLink");
const signUpButton = document.getElementById("signUpButton");
const signInButton = document.getElementById("signInButton");
const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");
signupLink.addEventListener("click", function (event) {
    event.preventDefault();
    authBox.classList.add("active");
});
signUpButton.addEventListener("click", function () {
    authBox.classList.add("active");
});
loginLink.addEventListener("click", function (event) {
    event.preventDefault();
    authBox.classList.remove("active");
});
signInButton.addEventListener("click", function () {
    authBox.classList.remove("active");
});
signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("confirmPassword").value;
    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }
    alert("Registration form validated successfully!");
});
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Login form submitted! Authentication needs a backend.");
});
if (window.location.hash === "#login") openAuth();
const siteHeader = document.querySelector(".header");
const scrollProgress = document.getElementById("scrollProgress");
let scrollTicking = false;
function updateScrollEffects() {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (siteHeader) siteHeader.classList.toggle("scrolled", scrollTop > 20);
    if (scrollProgress) {
        scrollProgress.style.transform = "scaleX(" + (maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0) + ")";
    }
    scrollTicking = false;
}
window.addEventListener("scroll", function () {
    if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollEffects);
    }
}, { passive: true });
window.addEventListener("resize", updateScrollEffects);
updateScrollEffects();
revealElements(document.querySelectorAll(".section-title"), false);
revealElements(document.querySelectorAll(".hotel-filters"), false);
revealElements(document.querySelectorAll(".about-text"), false);
revealElements(document.querySelectorAll(".feature-card"), true);
revealElements(document.querySelectorAll(".contact-info"), false);
revealElements(document.querySelectorAll(".contact-form"), false);
displayHotels();

const profileForm = document.getElementById("profileForm");

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profilePhone = document.getElementById("profilePhone");
const profileCity = document.getElementById("profileCity");

function updateProfileDisplay(profile) {
    const name = profile ? profile.name : "";
    document.getElementById("profileDisplayName").textContent =
        name || "Your Profile";

    document.getElementById("profileAvatar").textContent =
        name ? name.charAt(0).toUpperCase() : "U";
}

function loadProfile() {
    const profile = JSON.parse(
        localStorage.getItem("stayease_profile") || "null"
    );
}

if (profileForm) {
    profileForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const profile = {
            name: profileName.value.trim(),
            email: profileEmail.value.trim(),
            phone: profilePhone.value.trim(),
            city: profileCity.value.trim()
        };

        try {
            localStorage.setItem(
                "stayease_profile",
                JSON.stringify(profile)
            );
            profileForm.reset();
            updateProfileDisplay(profile);

            document.getElementById("profileMessage").textContent =
                "Profile saved successfully!";

        } catch (error) {
            document.getElementById("profileMessage").textContent =
                "Unable to save your profile.";
        }

    });

}
loadProfile();

const bookingHistoryList =
    document.getElementById("bookingHistoryList");

function displayBookingHistory() {
    if (!bookingHistoryList) return;
    const bookings = JSON.parse(
        localStorage.getItem("stayease_history") || "[]"
    );
    document.getElementById("historyCount").textContent =
        bookings.length;
    if (bookings.length === 0) {
        document.getElementById("latestBooking").textContent =
            "No Activity";
        bookingHistoryList.innerHTML = `
            <div class="empty-history">
                <h3>No Booking History Yet</h3>
                <p>Your saved booking estimates will appear here.</p>
                <a href="#hotels" class="btn btn-gold">
                    Explore Hotels →
                </a>
            </div>
        `;
        return;
    }
    document.getElementById("latestBooking").textContent =
        new Date(bookings[0].savedAt).toLocaleDateString();

    bookingHistoryList.innerHTML = bookings.map(function(booking) {
        return `
            <div class="history-card">

                <div class="history-card-header">
                    <h3>${booking.hotelName}</h3>

                    <span class="history-status">
                        Estimate Only
                    </span>
                </div>

                <div class="history-details">

                    <div class="history-detail">
                        <span>Room Type</span>
                        <strong>${booking.roomName}</strong>
                    </div>

                    <div class="history-detail">
                        <span>Guests</span>
                        <strong>${booking.guests}</strong>
                    </div>

                    <div class="history-detail">
                        <span>Nights</span>
                        <strong>${booking.nights}</strong>
                    </div>

                    <div class="history-detail">
                        <span>Rooms Required</span>
                        <strong>${booking.roomsRequired}</strong>
                    </div>

                    <div class="history-detail">
                        <span>Booking Date</span>
                        <strong>
                            ${new Date(booking.savedAt).toLocaleDateString()}
                        </strong>
                    </div>

                    <div class="history-detail">
                        <span>Hotel Currency</span>
                        <strong>${booking.currency}</strong>
                    </div>

                </div>

                <div class="history-total">
                    <span>Estimated Total</span>

                    <strong>
                        ${formatPrice(booking.grandTotal, booking.currency)}
                    </strong>
                </div>

            </div>
        `;

    }).join("");
}

if (expenseBookNow) {
    expenseBookNow.addEventListener("click", function() {
        if (!currentHotel || !selectedRoom) {
            document.getElementById("expenseBookingMessage").textContent =
                "Please select a room first.";
            return;
        }
        calculateExpenditure();
        if (!latestExpenditure) return;
        try {

            const booking = {
                ...latestExpenditure,
                savedAt: new Date().toISOString(),
                status: "Demo estimate only"
            };

            localStorage.setItem(
                "stayease_expenditure",
                JSON.stringify(booking)
            );

            const bookings = JSON.parse(
                localStorage.getItem("stayease_history") || "[]"
            );
            bookings.unshift(booking);

            localStorage.setItem(
                "stayease_history",
                JSON.stringify(bookings)
            );

            guestCountInput.value = "";
            nightCountInput.value = "";

            latestExpenditure = null;

            document.getElementById("expenseBookingMessage").textContent =
                "Your estimate has been saved successfully!";

            displayBookingHistory();
        } catch (error) {
            document.getElementById("expenseBookingMessage").textContent =
                "Unable to save your estimate.";
        }
    });
}
displayBookingHistory();