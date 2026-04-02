import React, { useEffect, useState } from "react";
import Entity from "./Entity";
import Gameover from "./Gameover";
import Control from "./Control";
import Log from "./Log";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [logs, setLogs] = useState([]);
  const [round, setRound] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [titleResult, setTitleResult] = useState("");

  const isSpecialAttackAvailable = round % 3 === 0 && round !== 0;

  useEffect(() => {
    if (playerHealth <= 0 && monsterHealth <= 0) {
      setGameOver(true);
      setTitleResult("It's a draw!");
    } else if (playerHealth <= 0) {
      setGameOver(true);
      setTitleResult("Monster has won !");
    } else if (monsterHealth <= 0) {
      setGameOver(true);
      setTitleResult("Player has won !");
    }
  }, [playerHealth, monsterHealth]);

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  const handleAttack = () => {
    const damage = getRandomValue(5, 12);
    const monsterDmg = getRandomValue(8, 15);

    setMonsterHealth((prev) => Math.max(prev - damage, 0));
    setPlayerHealth((prev) => Math.max(prev - monsterDmg, 0));

    setLogs((prevLogs) => [
      createLogAttack(true, damage),
      createLogAttack(false, monsterDmg),
      ...prevLogs,
    ]);
    setRound((prev) => prev + 1);
  };

  const handleSpecialAttack = () => {
    if (!isSpecialAttackAvailable) return;
    const damage = getRandomValue(10, 25);
    const monsterDmg = getRandomValue(8, 15);

    setMonsterHealth((prev) => Math.max(prev - damage, 0));
    setPlayerHealth((prev) => Math.max(prev - monsterDmg, 0));

    setLogs((prevLogs) => [
      createLogAttack(true, damage),
      createLogAttack(false, monsterDmg),
      ...prevLogs,
    ]);
    setRound((prev) => prev + 1);
  };

  const handleHeal = () => {
    const heal = getRandomValue(8, 20);
    const monsterDmg = getRandomValue(8, 15);

    setPlayerHealth((prev) => Math.min(prev + heal - monsterDmg, 100));

    setLogs((prevLogs) => [
      createLogHeal(heal),
      createLogAttack(false, monsterDmg),
      ...prevLogs,
    ]);
    setRound((prev) => prev + 1);
  };

  const handleGiveUp = () => {
    setPlayerHealth(0);
    setGameOver(true);
    setTitleResult("Monter has won !");
  };

  const startNewGame = () => {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setLogs([]);
    setRound(0);
    setGameOver(false);
    setGameResult("");
  };

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ---------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return (
    <>
      <Entity name="Player" health={playerHealth} />
      <Entity name="Monster" health={monsterHealth} />
      {gameOver && <Gameover title={titleResult} gameStart={startNewGame} />}
      {!gameOver && <Control
        onAttack={handleAttack}
        onHeal={handleHeal}
        onGiveUp={handleGiveUp}
        onSpecialAttack={handleSpecialAttack}
        specialReady={isSpecialAttackAvailable}
      />}
      <Log logs={logs}/>
    </>
  );
}

export default Game;
