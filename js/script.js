function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  let page = document.getElementById(id);
  if (page) {
    page.classList.add('active');
    window.scrollTo(0, 0);
  }
}

function goHome() {
  window.location.href = "../home.html";
}

function confirmBooking() {
  alert("Booking Confirmed!");
}

function goToRooms() {
  window.location.href = "src/rooms.html";
}

function Rooms() {
  window.location.href = 'rooms.html';
}

function populateRoomsFromStorage() {
  let data = JSON.parse(localStorage.getItem('bookingData')) || {};
  if (data.singleRooms !== undefined) document.getElementById('singleRooms').innerText = data.singleRooms;
  if (data.doubleRooms !== undefined) document.getElementById('doubleRooms').innerText = data.doubleRooms;
  if (data.goldRooms !== undefined) document.getElementById('goldRooms').innerText = data.goldRooms;
  if (data.premiumRooms !== undefined) document.getElementById('premiumRooms').innerText = data.premiumRooms;
  if (data.dormRooms !== undefined) document.getElementById('dormRooms').innerText = data.dormRooms;
  if (data.singleGuests !== undefined) document.getElementById('singleGuests').innerText = data.singleGuests;
  if (data.doubleGuests !== undefined) document.getElementById('doubleGuests').innerText = data.doubleGuests;
  if (data.goldGuests !== undefined) document.getElementById('goldGuests').innerText = data.goldGuests;
  if (data.premiumGuests !== undefined) document.getElementById('premiumGuests').innerText = data.premiumGuests;
  if (data.dormGuests !== undefined) document.getElementById('dormGuests').innerText = data.dormGuests;
  if (data.checkin) document.getElementById('checkin').value = data.checkin;
  if (data.checkout) document.getElementById('checkout').value = data.checkout;
}

// Change room and guest count
function changeValue(id, amount) {
  let element = document.getElementById(id);
  if (!element) return;

  let currentValue = parseInt(element.innerText) || 0;
  let newValue = currentValue + amount;

  if (newValue < 0) {
    newValue = 0;
  }

  element.innerText = newValue;

  if (id === 'singleRooms') {
    document.getElementById('singleGuests').innerText = newValue;
  } else if (id === 'doubleRooms') {
    document.getElementById('doubleGuests').innerText = newValue * 2;
  } else if (id === 'goldRooms') {
    document.getElementById('goldGuests').innerText = newValue * 2;
  } else if (id === 'premiumRooms') {
    document.getElementById('premiumGuests').innerText = newValue * 2;
  } else if (id === 'dormRooms') {
    document.getElementById('dormGuests').innerText = newValue;
  }
}

// Proceed to checkout
function goToCheckout() {
  let singleRooms = parseInt(document.getElementById('singleRooms').innerText) || 0;
  let singleGuests = parseInt(document.getElementById('singleGuests').innerText) || 0;
  let doubleRooms = parseInt(document.getElementById('doubleRooms').innerText) || 0;
  let doubleGuests = parseInt(document.getElementById('doubleGuests').innerText) || 0;
  let goldRooms = parseInt(document.getElementById('goldRooms').innerText) || 0;
  let goldGuests = parseInt(document.getElementById('goldGuests').innerText) || 0;
  let premiumRooms = parseInt(document.getElementById('premiumRooms').innerText) || 0;
  let premiumGuests = parseInt(document.getElementById('premiumGuests').innerText) || 0;
  let dormRooms = parseInt(document.getElementById('dormRooms').innerText) || 0;
  let dormGuests = parseInt(document.getElementById('dormGuests').innerText) || 0;

  let checkin = document.getElementById('checkin').value;
  let checkout = document.getElementById('checkout').value;

  if (singleRooms === 0 && doubleRooms === 0 && goldRooms === 0 && premiumRooms === 0 && dormRooms === 0) {
    alert('Please select at least one room or dormitory bed!');
    return;
  }

  if (!checkin || !checkout) {
    alert('Please select check-in and check-out dates!');
    return;
  }

  if (new Date(checkin) >= new Date(checkout)) {
    alert('Check-out date must be after check-in date!');
    return;
  }

  let totalRooms = singleRooms + doubleRooms + goldRooms + premiumRooms + dormRooms;
  let totalGuests = singleGuests + doubleGuests + goldGuests + premiumGuests + dormGuests;

  if (totalGuests === 0) {
    alert('Please select at least one guest!');
    return;
  }

  let bookingData = {
    singleRooms: singleRooms,
    singleGuests: singleGuests,
    doubleRooms: doubleRooms,
    doubleGuests: doubleGuests,
    goldRooms: goldRooms,
    goldGuests: goldGuests,
    premiumRooms: premiumRooms,
    premiumGuests: premiumGuests,
    dormRooms: dormRooms,
    dormGuests: dormGuests,
    totalRooms: totalRooms,
    totalGuests: totalGuests,
    checkin: checkin,
    checkout: checkout
  };

  localStorage.setItem('bookingData', JSON.stringify(bookingData));
  window.location.href = 'bookingConfirmation.html';
}

