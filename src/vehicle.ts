// Vehicle Interface Definition
interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;  // Method that returns nothing
}

// Car Class Implementation
class Car implements Vehicle {
    // Properties from interface
    make: string;
    model: string;
    year: number;

    // Constructor to initialize properties
    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    // Implement start method
    start(): void {
        console.log("Car engine started");
        console.log(`Details: ${this.year} ${this.make} ${this.model}`);
    }
}

// Create Car instance
const myCar = new Car("Toyota", "Camry", 2023);

// Display car information
console.log("Car created successfully!");
console.log(`Make: ${myCar.make}`);
console.log(`Model: ${myCar.model}`);
console.log(`Year: ${myCar.year}`);

// Execute start method
console.log("\nStarting the car...");
myCar.start();

// Test with different car models (optional examples)
console.log("\n--- Testing additional vehicles ---");
const sportsCar = new Car("Porsche", "911", 2024);
const electricCar = new Car("Tesla", "Model S", 2023);
const suvCar = new Car("Ford", "Explorer", 2022);
const compactCar = new Car("Honda", "Civic", 2021); 
const luxuryCar = new Car("BMW", "7 Series", 2024);
const hybridCar = new Car("Toyota", "Prius", 2020);
const vintageCar = new Car("Chevrolet", "Bel Air", 1957);
const convertibleCar = new Car("Mazda", "MX-5 Miata", 2023);
const offroadCar = new Car("Jeep", "Wrangler", 2022);
const minivanCar = new Car("Chrysler", "Pacifica", 2021);
const coupeCar = new Car("Audi", "R8", 2024);
const wagonCar = new Car("Subaru", "Outback", 2023);
const sedanCar = new Car("Hyundai", "Sonata", 2022);

// Array of all cars
const allCars = [
    sportsCar, electricCar, suvCar, compactCar, luxuryCar, 
    hybridCar, vintageCar, convertibleCar, offroadCar, 
    minivanCar, coupeCar, wagonCar, sedanCar
];

// Start each car
allCars.forEach(car => {
    car.start();
    console.log();
});
