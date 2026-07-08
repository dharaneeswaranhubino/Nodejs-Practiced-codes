class BankAccount{
    public accountNumber:string;
    protected balance:number;

    constructor(accountNumber:string,balance:number){
        this.accountNumber=accountNumber;
        this.balance=balance
    }

    deposit(amount:number):void{
        this.balance+=amount;
        console.log(`Deposited: ${amount}`);
        
    }

    withdraw(amount:number):void{
        if(amount>this.balance){
            console.log("Insufficient balance");
            
        }else{
            if(amount<=0){
                console.log("Invalid Ammount");
                return;
            }
            this.balance-=amount;
            console.log(`Withdraw: ${amount}`);
            
        }
    }
    getBankBalance(){
        console.log(this.balance);
        
        return this.balance;
    }
}

class SavingsAccount extends BankAccount{
    private interestRate:number;

    constructor(accountNumber:string,balance:number, interestRate:number){
        super(accountNumber,balance);
        this.interestRate=interestRate;
    }

    addInterest():void{
        const interest = this.balance*this.interestRate;
        this.balance+=interest;
        console.log(`Interest Added ${interest}`);
        
    }
}

class CurrentAccount extends BankAccount{
    private overdraftLimit:number;

    constructor(accountNumber:string,balance:number,overdraftLimit:number){
        super(accountNumber,balance);
        this.overdraftLimit=overdraftLimit;
    }

    withdraw(amount: number): void {
    const toAvailableAmmount:number=this.balance+this.overdraftLimit;

        if(amount>toAvailableAmmount){
            console.log(`OverdraftLimit execeeded`);
            
        }else{
            if(amount<=0){
                console.log("Invalid Ammount");
                return;
            }
            this.balance-=amount;
            console.log(`Withdraw ${amount}`)
        }
    }
}

const backAccount = new BankAccount("kds938",230000);
// backAccount.deposit(20)
// backAccount.withdraw(10)
backAccount.getBankBalance()

const saving = new SavingsAccount("kds938",230000,0.05);
saving.addInterest()
// saving.getBankBalance()

const currentAccount = new CurrentAccount("kds938",230000,500);
currentAccount.withdraw(3000);
currentAccount.withdraw(230500);
currentAccount.withdraw(230501);
