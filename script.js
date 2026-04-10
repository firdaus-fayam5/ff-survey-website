// F & F Survey Company - script.js
// This is a standalone reference of the JavaScript logic used in the React app.
// In the deployed React app, this logic is built into the components.

document.addEventListener("DOMContentLoaded", function () {

  // ===== Smooth Scroll Navigation =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // ===== Mobile Menu Toggle =====
  var menuBtn = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      mobileNav.classList.toggle("hidden");
    });
  }

  // ===== Form Validation & Submission =====
  var form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var fullname = form.querySelector('[name="fullname"]').value.trim();
      var email = form.querySelector('[name="email"]').value.trim();
      var location = form.querySelector('[name="location"]').value.trim();
      var surveytype = form.querySelector('[name="surveytype"]').value.trim();
      var details = form.querySelector('[name="details"]').value.trim();

      // Validation
      if (!fullname || !email || !location || !surveytype) {
        alert("Please fill in all required fields (Full Name, Email, Location, Type of Survey).");
        return;
      }

      // Email format check
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      // Disable button while submitting
      var submitBtn = form.querySelector('input[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.value = "Submitting...";

      // Send to backend (Supabase via REST API)
      // Replace SUPABASE_URL and SUPABASE_ANON_KEY with your actual values
      var SUPABASE_URL = "YOUR_SUPABASE_URL";
      var SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

      fetch(SUPABASE_URL + "/rest/v1/survey_requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: "Bearer " + SUPABASE_ANON_KEY,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          full_name: fullname,
          email: email,
          location: location,
          survey_type: surveytype,
          details: details || null,
        }),
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Submission failed");
          alert("Your survey request has been submitted! We'll get back to you shortly.");
          form.reset();
        })
        .catch(function () {
          alert("Failed to submit. Please try again later.");
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.value = "Submit Request";
        });
    });
  }
});
