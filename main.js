var myAge = 31;
// this is my current age

var earlyYears = 2;
// this referes to the first two years of a dog's life

earlyYears *= 10.5;
// this converts the first two years of a dog's life to dog years

var laterYears = (myAge -2) *4;
// the first two years have already been accounted for
// multiply by 4 to calculate the remaining years after the first two dog years

var myAgeInDogYears = earlyYears + laterYears;
//this calculates my current age in dog years

var myName = 'Ally' .toLowerCase();
// this stores my name and will return it in all lowercase letters

console.log(`My name is ${myName}. I am ${myAge} years old in human years which is ${myAgeInDogYears}.`);
// this returns my name and age in both human and dog years
