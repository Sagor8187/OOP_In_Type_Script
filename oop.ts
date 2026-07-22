interface Baseaccount{
    readonly id:number;
    name:string;
 
    depostite (amount : number):void
    withdraw(amount:number):void
    status () : void

}
class Account implements Baseaccount {
    protected isLimit : boolean = false
    protected limit : number = 0
    constructor (public readonly id:number, public name : string ,protected balance:number){ }

    depostite (amount : number):void{
        this.balance += amount;
    
    }

    withdraw(amount:number):void{
        if(this.isLimit && this.limit < amount){
            throw new Error(`You cannot withdraw more than : ${this.limit}`)
        }
        if(this.balance < amount){
            throw new Error("Insuficent Fund")
        }else{
            this.balance -= amount
        }
        
    }
    status () : void{
        console.log(`Account id ${this.id} Account name is ${this.name} Your balance is ${this.balance}`)
    }
}

class studentAccount extends Account{
    protected isLimit = true;
    protected limit = 10000
}

class savingAccount extends Account{
    protected isLimit:boolean = true;
    protected limit:number = 50000
}

class currentAccount  extends Account {

}

const studentacc = new studentAccount(123,"a",25000)
studentacc.withdraw(12000)
studentacc.status()