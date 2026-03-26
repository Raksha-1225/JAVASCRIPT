let x={};
console.log(typeof(x));

let car={
    name:"Nexon",
    brand:"Tata",
    drive:"petrol",
    price:1500000,
    onRoadPrice(){
        return this.price+2;
    }
};
console.log(car);
console.log(car.name);
delete car.drive; //delete property
console.log(car);
car['modelyear']=2024; //add new
console.log(car);

console.log(car.onRoadPrice());
console.log('age' in car);
console.log('price' in car);

for(key in car){
    console.log(key+'-'+car[key]);
}