let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName('mySlides');
  let dots = document.getElementsByClassName('dot');
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(' active', '');
  }

  if (slides.length > 0) {
    slides[slideIndex - 1].style.display = 'block';
  }
  if (dots.length > 0) {
    dots[slideIndex - 1].className += ' active';
  }

  setTimeout(showSlides, 2000);
}

let slideIndex1 = 1;
showSlidess(slideIndex1);

function plusSlides(n) {
  showSlidess(slideIndex1 += n);
}

function currentSlide(n) {
  showSlidess(slideIndex1 = n);
}

function showSlidess(n) {
  let a;
  let slidesa = document.getElementsByClassName('mySlides');
  let dotsa = document.getElementsByClassName('demo');
  let captionText = document.getElementById('caption');

  if (slidesa.length === 0) return;

  if (n > slidesa.length) {
    slideIndex1 = 1;
  }
  if (n < 1) {
    slideIndex1 = slidesa.length;
  }

  for (a = 0; a < slidesa.length; a++) {
    slidesa[a].style.display = 'none';
  }

  for (a = 0; a < dotsa.length; a++) {
    dotsa[a].className = dotsa[a].className.replace(' active', '');
  }

  slidesa[slideIndex1 - 1].style.display = 'block';
  if (dotsa.length > 0) {
    dotsa[slideIndex1 - 1].className += ' active';
    captionText.innerHTML = dotsa[slideIndex1 - 1].alt;
  }
}

function myFunction(imgs) {
  var expandImg = document.getElementById('expandedImg');
  var imgText1 = document.getElementById('imgtext1');
  if (!expandImg || !imgText1) return;
  expandImg.src = imgs.src;
  imgText1.innerHTML = imgs.alt;
  expandImg.parentElement.style.display = 'block';
}

function initFlatpickr() {
  if (typeof flatpickr !== 'function') return;

  let checkin = document.getElementById('checkin');
  let checkout = document.getElementById('checkout');

  if (checkin) {
    flatpickr('#checkin', {
      dateFormat: 'Y-m-d',
      minDate: "today",
      allowInput: false,
      onChange: function(selectedDates) {
        if (!selectedDates[0] || !checkout) return;
        let nextDate = new Date(selectedDates[0].getTime() + 86400000);
        checkout._flatpickr.set('minDate', nextDate); // checkout can't be before next day
        checkout._flatpickr.setDate(nextDate);
      }
    });
  }

  if (checkout) {
    flatpickr('#checkout', {
      dateFormat: 'Y-m-d',
      minDate: new Date().fp_incr(1) // minimum = tomorrow
    });
  }
}

