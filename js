// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});
// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});
// PREVENT PAST APPOINTMENT DATES
const dateInput = document.getElementById("date");
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];
dateInput.min = localToday;
// APPOINTMENT BOOKING
const bookingForm = document.getElementById("booking-form");
bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const location = document.getElementById("location").value.trim();
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("booking-status");
    if (!name || !phone || !email || !service || !date || !time || !location) {
        status.textContent = "Please complete all required fields.";
        return;
    }
    const selectedDate = new Date(date + "T00:00:00");
    const currentDate = new Date(localToday + "T00:00:00");
    if (selectedDate < currentDate) {
        status.textContent = "Please select a valid appointment date.";
        return;
    }
    // BUSINESS WHATSAPP NUMBER
    const whatsappNumber = "2347060877820";
    // BOOKING MESSAGE
    const bookingMessage = `
Hello Ellamour's Beauty!
I would like to book a makeup appointment.
Name: ${name}
Phone: ${phone}
Email: ${email}
Service: ${service}
Date: ${date}
Time: ${time}
Location: ${location}
Additional Information: ${message}
Please confirm if this appointment is available.
Thank you!
`;
    // OPEN WHATSAPP
    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(bookingMessage);
    status.textContent = "Opening WhatsApp to send your appointment request...";
    window.open(whatsappURL, "_blank");
    bookingForm.reset();
    dateInput.min = localToday;
});
