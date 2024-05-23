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
const save = document.getElementById('save-btn');


const basicWhite = MaterialModel._data[0];
const basicGreen = MaterialModel._data[3];
const basicBlue = MaterialModel._data[4];
const phongWhite = MaterialModel._data[5];

// Setup Scene
const scene = new Scene();
save.addEventListener('click', () => {
  console.log('Save button clicked');
    const code = JSON.stringify(scene.toJSON(), null, 2);
    const blob = new Blob([code], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'save.js';
    a.click();
    URL.revokeObjectURL(url);
}
);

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

// Add box mesh to scene
const box = new Mesh(new BoxGeometry(50, 50, 50), basicWhite);
box.position.set(1, 0, 0);
scene.add(box);
ObjectModel.add(box);

// Add box2 mesh to scene
const box2 = new Mesh(new BoxGeometry(50, 50, 50), phongWhite);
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
