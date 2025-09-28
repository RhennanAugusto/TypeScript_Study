"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Tipos Básicos 
let age = 5;
const name = "Felipe";
const isvalid = true;
const idk = 5;
const ids = [1, 2, 3, 4, 5];
const booleans = [true, false, true, false];
const names = ["Felps", "James"];
// Tuplas 
const person = [1, "ja"];
// Lista de tuplas: 
const people = [
    [1, "Matheus"],
    [2, "Receba"]
];
//Intersections 
const productId = '1';
//Enum 
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 1] = "Up";
    Direction[Direction["Down"] = 2] = "Down";
})(Direction || (Direction = {}));
const direction = Direction.Down;
// Type Assertion
const prodcutName = 'Bone';
let idproduct = prodcutName;
// Type Assertion outra forma
const ferrari = 'Ferrari';
let carro = ferrari;
console.log(direction);
