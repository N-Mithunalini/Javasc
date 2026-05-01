let guestAges = [16, 21, 18, 30, 15, 25];
let minors = guestAges.filter(age => age < 18);

let adults = guestAges.filter(age => {
    return age >= 18;
});


console.log(adults);
console.log(minors);