function renderConfirmationDetails() {
  let bookingIDElement = document.getElementById('bookingID');
  let container = document.getElementById('confirmationDetails');
  if (!container) return;

  let confirmationData = JSON.parse(localStorage.getItem('confirmationData')) || {};
  let bookingID = confirmationData.bookingID || localStorage.getItem('bookingID');
  let data = confirmationData.bookingData || JSON.parse(localStorage.getItem('bookingData')) || {};

  if (bookingIDElement) {
    bookingIDElement.innerText = bookingID ? `Booking ID: ${bookingID}` : 'Booking ID not found';
  }

  if (!data.checkin || !data.checkout || (data.totalRooms === 0 && data.totalGuests === 0 && data.dormGuests === 0 && data.singleGuests === 0 && data.doubleGuests === 0 && data.goldGuests === 0 && data.premiumGuests === 0)) {
    container.innerHTML = '<p>No booking summary available.</p>';
    return;
  }

  let prices = {
    single: 1799,
    double: 2499,
    gold: 4999,
    premium: 7999,
    dorm: 1199
  };

  let checkin = new Date(data.checkin);
  let checkout = new Date(data.checkout);
  let nights = Math.round((checkout - checkin) / (1000 * 60 * 60 * 24));
  if (nights <= 0) {
    container.innerHTML = '<p>Invalid booking dates.</p>';
    return;
  }

  let total = 0;
  let detailCards = '';

  function addDetailCard(title, description, price, rooms, guests, perPerson = false) {
    let quantity = perPerson ? guests : rooms;
    if (quantity <= 0) return;
    let cost = quantity * price * nights;
    total += cost;
    let imageSrc = '../images/singlebed.jpg';
    if (title.includes('Double Bed Room - Silver')) {
      imageSrc = '../images/silverroom.jpeg';
    } else if (title.includes('Double Bed Room - Gold')) {
      imageSrc = '../images/goldroom.jpeg';
    } else if (title.includes('Double Bed Room - Premium')) {
      imageSrc = '../images/premiumroom.jpeg';
    } else if (title === 'Dormitory') {
      imageSrc = '../images/dormitory.avif';
    }
    detailCards += `
      <div class="room-card-cart" style="margin-top: 0;">
        <img src="${imageSrc}" alt="${title}">
        <div class="room-details">
          <h4>${title}</h4>
          <p><strong>Category:</strong> ${title}</p>
          <p>${description}</p>
          <p><strong>Rate:</strong> ₹${price}${perPerson ? ' / person' : ' / night'}</p>
          <p><strong>${perPerson ? 'Guests' : 'Rooms'}:</strong> ${perPerson ? guests : rooms}</p>
        </div>
        <div class="room-price">₹${cost}</div>
      </div>
    `;
  }

  addDetailCard('Single Bed Room', 'Perfect for solo riders with comfort.', prices.single, data.singleRooms, data.singleGuests);
  addDetailCard('Double Bed Room - Silver', 'Ideal for couples and friends.', prices.double, data.doubleRooms, data.doubleGuests);
  addDetailCard('Double Bed Room - Gold', 'Premium comfort for a luxurious stay.', prices.gold, data.goldRooms, data.goldGuests);
  addDetailCard('Double Bed Room - Premium', 'Top-tier luxury experience with best amenities.', prices.premium, data.premiumRooms, data.premiumGuests);
  addDetailCard('Dormitory', 'Best for groups (per person pricing).', prices.dorm, data.dormRooms, data.dormGuests, true);

  let gst = total * 0.18;
  let finalTotal = total + gst;

  container.innerHTML = `
    <div class="booking-summary">
      <p><strong>Check-in:</strong> ${data.checkin}</p>
      <p><strong>Check-out:</strong> ${data.checkout}</p>
      <p><strong>Total Nights:</strong> ${nights}</p>
      <p><strong>Rooms:</strong> ${data.totalRooms}</p>
      <p><strong>Guests:</strong> ${data.totalGuests}</p>
      <hr>
    </div>
    ${detailCards}
    <div class="booking-summary">
      <p><strong>Subtotal:</strong> ₹${total}</p>
      <p><strong>GST (18%):</strong> ₹${gst.toFixed(0)}</p>
      <p><strong>Total Paid:</strong> ₹${finalTotal.toFixed(0)}</p>
    </div>
  `;
}

