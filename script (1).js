/* =========================================
   Hope Hands Foundation - Simple JavaScript
   Beginner-friendly JS for interactive parts
   ========================================= */

// 1. Mobile Navigation Toggle
function toggleMenu() {
  var nav = document.getElementById("navLinks");
  if (nav) {
    nav.classList.toggle("show");
  }
}

// 2. Hero Banner Slider (Home Page)
var currentSlide = 0;

function showSlide(index) {
  var slides = document.querySelectorAll(".slide");
  var dots = document.querySelectorAll(".dot");
  if (slides.length === 0) return;

  if (index >= slides.length) currentSlide = 0;
  else if (index < 0) currentSlide = slides.length - 1;
  else currentSlide = index;

  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
    if (dots[i]) dots[i].classList.remove("active");
  }

  slides[currentSlide].classList.add("active");
  if (dots[currentSlide]) dots[currentSlide].classList.add("active");
}

function changeSlide(step) {
  showSlide(currentSlide + step);
}

// Auto-change hero slide every 5 seconds
if (document.querySelectorAll(".slide").length > 0) {
  setInterval(function () {
    changeSlide(1);
  }, 5000);
}

// 3. Newsletter Subscription
function subscribeNewsletter(event) {
  event.preventDefault();
  var emailInput = document.getElementById("newsletterEmail");
  var msg = document.getElementById("newsletterMsg");
  if (emailInput && msg) {
    msg.style.display = "block";
    msg.innerHTML =
      "Thank you for subscribing! Updates will be sent to <strong>" +
      emailInput.value +
      "</strong>.";
    emailInput.value = "";
  }
}

// 4. Filter Cards by Category (Campaigns, Gallery, Blog)
function filterItems(category, btnElement, itemSelector) {
  var items = document.querySelectorAll(itemSelector);
  var buttons = document.querySelectorAll(".filter-btn");

  for (var b = 0; b < buttons.length; b++) {
    buttons[b].classList.remove("active");
  }
  if (btnElement) {
    btnElement.classList.add("active");
  }

  for (var i = 0; i < items.length; i++) {
    var itemCat = items[i].getAttribute("data-category");
    if (category === "all" || itemCat === category) {
      items[i].style.display = "block";
    } else {
      items[i].style.display = "none";
    }
  }
}

// 5. Simple Modal Helper (Campaign Details, Project Details, Lightbox)
function openModal(title, bodyHtml) {
  var modal = document.getElementById("infoModal");
  var modalTitle = document.getElementById("modalTitle");
  var modalBody = document.getElementById("modalBody");
  if (modal && modalTitle && modalBody) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modal.style.display = "block";
  }
}

function closeModal() {
  var modal = document.getElementById("infoModal");
  if (modal) {
    modal.style.display = "none";
  }
}

window.onclick = function (event) {
  var modal = document.getElementById("infoModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

// 6. Event Registration
function selectEventForForm(eventName) {
  var select = document.getElementById("eventSelect");
  if (select) {
    select.value = eventName;
    select.scrollIntoView({ behavior: "smooth" });
  }
}

function submitEventRegistration(event) {
  event.preventDefault();
  var name = document.getElementById("regName").value;
  var evName = document.getElementById("eventSelect").value;
  var msg = document.getElementById("eventRegMsg");
  msg.style.display = "block";
  msg.innerHTML =
    "<strong>Registration Successful!</strong> Thank you, " +
    name +
    ". Your seat is booked for <strong>" +
    evName +
    "</strong>.";
  event.target.reset();
}

// 7. Volunteer Registration, Hours & Certificate
function submitVolunteer(event) {
  event.preventDefault();
  var name = document.getElementById("volName").value;
  var msg = document.getElementById("volRegMsg");
  msg.style.display = "block";
  msg.innerHTML =
    "<strong>Welcome to Hope Hands, " +
    name +
    "!</strong> Our coordinator will contact you within 2 days with your activity schedule.";
  event.target.reset();
}

function addVolunteerHours(event) {
  event.preventDefault();
  var vName = document.getElementById("hourVolName").value;
  var activity = document.getElementById("hourActivity").value;
  var hrs = document.getElementById("hourCount").value;
  var tableBody = document.getElementById("hoursTableBody");
  if (tableBody) {
    var row = document.createElement("tr");
    row.innerHTML =
      "<td>" +
      vName +
      "</td><td>" +
      activity +
      "</td><td>" +
      hrs +
      " hrs</td><td>Verified</td>";
    tableBody.appendChild(row);
    event.target.reset();
  }
}

function updateCertificate() {
  var nameInput = document.getElementById("certNameInput").value || "Rohan Verma";
  var hrsInput = document.getElementById("certHoursInput").value || "40";
  document.getElementById("certStudentName").textContent = nameInput;
  document.getElementById("certHoursText").textContent = hrsInput + " hours";
}

// 8. Donation Module & Receipt Generator
var donationType = "One-Time";

function setDonationType(type, btn) {
  donationType = type;
  var buttons = document.querySelectorAll(".type-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  btn.classList.add("active");
}

function selectAmount(amount, btn) {
  var buttons = document.querySelectorAll(".amt-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  if (btn) btn.classList.add("active");
  var customInput = document.getElementById("donationAmount");
  if (customInput) customInput.value = amount;
}

function generateReceipt(event) {
  event.preventDefault();
  var donorName = document.getElementById("donorName").value;
  var donorEmail = document.getElementById("donorEmail").value;
  var donorPhone = document.getElementById("donorPhone").value;
  var category = document.getElementById("donationCategory").value;
  var amount = document.getElementById("donationAmount").value;

  if (!amount || amount <= 0) {
    alert("Please select or enter a valid donation amount.");
    return;
  }

  var receiptId = "HHF-" + Math.floor(100000 + Math.random() * 900000);
  var today = new Date().toLocaleDateString();

  document.getElementById("rId").textContent = receiptId;
  document.getElementById("rDate").textContent = today;
  document.getElementById("rName").textContent = donorName;
  document.getElementById("rEmail").textContent = donorEmail + " | " + donorPhone;
  document.getElementById("rType").textContent = donationType;
  document.getElementById("rCategory").textContent = category;
  document.getElementById("rAmount").textContent = "Rs. " + amount;

  var receiptBox = document.getElementById("receiptBox");
  receiptBox.style.display = "block";
  receiptBox.scrollIntoView({ behavior: "smooth" });
}

// 9. Blog Search
function searchBlogPosts() {
  var query = document.getElementById("blogSearchInput").value.toLowerCase();
  var posts = document.querySelectorAll(".blog-card");
  var found = 0;

  for (var i = 0; i < posts.length; i++) {
    var text = posts[i].textContent.toLowerCase();
    if (text.indexOf(query) !== -1) {
      posts[i].style.display = "block";
      found++;
    } else {
      posts[i].style.display = "none";
    }
  }

  var noResult = document.getElementById("noBlogResult");
  if (noResult) {
    noResult.style.display = found === 0 ? "block" : "none";
  }
}

// 10. Contact Form & FAQ Toggle
function submitContactForm(event) {
  event.preventDefault();
  var name = document.getElementById("contactName").value;
  var msg = document.getElementById("contactMsg");
  msg.style.display = "block";
  msg.innerHTML =
    "Thank you, <strong>" +
    name +
    "</strong>! Your message has been received. Our team will reply soon.";
  event.target.reset();
}

function toggleFaq(btn) {
  var item = btn.parentElement;
  item.classList.toggle("open");
}
