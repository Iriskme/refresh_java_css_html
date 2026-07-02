const car = {
    price: "8000",
    color: "pink",
    numDoors: "5"
};

if (car.price < 5000 || (car.color == "pink" && car.numDoors == 4)) {
    console.log("We'll take it");

} else {
    console.log("Look to other shops");
}