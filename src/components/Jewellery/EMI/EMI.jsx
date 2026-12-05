import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Percent,
  CalendarDays,
  CircleCheck,
  FileText,
  UserRound,
  Phone,
  Mail,
  MapPin,
  Gem,
  CloudUpload,
  House,
  Wallet,
  IdCard,
  Send,
  ArrowRight,
} from "lucide-react";
import "./EMI.css";

const benefits = [
  {
    icon: Percent,
    title: "Low",
    subtitle: "Interest Rate",
  },
  {
    icon: CalendarDays,
    title: "Flexible",
    subtitle: "Tenure",
  },
  {
    icon: CircleCheck,
    title: "Quick",
    subtitle: "Approval",
  },
];

const formFields = [
  {
    icon: UserRound,
    label: "Full Name",
    name: "fullName",
    type: "text",
    placeholder: "Enter your full name",
    required: true,
  },
  {
    icon: Phone,
    label: "Mobile Number",
    name: "mobile",
    type: "tel",
    placeholder: "Enter mobile number",
    required: true,
  },
  {
    icon: Mail,
    label: "Email Address",
    name: "email",
    type: "email",
    placeholder: "Enter email address",
    required: false,
  },
];

const formAnimation = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const formContainerAnimation = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.35,
    },
  },
};

