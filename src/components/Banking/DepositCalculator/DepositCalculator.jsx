
import React, { useEffect, useMemo, useState } from "react";
import {
  X,
  TrendingUp,
  Wallet,
  RefreshCw,
  Users,
  ArrowRight,
  Calculator,
  CheckCircle2,
  IndianRupee,
  Sparkles,
} from "lucide-react";

import {
  calculateDepositMaturity,
  formatCurrency,
  DEPOSIT_SCHEMES,
} from "../../../services/depositCalculatorService";

import "./DepositCalculator.css";

// ==========================================
// DEPOSIT SCHEME COMPARISON DATA
// ==========================================

const comparisonSchemes = [
  {
    id: "savings",
    name: "Savings Deposit",
    rate: "Up to 6.00% p.a.",
    minimum: "₹500",
    tenure: "Flexible / Ongoing",
    benefit: "Instant liquidity & doorstep collection",
  },
  {
    id: "fixed",
    name: "Fixed Deposit (FD)",
    rate: "Up to 8.50% p.a.",
    minimum: "₹5,000",
    tenure: "12 to 120 Months",
    benefit: "Guaranteed high lump-sum returns",
  },
  {
    id: "recurring",
    name: "Recurring Deposit (RD)",
    rate: "Up to 8.00% p.a.",
    minimum: "₹500 / month",
    tenure: "12 to 60 Months",
    benefit: "Disciplined monthly wealth building",
  },
  {
    id: "mahila",
    name: "Special Mahila Deposit",
    rate: "Up to 9.00% p.a.",
    minimum: "₹1,000",
    tenure: "12 to 84 Months",
    benefit: "Extra +0.50% bonus yield for women",
  },
];

