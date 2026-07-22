"use strict";
class Account {
    id;
    name;
    balance;
    isLimit = false;
    limit = 0;
    constructor(id, name, balance) {
        this.id = id;
        this.name = name;
        this.balance = balance;
    }
    depostite(amount) {
        this.balance += amount;
    }
    withdraw(amount) {
        if (this.isLimit && this.limit < amount) {
            throw new Error(`You cannot withdraw more than : ${this.limit}`);
        }
        if (this.balance < amount) {
            throw new Error("Insuficent Fund");
        }
        else {
            this.balance -= amount;
        }
    }
    status() {
        console.log(`Account id ${this.id} Account name is ${this.name} Your balance is ${this.balance}`);
    }
}
class studentAccount extends Account {
    isLimit = true;
    limit = 10000;
}
class savingAccount extends Account {
    isLimit = true;
    limit = 50000;
}
class currentAccount extends Account {
}
const studentacc = new studentAccount(123, "a", 25000);
studentacc.withdraw(12000);
studentacc.status();
