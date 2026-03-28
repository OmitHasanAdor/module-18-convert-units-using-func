function oddAverage (numbers ) {
    const newArr =[]
    for (const number  of numbers) {
        if (number%2===1) {
            newArr.push(number)
            
        }
    }
    let sum =0;
    for (const num  of newArr ) {
        sum=num+sum
        
    }
    const result =sum/newArr.length;
    // console.log(result)
    return result;
}

let result3= oddAverage([1,2,3,4,5,6,7,8,9,10])
let result4= oddAverage([4,5,6,7,8,9,10])
console.log(result3,result4)