
const WHATSAPP_NUMBER = "919372221118";

export const createWhatsAppEnquiryUrl = (formData) => {
  const message = `
NEW ENQUIRY - AARADHYA BANKING

Customer Details:

Full Name: ${formData.fullName}
Mobile Number: ${formData.mobile}
Email Address: ${formData.email || "Not provided"}

Interested Service: ${formData.service}

Message:
${formData.message}

--------------------------------
Enquiry received from Aaradhya Banking website.
  `.trim();

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
