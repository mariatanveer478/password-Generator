
// 1. Use prompt to ask for the password length and convert it to a number using parseInt.
var length = parseInt(prompt("Enter password length (8 to 20):"));

// 2. Validate the input using if/else:
if (isNaN(length)) {
  alert("Please enter a valid number.");
}
else if (length < 8) {
  alert("Password must be at least 8 characters.");
}
else if (length > 20) {
  alert("Maximum 20 characters allowed.");
}
else {

  // 3. Create four arrays: lowercase letters, uppercase letters, numbers, and symbols
  var lowercase = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
  var uppercase = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
  var numbers = ["0","1","2","3","4","5","6","7","8","9"];
  var symbols = ["!","@","#","$","%","&","*"];

  var allArrays = [lowercase, uppercase, numbers, symbols];
  var password = "";

  // 4. Use a for loop that runs once for each character in the password.
  // In each round, pick a random array, then a random character from it
  for (var i = 0; i < length; i++) {
    var randomArray = allArrays[Math.floor(Math.random() * allArrays.length)];
    var randomChar = randomArray[Math.floor(Math.random() * randomArray.length)];
    password += randomChar;
  }

  // 5. Show the final password and its length in an alert.
  // Example: Your password is: aK7#mP2x (Length: 8)
  alert("Your password is: " + password + " (Length: " + length + ")");
}



