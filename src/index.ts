// Tipos Básicos 
let age: number = 5;
const name: string = "Felipe";
const isvalid: boolean = true
const idk: any = 5

const ids: number[] = [1,2,3,4,5];
const booleans: boolean[] = [true, false,true,false];
const names: string [] = ["Felps", "James"]

// Tuplas 
const person: [number, string] = [1, "ja"]

// Lista de tuplas: 
const people: [number,string][] = [
    [1, "Matheus"],
    [2, "Receba"]
]

//Intersections 
const productId: string | number = '1'

//Enum 
enum Direction {
    Up = 1,
    Down = 2
}
const direction = Direction.Down

// Type Assertion
const prodcutName: any = 'Bone';
let idproduct = prodcutName as string; 

// Type Assertion outra forma
const ferrari : any = 'Ferrari';
let carro = <string>ferrari


console.log(direction)
