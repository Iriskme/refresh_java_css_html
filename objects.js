//Objects
const cookie = {
    name: "chocolate Chip",
    isGlutenFree: false,
    eatCookie: function () {
        console.log("I am eating " + this.name);
    }
}

cookie.name = "Chip Chocolate";
cookie.isGlutenFree = true;
// console.log(cookie["+Yummy"]);
// console.log(cookie);
//cookie.eatCookie();

//Class
class Cookie {
   constructor(name, isGlutenFree) {
    this.name = name;
    this.isGlutenFree = isGlutenFree;

   }
   
}
const myCookie = new Cookie("Iced Coffee", false);
myCookie.eatCookie;
// console.log(myCookie["name"]);
// console.log(myCookie);  