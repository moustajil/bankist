"use strict";



// Elemenets
const user_input = document.querySelector(".login-form__input")
const password_input = document.querySelector(".login-form__input_password")
const btl_login = document.querySelector(".login-form__btn")

//TRANSFER Elements
const tr_userName = document.querySelector(".tr_userName")
const tr_amount = document.querySelector(".tr_amount")
const tr_btn= document.querySelector(".tr_btn")

// LOAN Elements
const ln_input = document.querySelector(".ln_input")
const ln_btn = document.querySelector(".ln_btn")

// CLOSE ACCOUNT Elements
const cl_userName = document.querySelector(".cl_userName")
const cl_password = document.querySelector(".cl_password")


// Transaction Historique
const conatinerTransactions = document.querySelector(".transactions")


// Total Balance
const totalBalance = document.querySelector(".total-balance")

// Wolcome
const wolecom = document.querySelector(".wolecom")

// Content App
const dashBoard = document.querySelector(".dashboard")

// Data 
const account1 = {
    owner: "Aimad Moustajil",
    movements: [100, -100, 200, -250],
    interestRate: 1.2,
    pin: 1111
};

const account2 = {
    owner: "Sara Benali",
    movements: [500, -120, 340, -50, 900],
    interestRate: 1.5,
    pin: 2222
};

const account3 = {
    owner: "Youssef Karim",
    movements: [1200, -300, -150, 700, 400],
    interestRate: 1.1,
    pin: 3333
};

const account4 = {
    owner: "Lina Haddad",
    movements: [200, 450, -100, -80, 600],
    interestRate: 1.3,
    pin: 4444
};

const account5 = {
    owner: "Omar El Idrissi",
    movements: [1000, -500, 250, -100, 300],
    interestRate: 1.4,
    pin: 5555
};

const accounts = [account1,account2,account3,account4,account5];

// Function

// Add Transaction
const displayMovement = function(movemenets) {
    conatinerTransactions.innerHTML = '';
    movemenets.forEach(function (mov,i) {
        const type = mov > 0 ? "deposit" : "withdraw";

        const html = `<div class="transaction transaction--${type}">
                        <div class="transaction__left">
                            <span class="transaction__badge">
                                ${type.toUpperCase()}
                            </span>
                            <p>Today</p>
                        </div>
                        <h4>$ ${mov}</h4>
                    </div>`;
                    conatinerTransactions.insertAdjacentHTML("afterbegin",html)
    })
}

displayMovement(account1.movements)

const calcDisplayBalance = function (movements) {
    const balance = movements.reduce((acc,mov)=>acc+mov,0);
    totalBalance.textContent = `$${balance}`;
}

calcDisplayBalance(account2.movements)


// Calc Display Summary 
const calcDisplaySummary = function(movements){
    const incomes = movements.filter( mov => mov > 0)
    .reduce((acc,ele) => acc + ele,0)
}

calcDisplaySummary(account2.movements)

const user = "Aimad Moustajil"

const createUserName = function(acc) {
        acc.forEach(function(acc) {
        acc.username = 
        acc.owner.toLocaleLowerCase()
        .split(" ")
        .map(word => word[0]).
        join("");
    })
}

createUserName(accounts)


//console.log(accounts)
//console.log(createUserName(accounts))


// Find Account

let currentAccount;

// Event Handler
btl_login.addEventListener("click", function (e) {
    e.preventDefault();

    const currentAccount = accounts.find(
        acc => acc.username === user_input.value.trim()
    );

    console.log(currentAccount);

    if (currentAccount) {
        console.log(currentAccount.pin);
        console.log(typeof currentAccount.pin);

        console.log("-----------------------")

        if (currentAccount?.pin === Number(password_input.value)) {
            // Clear Fields
            user_input.value = password_input.value = ""
            user_input.blur()
            // Display UI and message
            wolecom.textContent = `Welcome Back ,  ${currentAccount.owner}`
            dashBoard.style.opacity = 1;
            // Display Movement
            displayMovement(currentAccount.movements)
            // Display Balance
            calcDisplayBalance(currentAccount.movements)
        } else {
            console.log("Wrong PIN");
        }
    } else {
        console.log("Account not found");
    }
});