class Vehicle{
constructor(type, make, model, year,mileage = 0)
    {
this.type = type;
this.make = make;
this.model = model;
this.year = year;
this.mileage = mileage;

    }
returnstat()
{
    return `Vehicle : type ${this.type},make ${this.make},model ${this.model},year ${this.year},mileage ${this.mileage}`
}
drive(distance)
{
this.mileage += distance;
}
getDetails()
{
    return `Updated Milage Vehicle : type ${this.type},make ${this.make},model ${this.model},year ${this.year},mileage ${this.mileage}`
  
}

 }
let familyCar = new Vehicle("sedan", "Toyota", "Camry", 2020); 
let truck = new Vehicle("truck", "Ford", "F-150", 2018, 80);
let hatchBack = new Vehicle("Hyundai", "Elantra", "GT", 2019, 60);
let electric = new Vehicle("Electric", "Testla", "Model 3", 2023, 10);

console.log(familyCar.returnstat());
console.log(truck.returnstat());
console.log(hatchBack.returnstat());
console.log(electric.returnstat());

familyCar.drive(78);
console.log(familyCar.getDetails());
hatchBack.drive(10);
console.log(hatchBack.getDetails());
electric.drive(2);
console.log(electric.getDetails());

