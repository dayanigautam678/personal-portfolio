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
    const CONTACT_STORAGE_KEY = "stayease_contactMessages";
    const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
    const contactFields = {
        name: { input: document.getElementById("contactName"), error: document.getElementById("contactNameError") },
        email: { input: document.getElementById("contactEmail"), error: document.getElementById("contactEmailError") },
        subject: { input: document.getElementById("contactSubject"), error: document.getElementById("contactSubjectError") },
        message: { input: document.getElementById("contactMessageInput"), error: document.getElementById("contactMessageError") }
    };
    const contactStatus = document.getElementById("contactStatus");
    const contactCharCount = document.getElementById("contactCharCount");

    function validateContactField(key) {
        const value = contactFields[key].input.value.trim();
        let error = "";
        if (key === "name") {
            if (!value) error = "Please enter your name.";
            else if (value.length < 2) error = "Name must be at least 2 characters.";
            else if (!/^[A-Za-z][A-Za-z\s.'-]*$/.test(value)) error = "Name can contain only letters and spaces.";
        } else if (key === "email") {
            if (!value) error = "Please enter your email address.";
            else if (!EMAIL_PATTERN.test(value)) error = "Please enter a valid email, e.g. name@example.com.";
        } else if (key === "subject") {
            if (!value) error = "Please enter a subject.";
            else if (value.length < 3) error = "Subject must be at least 3 characters.";
        } else if (key === "message") {
            if (!value) error = "Please write your message.";
            else if (value.length < 10) error = "Message must be at least 10 characters.";
        }
        contactFields[key].error.textContent = error;
        contactFields[key].input.classList.toggle("invalid", Boolean(error));
        contactFields[key].input.setAttribute("aria-invalid", error ? "true" : "false");
        return !error;
    }

    Object.keys(contactFields).forEach(function (key) {
        contactFields[key].input.addEventListener("input", function () {
            if (contactFields[key].input.classList.contains("invalid")) validateContactField(key);
            if (key === "message" && contactCharCount) {
                contactCharCount.textContent = contactFields.message.input.value.length + " / 1000";
            }
            contactStatus.textContent = "";
            contactStatus.classList.remove("error", "success");
        });
        contactFields[key].input.addEventListener("blur", function () {
            if (contactFields[key].input.value.trim()) validateContactField(key);
        });
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const results = Object.keys(contactFields).map(validateContactField);
        contactStatus.classList.remove("error", "success");
        if (results.includes(false)) {
            contactStatus.textContent = "Please correct the highlighted fields and try again.";
            contactStatus.classList.add("error");
            const firstInvalid = contactForm.querySelector(".invalid");
            if (firstInvalid) firstInvalid.focus();
            return;
        }
        const contactData = {
            name: contactFields.name.input.value.trim(),
            email: contactFields.email.input.value.trim().toLowerCase(),
            subject: contactFields.subject.input.value.trim(),
            message: contactFields.message.input.value.trim(),
            date: new Date().toISOString()
        };
        try {
            let messages = JSON.parse(localStorage.getItem(CONTACT_STORAGE_KEY) || "[]");
            if (!Array.isArray(messages)) messages = [];
            messages.push(contactData);
            localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(messages));
            contactStatus.textContent = "Thank you, " + contactData.name.split(" ")[0] + "! Your message has been sent successfully. We will get back to you soon.";
            contactStatus.classList.add("success");
            contactForm.reset();
            if (contactCharCount) contactCharCount.textContent = "0 / 1000";
        } catch (error) {
            contactStatus.textContent = "Unable to save your message. Please try again.";
            contactStatus.classList.add("error");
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
        if (event.target.closest(".details-btn")) {
            openDetails(hotel.id);
        } else if (event.target.closest(".book-btn") && typeof bookingPrefill === "function") {
            bookingPrefill({ hotelId: hotel.id });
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
    if (link.getAttribute("href") === "#login" || link.getAttribute("href") === "#account") openAuth();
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
const USERS_KEY = "stayease_users";
const CURRENT_USER_KEY = "stayease_currentUser";
const SHARED_EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
function readStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value === null || value === undefined ? fallback : value;
    } catch (error) {
        return fallback;
    }
}
function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        return false;
    }
}
function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (char) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
}
function getCurrentUser() {
    const user = readStorage(CURRENT_USER_KEY, null);
    return user && typeof user === "object" && user.email ? user : null;
}
function isValidPhone(value) {
    return /^(\+\d{1,3})?\d{10}$/.test(String(value).replace(/[\s-]/g, ""));
}
function setAuthMessage(element, text, isSuccess) {
    if (!element) return;
    element.textContent = text;
    element.classList.toggle("success", Boolean(isSuccess));
}
const signupMsg = document.getElementById("signupMsg");
const loginMsg = document.getElementById("loginMsg");
signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmValue = document.getElementById("confirmPassword").value;
    if (!name || !email || !phone || !password || !confirmValue) {
        setAuthMessage(signupMsg, "Please fill in all fields.");
        return;
    }
    if (name.length < 2 || !/^[A-Za-z][A-Za-z\s.'-]*$/.test(name)) {
        setAuthMessage(signupMsg, "Please enter a valid name (letters and spaces only).");
        return;
    }
    if (!SHARED_EMAIL_PATTERN.test(email)) {
        setAuthMessage(signupMsg, "Please enter a valid email address.");
        return;
    }
    if (!isValidPhone(phone)) {
        setAuthMessage(signupMsg, "Please enter a valid 10-digit phone number.");
        return;
    }
    if (password.length < 6) {
        setAuthMessage(signupMsg, "Password must be at least 6 characters long.");
        return;
    }
    if (password !== confirmValue) {
        setAuthMessage(signupMsg, "Passwords do not match.");
        return;
    }
    const users = readStorage(USERS_KEY, []);
    if (!Array.isArray(users)) {
        setAuthMessage(signupMsg, "Unable to read saved accounts. Please try again.");
        return;
    }
    if (users.some(function (user) { return user.email === email; })) {
        setAuthMessage(signupMsg, "An account with this email already exists. Please log in.");
        return;
    }
    users.push({
        id: "U" + Date.now().toString(36).toUpperCase(),
        name: name,
        email: email,
        phone: phone,
        password: password, /* DEMO ONLY: Local Storage is not secure authentication */
        createdAt: new Date().toISOString()
    });
    if (!writeStorage(USERS_KEY, users)) {
        setAuthMessage(signupMsg, "Unable to save your account in this browser.");
        return;
    }
    signupForm.reset();
    setAuthMessage(signupMsg, "");
    authBox.classList.remove("active");
    document.getElementById("loginEmail").value = email;
    setAuthMessage(loginMsg, "Account created successfully! Please log in.", true);
});
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    if (!email || !password) {
        setAuthMessage(loginMsg, "Please enter your email and password.");
        return;
    }
    if (!SHARED_EMAIL_PATTERN.test(email)) {
        setAuthMessage(loginMsg, "Please enter a valid email address.");
        return;
    }
    const users = readStorage(USERS_KEY, []);
    const user = Array.isArray(users) ? users.find(function (item) {
        return item.email === email && item.password === password;
    }) : null;
    if (!user) {
        setAuthMessage(loginMsg, "Incorrect email or password. Please try again.");
        return;
    }
    writeStorage(CURRENT_USER_KEY, {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        loginAt: new Date().toISOString()
    });
    loginForm.reset();
    setAuthMessage(loginMsg, "");
    closeAuth();
    updateAuthUI();
    window.scrollTo({ top: 0, behavior: "instant" });
});
function logoutUser() {
    try {
        localStorage.removeItem(CURRENT_USER_KEY);
    } catch (error) {
    }
    updateAuthUI();
    closeAuth();
    closeDetails();
    window.scrollTo({ top: 0, behavior: "instant" });
}
const navAccount = document.getElementById("navAccount");
if (navAccount) {
    navAccount.addEventListener("click", function (event) {
        if (!getCurrentUser()) return;
        event.preventDefault();
        event.stopPropagation();
        logoutUser();
    });
}
const profileLogoutBtn = document.getElementById("profileLogoutBtn");
if (profileLogoutBtn) {
    profileLogoutBtn.addEventListener("click", logoutUser);
}
function updateAuthUI() {
    const user = getCurrentUser();
    if (navAccount) {
        navAccount.textContent = user ? "Logout (" + user.name.split(" ")[0] + ")" : "Login / Register";
        navAccount.setAttribute("href", user ? "#home" : "#login");
        navAccount.classList.toggle("logged-in", Boolean(user));
    }
    if (profileLogoutBtn) profileLogoutBtn.hidden = !user;
    loadProfile();
    if (typeof bookingPrefillUser === "function") bookingPrefillUser();
    displayBookingHistory();
}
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
    if (!profileForm) return;
    const user = getCurrentUser();
    const saved = readStorage("stayease_profile", null);
    const profile = user
        ? {
            name: user.name,
            email: user.email,
            phone: user.phone,
            city: saved && saved.email === user.email ? saved.city || "" : ""
        }
        : saved;
    profileName.value = profile ? profile.name || "" : "";
    profileEmail.value = profile ? profile.email || "" : "";
    profilePhone.value = profile ? profile.phone || "" : "";
    profileCity.value = profile ? profile.city || "" : "";
    profileEmail.readOnly = Boolean(user);
    updateProfileDisplay(profile);
}
if (profileForm) {
    profileForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const message = document.getElementById("profileMessage");
        const profile = {
            name: profileName.value.trim(),
            email: profileEmail.value.trim().toLowerCase(),
            phone: profilePhone.value.trim(),
            city: profileCity.value.trim()
        };
        if (profile.name.length < 2) {
            message.textContent = "Please enter your full name.";
            return;
        }
        if (!SHARED_EMAIL_PATTERN.test(profile.email)) {
            message.textContent = "Please enter a valid email address.";
            return;
        }
        if (profile.phone && !isValidPhone(profile.phone)) {
            message.textContent = "Please enter a valid 10-digit phone number.";
            return;
        }
        try {
            localStorage.setItem("stayease_profile", JSON.stringify(profile));
            const user = getCurrentUser();
            if (user) {
                user.name = profile.name;
                user.phone = profile.phone;
                writeStorage(CURRENT_USER_KEY, user);
                const users = readStorage(USERS_KEY, []);
                if (Array.isArray(users)) {
                    users.forEach(function (item) {
                        if (item.email === user.email) {
                            item.name = profile.name;
                            item.phone = profile.phone;
                        }
                    });
                    writeStorage(USERS_KEY, users);
                }
            }
            updateProfileDisplay(profile);
            message.textContent = "Profile saved successfully!";
            const navUser = getCurrentUser();
            if (navUser && navAccount) {
                navAccount.textContent = "Logout (" + navUser.name.split(" ")[0] + ")";
            }
        } catch (error) {
            message.textContent = "Unable to save your profile.";
        }
    });
}
const bookingHistoryList =
    document.getElementById("bookingHistoryList");
