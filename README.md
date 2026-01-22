# simon-says-game
A web-based Simon Says memory game built with vanilla JavaScript, HTML, and CSS.
# Simon Says Game 🎮

A classic memory challenge game built using **HTML**, **CSS**, and **vanilla JavaScript**.

Simon Says is a sequence memory game where the player repeats the sequence of colors shown by the game. As the levels increase, the sequence grows longer — testing your pattern recall and reaction skills!

## 🚀 How to Play

1. Press any key to start the game.
2. Watch the sequence of colored buttons flash.
3. Click the buttons in the same order.
4. If you complete the sequence correctly, the game proceeds to the next level with an additional color.
5. If you make a mistake, the game ends and your score is shown.

## 🧠 Game Logic (JavaScript Explained)

- Two arrays track sequences:
  - `gameSeq`: stores the generated sequence.
  - `userSeq`: stores the user’s button clicks.
- On each level, a new random color is added to `gameSeq`.
- The game flashes the sequence using a CSS flash effect.
- User clicks are compared step-by-step with `gameSeq`.
- If the user matches the full sequence, the next level begins.
- A mismatch triggers a “Game Over” and allows restarting with a keypress.

## 🛠 Built With

- **HTML5** — Game structure
- **CSS3** — Styles, gradients & visual effects
- **JavaScript (ES6)** — Game logic, DOM interaction

## 🎨 Features

- Responsive button layout
- Gradient UI with visual flash effects
- Level progression and score display
- Clean and simple DOM-based game logic

## 📁 Files Included

