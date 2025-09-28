interface MathFunc {
    (x:number, y:number): number;
}

const sum: MathFunc  = (x, y) => {
        return x + y;
};

const value = sum(1, 2);
console.log(value)

// Void que não vai retornar nada 
const log = (message: string): void => {
    console.log(message);
}

