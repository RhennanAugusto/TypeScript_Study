"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
//Generics
const returnValue = (value) => value;
const message = returnValue("Hello World");
const count = returnValue(5);
function getFirstValueFromArray(array) {
    return array[0];
}
const firstVallueFromStringArray = getFirstValueFromArray(["1", "2"]);
const firstVallueFromNumberArray = getFirstValueFromArray([10, 20]);
console.log("Mensagem:", message); // Hello World
console.log("Número:", count); // 5
console.log("Primeiro valor do array de strings:", firstVallueFromStringArray); // "1"
console.log("Primeiro valor do array de números:", firstVallueFromNumberArray); // 10
// Promisses
const returnPromise = () => __awaiter(void 0, void 0, void 0, function* () {
    return "5";
});
//Classes
class GenericNumber {
    constructor(zeroValue, sum) {
        this.zeroValue = zeroValue;
        this.sum = sum;
    }
}
const myGeneNumber = new GenericNumber(0, (x, y) => {
    return x + y;
});
