// Contact form validation and submission
window.onload = function () {
  var form = document.getElementById("inquiry-form");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (validateForm()) {
        saveSubmittedData();
      }
    });

    var typeSelection = document.getElementById("inquiry-type");
    typeSelection.addEventListener("change", toggleConditionalFields);
    toggleConditionalFields();
  }
};

// We have basic validations on the fields and this method valdate majority of the fields
// return true or false based on the validity
function validateForm() {
  var isValid = true;
  var errors = [];

  var name = document.getElementById("name");
  var email = document.getElementById("email");
  var details = document.getElementById("details");
  var type = document.getElementById("inquiry-type").value;

  // name validation - cant be empty
  if (name.value.trim() === "") {
    errors.push("Please enter your name.");
    isValid = false;
  }

  // email validaton - need to hsave @ and . in the email
  if (email.value.trim() === "") {
    errors.push("Please enter your email.");
    isValid = false;
  } else if (!isValidEmail(email.value)) {
    errors.push("Please enter a valid email address.");
    isValid = false;
  }

  // details can't be empty
  if (details.value.trim() === "") {
    errors.push("Please enter details.");
    isValid = false;
  }

  // if the request type is pre order then user need to choose pickup date and time
  if (type === "pre-order") {
    var pickupDate = document.getElementById("pick-up-date");
    var pickupTime = document.getElementById("pick-up-time");
    if (pickupDate.value.trim() === "") {
      errors.push("Please select a pickup date.");
      isValid = false;
    }
    if (pickupTime.value.trim() === "") {
      errors.push("Please select a pickup time.");
      isValid = false;
    }
  }

  // if multiple errors found then we simply show them in newlines for better readibility for user
  var errorSpan = document.getElementById("form-error");
  if (errors.length > 0) {
    errorSpan.innerHTML = errors.join("<br/>");
    errorSpan.style.display = "block";
  } else {
    errorSpan.textContent = "";
    errorSpan.style.display = "none";
  }

  return isValid;
}

// basic validation to make sure we check if the email has @ and .
// In future, we can always expnad by adding more validations if needed like position of . and @ or use regex
function isValidEmail(email) {
  return email.includes("@") && email.includes(".");
}

// we will show and hide (toggle) the fields based on the selection of request type / inquiry-type field value.
function toggleConditionalFields() {
  var inquiryType = document.getElementById("inquiry-type").value;
  var shouldShowElements = inquiryType === "pre-order";

  // list of elements that need to be hidden or shown based on the shouldShowElements flag
  ["pickup-date-div", "pickup-time-div", "allergy-notes-div"].forEach(
    function (elementId) {
      var element = document.getElementById(elementId);
      if (element) {
        if (shouldShowElements) {
          element.classList.remove("hidden");
        } else {
          element.classList.add("hidden");
        }
      }
    },
  );
}

// we are saving the user message details in the local storage
function saveSubmittedData() {
  var typeSelection = document.getElementById("inquiry-type").value == "general-inquiry" ? "General Inquiry" : "Pre-Order"
  var submittedData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    type: typeSelection,
    details: document.getElementById("details").value,
    date: new Date().toLocaleString()
  };
  localStorage.setItem("bakeryContactSubmission", JSON.stringify(submittedData));
  showSentMessageContainer(submittedData);
}

// we use the message details to show message to user that thier message was sent
function showSentMessageContainer(submission) {
  var form = document.getElementById("inquiry-form");
  var sentContainer = document.getElementById("sent-container");
  var sentDetails = document.getElementById("sent-details");
  form.classList.add("hidden");
  sentContainer.classList.remove("hidden");
  sentDetails.innerHTML =
    "<p><strong>Name:</strong> " + submission.name + "</p>" +
    "<p><strong>Email:</strong> " + submission.email + "</p>" +
    "<p><strong>Type:</strong> " + submission.type + "</p>" +
    "<p><strong>Details:</strong> " + submission.details + "</p>" +
    "<p><strong>Sent at:</strong> " + submission.date + "</p>";
}
