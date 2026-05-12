"use strict";

const loginInput = document.querySelector(".login-form__input");
const passwordInput = document.querySelector(".login-form__input_password");
const loginBtn = document.querySelector(".login-form__btn");

const transferUserInput = document.querySelector(".tr_userName");
const transferAmountInput = document.querySelector(".tr_amount");
const transferBtn = document.querySelector(".tr_btn");

const loanInput = document.querySelector(".ln_input");
const loanBtn = document.querySelector(".ln_btn");

const closeUserInput = document.querySelector(".cl_userName");
const closePasswordInput = document.querySelector(".cl_password");
const btnCloseAccount = document.querySelector(".bt_closeAccount")

const transactionsContainer = document.querySelector(".transactions");
const totalBalance = document.querySelector(".total-balance");
const welcomeText = document.querySelector(".wolecom");
const dashboard = document.querySelector(".dashboard");

const accounts = [
  {
    owner: "Aimad Moustajil",
    movements: [
      1000,
      -500,
      250,
      -100,
      300,
      450,
      -200,
      1200,
      -50,
      700,
      -320,
      90,
      1500,
      -800,
      60,
      430,
      -120,
      980,
      -45,
      210,
      -600,
      3000,
      -1500,
      75,
      640,
      -230,
      110,
      520,
      -95,
      870,
    ],
    interestRate: 1.2,
    pin: 1111,
  },

  {
    owner: "Sara Benali",
    movements: [
      500,
      -120,
      340,
      -50,
      900,
      250,
      -300,
      700,
      -80,
      430,
      1200,
      -600,
      150,
      -40,
      980,
      320,
      -90,
      1100,
      -450,
      200,
    ],
    interestRate: 1.5,
    pin: 2222,
  },

  {
    owner: "Youssef Karim",
    movements: [
      1200,
      -300,
      -150,
      700,
      400,
      1500,
      -700,
      220,
      -50,
      980,
      450,
      -100,
      3000,
      -1200,
      650,
      -90,
      720,
      -400,
      180,
      990,
    ],
    interestRate: 1.1,
    pin: 3333,
  },

  {
    owner: "Lina Haddad",
    movements: [
      200,
      450,
      -100,
      -80,
      600,
      1000,
      -250,
      300,
      -60,
      120,
      980,
      -400,
      750,
      -150,
      2100,
      -900,
      430,
      620,
      -70,
      150,
    ],
    interestRate: 1.3,
    pin: 4444,
  },

  {
    owner: "Omar El Idrissi",
    movements: [
      1000,
      -500,
      250,
      -100,
      300,
      450,
      -200,
      1200,
      -50,
      700,
      -320,
      90,
      1500,
      -800,
      60,
      430,
      -120,
      980,
      -45,
      210,
      -600,
      3000,
      -1500,
      75,
      640,
      -230,
      110,
      520,
      -95,
      870,
    ],
    interestRate: 1.4,
    pin: 5555,
  },
];

const createUsernames = accounts => {
  accounts.forEach(account => {
    account.username = account.owner
      .toLowerCase()
      .split(" ")
      .map(word => word[0])
      .join("");
  });
};

const displayMovements = movements => {
  transactionsContainer.innerHTML = "";

  movements.forEach((movement, index) => {
    const type = movement > 0 ? "deposit" : "withdraw";

    const html = `
      <div class="transaction transaction--${type}">
        <div class="transaction__left">
          <span class="transaction__badge">
            ${index + 1} ${type.toUpperCase()}
          </span>
          <p>Today</p>
        </div>

        <h4>$${movement}</h4>
      </div>
    `;

    transactionsContainer.insertAdjacentHTML("afterbegin", html);
  });
};

const calcDisplayBalance = account => {
  account.balance = account.movements.reduce(
    (acc, movement) => acc + movement,
    0
  );

  totalBalance.textContent = `$${account.balance}`;
};

// Display summary
/*const calcDisplaySummary = movements => {
  const incomes = movements
    .filter(movement => movement > 0)
    .reduce((acc, movement) => acc + movement, 0);

  const outcomes = movements
    .filter(movement => movement < 0)
    .reduce((acc, movement) => acc + movement, 0);

  console.log("Income:", incomes);
  console.log("Outcome:", outcomes);
};*/

const updateUI = account => {
  displayMovements(account.movements);
  calcDisplayBalance(account);
  //calcDisplaySummary(account.movements);
};


createUsernames(accounts);

let currentAccount;


loginBtn.addEventListener("click", e => {
  e.preventDefault();

  currentAccount = accounts.find(
    account => account.username === loginInput.value.trim()
  );

  if (
    currentAccount &&
    currentAccount.pin === Number(passwordInput.value)
  ) {
    welcomeText.textContent = `Welcome Back, ${currentAccount.owner}`;

    dashboard.style.opacity = 1;

    loginInput.value = "";
    passwordInput.value = "";

    loginInput.blur();
    passwordInput.blur();

    updateUI(currentAccount);
  } else {
    alert("Invalid username or PIN");
  }
});


transferBtn.addEventListener("click", e => {
  e.preventDefault();
  const amount = Number(transferAmountInput.value);
  const receiverAccount = accounts.find(
    account => account.username === transferUserInput.value.trim()
  );

  if (
    amount > 0 &&
    receiverAccount &&
    currentAccount.balance >= amount &&
    receiverAccount.username !== currentAccount.username
  ) {
    // Add movement
    currentAccount.movements.push(-amount);
    receiverAccount.movements.push(amount);

    // Update UI
    updateUI(currentAccount);

    // Clear inputs
    transferAmountInput.value = "";
    transferUserInput.value = "";
  } else {
    alert("Transfer failed");
  }
});


// Delet Account
btnCloseAccount.addEventListener("click",function(e) {
    e.preventDefault()

    if (closeUserInput.value === currentAccount.username &&
         Number(closePasswordInput.value) === currentAccount.pin) {
          const index = accounts.findIndex(acc =>acc.username === currentAccount.username)
          console.log(index)
          accounts.splice(index,1)
          dashboard.style.opacity = 0;
          welcomeText.textContent = "Log In To Get started"
    }

})


// Loan
loanBtn.addEventListener("click",function(e){
    e.preventDefault()
    const amount = Number(loanInput.value)
    if (amount > 0 && currentAccount.movements.some(
        mov => mov >= amount/10
    )) {
        currentAccount.movements.push(amount)

        updateUI(currentAccount)
    }
    loanInput.value  = "";
})


// Exercise

const breeds = [
    {
        breed: "German Shepherd",
        averageWeight: 32,
        activities: ["fetch", "swimming", "protection training"]
    },
    {
        breed: "Golden Retriever",
        averageWeight: 30,
        activities: ["fetch", "swimming", "running"]
    },
    {
        breed: "Husky",
        averageWeight: 27,
        activities: ["sled pulling", "running", "hiking"]
    },
    {
        breed: "Labrador Retriever",
        averageWeight: 29,
        activities: ["fetch", "swimming", "agility"]
    },
    {
        breed: "Bulldog",
        averageWeight: 24,
        activities: ["walking", "light play", "sleeping"]
    },
    {
        breed: "Border Collie",
        averageWeight: 20,
        activities: ["agility", "herding", "frisbee"]
    },
    {
        breed: "Doberman",
        averageWeight: 35,
        activities: ["guarding", "running", "obedience training"]
    },
    {
        breed: "Beagle",
        averageWeight: 11,
        activities: ["tracking", "walking", "exploring"]
    }
];

// Array Grouping
