
  // Get elements
  const modal = document.getElementById("bookingModal");
  const openModalBtns = document.querySelectorAll(".openModalBtn");
  const closeBtn = document.querySelector(".closeBtn");
  const form = document.getElementById("bookingForm");

  var div = document.querySelector(".cursor");

window.addEventListener("mousemove", (val) => {
    div.style.top = val.clientY + "px";
    div.style.left = val.clientX + "px";

})



  // Open modal
  openModalBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    modal.style.display = "block";
  });
});

  // Close modal
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Close modal when clicking outside content
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  // Form validation
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent page reload

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("date").value;

    if (!name || !email || !destination || !date) {
      alert("⚠️ Please fill out all fields!");
      return;
    }

    // Example success
    alert(`✅ Thank you, ${name}! Your tour booking for ${destination} on ${date} has been submitted.`);
    form.reset();
    modal.style.display = "none";
  });


  const form1 = document.querySelector(".contactForm");
  const successMessage = document.querySelector(".successMessage");

  form1.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent reload

    const name = document.querySelector(".name").value.trim();
    const email = document.querySelector(".email").value.trim();
    const subject = document.querySelector(".subject").value.trim();
    const message = document.querySelector(".message").value.trim();

    // Validate empty fields
    if (!name || !email || !subject || !message) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    // Validate email format
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      alert("⚠️ Please enter a valid email address.");
      return;
    }

    // Show success message
    successMessage.style.display = "block";

    // Clear form fields
    form1.reset();
  });
//responsive nav
 let navbar = document.querySelector(".navbar");
  let menuIcon = document.getElementById("menu-icon");

  menuIcon.addEventListener("click", () => {
    navbar.style.display = (navbar.style.display === "block") ? "none" : "block";
  });
  let links = navbar.querySelectorAll("a");
    links.forEach(link => {
      link.addEventListener("click", () => {
        navbar.style.display = "none";
      });
    });



