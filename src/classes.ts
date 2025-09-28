interface IPerson {
    id: number;
    sayMyName(): string;
}

class Person implements IPerson{
    id: number;
    protected name: string;
    private age: number;

    constructor(id: number, name:string, age:number){
        this.id = id;
        this.name = name;
        this.age = age;
    }

    sayMyName(): string {
        return this.name
    }
}

class Employee extends Person {
    constructor(id: number, name:string, age:number){
        super(id,name,age)
    }

    whoAmI(){
        return this.name
    }
}
const person = new Person(1, "Rhennan", 21);

console.log("A pessoa é:", person)

// Mesma coisa que acima
class PersonRefact {
    constructor( id: number,
    protected name: string,
    private age: number,){
    }
}

