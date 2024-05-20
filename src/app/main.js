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
  HollowCylinder
} from "./kuya-balap/KuyaBalap.js";

const canvas = document.querySelector("#canvas");

const basicWhite = MaterialModel._data[0];
const basicGreen = MaterialModel._data[3];
const basicBlue = MaterialModel._data[4];
const phongWhite = MaterialModel._data[5];

// Setup Scene
const scene = new Scene();

// Setup camera
const vCam = new VirtualCamera(canvas);
vCam.name = "Camera";
scene.add(vCam);
ObjectModel.add(vCam);

// Setup light
const light = new Mesh(new BoxGeometry(10, 10, 10), basicWhite);
light.position.set(400, 400, 300);
scene.add(light);
ObjectModel.add(light);

// Add plane mesh to scene
const plane = new Mesh(new PlaneGeometry(1000, 1000), phongWhite);
plane.position.set(0, -100, 0);
plane.scale.z = -1;
scene.add(plane);
ObjectModel.add(plane);

// add hollow cube mesh to scene
// const cubeHollow = new Mesh(new HollowCube(50, 50), basicWhite);
// cubeHollow.position.set(0, 0, 0);
// scene.add(cubeHollow);
// ObjectModel.add(cubeHollow);

// Add hollow cylinder mesh to scene
const cylinderHollow = new Mesh(new HollowCylinder(50, 50, 25, 32), basicWhite);
cylinderHollow.position.set(0, 0, 0);
scene.add(cylinderHollow);
ObjectModel.add(cylinderHollow);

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