const leftAnimation = {
  hidden: {
    opacity: 0,
    x: -100,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const rightAnimation = {
  hidden: {
    opacity: 0,
    x: 100,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const EMI = () => {
  const [selectedFiles, setSelectedFiles] = useState({
    addressProof: null,
    incomeProof: null,
    idProof: null,
  });

  /* ==============================
     DOCUMENT FILE SELECTION
  ============================== */

  const handleFileChange = (event) => {
    const { name, files } = event.target;

    if (!files || files.length === 0) return;

    const file = files[0];

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select a PDF, JPG, JPEG or PNG file.");

      event.target.value = "";

      setSelectedFiles((previous) => ({
        ...previous,
        [name]: null,
      }));

      return;
    }

    setSelectedFiles((previous) => ({
      ...previous,
      [name]: file,
    }));
  };

  /* ==============================
     WHATSAPP FORM SUBMISSION
  ============================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);

    const fullName = formData.get("fullName") || "";
    const mobile = formData.get("mobile") || "";
    const email = formData.get("email") || "";
    const city = formData.get("city") || "";
    const jewelleryCategory =
      formData.get("jewelleryCategory") || "";
    const emiTenure = formData.get("emiTenure") || "";

    const addressProof = selectedFiles.addressProof;
    const incomeProof = selectedFiles.incomeProof;
    const idProof = selectedFiles.idProof;

    if (!addressProof || !incomeProof || !idProof) {
      alert("Please upload all three required documents.");
      return;
    }

    const message = `
*NEW GOLD EMI APPLICATION*

*Applicant Details*

Full Name: ${fullName}
Mobile Number: ${mobile}
Email Address: ${email || "Not provided"}
City: ${city}

*Jewellery Details*

Jewellery Category: ${jewelleryCategory}
Preferred EMI Tenure: ${emiTenure}

*Documents Selected*

Address Proof: ${addressProof.name}
Income Proof: ${incomeProof.name}
ID Proof: ${idProof.name}

Please review this EMI application.
`;

    const whatsappNumber = "917972326562";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");

    alert(
      "Your application details are ready in WhatsApp. Please send the message and attach your uploaded documents."
    );
  };

  return (
    <section className="aradhya-emi" id="emi-offers">
      <div className="aradhya-emi__container">

        {/* LEFT CONTENT */}
        <motion.div
          className="aradhya-emi__left"
          variants={leftAnimation}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="aradhya-emi__content">

            <span className="aradhya-emi__eyebrow">
              EASY GOLD EMI
            </span>

            <h2>
              Apply for
              <span>Gold EMI</span>
            </h2>

            <p className="aradhya-emi__description">
              Turn your dream jewellery into reality
              with our easy EMI options.
            </p>

            <div className="aradhya-emi__divider">
              <span></span>
              <span className="aradhya-emi__diamond"></span>
              <span></span>
            </div>

            {/* BENEFITS */}
            <div className="aradhya-emi__benefits">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <motion.div
                    className="aradhya-emi__benefit"
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.7,
                      delay: 0.5 + index * 0.2,
                    }}
                  >
                    <div className="aradhya-emi__benefit-icon">
                      <Icon size={32} strokeWidth={1.5} />
                    </div>

                    <h4>{benefit.title}</h4>
                    <p>{benefit.subtitle}</p>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          className="aradhya-emi__right"
          variants={rightAnimation}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="aradhya-emi__form-card">

            {/* FORM HEADER */}
            <div className="aradhya-emi__form-heading">
              <div className="aradhya-emi__form-title">
                <FileText size={20} strokeWidth={1.8} />
                <h3>EMI Application Form</h3>
              </div>

              <p>
                Fill in the details below to apply for Gold EMI
              </p>
            </div>

            {/* FORM */}
            <motion.form
              className="aradhya-emi__form"
              onSubmit={handleSubmit}
              variants={formContainerAnimation}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >

              {/* BASIC FIELDS */}
              <div className="aradhya-emi__fields-grid">
                {formFields.map((field) => {
                  const Icon = field.icon;

                  return (
                    <motion.div
                      className="aradhya-emi__field"
                      variants={formAnimation}
                      key={field.name}
                    >
                      <label htmlFor={field.name}>
                        {field.label}

                        {field.required && (
                          <span className="aradhya-emi__required">
                            *
                          </span>
                        )}
                      </label>

                      <div className="aradhya-emi__input-wrapper">
                        <Icon size={19} />

                        <input
                          id={field.name}
                          name={field.name}
                          type={field.type}
                          placeholder={field.placeholder}
                          required={field.required}
                          autoComplete={
                            field.name === "fullName"
                              ? "name"
                              : field.name === "mobile"
                              ? "tel"
                              : "email"
                          }
                        />
                      </div>
                    </motion.div>
                  );
                })}

                {/* CITY */}
                <motion.div
                  className="aradhya-emi__field"
                  variants={formAnimation}
                >
                  <label htmlFor="city">
                    City
                    <span className="aradhya-emi__required">
                      *
                    </span>
                  </label>

                  <div className="aradhya-emi__input-wrapper">
                    <MapPin size={19} />

                    <select
                      id="city"
                      name="city"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Select City
                      </option>

                      <option value="Amravati">Amravati</option>
                      <option value="Nagpur">Nagpur</option>
                      <option value="Akola">Akola</option>
                      <option value="Yavatmal">Yavatmal</option>
                      <option value="Wardha">Wardha</option>
                      <option value="Pune">Pune</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </motion.div>

                {/* CATEGORY */}
                <motion.div
                  className="aradhya-emi__field aradhya-emi__field--full"
                  variants={formAnimation}
                >
                  <label htmlFor="category">
                    Select Jewellery Category
                    <span className="aradhya-emi__required">
                      *
                    </span>
                  </label>

                  <div className="aradhya-emi__input-wrapper">
                    <Gem size={19} />

                    <select
                      id="category"
                      name="jewelleryCategory"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Select Category
                      </option>

                      <option value="Gold Jewellery">
                        Gold Jewellery
                      </option>

                      <option value="Gold Necklace">
                        Gold Necklace
                      </option>

                      <option value="Gold Earrings">
                        Gold Earrings
                      </option>

                      <option value="Gold Bangles">
                        Gold Bangles
                      </option>

                      <option value="Gold Ring">
                        Gold Ring
                      </option>

                      <option value="Gold Chain">
                        Gold Chain
                      </option>

                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>
                </motion.div>

                {/* TENURE */}
                <motion.div
                  className="aradhya-emi__field aradhya-emi__field--full"
                  variants={formAnimation}
                >
                  <label htmlFor="tenure">
                    Preferred EMI Tenure
                    <span className="aradhya-emi__required">
                      *
                    </span>
                  </label>

                  <div className="aradhya-emi__input-wrapper">
                    <CalendarDays size={19} />

                    <select
                      id="tenure"
                      name="emiTenure"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Select Tenure
                      </option>

                      <option value="3 Months">
                        3 Months
                      </option>

                      <option value="6 Months">
                        6 Months
                      </option>

                      <option value="9 Months">
                        9 Months
                      </option>

                      <option value="12 Months">
                        12 Months
                      </option>

                      <option value="18 Months">
                        18 Months
                      </option>

                      <option value="24 Months">
                        24 Months
                      </option>
                    </select>
                  </div>
                </motion.div>

              </div>

              {/* DOCUMENT UPLOAD */}
              <motion.div
                className="aradhya-emi__upload-section"
                variants={formAnimation}
              >
                <div className="aradhya-emi__upload-heading">
                  <CloudUpload size={21} />

                  <h4>Upload Documents</h4>

                  <span className="aradhya-emi__upload-line"></span>
                </div>

                <div className="aradhya-emi__upload-grid">

                  {/* ADDRESS PROOF */}
                  <motion.div
                    className="aradhya-emi__upload-box"
                    variants={formAnimation}
                  >
                    <House size={29} />

                    <h5>Address Proof</h5>
                    <p>(Aadhaar / Utility Bill)</p>

                    <label className="aradhya-emi__upload-button">
                      <span>
                        {selectedFiles.addressProof
                          ? "Change File"
                          : "Choose File"}
                      </span>

                      <input
                        type="file"
                        name="addressProof"
                        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                        required
                        onChange={handleFileChange}
                      />
                    </label>

                    <p className="aradhya-emi__file-name">
                      {selectedFiles.addressProof
                        ? selectedFiles.addressProof.name
                        : "No file selected"}
                    </p>
                  </motion.div>

                  {/* INCOME PROOF */}
                  <motion.div
                    className="aradhya-emi__upload-box"
                    variants={formAnimation}
                  >
                    <Wallet size={29} />

                    <h5>Income Proof</h5>
                    <p>(Salary Slip / ITR)</p>

                    <label className="aradhya-emi__upload-button">
                      <span>
                        {selectedFiles.incomeProof
                          ? "Change File"
                          : "Choose File"}
                      </span>

                      <input
                        type="file"
                        name="incomeProof"
                        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                        required
                        onChange={handleFileChange}
                      />
                    </label>

                    <p className="aradhya-emi__file-name">
                      {selectedFiles.incomeProof
                        ? selectedFiles.incomeProof.name
                        : "No file selected"}
                    </p>
                  </motion.div>

                  {/* ID PROOF */}
                  <motion.div
                    className="aradhya-emi__upload-box"
                    variants={formAnimation}
                  >
                    <IdCard size={29} />

                    <h5>ID Proof</h5>
                    <p>(Aadhaar / PAN Card)</p>

                    <label className="aradhya-emi__upload-button">
                      <span>
                        {selectedFiles.idProof
                          ? "Change File"
                          : "Choose File"}
                      </span>

                      <input
                        type="file"
                        name="idProof"
                        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                        required
                        onChange={handleFileChange}
                      />
                    </label>

                    <p className="aradhya-emi__file-name">
                      {selectedFiles.idProof
                        ? selectedFiles.idProof.name
                        : "No file selected"}
                    </p>
                  </motion.div>

                </div>
              </motion.div>

              {/* SUBMIT */}
              <motion.div
                className="aradhya-emi__submit-wrapper"
                variants={formAnimation}
              >
                <button
                  className="aradhya-emi__submit"
                  type="submit"
                >
                  <Send size={18} />

                  <span>Submit Application</span>

                  <ArrowRight size={19} />
                </button>
              </motion.div>

            </motion.form>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default EMI;