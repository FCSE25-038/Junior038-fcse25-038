document.addEventListener("DOMContentLoaded", function () {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll("form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }
      const response = form.querySelector("[data-form-response]");
      if (response) {
        response.textContent = "Thank you. Your request has been received.";
        response.className = "text-success mt-3 fw-bold";
      } else {
        alert("Thank you. Your request has been received.");
      }
      form.reset();
      form.classList.remove("was-validated");
    });
  });
});
