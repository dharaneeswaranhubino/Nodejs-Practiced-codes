"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BankAccount {
    accountNumber;
    balance;
    constructor(accountNumber, balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    deposit(amount) {
        this.balance += amount;
        console.log(`Deposited: ${amount}`);
    }
    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Insufficient balance");
        }
        else {
            if (amount <= 0) {
                console.log("Invalid Ammount");
                return;
            }
            this.balance -= amount;
            console.log(`Withdraw: ${amount}`);
        }
    }
    getBankBalance() {
        console.log(this.balance);
        return this.balance;
    }
}
class SavingsAccount extends BankAccount {
    interestRate;
    constructor(accountNumber, balance, interestRate) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }
    addInterest() {
        const interest = this.balance * this.interestRate;
        this.balance += interest;
        console.log(`Interest Added ${interest}`);
    }
}
class CurrentAccount extends BankAccount {
    overdraftLimit;
    constructor(accountNumber, balance, overdraftLimit) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(amount) {
        const toAvailableAmmount = this.balance + this.overdraftLimit;
        if (amount > toAvailableAmmount) {
            console.log(`OverdraftLimit execeeded`);
        }
        else {
            if (amount <= 0) {
                console.log("Invalid Ammount");
                return;
            }
            this.balance -= amount;
            console.log(`Withdraw ${amount}`);
        }
    }
}
const backAccount = new BankAccount("kds938", 230000);
// backAccount.deposit(20)
// backAccount.withdraw(10)
backAccount.getBankBalance();
const saving = new SavingsAccount("kds938", 230000, 0.05);
saving.addInterest();
// saving.getBankBalance()
const currentAccount = new CurrentAccount("kds938", 230000, 500);
currentAccount.withdraw(3000);
currentAccount.withdraw(230500);
currentAccount.withdraw(230501);
