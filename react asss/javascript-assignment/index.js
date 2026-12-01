// console.log("hello world")

//         document.write("Prosper")

//         let name = 'Prosper'
//         console.log(typeof name)

//         let age = 21
//         console.log(typeof age)

//         let isStudent = true
//         console.log(typeof isStudent)

//         let address = undefined
//         console.log(typeof address)

//        // let score = null
//        // console.log(typeof score)

//         let bigNumber = 273681692847494n
//         console.log(typeof bigNumber)

//         let id = Symbol("id")
//         console.log(typeof id)

//         // NON Premitive data type
//         let person = {
//             name: 'Prosper', //string
//             gender:"Male", //string
//             age: 21, //number
//             isStudent: true //boolean
//     }
    
//     //document.write(person)
//     console.log(person.name)


//     //2. ARRAYS
//     let books = ["48 laws of power", "psychology of money", "think and grow rich"]
//     console.log(books[1])


//     //Assignment operators
//     let x = 10
//     let y = 20
//     console.log(x)
//     console.log(y)

//     let score = x + y
//     console.log(score)

//     score += 5 //adds and assign 
//     console.log(score) //25

//     score -= 5 //subtract and assign
//     console.log(score) //20

//     score *= 5 //multiply and assign
//     console.log(score) //100 

//     score /= 5 //divide and assign
//     console.log(score) // 20
    
//     score %= 5 // remainder
//     console.log(score) //0

//     score = x**y
//     console.log(score)


// //post and pre ++ and --
// let boys = 5
// let girls = 15
// let gender = boys + girls 
// console.log(gender)
// console.log(++gender)
// console.log(gender++)
// console.log(gender)



console.log('WEEK 1 ASSIGNMENT')
//WEEK 1 ASSIGNMENT
let itemPrice = 250 , taxRate = 0.15 , shippingFee = 35;

let total = itemPrice * taxRate;
console.log(total);

let totalBill = itemPrice + taxRate + shippingFee
console.log(totalBill);


let isPremiumMember = false;

let qualifiesForFreeShipping = (totalBill >= 300 ||
isPremiumMember === true); 

console.log(totalBill, qualifiesForFreeShipping);


console.log('WEEK 2 Assignment')

// WEEK 2 ASSIGNMENT
let studentScores = [45, 82, 68, 91, 55];
for (let studentScore of studentScores) {
    console.log(studentScore);

if (studentScore >= 85) {
    console.log('score [85]: Excellent Job!')

} else if (studentScore >= 65 && studentScore <= 84) {
    console.log("score [65 - 84]:Goog Job")

}else if (studentScore < 65) {
    console.log("score [64 - 0]:Keep Trying")
}
}



console.log('WEEK 3 ASSIGNMENT')
// WEEK 3 ASSIGNMENT
const calculateFinalPrice = (basePrice, taxRate) => {
    return basePrice + taxRate
} 
console.log(10 + 10);


let customerName = "Prosper";
let productName = "iphone";
let finalPrice = 25000
function generateReceiptText(customerName, productName, finalPrice) {
    const receipt =    `    Client Name: ${customerName}, 
    Purchased item: ${productName}, 
    Total Payable Amount: ${finalPrice} GHC`;

    return receipt;
}
// generateReceiptText(customerName, productName, finalPrice);
console.log(generateReceiptText(customerName, productName, finalPrice));





console.log('WEEK 4 ASSIGNMENT')
//WEEK 4 ASSIGNMENT
let studentDirectory = [
    student1 = {name: "Alice", age: 20, 
        score : { javascript: 85, css: 90, html: 80 }, 
        evaluatePerformance: function() {
            const averageScore = (this.score.javascript + this.score.css + this.score.html) / 3;
            if (averageScore >= 85) {
                return "Excellent";
            } else if (averageScore >= 70) {
                return "Good";
            } else {
                return "Needs Improvement";
            }
        }},

    student2 = {name: "Bob", age: 22, 
        score : { javascript: 75, css: 85, html: 70 }, 
        evaluatePerformance: function() {
            const averageScore = (this.score.javascript + this.score.css + this.score.html) / 3;
            if (averageScore >= 85) {
                return "Excellent";
            } else if (averageScore >= 70) {
                return "Good";
            } else {
                return "Needs Improvement";
            }
        }},

    student3 = {name: "Charlie", age: 21, 
        score : { javascript: 90, css: 80, html: 95 }, 
        evaluatePerformance: function() {
            const averageScore = (this.score.javascript + this.score.css + this.score.html) / 3;
            if (averageScore >= 85) {
                return "Excellent";
            } else if (averageScore >= 70) {
                return "Good";
            } else {
                return "Needs Improvement";
            }
        }},
]

for (let student of studentDirectory) {
    console.log(`Name: ${student.name}, Age: ${student.age}, Performance: ${student.evaluatePerformance()}`);
}


usernameField.addEventListener('input', function() {
            const feedback = document.getElementById('liveFeedback');
            if (usernameField.value.length < 5) {
                feedback.textContent = 'Username must be at least 5 characters long.';
                feedback.style.color = 'red';
            } else {
                feedback.textContent = 'Username looks good!';
                feedback.style.color = 'green';
            }
        });

        usernameField.addEventListener('mouseover', function() {
            if (usernameField.value.length < 5) {
                usernameField.style.borderColor = 'gray';
            } else {
                usernameField.style.borderColor = 'white';
            }
        });

        submitButton.addEventListener('click', function(event) {
            event.preventDefault(); // Prevent form submission for demonstration
            if (usernameField.value.length < 5) {
                alert('Please enter a valid username.');
            } else {
                alert('Form submitted successfully!');
            }
        });