function formatBookingDate(isoDate) {
    const parts = String(isoDate).split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return isoDate;
    return new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString("en-IN", {
        day: "numeric", month: "short", year: "numeric"
    });
}
function getUserBookings() {
    const user = getCurrentUser();
    if (!user) return [];
    const email = user.email.toLowerCase();
    const bookings = readStorage("stayease_bookings", []);
    if (!Array.isArray(bookings)) return [];
    return bookings.filter(function (booking) {
        return String(booking.userEmail || "").toLowerCase() === email ||
            String(booking.email || "").toLowerCase() === email;
    });
}
function createConfirmedBookingCard(booking) {
    return `
        <div class="history-card">
            <div class="history-card-header">
                <h3>${escapeHtml(booking.hotelName)}</h3>
                <span class="history-status confirmed">${escapeHtml(booking.status || "Confirmed")}</span>
            </div>
            <div class="history-details">
                <div class="history-detail">
                    <span>Booking Reference</span>
                    <strong>${escapeHtml(booking.id)}</strong>
                </div>
                <div class="history-detail">
                    <span>Room Type</span>
                    <strong>${escapeHtml(booking.roomName || "-")}</strong>
                </div>
                <div class="history-detail">
                    <span>Guests</span>
                    <strong>${escapeHtml(booking.guests)}</strong>
                </div>
                <div class="history-detail">
                    <span>Check-in</span>
                    <strong>${escapeHtml(formatBookingDate(booking.checkIn))}</strong>
                </div>
                <div class="history-detail">
                    <span>Check-out</span>
                    <strong>${escapeHtml(formatBookingDate(booking.checkOut))}</strong>
                </div>
                <div class="history-detail">
                    <span>Booking Date</span>
                    <strong>${escapeHtml(new Date(booking.bookingDate).toLocaleDateString())}</strong>
                </div>
            </div>
            <div class="history-total">
                <span>Total Price (${escapeHtml(booking.nights)} nights)</span>
                <strong>${formatPrice(booking.totalPrice, booking.currency)}</strong>
            </div>
        </div>
    `;
}
function createEstimateCard(booking) {
    return `
        <div class="history-card">
            <div class="history-card-header">
                <h3>${escapeHtml(booking.hotelName)}</h3>
                <span class="history-status">Estimate Only</span>
            </div>
            <div class="history-details">
                <div class="history-detail">
                    <span>Room Type</span>
                    <strong>${escapeHtml(booking.roomName)}</strong>
                </div>
                <div class="history-detail">
                    <span>Guests</span>
                    <strong>${escapeHtml(booking.guests)}</strong>
                </div>
                <div class="history-detail">
                    <span>Nights</span>
                    <strong>${escapeHtml(booking.nights)}</strong>
                </div>
                <div class="history-detail">
                    <span>Rooms Required</span>
                    <strong>${escapeHtml(booking.roomsRequired)}</strong>
                </div>
                <div class="history-detail">
                    <span>Saved On</span>
                    <strong>${escapeHtml(new Date(booking.savedAt).toLocaleDateString())}</strong>
                </div>
                <div class="history-detail">
                    <span>Hotel Currency</span>
                    <strong>${escapeHtml(booking.currency)}</strong>
                </div>
            </div>
            <div class="history-total">
                <span>Estimated Total</span>
                <strong>${formatPrice(booking.grandTotal, booking.currency)}</strong>
            </div>
        </div>
    `;
}
function displayBookingHistory() {
    if (!bookingHistoryList) return;
    const user = getCurrentUser();
    const confirmed = getUserBookings();
    const estimatesRaw = readStorage("stayease_history", []);
    const estimates = Array.isArray(estimatesRaw) ? estimatesRaw : [];
    const total = confirmed.length + estimates.length;
    document.getElementById("historyCount").textContent = total;
    const dates = confirmed.map(function (b) { return new Date(b.bookingDate).getTime(); })
        .concat(estimates.map(function (b) { return new Date(b.savedAt).getTime(); }))
        .filter(function (time) { return !isNaN(time); });
    document.getElementById("latestBooking").textContent = dates.length
        ? new Date(Math.max.apply(null, dates)).toLocaleDateString()
        : "No Activity";
    const loginNote = user ? "" : `
        <div class="history-login-note">
            Please <a href="#login">log in</a> to see your confirmed bookings.
        </div>
    `;
    if (total === 0) {
        bookingHistoryList.innerHTML = loginNote + `
            <div class="empty-history">
                <h3>No Booking History Yet</h3>
                <p>Your confirmed bookings and saved estimates will appear here.</p>
                <a href="#booking" class="btn btn-gold">Book a Stay →</a>
            </div>
        `;
        return;
    }
    bookingHistoryList.innerHTML = loginNote +
        confirmed.map(createConfirmedBookingCard).join("") +
        estimates.map(createEstimateCard).join("");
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
const BOOKINGS_KEY = "stayease_bookings";
const bookingForm = document.getElementById("bookingForm");
if (bookingForm) {
    const bookingFields = {
        name: { input: document.getElementById("bookingName"), error: document.getElementById("bookingNameError") },
        email: { input: document.getElementById("bookingEmail"), error: document.getElementById("bookingEmailError") },
        phone: { input: document.getElementById("bookingPhone"), error: document.getElementById("bookingPhoneError") },
        guests: { input: document.getElementById("bookingGuests"), error: document.getElementById("bookingGuestsError") },
        hotel: { input: document.getElementById("bookingHotel"), error: document.getElementById("bookingHotelError") },
        room: { input: document.getElementById("bookingRoom"), error: document.getElementById("bookingRoomError") },
        checkIn: { input: document.getElementById("bookingCheckIn"), error: document.getElementById("bookingCheckInError") },
        checkOut: { input: document.getElementById("bookingCheckOut"), error: document.getElementById("bookingCheckOutError") }
    };
    const bookingStatus = document.getElementById("bookingStatus");
    const bookingConfirmation = document.getElementById("bookingConfirmation");
    const summary = {
        image: document.getElementById("bookingSummaryImage"),
        hotel: document.getElementById("bookingSummaryHotel"),
        location: document.getElementById("bookingSummaryLocation"),
        room: document.getElementById("bookingSummaryRoom"),
        price: document.getElementById("bookingSummaryPrice"),
        nights: document.getElementById("bookingSummaryNights"),
        total: document.getElementById("bookingSummaryTotal")
    };
    function bookingToday() {
        const now = new Date();
        return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }
    function bookingDateToString(date) {
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return date.getFullYear() + "-" + month + "-" + day;
    }
    function bookingStringToDate(value) {
        const parts = String(value).split("-").map(Number);
        if (parts.length !== 3 || parts.some(isNaN)) return null;
        return new Date(parts[0], parts[1] - 1, parts[2]);
    }
    function bookingAddDays(date, days) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
    }
    function bookingNights() {
        const checkIn = bookingStringToDate(bookingFields.checkIn.input.value);
        const checkOut = bookingStringToDate(bookingFields.checkOut.input.value);
        if (!checkIn || !checkOut || checkOut <= checkIn) return 0;
        return Math.round((checkOut - checkIn) / 86400000);
    }
    function bookingSelectedHotel() {
        return hotels.find(function (hotel) { return hotel.id === bookingFields.hotel.input.value; }) || null;
    }
    function bookingSelectedRoom(hotel) {
        if (!hotel || !hotel.rooms) return null;
        return hotel.rooms.find(function (room) {
            return String(room.id) === bookingFields.room.input.value;
        }) || null;
    }
    function bookingPricePerNight(hotel, room) {
        return room ? room.price : hotel.price;
    }
    function bookingFillHotels() {
        const select = bookingFields.hotel.input;
        select.innerHTML = '<option value="">Select a hotel</option>' + hotels.map(function (hotel) {
            return '<option value="' + hotel.id + '">' + escapeHtml(hotel.name) + " – " +
                escapeHtml(hotel.city) + "</option>";
        }).join("");
    }
    function bookingFillRooms(roomId) {
        const select = bookingFields.room.input;
        const hotel = bookingSelectedHotel();
        if (!hotel || !hotel.rooms) {
            select.innerHTML = '<option value="">Select a hotel first</option>';
            return;
        }
        select.innerHTML = hotel.rooms.map(function (room) {
            return '<option value="' + room.id + '">' + escapeHtml(room.name) + " – " +
                formatPrice(room.price, hotel.currency) + "</option>";
        }).join("");
        const wanted = roomId && hotel.rooms.some(function (room) { return String(room.id) === String(roomId); });
        select.value = wanted ? String(roomId) : String(hotel.rooms[0].id);
    }
    function bookingUpdateSummary() {
        const hotel = bookingSelectedHotel();
        if (!hotel) {
            summary.image.style.backgroundImage = "";
            summary.hotel.textContent = "Select a hotel";
            summary.location.textContent = "Choose a hotel to see its details.";
            summary.room.textContent = "-";
            summary.price.textContent = "-";
            summary.nights.textContent = "-";
            summary.total.textContent = "-";
            return;
        }
        const room = bookingSelectedRoom(hotel);
        const price = bookingPricePerNight(hotel, room);
        const nights = bookingNights();
        summary.image.style.backgroundImage = 'url("' + hotel.images[0].replace("w=1200", "w=800") + '")';
        summary.hotel.textContent = hotel.name;
        summary.location.textContent = "📍 " + hotel.location;
        summary.room.textContent = room ? room.name : "-";
        summary.price.textContent = formatPrice(price, hotel.currency);
        summary.nights.textContent = nights ? String(nights) : "-";
        summary.total.textContent = nights ? formatPrice(price * nights, hotel.currency) : "-";
    }
    function bookingSetError(key, message) {
        bookingFields[key].error.textContent = message;
        bookingFields[key].input.classList.toggle("invalid", Boolean(message));
        bookingFields[key].input.setAttribute("aria-invalid", message ? "true" : "false");
        return !message;
    }
    function bookingValidateField(key) {
        const field = bookingFields[key].input;
        const value = field.value.trim();
        let error = "";
        if (key === "name") {
            if (!value) error = "Please enter the customer name.";
            else if (value.length < 2) error = "Name must be at least 2 characters.";
            else if (!/^[A-Za-z][A-Za-z\s.'-]*$/.test(value)) error = "Name can contain only letters and spaces.";
        } else if (key === "email") {
            if (!value) error = "Please enter your email address.";
            else if (!SHARED_EMAIL_PATTERN.test(value)) error = "Please enter a valid email, e.g. name@example.com.";
        } else if (key === "phone") {
            if (!value) error = "Please enter your phone number.";
            else if (!isValidPhone(value)) error = "Please enter a valid 10-digit phone number.";
        } else if (key === "guests") {
            const guests = Number(value);
            if (!value) error = "Please enter the number of guests.";
            else if (!Number.isInteger(guests) || guests < 1 || guests > 20) error = "Guests must be a whole number from 1 to 20.";
        } else if (key === "hotel") {
            if (!value) error = "Please select a hotel.";
        } else if (key === "room") {
            if (bookingSelectedHotel() && !value) error = "Please select a room type.";
        } else if (key === "checkIn") {
            const checkIn = bookingStringToDate(value);
            if (!value || !checkIn) error = "Please select a check-in date.";
            else if (checkIn < bookingToday()) error = "Check-in date cannot be in the past.";
        } else if (key === "checkOut") {
            const checkIn = bookingStringToDate(bookingFields.checkIn.input.value);
            const checkOut = bookingStringToDate(value);
            if (!value || !checkOut) error = "Please select a check-out date.";
            else if (checkIn && checkOut <= checkIn) error = "Check-out date must be after the check-in date.";
            else if (checkIn && bookingNights() > 30) error = "You can book a maximum of 30 nights at a time.";
        }
        return bookingSetError(key, error);
    }
    function bookingSetDateLimits() {
        const today = bookingToday();
        bookingFields.checkIn.input.min = bookingDateToString(today);
        const checkIn = bookingStringToDate(bookingFields.checkIn.input.value);
        bookingFields.checkOut.input.min = bookingDateToString(bookingAddDays(checkIn && checkIn >= today ? checkIn : today, 1));
    }
    window.bookingPrefillUser = function () {
        const user = getCurrentUser();
        if (!user) return;
        if (!bookingFields.name.input.value) bookingFields.name.input.value = user.name || "";
        if (!bookingFields.email.input.value) bookingFields.email.input.value = user.email || "";
        if (!bookingFields.phone.input.value) bookingFields.phone.input.value = user.phone || "";
    };
    window.bookingPrefill = function (options) {
        const opts = options || {};
        closeDetails();
        closeAuth();
        if (opts.hotelId) {
            bookingFields.hotel.input.value = opts.hotelId;
            bookingFillRooms(opts.roomId);
            bookingSetError("hotel", "");
        }
        if (opts.guests) bookingFields.guests.input.value = opts.guests;
        if (opts.nights) {
            if (!bookingFields.checkIn.input.value) {
                bookingFields.checkIn.input.value = bookingDateToString(bookingAddDays(bookingToday(), 1));
            }
            const checkIn = bookingStringToDate(bookingFields.checkIn.input.value);
            bookingFields.checkOut.input.value = bookingDateToString(bookingAddDays(checkIn, opts.nights));
        }
        bookingSetDateLimits();
        bookingUpdateSummary();
        bookingPrefillUser();
        const section = document.getElementById("booking");
        if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    bookingFillHotels();
    bookingFillRooms();
    bookingSetDateLimits();
    bookingUpdateSummary();
    bookingPrefillUser();
    bookingFields.hotel.input.addEventListener("change", function () {
        bookingFillRooms();
        bookingValidateField("hotel");
        bookingUpdateSummary();
    });
    bookingFields.room.input.addEventListener("change", bookingUpdateSummary);
    bookingFields.checkIn.input.addEventListener("change", function () {
        bookingSetDateLimits();
        const checkIn = bookingStringToDate(bookingFields.checkIn.input.value);
        const checkOut = bookingStringToDate(bookingFields.checkOut.input.value);
        if (checkIn && checkOut && checkOut <= checkIn) {
            bookingFields.checkOut.input.value = "";
        }
        bookingValidateField("checkIn");
        if (bookingFields.checkOut.input.classList.contains("invalid")) bookingValidateField("checkOut");
        bookingUpdateSummary();
    });
    bookingFields.checkOut.input.addEventListener("change", function () {
        bookingValidateField("checkOut");
        bookingUpdateSummary();
    });
    ["name", "email", "phone", "guests"].forEach(function (key) {
        bookingFields[key].input.addEventListener("input", function () {
            if (bookingFields[key].input.classList.contains("invalid")) bookingValidateField(key);
            bookingStatus.textContent = "";
            bookingStatus.classList.remove("error", "success");
        });
        bookingFields[key].input.addEventListener("blur", function () {
            if (bookingFields[key].input.value.trim()) bookingValidateField(key);
        });
    });
    function bookingShowConfirmation(booking) {
        bookingConfirmation.innerHTML = "";
        const title = document.createElement("h4");
        title.textContent = "Booking Confirmed 🎉";
        const ref = document.createElement("p");
        ref.className = "booking-ref";
        ref.textContent = "REFERENCE: " + booking.id;
        const list = document.createElement("dl");
        [
            ["Customer", booking.customerName],
            ["Hotel", booking.hotelName],
            ["Room", booking.roomName],
            ["Check-in", formatBookingDate(booking.checkIn)],
            ["Check-out", formatBookingDate(booking.checkOut)],
            ["Guests", booking.guests],
            ["Nights", booking.nights],
            ["Total Price", formatPrice(booking.totalPrice, booking.currency)]
        ].forEach(function (row) {
            const dt = document.createElement("dt");
            dt.textContent = row[0];
            const dd = document.createElement("dd");
            dd.textContent = row[1];
            list.appendChild(dt);
            list.appendChild(dd);
        });
        const link = document.createElement("a");
        link.href = "#bookingHistorySection";
        link.textContent = "View My Bookings →";
        bookingConfirmation.appendChild(title);
        bookingConfirmation.appendChild(ref);
        bookingConfirmation.appendChild(list);
        bookingConfirmation.appendChild(link);
        bookingConfirmation.hidden = false;
    }
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();
        bookingStatus.classList.remove("error", "success");
        bookingConfirmation.hidden = true;
        const results = Object.keys(bookingFields).map(bookingValidateField);
        if (results.includes(false)) {
            bookingStatus.textContent = "Please correct the highlighted fields and try again.";
            bookingStatus.classList.add("error");
            const firstInvalid = bookingForm.querySelector(".invalid");
            if (firstInvalid) firstInvalid.focus();
            return;
        }
        const hotel = bookingSelectedHotel();
        const room = bookingSelectedRoom(hotel);
        const nights = bookingNights();
        const user = getCurrentUser();
        const booking = {
            id: "SE-" + Date.now().toString(36).toUpperCase(),
            customerName: bookingFields.name.input.value.trim(),
            email: bookingFields.email.input.value.trim().toLowerCase(),
            phone: bookingFields.phone.input.value.trim(),
            hotelId: hotel.id,
            hotelName: hotel.name,
            roomId: room ? room.id : null,
            roomName: room ? room.name : "Standard",
            checkIn: bookingFields.checkIn.input.value,
            checkOut: bookingFields.checkOut.input.value,
            guests: Number(bookingFields.guests.input.value),
            nights: nights,
            pricePerNight: bookingPricePerNight(hotel, room),
            totalPrice: bookingPricePerNight(hotel, room) * nights,
            currency: hotel.currency,
            status: "Confirmed",
            bookingDate: new Date().toISOString(),
            userEmail: user ? user.email : ""
        };
        try {
            let bookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || "[]");
            if (!Array.isArray(bookings)) bookings = [];
            bookings.unshift(booking);
            localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
        } catch (error) {
            bookingStatus.textContent = "Unable to save your booking in this browser. Please try again.";
            bookingStatus.classList.add("error");
            return;
        }
        bookingStatus.textContent = "Thank you, " + booking.customerName.split(" ")[0] +
            "! Your booking has been confirmed successfully.";
        bookingStatus.classList.add("success");
        bookingShowConfirmation(booking);
        bookingForm.reset();
        Object.keys(bookingFields).forEach(function (key) { bookingSetError(key, ""); });
        bookingFields.guests.input.value = 1;
        bookingFillRooms();
        bookingSetDateLimits();
        bookingUpdateSummary();
        bookingPrefillUser();
        displayBookingHistory();
    });
}
function bookingFromDetails() {
    if (!currentHotel || typeof bookingPrefill !== "function") return;
    const guests = Number(guestCountInput.value);
    const nights = Number(nightCountInput.value);
    bookingPrefill({
        hotelId: currentHotel.id,
        roomId: selectedRoom ? selectedRoom.id : null,
        guests: Number.isInteger(guests) && guests >= 1 && guests <= 20 ? guests : null,
        nights: Number.isInteger(nights) && nights >= 1 && nights <= 30 ? nights : null
    });
}
["proceedBookingBtn", "sidebarBookNow"].forEach(function (id) {
    const button = document.getElementById(id);
    if (button) button.addEventListener("click", bookingFromDetails);
});
const calcForm = document.getElementById("calcForm");
if (calcForm) {
    const calcHotel = document.getElementById("calcHotel");
    const calcPrice = document.getElementById("calcPrice");
    const calcNights = document.getElementById("calcNights");
    const calcGuests = document.getElementById("calcGuests");
    const calcErrors = {
        hotel: document.getElementById("calcHotelError"),
        nights: document.getElementById("calcNightsError"),
        guests: document.getElementById("calcGuestsError")
    };
    const calcStatus = document.getElementById("calcStatus");
    const calcOutput = {
        total: document.getElementById("calcTotal"),
        hotel: document.getElementById("calcResultHotel"),
        price: document.getElementById("calcResultPrice"),
        nights: document.getElementById("calcResultNights"),
        rooms: document.getElementById("calcResultRooms")
    };
    let calcLastResult = null;
    function calcSelectedHotel() {
        return hotels.find(function (hotel) { return hotel.id === calcHotel.value; }) || null;
    }
    function calcSetError(field, input, message) {
        calcErrors[field].textContent = message;
        input.classList.toggle("invalid", Boolean(message));
        input.setAttribute("aria-invalid", message ? "true" : "false");
        return !message;
    }
    function calcClearResult() {
        calcLastResult = null;
        calcOutput.total.textContent = "-";
        calcOutput.hotel.textContent = "-";
        calcOutput.price.textContent = "-";
        calcOutput.nights.textContent = "-";
        calcOutput.rooms.textContent = "-";
    }
    function calcUpdatePrice() {
        const hotel = calcSelectedHotel();
        calcPrice.value = hotel ? formatPrice(hotel.price, hotel.currency) + " / night" : "-";
    }
    calcHotel.innerHTML = '<option value="">Select a hotel</option>' + hotels.map(function (hotel) {
        return '<option value="' + hotel.id + '">' + escapeHtml(hotel.name) + " – " +
            escapeHtml(hotel.city) + "</option>";
    }).join("");
    calcHotel.addEventListener("change", function () {
        calcUpdatePrice();
        calcSetError("hotel", calcHotel, "");
        calcClearResult();
    });
    [calcNights, calcGuests].forEach(function (input) {
        input.addEventListener("input", function () {
            input.classList.remove("invalid");
            calcStatus.textContent = "";
            calcStatus.classList.remove("error");
        });
    });
    calcForm.addEventListener("submit", function (event) {
        event.preventDefault();
        calcStatus.classList.remove("error");
        const hotel = calcSelectedHotel();
        const nights = Number(calcNights.value);
        const guests = Number(calcGuests.value);
        const validHotel = calcSetError("hotel", calcHotel, hotel ? "" : "Please select a hotel.");
        const validNights = calcSetError("nights", calcNights,
            calcNights.value !== "" && Number.isInteger(nights) && nights >= 1 && nights <= 30
                ? "" : "Enter whole nights from 1 to 30.");
        const validGuests = calcSetError("guests", calcGuests,
            calcGuests.value !== "" && Number.isInteger(guests) && guests >= 1 && guests <= 20
                ? "" : "Enter whole guests from 1 to 20.");
        if (!validHotel || !validNights || !validGuests) {
            calcClearResult();
            calcStatus.textContent = "Please correct the highlighted fields and try again.";
            calcStatus.classList.add("error");
            return;
        }
        const rooms = Math.ceil(guests / 2);
        const total = hotel.price * nights * rooms;
        calcLastResult = { hotelId: hotel.id, nights: nights, guests: guests };
        calcOutput.total.textContent = formatPrice(total, hotel.currency);
        calcOutput.hotel.textContent = hotel.name;
        calcOutput.price.textContent = formatPrice(hotel.price, hotel.currency);
        calcOutput.nights.textContent = nights;
        calcOutput.rooms.textContent = rooms;
        calcStatus.textContent = "";
    });
    const calcBookBtn = document.getElementById("calcBookBtn");
    calcBookBtn.addEventListener("click", function () {
        const hotel = calcSelectedHotel();
        if (!hotel) {
            calcSetError("hotel", calcHotel, "Please select a hotel first.");
            calcHotel.focus();
            return;
        }
        const guests = Number(calcGuests.value);
        const nights = Number(calcNights.value);
        if (typeof bookingPrefill === "function") {
            bookingPrefill({
                hotelId: hotel.id,
                guests: Number.isInteger(guests) && guests >= 1 && guests <= 20 ? guests : null,
                nights: Number.isInteger(nights) && nights >= 1 && nights <= 30 ? nights : null
            });
        }
    });
}
updateAuthUI();
