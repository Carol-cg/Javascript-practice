console.log("  Hello JavaScript"  );
console.log("  Carol Correa "   );





//variables 
let name = "carol";
let age = 24;

console.log( name );
console.log( age );

let banana = " yellow ";
let amount = "24";

console.log( banana );
console.log( amount );

//function = reusable block of code.




function showAlert(){
    alert("form is submitted");
}


// Task 2

function showInput() {
    let inputValue = document.getElementById("userInput").value;
    alert(inputValue);
}

// Task 3
function changeText() {
    document.getElementById("paragraphText").innerText =
        "The paragraph text has been changed!";
}