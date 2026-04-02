export default function Log({ logs }) {
    return (
      <section id="log" className="container">
        <h2>Battle Log</h2>
        <ul>
          {logs.map((log, index) => (
            <li key={index}>
              <span className={log.isPlayer ? "log--player" : "log--monster"}>{log.isPlayer ? "Player" : "Monster"}</span>
              <span>
                {log.isDamage ? (
                  <span className="log--damage">{log.text}</span>
                ) : (
                  <span className="log--heal">{log.text}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>
    );
  }