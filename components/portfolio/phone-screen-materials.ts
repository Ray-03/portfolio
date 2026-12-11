import {
  type Box3,
  Float32BufferAttribute,
  type Material,
  type Matrix4,
  type Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  type Object3D,
  type Plane,
  type Texture,
  Vector3,
} from "three";

export const MAIN_LAYER = 0;
export const SCREEN_LAYER = 1;
export const PHONE_LIGHT_LAYERS = (1 << MAIN_LAYER) | (1 << SCREEN_LAYER);

export function mountScreenTexture(
  screen: Mesh,
  screenToParent: Matrix4,
  bounds: Box3,
  size: Vector3,
  texture: Texture,
) {
  const { geometry: originalGeometry, material: originalMaterial } = screen;
  const geometry = originalGeometry.clone();
  const positions = geometry.getAttribute("position");
  const uv = new Float32BufferAttribute(new Float32Array(positions.count * 2), 2);
  const point = new Vector3();
  for (let i = 0; i < positions.count; i++) {
    point.fromBufferAttribute(positions, i).applyMatrix4(screenToParent);
    uv.setXY(i, (point.x - bounds.min.x) / size.x, (point.y - bounds.min.y) / size.y);
  }
  geometry.setAttribute("uv", uv);

  const material = new MeshBasicMaterial({ map: texture });
  screen.geometry = geometry;
  screen.material = material;
  return () => {
    screen.geometry = originalGeometry;
    screen.material = originalMaterial;
    geometry.dispose();
    material.dispose();
  };
}

export function mountScreenModel(model: Object3D, clippingPlanes: Plane[], baseColorGain = 1) {
  const originals = new Map<Mesh, { material: Mesh["material"]; layers: number }>();
  const replacements = new Map<Material, Material>();
  const exterior: Mesh[] = [];

  function displayMaterial(source: Material) {
    const existing = replacements.get(source);
    if (existing) return existing;
    const material = source.clone();
    material.clippingPlanes = clippingPlanes;
    if (material instanceof MeshStandardMaterial) {
      material.color.multiplyScalar(baseColorGain);
    }
    replacements.set(source, material);
    return material;
  }

  model.traverse((object) => {
    const mesh = object as Mesh;
    if (!mesh.isMesh) return;
    const { material, layers } = mesh;
    originals.set(mesh, { material, layers: layers.mask });
    if (layers.isEnabled(MAIN_LAYER)) exterior.push(mesh);
    layers.enable(SCREEN_LAYER);
    mesh.material = Array.isArray(material)
      ? material.map(displayMaterial)
      : displayMaterial(material);
  });

  return {
    exterior,
    restore() {
      for (const [mesh, { material, layers }] of originals) {
        mesh.layers.mask = layers;
        mesh.material = material;
      }
      for (const material of replacements.values()) material.dispose();
    },
  };
}
