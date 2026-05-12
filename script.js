document.addEventListener("DOMContentLoaded", function () {

  // HAMBURGER MENU
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }

  // WHATSAPP FORM
  const form = document.getElementById("whatsapp-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const phone = document.getElementById("phone").value;
      const email = document.getElementById("email").value;
      const location = document.getElementById("location").value;
      const problem = document.getElementById("problem").value;

      const message =
`Hello CHAK TECH,

I would like to book a repair service.

Name: ${name}
Phone: ${phone}
Email: ${email}
Location: ${location}

Problem Description:
${problem}`;
      const whatsappNumber = "2348169699208";

      const whatsappURL =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

      window.open(whatsappURL, "_blank");
    });
  }

});