//Type
type Order = {
    productId: string;
    price: number
}

type User = {
    firstName: string,
    age?: number,
    email: string,
    password: string,
    orders: Order[]

};

const user: User={
    firstName: "Jhon",
    email:"g@email.com",
    password: "010303",
    orders: [{productId: "1 ", price: 250}]
}

//Unions 

type Livros = {
    titulo: String
}

type Author = {
    livros: Livros[]
};

const autor: Author & User ={
        firstName: "Bil",
        email: "autorlegal@email.com",
        livros: [{titulo:"Harry Potter"}],
        orders: [{productId: "abs", price:245}],
        password: "borai"
}

console.log(autor)

// Interfaces
interface UserInterface {
    readonly firstName: string;
    email: string
}
const userinterface: UserInterface = {
    firstName: "Jhon",
    email: "@gmail.com"
}

