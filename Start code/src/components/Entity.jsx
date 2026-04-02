export default function Entity({ name, health}) {
  return (
    <section class="container">
      <h2>{ name }</h2>
      <div class="healthbar">
        <div style={{ width:`${health}%` }} class="healthbar__value"></div>
      </div>
    </section>
  );
}
