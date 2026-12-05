
export const DEPOSIT_SCHEMES = [
  {
    id: "savings",
    name: "Savings",
    rate: 10,
    description:
      "Build your savings with a regular contribution and an illustrative annual interest rate.",
  },
  {
    id: "fixed",
    name: "Fixed Deposit (FD)",
    rate: 12,
    description:
      "Invest a lump sum for your selected tenure with an illustrative annual return.",
  },
  {
    id: "recurring",
    name: "Recurring Deposit (RD)",
    rate: 10,
    description:
      "Deposit a fixed amount every month and build your savings over time.",
  },
  {
    id: "mahila",
    name: "Mahila Special",
    rate: 10,
    description:
      "Explore a dedicated savings option with regular monthly contributions.",
  },
];

// ==========================================
// CURRENCY FORMATTER
// ==========================================

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount || 0));
};

// ==========================================
// DEPOSIT MATURITY CALCULATOR
// ==========================================

export const calculateDepositMaturity = ({
  schemeId,
  amount,
  tenure,
}) => {
  const scheme = DEPOSIT_SCHEMES.find(
    (item) => item.id === schemeId
  );

  if (!scheme || !amount || !tenure) {
    return {
      principal: 0,
      interest: 0,
      maturity: 0,
      method: "unavailable",
    };
  }

  const principalAmount = Number(amount);
  const years = Number(tenure);
  const annualRate = scheme.rate / 100;

  if (
    !Number.isFinite(principalAmount) ||
    !Number.isFinite(years) ||
    principalAmount <= 0 ||
    years <= 0
  ) {
    return {
      principal: 0,
      interest: 0,
      maturity: 0,
      method: "unavailable",
    };
  }

  let principal = 0;
  let maturity = 0;
  let method = "";

  // ========================================
  // FIXED DEPOSIT
  // Lump sum with annual compounding
  // ========================================

  if (schemeId === "fixed") {
    principal = principalAmount;

    maturity =
      principal *
      Math.pow(1 + annualRate, years);

    method = "annual-compounding";
  }

  // ========================================
  // MONTHLY CONTRIBUTION SCHEMES
  // End-of-month contributions
  // Monthly compounding
  // ========================================

  else {
    const months = years * 12;
    const monthlyRate = annualRate / 12;

    principal = principalAmount * months;

    if (monthlyRate === 0) {
      maturity = principal;
    } else {
      maturity =
        principalAmount *
        ((Math.pow(1 + monthlyRate, months) - 1) /
          monthlyRate);
    }

    method = "monthly-recurring-compounding";
  }

  maturity = Math.round(maturity);
  principal = Math.round(principal);

  return {
    principal,
    interest: maturity - principal,
    maturity,
    method,
  };
};
