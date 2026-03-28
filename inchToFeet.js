// function inchToFeet (inch) {
//     const feet = inch/12;
//     const inchRemain = inch%12;
//     const result = parseInt(feet) +'ft '+inchRemain +'inch'
//     console.log(result)
//     return result ;
// }

// inchToFeet(75)

// kilometer to miles  
function kiloToMiles (kilo) {
    let miles = kilo * 0.621371;
    return miles; 
   
}
let result2= kiloToMiles(1000)
console.log(result2)

function milesToKilo (miles ) {
    let kilo = miles * 1.60934
    return kilo;
}
let result3= milesToKilo(1000)
console.log(result3)

