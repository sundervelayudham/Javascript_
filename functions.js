function greeting() {
  console.log("Hello, welcome to the JavaScript functions!");
}

greeting();

function loginUser(username, password) {
  console.log("Logging in user:", username);
  console.log("Password:", password);
}

loginUser("john_doe", "securepassword123");

function calculateSum(num1, num2) {
  return num1 + num2;
}

console.log("Sum of 5 and 10:", calculateSum(5, 10));

//Arrow function

const greetuser = (name) => {
  console.log("Hello " + name + ", welcome to the JavaScript arrow functions!");
};
greetuser("john doe");
