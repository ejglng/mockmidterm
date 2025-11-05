
// Import the readline module and create an interface for reading input/output from the console
const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

let calorie = 0;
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
  readline.question('How long did you exercise today? (type "exit" to exit): ', (input) => {
    if (input.toLowerCase() === "exit") {
      console.log(
        "Thank You"
      );
      console.log("You have " + itemCount + " items in your cart.");
      readline.close();
      return;
    }

    // Future logic for basic if/else conditions goes here
    if(input === "5"){
      console.log("Try to go a little longer tomorrow!");
      readline.close();
      return;
    }
    if(input === "10"){
      console.log("Try to go a little longer tomorrow!");
      readline.close();
      return;
    }
    if(input === "15"){
      console.log("Try to go a little longer tomorrow!");
      console.log("Nice balanced workout!");
      readline.close();
      return;
    }
    if(input === "20"){
      console.log("Nice balanced workout!");
      readline.close();
      return;
    }
    if(input === "30"){
      console.log("Nice balanced workout!");
      readline.close();
      return;
    }
    if(input === "35"){
      console.log("Impressive endurance!");
      readline.close();
      return;
    }
    if(input === "40"){
      console.log("Impressive endurance!");
      readline.close();
      return;
    }
    if(input === "45"){
      console.log("Impressive endurance!");
      readline.close();
      return;
    }
    if(input === "quit"){
      console.log("Thanks for using the exercise program!");
      readline.close();
      return;
    }

    console.log("Can you write in 5 minute intervals between 5 to 45 minute?");
    AskExercise();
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

      if(Number(input) < 15){
        console.log("Try to go a little longer tomorrow.");
      }

      if(number(input) > 5){
        calorie = calorie + 1;
      }

      if(number(input) < 6){
        calorie = calorie + 5;
      }

      if(number(input) > 15){
        calorie = calorie + 5;
      }

      if(number(input) < 16){
        calorie = calorie + 10;
      }

      if(number(input) > 30){
        calorie = calorie + 10;
      }

      if(number(input) < 30){
        calorie = calorie + 15;
      }

      if(number(input) < 100){
        console.log("You've reached the maximum calorie burned.")
      }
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
      if(input === "yes"){
        console.log("Great job! Keep it up.");
        AskExercise();
      } else {
        console.log("No worries, start with a 5-minute stretch.")
      }
    }
  );
}

// Start the program by asking the first question.
// (For testing purposes, this runs AskQuestion() directly.)
AskQuestion();
