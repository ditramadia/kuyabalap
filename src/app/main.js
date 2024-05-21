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
} from "./kuya-balap/KuyaBalap.js";

const canvas = document.querySelector("#canvas");

const basicWhite = MaterialModel._data[0];
const basicRed = MaterialModel._data[2];
const basicGreen = MaterialModel._data[3];
const basicBlue = MaterialModel._data[4];
const phongTest = MaterialModel._data[6];

// Setup Scene
const scene = new Scene();

// Setup camera
const vCam = new VirtualCamera(canvas);
vCam.name = "Camera";
scene.add(vCam);
ObjectModel.add(vCam);

// Setup light
const light = new Mesh(new BoxGeometry(10, 10, 10), basicWhite);
light.position.set(400, 400, 400);
scene.add(light);
ObjectModel.add(light);

// Axis components
// X
const xAxis = new Mesh(new BoxGeometry(10, 10, 10), basicRed);
xAxis.position.set(30, 0, 0);
scene.add(xAxis);
const yAxis = new Mesh(new BoxGeometry(10, 10, 10), basicGreen);
yAxis.position.set(0, 30, 0);
scene.add(yAxis);
const zAxis = new Mesh(new BoxGeometry(10, 10, 10), basicBlue);
zAxis.position.set(0, 0, 30);
scene.add(zAxis);

// Add plane mesh to scene
const plane = new Mesh(new PlaneGeometry(1000, 1000), basicWhite);
plane.position.set(0, -100, 0);
plane.scale.z = -1;
scene.add(plane);
ObjectModel.add(plane);

// Add box mesh to scene
const box = new Mesh(new BoxGeometry(50, 50, 50), phongTest);
box.position.set(0, 0, 0);
scene.add(box);
ObjectModel.add(box);

// Add box2 mesh to scene
const box2 = new Mesh(new BoxGeometry(50, 50, 50), phongTest);
box2.position.set(60, 0, 0);
box.add(box2);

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
