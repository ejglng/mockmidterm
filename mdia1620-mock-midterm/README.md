# 🏋️‍♀️ Midterm Evaluation – Fitness Routine Logic

## 📘 Overview

This midterm focuses on applying **console.log**, **if/else**, and **basic if / else logic** in javascript.  
You will build a simple **console-based fitness coach program** that gives personalized exercise feedback based on user input.

No arrays, loops, or advanced concepts are allowed — only **if**, **else if**, and **else** statements.

---

## Getting started

1. **Clone the activity repository:**

```bash
git clone "https://github.com/HenryBcit/mdia1620-mock-midterm.git"
```

2. **Run the prepare file:**

```bash
node prepare.js
```

3. **Find `init.js`:**

- Use `cd` and `ls` repeatedly until you reach the deepest folder.
- Use `ls` to confirm `init.js` is present.

4. **Run the chat:**

```bash
node init.js
```

**Total:** 3 points

## Level 1 – Foundation: Basic Input & Condition

### Objective

Use an `if` statement to give a simple fitness suggestion based on the user’s response.

### Task

1. Ask the user: `Did you exercise today?`
2. If the user answers `yes`, say: `Great job! Keep it up!`
3. Otherwise, say: `No worries, start with a 5-minute stretch!`

### Evaluation Criteria

| Criteria          | Description                         | Points |
| ----------------- | ----------------------------------- | ------ |
| Input Handling    | Program correctly takes user input  | 3      |
| Conditional Logic | Uses a single `if / else` correctly | 3      |
| Output Clarity    | Response message matches user input | 3      |

**Total:** 9 points

---

## Level 2 – Multi-Condition Choices

### Objective

Use multiple conditions (`if`, `else if`, `else`) to give tailored workout advice. Write your code in the `AskExecise()` function.

### Task

If the user answers `yes`

1. Ask the user: `How long did you exercise today?`
2. console log responses based on time spent:

- **5, 10, or 15 minutes:** `Try to go a little longer tomorrow!`
- **15, 20, 30 minutes:** `Nice balanced workout!`
- **35, 40, 45 minutes:** `Impressive endurance!`
- **quit:** `Thanks for using the exercise program!`
- **anything else** `Can you write in 5 minute intervals between 5 to 45 minute?`

### Evaluation Criteria

| Criteria          | Description                        | Points |
| ----------------- | ---------------------------------- | ------ |
| Conditional Range | Correct use of multiple conditions | 3      |
| Logical Accuracy  | Correctly classifies user input    | 3      |
| Clear Output      | Prints appropriate feedback        | 3      |

**Total:** 9 points

## Level 3 – Advanced: Combining Decisions

### Objective

Use **Math and Logic** to create more outputs. Instead of using the `AskExercise()` function. Write your new codes in `AskExerciseLevel3()` function.

### Task

1. Instead of doing 5, 10, 15 kind of range, do this:

- Create a variable and transform your input into a number with `Number(input)`
- Now you can use `>`, `<`, `>=`, `<=`. Rewrite the above if/else statements with number ranges. (eg: If the user wrote a number between 5 to 15, then log `Try to go a little longer tomorrow!`)

2. Have another variable for calorie burned calculation purposes.

- If the exercise is below 5, add 1 to the calorie burned.
- If the exercise is between 6 to 15, add 5 to the calorie burned.
- If the exercise is between 16 to 30, add 10 to the calorie burned.
- If the exercise is over 30, add 15 to the calorie burned.

3. Repeat asking the question, until calorie burned reaches over 100. Quit the program with `You've reached the maximum calorie burned`.

### Evaluation Criteria

| Criteria                   | Description                                                                           | Points |
| -------------------------- | ------------------------------------------------------------------------------------- | ------ |
| **Numeric Conversion**     | Correctly transforms user input using `Number(input)` and uses it in logic statements | 1      |
| **Conditional Ranges**     | Proper use of `if`, `else if`, `else` to categorize exercise durations                | 1      |
| **Calorie Tracking Logic** | Correctly increments calorie burned variable according to duration rules              | 1      |
| **Repetition Until Goal**  | Program continues prompting user until calories exceed 100, then ends properly        | 1      |

**Total:** 4 points

### Bonus

For realism purpose, have another variable to track body calorie.

- Start with 50 body calorie and increase it by 5 everytime the exercise question is asked
- Change the body calorie by subtracting it to the calorie burned
- Reset the calorie burned to 0 after the subtraction happens.
- If the body calorie fall below 40 `Danger, stop before you become unhealthy!`
- If the body calorie go above 70 `Danger, start doing more exercise before you become unhealthy!`
# mdia1620-mock-midterm
