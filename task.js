// 1. Create a variable with a decimal number and round it to the nearest integer using a suitable method.
let num = 32.13240
console.log(Math.round(num))


// 2. Generate a random number between 0 and 10 (inclusive).



// 3. Convert a string "42.9" into a number and round it down.
let strNum = "42.9"
let converter = strNum.toString()
console.log(Math.floor(converter))


// 4. Convert a string "99.5" into a number and round it up.
let strNum2 = "99.5"
let converter2 = strNum2.toString()
console.log(Math.ceil(converter2))


// 5. Format a number (like 1234.56789) to have only 2 decimal places.
let num2 = 1234.56789
let roundedNum2 = num2.toFixed(2)
console.log(roundedNum2)

// 6. Generate a random integer between 1 and 100.



// 7. Convert a floating number 12.34567 to a string with 3 digits after the decimal point.
let number = 12.34567
let converter4 = parseFloat(number)
let roundedNum = converter4.toFixed(3)
console.log(roundedNum)

// 8. Parse the string "100px" and get only the numeric part as a number.


// 9. Check if "Hello" can be converted to a valid number.
let word = "Hello"
let converter3 = parseInt(word)
console.log(converter3)


// 10. Generate 5 random numbers between 0 and 1 and store them in an array.