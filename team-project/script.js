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
    }
];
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