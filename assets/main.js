// Mobile navigation toggle + dynamic year
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Contact form opens the visitor's mail client with a prefilled email.
  var form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = data.get("name") || "";
      var phone = data.get("phone") || "";
      var subject = data.get("subject") || "Website enquiry";
      var message = (data.get("message") || "").trim();
      var body =
        message +
        "\n\n—\nName: " + name +
        "\nPhone: " + phone;
      var href =
        "mailto:cammshukla@gmail.com" +
        "?subject=" + encodeURIComponent("[Website] " + subject) +
        "&body=" + encodeURIComponent(body);
      window.location.href = href;
    });
  }
});
