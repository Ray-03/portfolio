import type { Group } from "three";
import type { GLTFLoader } from "three-stdlib";

const SOURCE = "/models/spiderman-opt-low.glb?v=92c39150c2e3";
let characterRequest: Promise<Group> | undefined;

export function loadCharacter(loader: GLTFLoader) {
  characterRequest ??= loader.loadAsync(SOURCE).then(({ scene }) => scene).catch((error: unknown) => {
    characterRequest = undefined;
    throw error;
  });
  return characterRequest;
}
