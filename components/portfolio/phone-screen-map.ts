import {
  Color,
  Group,
  MathUtils,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  Vector3,
} from "three";
import type { GLTFLoader } from "three-stdlib";

const MAP_URL = "/models/de_dust2-opt.glb";
// Flat ground and a heading toward the enclosed side of the courtyard, in GLB space.
const COURTYARD_FLOOR = new Vector3(-23.5, 1008, 1202.6);
const COURTYARD_YAW = MathUtils.degToRad(247);
const MAP_UNITS_PER_SCREEN_WIDTH = 1.8;
export const MAP_SKY = new Color("#b8c9cf");
export const MAP_SCREEN_NEAR_MARGIN = 0.008;

const SHADOW_GEOMETRY = new PlaneGeometry(1, 1);
const SHADOW_MATERIAL = new ShaderMaterial({
  transparent: true,
  depthWrite: false,
  vertexShader: `
    varying vec2 shadowUv;
    void main() {
      shadowUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 shadowUv;
    void main() {
      float radius = length(shadowUv - 0.5);
      gl_FragColor = vec4(0.0, 0.0, 0.0, 0.5 * (1.0 - smoothstep(0.1, 0.5, radius)));
    }
  `,
});

let mapRequest: Promise<Group | null> | undefined;

export async function loadPhoneScreenMap(
  loader: GLTFLoader,
  groundContacts: readonly [Vector3, Vector3],
  screenWidth: number,
  screenLayer: number,
): Promise<Group | null> {
  mapRequest ??= loader.loadAsync(MAP_URL).then(
    ({ scene }) => scene,
    () => null,
  );
  const map = await mapRequest;
  if (!map) return null;

  const terrain = map.clone();
  terrain.rotation.y = COURTYARD_YAW;
  const scale = screenWidth / MAP_UNITS_PER_SCREEN_WIDTH;
  terrain.scale.setScalar(scale);
  const floorOffset = COURTYARD_FLOOR.clone().applyQuaternion(terrain.quaternion).multiplyScalar(scale);
  terrain.position.copy(groundContacts[0]).lerp(groundContacts[1], 0.5).sub(floorOffset);

  const courtyard = new Group();
  courtyard.name = "PhoneScreenMap";
  courtyard.add(terrain);
  for (const contact of groundContacts) {
    const shadow = new Mesh(SHADOW_GEOMETRY, SHADOW_MATERIAL);
    shadow.name = "PhoneBootShadow";
    shadow.position.copy(contact);
    shadow.position.y += screenWidth * 0.004;
    shadow.rotation.x = -Math.PI / 2;
    shadow.scale.set(screenWidth * 0.36, screenWidth * 0.44, 1);
    courtyard.add(shadow);
  }
  courtyard.traverse((object) => object.layers.set(screenLayer));
  return courtyard;
}
