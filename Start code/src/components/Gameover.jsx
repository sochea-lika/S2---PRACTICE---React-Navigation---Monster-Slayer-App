export default function Gameover({ title, gameStart }) {
  return (
    <section class="container">
      <h2>Game Over!</h2>
      <h3>{title}</h3>
      <button onClick={gameStart}>Start New Game</button>
    </section>
  );
}
