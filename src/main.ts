import "./style.css";
import { GameObject } from "./lib/GameObject.ts";
import {
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

const objects: GameObject[] = [
  // étoile centrale
  new GameObject(
    { x: 0, y: 0, z: 0 }, // position
    { x: 0, y: 0, z: 0 }, // vitesse
    50, // rayon
    1000, // densité (grosse masse)
  ),

  // planète 1
  new GameObject(
    { x: 200, y: 0, z: 0 }, // position
    { x: 0, y: 5, z: 0 }, // vitesse initiale
    10, // rayon
    10, // densité
  ),

  // planète 2
  new GameObject(
    { x: -300, y: 0, z: 0 }, // position
    { x: 0, y: -4, z: 0 }, // vitesse initiale
    12, // rayon
    15, // densité
  ),
];

const scene = new Scene();

const camera = new PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.z = 5;

// Renderer
const renderer = new WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// for (const object of objects) {
//   scene.add(sphere);
// }

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // mouvement fluide
controls.dampingFactor = 0.05;
controls.enablePan = true; // déplacement
controls.enableZoom = true; // zoom molette

// Animation
function animate() {
  requestAnimationFrame(animate);

  controls.update(); // important
  renderer.render(scene, camera);
}

animate();

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
