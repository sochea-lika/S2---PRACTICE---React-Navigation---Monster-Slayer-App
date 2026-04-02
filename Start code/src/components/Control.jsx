export default function Control({ onAttack, onSpecialAttack, onHeal, onGiveUp, specialReady }) {
  return (
    <section id="controls">
      <button onClick={onAttack}>ATTACK</button>
      <button onClick={onSpecialAttack} disabled={!specialReady}>SPECIAL !</button>
      <button onClick={onHeal}>HEAL</button>
      <button onClick={onGiveUp}>KILL YOURSELF</button>
    </section>
  );
}
