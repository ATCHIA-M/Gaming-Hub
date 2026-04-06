import actionFallback from "../assets/fallback-action.png";
import adventureFallback from "../assets/fallback-adventure.png";
import battleFallback from "../assets/fallback-battle.jpg";
import controllerFallback from "../assets/fallback-controller.jpg";
import indieFallback from "../assets/fallback-indie.png";
import rpgFallback from "../assets/fallback-rpg.png";
import shooterFallback from "../assets/fallback-shooter.png";
import simulationFallback from "../assets/fallback-simulation.png";
import strategyFallback from "../assets/fallback-strategy.png";
import type { Game } from "../types/game";

const genreFallbacks: Record<string, string> = {
  action: battleFallback,
  adventure: adventureFallback,
  fighting: battleFallback,
  indie: controllerFallback,
  platformer: controllerFallback,
  puzzle: strategyFallback,
  racing: actionFallback,
  rpg: rpgFallback,
  shooter: battleFallback,
  simulation: simulationFallback,
  sports: controllerFallback,
  strategy: strategyFallback,
};

const fallbackPool = [
  actionFallback,
  adventureFallback,
  battleFallback,
  controllerFallback,
  indieFallback,
  rpgFallback,
  shooterFallback,
  simulationFallback,
  strategyFallback,
];

const getNameHash = (value: string) =>
  Array.from(value).reduce((total, char) => total + char.charCodeAt(0), 0);

const getGameFallback = (game: Game) => {
  const matchedGenre = game.genres.find((genre) => genreFallbacks[genre.slug]);

  if (matchedGenre) {
    return genreFallbacks[matchedGenre.slug];
  }

  return fallbackPool[getNameHash(game.name) % fallbackPool.length];
};

export { getGameFallback };
