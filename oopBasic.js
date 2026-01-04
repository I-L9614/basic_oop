// class Animal {
//     constructor(name) {
//         this.name = name
//     }
//     speak() {
//         console.log(`${this.name} makes a sound`)
//     }
// }


// class Dog extends Animal {
//     bark() {
//         console.log(`${this.name} barks`)
//     }
// }

// const p = new Dog("Rocky")
// p.speak()
// p.bark()


//  class Vehicle {
//     constructor(type) {
//          this.type = type 
//     }
//     describe() {
//         console.log(`This is a ${this.type}`)
//     }
//  }

//  class car extends Vehicle {
//     constructor(type, brand) {
//         super(type) 
//         this.brand = brand
//     }
//     info(){
//         console.log(`this is a ${this.brand} ${this.type}`)
//     }
//  }

//  const car1 = new car('car', 'BMW')
//  car1.info()
//  car1.describe()

// class Shape {
//     area() {
//         return 0 
//     }
// }

// class Circle extends Shape {
//    constructor(radius) {
//     super()
//     this.radius = radius
//    }
//    area() {
//     return Math.PI * this.radius ** 2
//    }
// }

// class Square extends Shape {
//     constructor(side) {
//         super()
//         this.side = side
//     }
//     area() {
//         return this.side ** 2
//     }
// }

// const circle = new Circle(3)
// const square = new Square(4)
// console.log(circle.area())
// console.log(square.area())


// class Book {
//     constructor(title, author) {
//         this.title = title
//         this.author = author
//     }
//     info() {
//         console.log(`${this.title} by ${this.author}`)
//     }
// }

// const book = new Book('The Hobbit', 'Tolkien')
// book.info()

class Person {
    constructor(name) {
        this.name = name
    }
    greet() {
        console.log(`Helloo,I'm ${this.name} `)
    }
}

class Student extends Person {
    constructor(name, school) {
        super(name)
        this.school = school
    }
    study() {
        console.log()
    }
}