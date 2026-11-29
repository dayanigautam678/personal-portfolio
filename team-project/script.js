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
const hotelSearch = document.getElementById("hotelSearch");
const sortHotels = document.getElementById("sortHotels");
const hotelGrid = document.getElementById("hotelGrid");
const hotelMessage = document.getElementById("hotelMessage");
const noResults = document.getElementById("noResults");
const hotelDetails = document.getElementById("hotelDetails");
const roomContainer = document.getElementById("roomContainer");
const bookNowBtn = document.getElementById("bookNowBtn");
let currentHotel = null;
let selectedRoom = null;
function formatPrice(price, currency) {
    const info = currencies[currency];
    return info.symbol + Number(price).toLocaleString(info.locale);
}
function createHotelCard(hotel) {
    return `
        <div class="hotel-card" data-id="${hotel.id}">
            <img src="${hotel.images[0].replace("w=1200", "w=800")}" alt="${hotel.name}">
            <div class="hotel-info">
                <div class="hotel-meta"><span>${(hotel.city + ", " + hotel.country).toUpperCase()}</span><b>★ ${hotel.rating}</b></div>
                <h3>${hotel.name}</h3>
                <p>${hotel.summary || hotel.description}</p>
                <div class="hotel-price">${formatPrice(hotel.price, hotel.currency)} <small>/ night</small></div>
                <button class="hotel-btn hotel-btn-dark details-btn" type="button">View Details</button>
                <button class="hotel-btn hotel-btn-gold book-btn" type="button">Book Now →</button>
            </div>
        </div>
    `;
}
function comparePrice(a, b, direction) {
    if (a.currency !== b.currency) return a.currency < b.currency ? -1 : 1;
    return direction * (a.price - b.price);
}
function displayHotels() {
    if (!hotelGrid || !hotelSearch || !sortHotels) return;
    const searchValue = hotelSearch.value.toLowerCase().trim();
    const sortValue = sortHotels.value;
    const filteredHotels = hotels.filter(function (hotel) {
        return hotel.name.toLowerCase().includes(searchValue) || hotel.city.toLowerCase().includes(searchValue);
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
    document.getElementById("selectedRoomPrice").textContent = formatPrice(selectedRoom.price, currentHotel.currency);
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
    document.getElementById("startingPrice").textContent = formatPrice(hotel.price, hotel.currency);
    document.getElementById("hotelDescription").textContent = hotel.description;
    document.getElementById("mainImage").src = hotel.images[0];
    document.getElementById("sideImage1").src = hotel.images[1];
    document.getElementById("sideImage2").src = hotel.images[2];
    document.getElementById("sideImage3").src = hotel.images[3];
    document.getElementById("facilitiesCard").hidden = !hotel.facilities;
    document.getElementById("roomsCard").hidden = !hotel.rooms;
    document.getElementById("selectedRoomBlock").hidden = !hotel.rooms;
    if (hotel.facilities) displayFacilities(hotel);
    if (hotel.rooms) {
        displayRooms(hotel);
        selectRoom(hotel.rooms[0].id);
    } else {
        document.getElementById("selectedRoomPrice").textContent = formatPrice(hotel.price, hotel.currency);
    }
    document.body.classList.add("details-open");
    window.scrollTo({ top: 0, behavior: "instant" });
}
function closeDetails() {
    document.body.classList.remove("details-open");
    currentHotel = null;
    selectedRoom = null;
}
if (hotelSearch) hotelSearch.addEventListener("input", displayHotels);
if (sortHotels) sortHotels.addEventListener("change", displayHotels);
if (hotelGrid) {
    hotelGrid.addEventListener("click", function (event) {
        const card = event.target.closest(".hotel-card");
        if (!card) return;
        const hotel = hotels.find(function (item) {
            return item.id === card.dataset.id;
        });
        if (event.target.closest(".details-btn")) openDetails(hotel.id);
        if (event.target.closest(".book-btn")) {
            alert("You selected " + hotel.name + "\nPrice: " + formatPrice(hotel.price, hotel.currency) + " per night.\n\nBooking system will be available soon!");
        }
    });
}
if (roomContainer) {
    roomContainer.addEventListener("click", function (event) {
        const button = event.target.closest(".select-room-btn");
        if (button) selectRoom(Number(button.dataset.roomId));
    });
}
if (bookNowBtn) {
    bookNowBtn.addEventListener("click", function () {
        if (!currentHotel) return;
        if (currentHotel.rooms && !selectedRoom) {
            alert("Please select a room first.");
            return;
        }
        saveBookingDraft();
        const roomText = selectedRoom ? " (" + selectedRoom.name + ")" : "";
        const price = selectedRoom ? selectedRoom.price : currentHotel.price;
        alert("You selected " + currentHotel.name + roomText + "\nPrice: " + formatPrice(price, currentHotel.currency) + " per night.\n\nBooking system will be available soon!");
    });
}
document.addEventListener("click", function (event) {
    const link = event.target.closest('a[href^="#"]');
    if (link && document.body.classList.contains("details-open")) closeDetails();
});
displayHotels();