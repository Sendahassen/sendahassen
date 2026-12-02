
let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    let result = document.getElementById("result");

    result.textContent = "Thank you " + name + "! Your message was received.";

    form.reset();

});
