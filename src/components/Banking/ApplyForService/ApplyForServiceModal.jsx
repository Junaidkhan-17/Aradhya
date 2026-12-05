
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useForm } from "react-hook-form";
import { X, CheckCircle2, ArrowRight } from "lucide-react";

import { submitServiceApplication } from "../../../services/applicationService";
import "./ApplyForServiceModal.css";

const ApplyForServiceModal = ({
  isOpen,
  onClose,
  selectedService = "",
}) => {
  const [phase, setPhase] = useState("enter");
  const [success, setSuccess] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      email: "",
    },
  });

  useEffect(() => {
    if (!isOpen) return;

    setPhase("enter");
    setSuccess(false);
    setSubmissionError("");

    reset({
      fullName: "",
      mobileNumber: "",
      email: "",
    });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setPhase("exit");
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, selectedService, reset]);

  const handleClose = () => {
    if (isSubmitting) return;
    setPhase("exit");
  };

  const handleOverlayAnimationEnd = (event) => {
    if (
      event.target === event.currentTarget &&
      phase === "exit"
    ) {
      onClose?.();
    }
  };

  const onSubmit = async (data) => {
    setSubmissionError("");

    try {
      const result = submitServiceApplication({
        ...data,
        selectedService,
      });

      if (result.success) {
        setSuccess(true);
      }
    } catch (error) {
      setSubmissionError(
        error.message ||
          "Unable to open WhatsApp. Please try again."
      );
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      className={`apply-modal-overlay ${
        phase === "exit" ? "apply-modal-exiting" : ""
      }`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
      onAnimationEnd={handleOverlayAnimationEnd}
      role="presentation"
    >
      <div
        className="apply-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-modal-title"
        aria-describedby="apply-modal-description"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {/* CLOSE BUTTON */}

        <button
          type="button"
          className="apply-modal-close"
          onClick={handleClose}
          aria-label="Close application form"
          disabled={isSubmitting}
        >
          <X size={21} strokeWidth={2.5} />
        </button>

        {!success ? (
          <>
            {/* MODAL HEADER */}

            <div
              className="apply-modal-header"
              style={{ "--reveal-delay": "0.08s" }}
            >
              <span className="apply-modal-eyebrow">
                AARADHYA BANKING
              </span>

              <h2 id="apply-modal-title">
                Apply for Service
              </h2>

              <p id="apply-modal-description">
                Please fill the form to apply for this service.
              </p>
            </div>

            {/* APPLICATION FORM */}

            <form
              className="apply-modal-form"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              {/* FULL NAME */}

              <div
                className="apply-form-group"
                style={{ "--reveal-delay": "0.16s" }}
              >
                <label htmlFor="apply-full-name">
                  Full Name <span>*</span>
                </label>

                <input
                  id="apply-full-name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  maxLength={100}
                  aria-invalid={!!errors.fullName}
                  {...register("fullName", {
                    required: "Please enter your full name.",
                    minLength: {
                      value: 3,
                      message: "Name must contain at least 3 characters.",
                    },
                    maxLength: {
                      value: 100,
                      message: "Name cannot exceed 100 characters.",
                    },
                    pattern: {
                      value: /^[\p{L}\s.'-]+$/u,
                      message: "Please enter a valid name.",
                    },
                  })}
                />

                {errors.fullName && (
                  <span className="apply-field-error">
                    {errors.fullName.message}
                  </span>
                )}
              </div>

              {/* MOBILE NUMBER */}

              <div
                className="apply-form-group"
                style={{ "--reveal-delay": "0.24s" }}
              >
                <label htmlFor="apply-mobile">
                  Mobile Number <span>*</span>
                </label>

                <input
                  id="apply-mobile"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Enter 10-digit mobile number"
                  autoComplete="tel-national"
                  maxLength={10}
                  aria-invalid={!!errors.mobileNumber}
                  {...register("mobileNumber", {
                    required: "Please enter your mobile number.",
                    pattern: {
                      value: /^[6-9]\d{9}$/,
                      message: "Enter a valid 10-digit Indian mobile number.",
                    },
                  })}
                  onChange={(event) => {
                    event.target.value = event.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10);
                    register("mobileNumber").onChange(event);
                  }}
                />

                {errors.mobileNumber && (
                  <span className="apply-field-error">
                    {errors.mobileNumber.message}
                  </span>
                )}
              </div>

              {/* EMAIL */}

              <div
                className="apply-form-group"
                style={{ "--reveal-delay": "0.32s" }}
              >
                <label htmlFor="apply-email">
                  Email Address
                </label>

                <input
                  id="apply-email"
                  type="email"
                  placeholder="Enter your email (optional)"
                  autoComplete="email"
                  maxLength={150}
                  aria-invalid={!!errors.email}
                  {...register("email", {
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address.",
                    },
                  })}
                />

                {errors.email && (
                  <span className="apply-field-error">
                    {errors.email.message}
                  </span>
                )}
              </div>

              {/* SELECTED SERVICE */}

              <div
                className="apply-form-group"
                style={{ "--reveal-delay": "0.40s" }}
              >
                <label htmlFor="apply-service">
                  Selected Service
                </label>

                <input
                  id="apply-service"
                  type="text"
                  value={selectedService}
                  readOnly
                  aria-readonly="true"
                  className="apply-selected-service"
                />
              </div>

              {/* SUBMISSION ERROR */}

              {submissionError && (
                <div className="apply-submission-error" role="alert">
                  {submissionError}
                </div>
              )}

              {/* SUBMIT BUTTON */}

              <div
                className="apply-form-submit-wrapper"
                style={{ "--reveal-delay": "0.48s" }}
              >
                <button
                  type="submit"
                  className="apply-submit-button"
                  disabled={isSubmitting || !selectedService}
                >
                  <span>
                    {isSubmitting
                      ? "Preparing Application..."
                      : "Submit Application"}
                  </span>

                  <ArrowRight size={19} />
                </button>

                <p className="apply-form-note">
                  Your application details will open in WhatsApp
                  for you to review and send.
                </p>
              </div>
            </form>
          </>
        ) : (
          /* SUCCESS STATE */

          <div className="apply-success-state">
            <div className="apply-success-icon">
              <CheckCircle2 size={48} />
            </div>

            <h2>Application Ready!</h2>

            <p>
              WhatsApp has been opened with your application
              details. Please review your information and press
              Send to submit it to Aaradhya Banking.
            </p>

            <button
              type="button"
              className="apply-submit-button"
              onClick={onClose}
            >
              Done
              <ArrowRight size={19} />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

export default ApplyForServiceModal;
