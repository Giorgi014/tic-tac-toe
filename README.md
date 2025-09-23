# Tic Tac Toe in React

A modern, interactive Tic Tac Toe game built with [React](https://react.dev/) and [Vite](https://vitejs.dev/). This project follows the video tutorial **"Build an Awesome Version of Tic Tac Toe in React"** by [Coding With Adam](https://www.youtube.com/@codingwithadam).

## Features

- Interactive 3x3 game board
- Player turn indication and hover effects
- Animated strike-through for winning combinations
- Game over screen for win or draw
- Reset button to start a new game
- Sound effects for moves and game over

## Getting Started

1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Start the development server:**
   ```sh
   npm run dev
   ```
3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
  components/      # React components for game logic and UI
    Board.jsx
    GameOver.jsx
    GameState.js
    Reset.jsx
    Strike.jsx
    TicTacToe.jsx
    Tile.jsx
  sounds/          # Sound assets for click and game over
    click.wav
    game_over.wav
  App.jsx          # Main app entry point
  App.css          # Styling for the game
  index.css        # Global styles
  main.jsx         # React root
  assets/          # Static assets
```

## Tutorial Reference

This project was created by following the YouTube tutorial:  
**[Build an Awesome Version of Tic Tac Toe in React Tutorial](https://www.youtube.com/watch?v=4Gt_YyGf6B0&t=2574s)**  
by [Coding With Adam](https://www.youtube.com/@CodingWithAdam).

The tutorial covers:
- Building the game board and tiles
- Managing game state with React hooks
- Detecting wins and draws
- Adding sound and animation for a polished experience

## Customization

Feel free to modify the components, styles, or add new features such as score tracking, multiplayer, or improved animations.

## License

This project is for educational purposes.