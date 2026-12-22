// bills.js - Restaurant bill 
// Bill comes as text 
const billText = "127";

// Number of friends
const friends = "4";

//Convert text into a number
const bill = Number(billText);

//Calculate the amount each friends pays
const amountPerFriend = Math.floor(bill / friends);

//Calculate the remaining amount
const remainder = bill % friends;

// Yes / No Checks
const isBillNumber = Number.isFinite(bill);
const isBillPositive = Bill > 0;
const areFriendsValid = Number.isFinite(friends) && friends > 0;
const canSplitEqually = remainder === 0;

//print results
console.log("====== RESTAURANT BILL ======");

console.log('Bill as Text: ${billText}' );
cnsole.log('Bill as a number: ${bill}' );
console.log('Number of friends: ${friends}' );

console.log('Each Friends Pays: ${amountPerFriend}' );
console.log('Remainder: ${remainder}' );

console.log("===== YES / NO CHECKS =====");

console.log('Is Bill a Number: ${isBillNumber ? "Yes" : "No"}' );
console.log('Is Bill Positive: ${isBillPositive ? "Yes" : "No"}' );
console.log('Are Friends Valid: ${areFriendsValid ? "Yes" : "No"}' );
console.log('Can Split Equally: ${canSplitEqually ? "Yes" : "No"}' );

console.log("===== END OF BILL =====");

