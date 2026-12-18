// Kalender: Man kan ikke vælge en dato i fortiden

const dateInput = document.querySelector("#date");

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;

// Formular: Bekræftelse ved indsendelse

const bookingForm = document.querySelector("#bookingForm");
const confirmation = document.querySelector("#confirmation");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#name").value;

  confirmation.textContent = `Tak ${name}! Din reservation er klar til at blive behandlet.`;

  bookingForm.reset();
});
