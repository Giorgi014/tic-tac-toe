import { GameState } from "./GameState";

const Reset = ({ gameState, onReset }) => {
  if (gameState === GameState.inProgress) {
    return;
  }
  return (
    <div className="reset-button" onClick={onReset}>
      Reset
    </div>
  );
};

export default Reset;
