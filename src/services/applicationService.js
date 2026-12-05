
const BANK_WHATSAPP_NUMBER = "918806281118";

export const submitServiceApplication = (application) => {
  const {
    fullName,
    mobileNumber,
    email,
    selectedService,
  } = application;

  if (!fullName || !mobileNumber || !selectedService) {
    throw new Error("Please complete all required fields.");
  }

  const message = [
    "*New Service Application – Aaradhya Banking*",
    "",
    "*Customer Details*",
    `Full Name: ${fullName}`,
    `Mobile Number: ${mobileNumber}`,
    `Email Address: ${email || "Not provided"}`,
    "",
    "*Selected Banking Service*",
    selectedService,
    "",
    "Please contact me regarding this service application.",
  ].join("\n");

  const whatsappURL = `https://wa.me/${BANK_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const whatsappWindow = window.open(
    whatsappURL,
    "_blank"
  );

  if (!whatsappWindow) {
    throw new Error(
      "Unable to open WhatsApp. Please allow pop-ups and try again."
    );
  }

  return {
    success: true,
    channel: "whatsapp",
  };
};
