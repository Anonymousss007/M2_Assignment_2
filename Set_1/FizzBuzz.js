function FizzBuzz(a) {
    if (a % 5 === 0 && a % 3 === 0) {
        return "FizzBuzz";
    }
    else if (a % 5 === 0) {
        return "Fizz";
    }
    else if (a % 3 === 0) {
        return "Buzz";
    }
    else {
        return "Enter Valid Number";
    }
}

console.log(FizzBuzz(15));
console.log(FizzBuzz(500));
console.log(FizzBuzz(609));
console.log(FizzBuzz(206));
console.log(FizzBuzz(100));