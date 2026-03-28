const numArr =[5,6,5,67,7,6,9,6,8,7];
const strArr =['hasan', 'ador','omit','hasan','ibne shams','omit']

function uniqueArr (array ) {
    const uniqueArray=[];
    for (const item  of array) {
        if (!uniqueArray.includes(item)) {
            uniqueArray.push(item)
        }
        
    }
    return uniqueArray;
}

console.log(uniqueArr(numArr))
console.log(uniqueArr(strArr))
