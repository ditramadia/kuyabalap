import {
  ObjectListController,
  ControlController,
} from "./controllers/index.js";
import { SceneView } from "./views/index.js";
import { ObjectModel, MaterialModel } from "./models/index.js";
import {
  VirtualCamera,
  PlaneGeometry,
  BoxGeometry,
  Scene,
  WebGL,
  Mesh,
  OrbitControl,
  HollowCube,
} from "./kuya-balap/KuyaBalap.js";

const canvas = document.querySelector("#canvas");

// Setup Scene
const scene = new Scene();

// Setup camera
const vCam = new VirtualCamera(canvas);
vCam.name = "Camera";

scene.add(vCam);
ObjectModel.add(vCam);

const basicWhite = MaterialModel._data[0];
const basicGreen = MaterialModel._data[3];
const basicBlue = MaterialModel._data[4];

// Add plane mesh to scene
const plane = new Mesh(new PlaneGeometry(1000, 1000), basicWhite);
plane.position.set(0, -100, 0);
plane.scale.z = -1;
scene.add(plane);
ObjectModel.add(plane);

// Add box mesh to scene
const box = new Mesh(new BoxGeometry(50, 50, 50), basicGreen);
box.position.set(0, 0, 0);
// scene.add(box);
// ObjectModel.add(box);

// Add box2 mesh to scene
const box2 = new Mesh(new BoxGeometry(20, 50, 20), basicBlue);
box2.position.set(50, 0, 0);
// box.add(box2);

const cubeHollow = new Mesh(new HollowCube(50, 50), basicWhite);
cubeHollow.position.set(0, 0, 0);
scene.add(cubeHollow);
ObjectModel.add(cubeHollow);


const cameraControl = new OrbitControl(SceneView.canvas, vCam.camera);
ControlController.orbitController = cameraControl;

// Render loop
function render() {
  const webgl = new WebGL(SceneView.sceneSec);
  webgl.clearColor.set(0.075, 0.078, 0.09);
  cameraControl.update();
  webgl.render(scene, vCam.camera);

  ObjectListController.render();
  ControlController.render();
  requestAnimationFrame(render);
}

render();
