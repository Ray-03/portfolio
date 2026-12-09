import { useThree } from "@react-three/fiber";
import type { WebGLRenderer } from "three";
import { GLTFLoader, KTX2Loader, MeshoptDecoder } from "three-stdlib";

let loader: GLTFLoader | undefined;

function getPhoneModelLoader(renderer: WebGLRenderer) {
  if (!loader) {
    const ktx2 = new KTX2Loader().setTranscoderPath("/basis/v1/").detectSupport(renderer);
    loader = new GLTFLoader()
      .setMeshoptDecoder(MeshoptDecoder())
      .setKTX2Loader(ktx2);
  }
  return loader;
}

export function usePhoneModelLoader() {
  return getPhoneModelLoader(useThree((state) => state.gl));
}
