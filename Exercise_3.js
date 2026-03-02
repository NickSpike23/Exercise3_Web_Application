// Angel Gabriel Barrera Rangel ST: 5043
// Exercise 3
// Interactive Counter Menu, Practice: do while, switch, prompt(), parseInt(), Variables and condition handling
// Create an interactive menu in the browser using JavaScript Only
//The program must: Display the counter value and the menu with the following options: 1. Increment Counter, 2. Decrement Counter 3. Exit
// Allow the user to repeteadly choose an option. Update and display the counter value accordingly. Continue running until the user selects Exit.
// Use only JavaScript, Use prompt() for input, Convert user input using parseInt(). Use a do while loop to keep the menu running. Use switch to handle menu options.
let counter = 0; // Initialize counter variable
let userChoice; // Variable to store user choice
do {
    userChoice = parseInt(prompt(`Counter Value: ${counter}\nMenu:\n1. Increment Counter\n2. Decrement Counter\n3. Exit`)); // Display menu and get user input
    switch (userChoice) { // Handle user choice using switch statement
        case 1:
            counter++; // If user chooses 1, increment counter
            break;
        case 2:
            counter--; // If user chooses 2, decrement counter
            break;
        case 3:
            alert("Exiting the program. Final Counter Value: " + counter); // If user chooses 3, exit the program and display final counter value
            break;
        default:
            alert("Invalid option. Please choose 1, 2, or 3."); // If user enters an invalid option, display an error message
    }
} while (userChoice !== 3);
