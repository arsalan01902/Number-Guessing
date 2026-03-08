const randomNumber = Math.floor(Math.random() * 10) + 1;
let guess;

while (guess !== randomNumber) {
  guess = Number(prompt("Guess a number between 1 and 10:"));
  console.log(
    guess > randomNumber
      ? "Too high! Try again."
      : guess < randomNumber
        ? "Too low! Try again."
        : `Congratulations! You guessed the correct number: ${randomNumber}`,
  );
}
