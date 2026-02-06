
// DUPLICATE CODE ISSUE: This entire logic is copied twice.
// SonarQube would flag this. GitHub Advanced Security might not explicitly flag "duplication" 
// but it's bad practice.

function calculateEmployeeSalary(hours, rate, bonus) {
    let base = hours * rate;
    let tax = base * 0.2;
    let net = base - tax + bonus;

    if (net > 5000) {
        console.log("High earner");
    } else {
        console.log("Standard earner");
    }
    return net;
}

// Exact copy of the above function with a different name
function calculateContractorPayment(h, r, b) {
    // This logic is completely identical to calculateEmployeeSalary
    let base = h * r;
    let tax = base * 0.2;
    let net = base - tax + b;

    if (net > 5000) {
        console.log("High earner");
    } else {
        console.log("Standard earner");
    }
    return net;
}

module.exports = { calculateEmployeeSalary, calculateContractorPayment };
