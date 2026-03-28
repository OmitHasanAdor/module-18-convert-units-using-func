function isLeapYear (year) {
    if (year%100!==0 && year%4===0) {
        console.log('this is a leap year', year)
        return true;
    }else if(year%100===0 && year%400===0){
        console.log('this is a leap year', year)
        return true
    }else{
        console.log('this is not a leap year', year)
        return false
    }
}

isLeapYear(98548544);
isLeapYear(654895984);
isLeapYear(658436500);
isLeapYear(68958900);
isLeapYear(589490000);