function renderBookingDetails() {
  let container = document.getElementById('bookingDetails');
  if (!container) return;

  let data = JSON.parse(localStorage.getItem('bookingData')) || {};
  container.innerHTML = '';

  if (!data.checkin || !data.checkout || (data.totalRooms === 0 && data.totalGuests === 0 && data.dormGuests === 0 && data.singleGuests === 0 && data.doubleGuests === 0 && data.goldGuests === 0 && data.premiumGuests === 0)) {
    container.innerHTML = '<p>No booking found</p>';
    return;
  }

  let prices = {
    single: 1799,
    double: 2499,
    gold: 4999,
    premium: 7999,
    dorm: 1199
  };

  let checkin = new Date(data.checkin);
  let checkout = new Date(data.checkout);
  let nights = Math.round((checkout - checkin) / (1000 * 60 * 60 * 24));

  if (nights <= 0) {
    container.innerHTML = '<p>Invalid dates selected</p>';
    return;
  }

  let total = 0;

  container.innerHTML += `
    <div class="booking-summary">
      <p><strong>Check-in:</strong> ${data.checkin}</p>
      <p><strong>Check-out:</strong> ${data.checkout}</p>
      <p><strong>Total Nights:</strong> ${nights}</p>
    </div>
  `;

  function addCard(title, description, image, price, rooms, guests, perPerson = false) {
    let quantity = perPerson ? guests : rooms;
    if (quantity <= 0) return;

    let cost = quantity * price * nights;
    total += cost;

    container.innerHTML += `
      <div class="room-card-cart">
        <img src="${image}" alt="${title}">
        <div class="room-details">
          <h4>${title}</h4>
          <p><strong>Category:</strong> ${title}</p>
          <p>${description}</p>
          <p><strong>Dates:</strong> ${data.checkin} to ${data.checkout}</p>
          <p><strong>Rate:</strong> ₹${price}${perPerson ? ' / person' : ' / night'}</p>
          <p><strong>Nights:</strong> ${nights}</p>
          ${perPerson ? `<p><strong>Guests:</strong> ${guests}</p>` : `<p><strong>Rooms:</strong> ${rooms}</p><p><strong>Guests:</strong> ${guests}</p>`}
        </div>
        <div class="room-price">₹${cost}</div>
      </div>
    `;
  }

  if (data.singleRooms > 0) {
    addCard('Single Bed Room', 'Perfect for solo riders with comfort.', '../images/singlebed.jpg', prices.single, data.singleRooms, data.singleGuests);
  }
  if (data.doubleRooms > 0) {
    addCard('Double Bed Room - Silver', 'Ideal for couples and friends.', '../images/silverroom.jpeg', prices.double, data.doubleRooms, data.doubleGuests);
  }
  if (data.goldRooms > 0) {
    addCard('Double Bed Room - Gold', 'Premium comfort for a luxurious stay.', '../images/goldroom.jpeg', prices.gold, data.goldRooms, data.goldGuests);
  }
  if (data.premiumRooms > 0) {
    addCard('Double Bed Room - Premium', 'Top-tier luxury experience with best amenities.', '../images/premiumroom.jpeg', prices.premium, data.premiumRooms, data.premiumGuests);
  }
  if (data.dormGuests > 0) {
    addCard('Dormitory', 'Best for groups (per person pricing).', '../images/dormitory.avif', prices.dorm, data.dormRooms, data.dormGuests, true);
  }

  let gst = total * 0.18;
  let finalTotal = total + gst;

  let subtotalText = document.getElementById('subtotalText');
  let gstText = document.getElementById('gstText');
  let totalText = document.getElementById('totalText');

  if (subtotalText) subtotalText.innerText = `Subtotal: ₹${total}`;
  if (gstText) gstText.innerText = `GST (18%): ₹${gst.toFixed(0)}`;
  if (totalText) totalText.innerText = `Total: ₹${finalTotal.toFixed(0)}`;
}

function init() {
  initFlatpickr();
  if (document.getElementById('bookingDetails')) {
    renderBookingDetails();
  }
  if (document.getElementById('confirmationDetails')) {
    renderConfirmationDetails();
  }
  if (document.getElementById('singleRooms')) {
    populateRoomsFromStorage();
  }
}

document.addEventListener('DOMContentLoaded', init);

function makePayment() {
  let bookingData = JSON.parse(localStorage.getItem('bookingData')) || {};
  if (!bookingData || !bookingData.totalRooms || bookingData.totalRooms === 0 || !bookingData.totalGuests || bookingData.totalGuests === 0) {
    alert('No booking card details available. Please select rooms and guests before payment.');
    return;
  }

  let bookingID = 'HDH' + Math.floor(Math.random() * 1000000);
  localStorage.setItem('bookingID', bookingID);
  localStorage.setItem('confirmationData', JSON.stringify({ bookingID, bookingData }));
  localStorage.removeItem('bookingData');
  window.location.href = 'confirmation.html';
}
