//Generics
const returnValue = <T>(value: T) => value;

const message = returnValue<string>("Hello World")
const count = returnValue<number>(5)

function getFirstValueFromArray<B>(array: B[]){
    return array[0];
}

const firstVallueFromStringArray = getFirstValueFromArray<string>(["1", "2"]);
const firstVallueFromNumberArray = getFirstValueFromArray<number>([10,20]);

console.log("Mensagem:", message); // Hello World
console.log("Número:", count); // 5

console.log("Primeiro valor do array de strings:", firstVallueFromStringArray); // "1"
console.log("Primeiro valor do array de números:", firstVallueFromNumberArray); // 10

// Promisses
const returnPromise = async(): Promise<string> => {
    return "5";
}

//Classes
class GenericNumber <T>{
    zeroValue: T;
    sum: (x: T, y:T) => T;

    constructor(zeroValue:T, sum:(x: T, y:T) => T){
        this.zeroValue = zeroValue;
        this.sum = sum;
    }
}

const myGeneNumber = new GenericNumber<number>(0, (x: number, y:number) => {
    return x + y;
});