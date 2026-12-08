const commissionForm = document.querySelector("#commission-form form");
const sendButton = commissionForm.querySelector('button[type="submit"]');
const imageInput = commissionForm.querySelector(
  'input[name="referenceImages"]',
);
const imageCount = commissionForm.querySelector(".image-count");

commissionForm.addEventListener("submit", () => {
  sendButton.disabled = true;
  sendButton.textContent = "Sending…";
});

imageInput.addEventListener("change", () => {
  const count = imageInput.files.length;
  imageCount.textContent =
    count === 1 ? "1 image selected" : `${count} images selected`;
});
