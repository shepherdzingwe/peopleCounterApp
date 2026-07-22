// // document.getElementById("count-el").innerText = 5
let count = 0;
// console.log(count);
// Store the <h2> tag in a variable for later DOM manipulation
let counterEl = document.getElementById("count-el");
// Display the batches of passengers
let saveEl = document.getElementById("save-el");

// Function to makr the increment and update the <h2> element
function increment() {
    count += 1;
    counterEl.textContent = count;
}
function save() {
    let countDash = count + " - ";
    saveEl.textContent += countDash;
    count = 0;
    counterEl.textContent = count;
    console.log(count);
}
    


// grab the paragraph element and store it
let welcomeEl = document.getElementById("welcome-el");
let myName = "Shepherd Zingwe";
let greeting = "Welcome back, "

//reneder tthe welcome msge using the inner.Text
// instead of using ".innerText" which leaves behind the dot, we user ".textContent" which respects the space. check more details on MDN docs
welcomeEl.textContent = greeting + myName;

welcomeEl.textContent += "🙋🏻‍♂️";


