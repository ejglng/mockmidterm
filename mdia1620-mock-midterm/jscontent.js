module.exports.ac1 = `
// Import the readline module and create an interface for reading input/output from the console
const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

/**
 * AskExercise()
 * ----------------
 * Function for basic exercise logic (Level 1 or 2).
 * - Asks the user a question related to their exercise routine.
 * - Ends the program if the user types "exit".
 * - In future versions, you can add if/else logic here to respond
 *   to exercise duration or type (e.g., “Try to go a little longer tomorrow!”).
 */
function AskExercise() {
  readline.question('??question?? (type "exit" to exit): ', (input) => {
    if (input.toLowerCase() === "exit") {
      console.log(
        "Thank You"
      );
      console.log("You have " + itemCount + " items in your cart.");
      readline.close();
      return;
    }

    // Future logic for basic if/else conditions goes here
  });
}

/**
 * AskExerciseLevel3()
 * ---------------------
 * Function for advanced exercise logic (Level 3 – Math & Logic).
 * - Asks the user how many minutes they exercised for.
 * - Converts the input into a number using Number(input).
 * - Uses if/else statements to categorize workout duration.
 * - Tracks and accumulates calories burned.
 * - Continues asking until total calories exceed 100,
 *   then exits the program with a completion message.
 */
function AskExerciseLevel3() {
  readline.question('??question?? (type "exit" to exit): ', (input) => {
    if (input.toLowerCase() === "exit") {
      console.log(
        "Thank you for shopping with us, " +
          customerName +
          ". Checkout complete!"
      );
      console.log("You have " + itemCount + " items in your cart.");
      readline.close();
      return;
    }

    // Future logic for numeric conversion, calorie tracking, and repetition goes here
  });
}

/**
 * AskQuestion()
 * ----------------
 * Starting function for the exercise program.
 * - Asks the user if they exercised today.
 * - Ends the program if the user types "exit".
 * - This function can be expanded to lead into AskExercise() or AskExerciseLevel3().
 */
function AskQuestion() {
  readline.question(
    'Did you exercise today? (type "exit" to exit): ',
    (input) => {
      if (input.toLowerCase() === "exit") {
        console.log("Thank you for visiting. Goodbye!");
        readline.close();
        return;
      }

      // Future logic to transition to next function (AskExercise or AskExerciseLevel3)
    }
  );
}

// Start the program by asking the first question.
// (For testing purposes, this runs AskQuestion() directly.)
AskQuestion();
`