const DepositCalculator = ({
  isOpen = true,
  onClose,
  initialScheme = "recurring",
  onApply,
}) => {
  const [activeTab, setActiveTab] = useState("calculator");
  const [selectedScheme, setSelectedScheme] = useState(initialScheme);
  const [depositAmount, setDepositAmount] = useState(2000);
  const [tenure, setTenure] = useState(3);

  const selectedSchemeData =
    DEPOSIT_SCHEMES.find(
      (scheme) => scheme.id === selectedScheme
    ) || DEPOSIT_SCHEMES[0];

  const isFD = selectedScheme === "fixed";

  // ==========================================
  // LIVE MATURITY CALCULATION
  // ==========================================

  const calculation = useMemo(() => {
    return calculateDepositMaturity({
      schemeId: selectedScheme,
      amount: depositAmount,
      tenure,
    });
  }, [selectedScheme, depositAmount, tenure]);

  // ==========================================
  // UPDATE INITIAL SCHEME
  // ==========================================

  useEffect(() => {
    setSelectedScheme(initialScheme);
  }, [initialScheme]);

  // ==========================================
  // BODY SCROLL LOCK + ESCAPE
  // ==========================================

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  // ==========================================
  // SCHEME ICONS
  // ==========================================

  const schemeIcons = {
    savings: TrendingUp,
    fixed: Wallet,
    recurring: RefreshCw,
    mahila: Users,
  };

  // ==========================================
  // SCHEME SELECTION
  // ==========================================

  const handleSchemeChange = (scheme) => {
    setSelectedScheme(scheme.id);

    setDepositAmount(
      scheme.id === "fixed" ? 10000 : 2000
    );
  };

  // ==========================================
  // AMOUNT HANDLER
  // ==========================================

  const handleAmountChange = (value) => {
    const amount = Number(value);

    if (!Number.isFinite(amount)) return;

    setDepositAmount(
      Math.min(
        Math.max(amount, isFD ? 5000 : 500),
        isFD ? 500000 : 50000
      )
    );
  };

  // ==========================================
  // APPLY HANDLER
  // ==========================================

  const handleApply = () => {
    if (!onApply) return;

    onApply({
      schemeId: selectedScheme,
      schemeName: selectedSchemeData.name,
      interestRate: selectedSchemeData.rate,
      depositAmount,
      tenure,
      principalAmount: calculation.principal,
      estimatedInterest: calculation.interest,
      maturityAmount: calculation.maturity,
      calculationMethod: calculation.method,
    });
  };

  // ==========================================
  // OPEN CALCULATOR FROM COMPARISON TABLE
  // ==========================================

  const handleCompareSchemeClick = (schemeId) => {
    const calculatorScheme = DEPOSIT_SCHEMES.find(
      (scheme) => scheme.id === schemeId
    );

    if (!calculatorScheme) return;

    handleSchemeChange(calculatorScheme);
    setActiveTab("calculator");
  };

  // ==========================================
  // CONDITIONAL RENDER
  // ==========================================

  if (!isOpen) return null;

  return (
    <div
      className="deposit-calculator-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        className="deposit-calculator-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="deposit-calculator-title"
      >

        {/* ==================================
            MODAL HEADER
        ================================== */}

        <div className="deposit-calculator-header">

          <div className="deposit-header-content">

            <span className="deposit-header-badge">
              <Sparkles size={13} />
              AARADHYA MAHILA CREDIT SOCIETY
            </span>

            <h2 id="deposit-calculator-title">
              Deposit Schemes & Returns Estimator
            </h2>

            <p>
              Plan your savings and estimate your future returns.
            </p>

          </div>

          <button
            type="button"
            className="deposit-close-button"
            onClick={onClose}
            aria-label="Close deposit calculator"
          >
            <X size={23} />
          </button>

        </div>

        {/* ==================================
            TABS
        ================================== */}

        <div className="deposit-calculator-tabs">

          <button
            type="button"
            className={`deposit-tab ${
              activeTab === "calculator" ? "active" : ""
            }`}
            onClick={() => setActiveTab("calculator")}
          >
            <Calculator size={17} />
            Maturity Calculator
          </button>

          <button
            type="button"
            className={`deposit-tab ${
              activeTab === "compare" ? "active" : ""
            }`}
            onClick={() => setActiveTab("compare")}
          >
            <TrendingUp size={17} />
            Compare All Schemes
          </button>

        </div>

        {/* ==================================
            MODAL BODY
        ================================== */}

        <div className="deposit-calculator-body">

          {activeTab === "calculator" ? (

            <div className="deposit-calculator-layout">

              {/* ==================================
                  LEFT CALCULATOR PANEL
              ================================== */}

              <div className="deposit-calculator-left">

                {/* SCHEME SELECTION */}

                <div className="deposit-reveal deposit-step-one">

                  <div className="deposit-section-heading">
                    SELECT DEPOSIT SCHEME
                  </div>

                  <div className="deposit-scheme-options">

                    {DEPOSIT_SCHEMES.map((scheme) => {
                      const SchemeIcon = schemeIcons[scheme.id];

                      return (
                        <button
                          type="button"
                          key={scheme.id}
                          className={`deposit-scheme-option ${
                            selectedScheme === scheme.id
                              ? "selected"
                              : ""
                          }`}
                          onClick={() => handleSchemeChange(scheme)}
                        >

                          {SchemeIcon && (
                            <SchemeIcon size={19} />
                          )}

                          <span>{scheme.name}</span>

                          <strong>
                            {scheme.rate.toFixed(2)}%
                          </strong>

                          {selectedScheme === scheme.id && (
                            <CheckCircle2
                              className="deposit-scheme-check"
                              size={15}
                            />
                          )}

                        </button>
                      );
                    })}

                  </div>

                </div>

                {/* ==================================
                    DEPOSIT AMOUNT
                ================================== */}

                <div className="deposit-control-group deposit-reveal deposit-step-two">

                  <div className="deposit-control-heading">

                    <label htmlFor="deposit-amount">
                      {isFD
                        ? "One-Time Investment"
                        : "Monthly Deposit"}
                    </label>

                    <span className="deposit-value-badge">
                      {formatCurrency(depositAmount)}
                      {!isFD && " / mo"}
                    </span>

                  </div>

                  <input
                    id="deposit-amount"
                    type="range"
                    min={isFD ? 5000 : 500}
                    max={isFD ? 500000 : 50000}
                    step={isFD ? 1000 : 500}
                    value={depositAmount}
                    onChange={(event) =>
                      handleAmountChange(event.target.value)
                    }
                    className="deposit-range"
                    style={{
                      "--range-progress": `${
                        ((depositAmount - (isFD ? 5000 : 500)) /
                          ((isFD ? 500000 : 50000) -
                            (isFD ? 5000 : 500))) *
                        100
                      }%`,
                    }}
                  />

                  <div className="deposit-range-labels">

                    <span>
                      {formatCurrency(isFD ? 5000 : 500)}
                    </span>

                    <span>
                      {formatCurrency(isFD ? 500000 : 50000)}
                    </span>

                  </div>

                  <div className="deposit-number-input-wrapper">

                    <IndianRupee size={17} />

                    <input
                      type="number"
                      min={isFD ? 5000 : 500}
                      max={isFD ? 500000 : 50000}
                      step={isFD ? 1000 : 500}
                      value={depositAmount}
                      onChange={(event) =>
                        handleAmountChange(event.target.value)
                      }
                      aria-label="Enter investment amount"
                    />

                  </div>

                </div>

                {/* ==================================
                    TENURE CONTROL
                ================================== */}

                <div className="deposit-control-group deposit-reveal deposit-step-three">

                  <div className="deposit-control-heading">

                    <label htmlFor="deposit-tenure">
                      Investment Tenure
                    </label>

                    <span className="deposit-value-badge">
                      {tenure} {tenure === 1 ? "Year" : "Years"}
                      {" "}({tenure * 12} Months)
                    </span>

                  </div>

                  <input
                    id="deposit-tenure"
                    type="range"
                    min="1"
                    max="10"
                    step="1"
                    value={tenure}
                    onChange={(event) =>
                      setTenure(Number(event.target.value))
                    }
                    className="deposit-range"
                    style={{
                      "--range-progress": `${
                        ((tenure - 1) / 9) * 100
                      }%`,
                    }}
                  />

                  <div className="deposit-range-labels">
                    <span>1 Year</span>
                    <span>5 Years</span>
                    <span>10 Years</span>
                  </div>

                </div>

                {/* ==================================
                    SCHEME DESCRIPTION
                ================================== */}

                <div className="deposit-scheme-description deposit-reveal deposit-step-four">

                  <span className="deposit-description-icon">
                    <Sparkles size={19} />
                  </span>

                  <p>
                    <strong>{selectedSchemeData.name}:</strong>{" "}
                    {selectedSchemeData.description}
                  </p>

                </div>

              </div>

              {/* ==================================
                  RIGHT ESTIMATE PANEL
              ================================== */}

              <div className="deposit-estimate-panel deposit-reveal deposit-step-five">

                <div className="deposit-estimate-top">

                  <span>INTEREST RATE</span>

                  <strong>
                    {selectedSchemeData.rate.toFixed(2)}% p.a.
                  </strong>

                </div>

                <div className="deposit-estimate-divider" />

                <div className="deposit-estimate-row">

                  <span>Total Principal Invested</span>

                  <strong>
                    {formatCurrency(calculation.principal)}
                  </strong>

                </div>

                <div className="deposit-estimate-row">

                  <span>Estimated Interest Earned</span>

                  <strong className="deposit-interest-value">
                    + {formatCurrency(calculation.interest)}
                  </strong>

                </div>

                <div className="deposit-estimate-divider" />

                <div className="deposit-maturity-result">

                  <span>ESTIMATED MATURITY VALUE</span>

                  <div className="deposit-maturity-amount">
                    {formatCurrency(calculation.maturity)}
                  </div>

                  <span className="deposit-maturity-caption">
                    After {tenure} {tenure === 1 ? "year" : "years"}
                  </span>

                </div>

                {/* RETURN BREAKDOWN */}

                <div className="deposit-return-breakdown">

                  <div className="deposit-return-heading">
                    Investment Breakdown
                  </div>

                  <div className="deposit-return-track">

                    <span
                      className="deposit-principal-track"
                      style={{
                        width: `${
                          calculation.maturity > 0
                            ? (calculation.principal /
                                calculation.maturity) *
                              100
                            : 0
                        }%`,
                      }}
                    />

                    <span className="deposit-interest-track" />

                  </div>

                  <div className="deposit-return-legend">

                    <span>
                      <i className="principal-dot" />
                      Principal
                    </span>

                    <span>
                      <i className="interest-dot" />
                      Interest
                    </span>

                  </div>

                </div>

                {/* APPLY BUTTON */}

                <button
                  type="button"
                  className="deposit-apply-button"
                  onClick={handleApply}
                  disabled={!onApply}
                >
                  Apply To Deposit
                  <ArrowRight size={19} />
                </button>

                {!onApply && (
                  <span className="deposit-apply-hint">
                    Application connection will be added when integrating
                    this calculator with Deposit Schemes.
                  </span>
                )}

                <p className="deposit-disclaimer">
                  *Returns shown are illustrative estimates and are
                  subject to approved deposit terms and conditions.
                </p>

              </div>

            </div>

          ) : (

            /* ==================================
                COMPARE ALL SCHEMES TABLE
            ================================== */

            <div className="deposit-compare-section">

              <div className="deposit-compare-heading deposit-compare-reveal">

                <span>EXPLORE YOUR OPTIONS</span>

                <h3>Compare Deposit Schemes</h3>

                <p>
                  Review the deposit amount, tenure, interest rate and key
                  benefits of each available scheme.
                </p>

              </div>

              {/* COMPARISON TABLE */}

              <div className="deposit-compare-table-wrap">

                <table className="deposit-compare-table">

                  <thead>
                    <tr>
                      <th scope="col">Scheme Name</th>
                      <th scope="col">Interest Rate</th>
                      <th scope="col">Min. Deposit</th>
                      <th scope="col">Tenure</th>
                      <th scope="col">Key Benefit</th>
                    </tr>
                  </thead>

                  <tbody>

                    {comparisonSchemes.map((scheme, index) => (

                      <tr
                        key={scheme.id}
                        className={
                          selectedScheme === scheme.id
                            ? "selected-row"
                            : ""
                        }
                        style={{
                          "--row-index": index,
                        }}
                        onClick={() =>
                          handleCompareSchemeClick(scheme.id)
                        }
                        title="Select this scheme in the maturity calculator"
                      >

                        <th scope="row">
                          {scheme.name}
                        </th>

                        <td>
                          <span className="deposit-compare-rate">
                            {scheme.rate}
                          </span>
                        </td>

                        <td>{scheme.minimum}</td>

                        <td>{scheme.tenure}</td>

                        <td>{scheme.benefit}</td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

              <p className="deposit-compare-note">
                Interest rates and scheme terms are indicative and subject to
                confirmation by Aaradhya Mahila Urban Credit Co-op Society Ltd.
              </p>

            </div>

          )}

        </div>

      </div>
    </div>
  );
};

export default DepositCalculator;
