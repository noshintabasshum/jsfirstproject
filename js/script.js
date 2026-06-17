const correctPin = "1234";
let currentBalance = 100;

const loginScreen = document.getElementById("loginScreen");
const dashboardScreen = document.getElementById("dashboardScreen");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

const balanceText = document.getElementById("balanceText");
const addAmountInput = document.getElementById("addAmount");
const addMoneyBtn = document.getElementById("addMoneyBtn");
const cashoutAmountInput = document.getElementById("cashoutAmount");
const cashoutBtn = document.getElementById("cashoutBtn");

//login
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const pinNum = document.getElementById("pinNum").value;

  if (pinNum === correctPin) {
    loginScreen.classList.add("hidden");
    dashboardScreen.classList.remove("hidden");
  } else {
    loginError.classList.remove("hidden");
  }
});

// ADD MONEY
addMoneyBtn.addEventListener("click", function () {
    const amount = parseFloat(addAmountInput.value);
    if (!isNaN(amount) && amount > 0) {
    currentBalance += amount;
    balanceText.textContent = currentBalance; 
    addAmountInput.value = ""; 
    alert(`${amount} Added`);
    } else {
    alert("Type the right amount");
    }
});

// CASHOUT
cashoutBtn.addEventListener("click", function () {
    const amount = parseFloat(cashoutAmountInput.value);
    if (!isNaN(amount) && amount > 0) {
    if (amount <= currentBalance) {
    currentBalance -= amount;
    balanceText.textContent = currentBalance; 
    cashoutAmountInput.value = ""; 
    alert(`${amount} done`);
    } else {
    alert("You don't have enought balance");
    }
    } else {
    alert("Type the right amount");
    }
});