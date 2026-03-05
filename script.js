const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function(e) {

e.preventDefault();

const data = new FormData(form);

fetch("https://formsubmit.co/ajax/gurugur1225@gmail.com", {
method: "POST",
body: data
})
.then(response => response.json())
.then(data => {

status.innerHTML = "✅ Message Sent Successfully!";
form.reset();

})
.catch(error => {

status.innerHTML = "❌ Something went wrong.";

});

});