"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(id, name, age) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
    sayMyName() {
        return this.name;
    }
}
class Employee extends Person {
    constructor(id, name, age) {
        super(id, name, age);
    }
    whoAmI() {
        return this.name;
    }
}
const person = new Person(1, "Rhennan", 21);
console.log("A pessoa é:", person);
