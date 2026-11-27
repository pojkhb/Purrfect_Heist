/* Loads the model modules defensively: a broken model file warns once and the game keeps running. */
export async function loadModels() {
  const models = { kit: null, miro: null, dogs: null };
  try {
    models.kit = await import("@/game/models/kit.js");
  } catch (e) {
    console.warn("[game] kit.js failed to load — using plain materials", e);
  }
  try {
    models.miro = await import("@/game/models/miro.js");
  } catch (e) {
    console.warn("[game] miro.js failed to load — using a placeholder cat", e);
  }
  try {
    models.dogs = await import("@/game/models/dogs.js");
  } catch (e) {
    console.warn("[game] dogs.js failed to load — using a placeholder dog", e);
  }
  return models;
}