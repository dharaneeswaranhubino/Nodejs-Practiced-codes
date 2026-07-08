// //USING INHERITANCE
// abstract class Employee {
//     abstract name:string;
//     empId:number | null =null;
//     getName():string{
//         return this.name;
//     }
//     abstract getSalary():number;

// }


// class Freshers extends Employee{
//     name:string="Sudhakar";
//     empId: number=26;
//     // getName(): string {
//     //     return this.name
//     // }
//     getSalary():number{
//         return 0;
//     }
// }


// const managementEmployee:Employee = new Freshers();
// console.log(managementEmployee.getSalary());

//---------------------------------------------------------------
//USING INHERITANCE
abstract class Employee {
    abstract name:string;
    empId:number | null =null;
    getName():string{
        return this.name;
    }
    abstract getSalary():number;

}
class Freshers extends Employee{
    name:string="Sudhakar";
    empId: number=26;
    leaveDays = 2;
    fullSalary=30000;
    month=2;
    // getName(): string {
    //     return this.name
    // }
    getSalary():number{
        const date =  new Date()
        const numOfDays=new Date(date.getFullYear(),this.month,0).getDate();
        // console.log(numOfDays);
        let oneDaySalary=this.fullSalary/numOfDays;
        const salary = oneDaySalary*(numOfDays-this.leaveDays)
        return Math.round(salary);
    }
}
class Manager extends Employee{
    name:string="Sudhakar";
    empId: number=26;
    leaveDays = 2;
    fullSalary=100000;
    month=2;
    // getName(): string {
    //     return this.name
    // }
    getSalary():number{
        const date =  new Date()
        const numOfDays=new Date(date.getFullYear(),this.month,0).getDate();
        // console.log(numOfDays);
        let oneDaySalary=this.fullSalary/numOfDays;
        const salary = oneDaySalary*(numOfDays-(this.leaveDays/2))
        return Math.round(salary);
    }
}
const managementEmployee:Employee = new Freshers();
console.log(managementEmployee.getSalary());
const managementManager:Employee = new Manager();
console.log(managementManager.getSalary());