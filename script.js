const form = document.getElementById("qrForm");
const input = document.getElementById("inputText");
const output = document.getElementById("qrcode");
const errorMessage = document.getElementById("errorMessage");
const downloadBtn = document.getElementById("downloadQR");
const previewCaption = document.getElementById("previewCaption");

function setError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = !message;
}

function generateQR() {
  const value = input.value.trim();
  output.replaceChildren();
  previewCaption.textContent = "";
  downloadBtn.hidden = true;

  if (!value) {
    setError("Enter a link or short text to generate a QR code.");
    return;
  }

  if (typeof QRCode === "undefined") {
    setError("The QR code generator library could not load. Check your connection and reload.");
    return;
  }

  setError("");

  new QRCode(output, {
    text: value,
    width: 240,
    height: 240,
    colorDark: "#18181b",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });

  const displayValue = value.length > 48 ? `${value.slice(0, 48)}...` : value;
  previewCaption.textContent = displayValue;
  downloadBtn.hidden = false;
}

function downloadQR() {
  const canvas = output.querySelector("canvas");
  const img = output.querySelector("img");
  let dataUrl = "";

  if (canvas) {
    dataUrl = canvas.toDataURL("image/png");
  } else if (img && img.src) {
    dataUrl = img.src;
  }

  if (!dataUrl) return;

  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = "qr-code.png";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  generateQR();
});

downloadBtn.addEventListener("click", downloadQR);

generateQR();
