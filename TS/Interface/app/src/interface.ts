// Interface defines a structure. Any object or class that matches that structure can use that interface.
//We using the "implements" when we use the interface for the class.
// interface Employee {
//     name: string,
//     employeeId: number
// }

// const employee: Employee = { 
//     name: "Dharani",
//     employeeId: 20
// }
// console.log(employee);

//BY USING CLASS
//We using the "implements" when we use the interface for the class.

// interface Employee {
//     name:string,
//     empId:number
// }

//DIRECT ASSIGNING
// class Fresher implements Employee{
//     name="Dharani";
//     empId= 23;
// }

// const employee =new Fresher();
// console.log(employee);

//USING THE CONSTRUCTOR
// class Fresher implements Employee{
//     name:string;
//     empId: number;

//     constructor(Cname:string,CempId:number){
//         this.name=Cname,
//         this.empId=CempId
//     }
// }

// // const employee= new Fresher("Sudhakar",26);
// // const employee:Fresher = new Fresher("Sudhakar",26);
// const employee:Employee = new Fresher("Sudhakar",26);
// console.log(employee);

//USING METHOD 
// interface Employee {
//     name:string,
//     empId:number,
//     // getName():void; //void does not return anything
//     getName():string;
// }
// class Fresher implements Employee{
//     name="Sudhakar";
//     empId:number= 26;
//     // getName():void; //void does not return anything
//     getName():string{
//         return this.name;
//     }

//     getEmpId():number{
//         return this.empId
//     }

    
// }
// // const employee:Employee = new Fresher();//this only allow to show these(name, empId, getName) properties and methods only. because we use the ":Employee(employee:Employee)" after the .
// const employee:Fresher = new Fresher(); // it show all four properties and methods include the "getEmpId" because we use ":Freshers(employee:Fresher)".
// console.log(employee.getEmpId());


//USING INHERITANCE
interface Employee {
    name:string,
    empId:number,
    getName():string
}

interface ManageEmployee extends Employee{
    getEmployee():string[]
}

class Freshers implements Employee{
    name:string="Sudhakar";
    empId: number=26;
    getName(): string {
        return this.name
    }
}

class ManagementEmployee implements Employee{
    name: string="Dharani";
    empId: number=23;
    getName(): string {
        return this.name
    }
    getEmployee(): string[] {
        return []
    }

}

const managementEmployee:ManageEmployee = new ManagementEmployee();
console.log(managementEmployee.getName());
console.log(managementEmployee.getEmployee());
