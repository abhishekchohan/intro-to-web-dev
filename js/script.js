window.onload = function () {
  // get te form element
  var form = document.getElementById("inquiry-form");

  if (form) {
    form.addEventListener("submit", function (event) {
      // prevent submit & prevent page refresh for now
      event.preventDefault();
      console.log("Form submit button was clicked!");
    });
  }
};