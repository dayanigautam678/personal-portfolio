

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


const hotelSearch=document.getElementById("hotelSearch");
const sortHotels=document.getElementById("sortHotels");
const hotelGrid=document.getElementById("hotelGrid");
const hotelMessage=document.getElementById("hotelMessage");
const noResults=document.getElementById("noResults");
const hotelModal=document.getElementById("hotelModal");
const closeModal=document.getElementById("closeModal");
const modalTitle=document.getElementById("modalTitle");
const modalCity=document.getElementById("modalCity");
const modalDescription=document.getElementById("modalDescription");
const modalPrice=document.getElementById("modalPrice");
const hotelCards=hotelGrid?Array.from(hotelGrid.querySelectorAll(".hotel-card")):[];

function displayHotels(){
    if(!hotelGrid||!hotelSearch||!sortHotels)return;
    const searchValue=hotelSearch.value.toLowerCase().trim();
    const sortValue=sortHotels.value;
    let filteredHotels=hotelCards.filter(function(hotel){
        const name=hotel.dataset.name.toLowerCase();
        const city=hotel.dataset.city.toLowerCase();
        return name.includes(searchValue)||city.includes(searchValue);
    });
    if(sortValue==="low")filteredHotels.sort(function(a,b){return Number(a.dataset.price)-Number(b.dataset.price)});
    if(sortValue==="high")filteredHotels.sort(function(a,b){return Number(b.dataset.price)-Number(a.dataset.price)});
    hotelGrid.innerHTML="";
    filteredHotels.forEach(function(hotel){hotelGrid.appendChild(hotel)});
    hotelMessage.textContent=filteredHotels.length+" hotels found.";
    noResults.hidden=filteredHotels.length!==0;
}

if(hotelSearch)hotelSearch.addEventListener("input",displayHotels);
if(sortHotels)sortHotels.addEventListener("change",displayHotels);

if(hotelGrid){
    hotelGrid.addEventListener("click",function(event){
        const detailsButton=event.target.closest(".details-btn");
        if(detailsButton){
            const hotel=detailsButton.closest(".hotel-card");
            modalTitle.textContent=hotel.dataset.name;
            modalCity.textContent=hotel.dataset.city+", India";
            modalDescription.textContent=hotel.querySelector(".hotel-info p").textContent.trim();
            modalPrice.textContent="₹"+Number(hotel.dataset.price).toLocaleString("en-IN")+" / night";
            hotelModal.style.display="flex";
        }
        const bookButton=event.target.closest(".book-btn");
        if(bookButton){
            const hotel=bookButton.closest(".hotel-card");
            const hotelPrice=Number(hotel.dataset.price).toLocaleString("en-IN");
            alert("You selected "+hotel.dataset.name+"\nPrice: ₹"+hotelPrice+" per night.\n\nBooking system will be available soon!");
        }
    });
}

function hideHotelModal(){if(hotelModal)hotelModal.style.display="none";}
if(closeModal)closeModal.addEventListener("click",hideHotelModal);
if(hotelModal)hotelModal.addEventListener("click",function(event){if(event.target===hotelModal)hideHotelModal()});
document.addEventListener("keydown",function(event){if(event.key==="Escape")hideHotelModal()});
displayHotels();
