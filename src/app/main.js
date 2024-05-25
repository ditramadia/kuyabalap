import {
  ObjectListController,
  ControlController,
  SceneController,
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
  Rig,
  Skeleton,
  OrbitControl,
  HollowCube,
  HollowCylinder,
  HollowPyramid,
} from "./kuya-balap/KuyaBalap.js";

const canvas = document.querySelector("#canvas");
const save = document.getElementById('save-project');
const load = document.getElementById('open-project');

const basicDefault = MaterialModel._data[0];
const basicWhite = MaterialModel._data[1];
const basicRed = MaterialModel._data[3];
const basicGreen = MaterialModel._data[4];
const basicBlue = MaterialModel._data[5];
const phongWhite = MaterialModel._data[6];

// Setup Scene
var scene = new Scene();
SceneController.scene = scene;

// Setup camera
const vCam = new VirtualCamera(canvas);
vCam.name = "Camera";
scene.add(vCam);
ObjectModel.add(vCam);

save.addEventListener('click', () => {
  console.log('Save button clicked');
    const code = JSON.stringify(scene.toJSON(), null, 2);
    const blob = new Blob([code], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'save.json';
    a.click();
    URL.revokeObjectURL(url);
}
);

load.addEventListener('click', () => {
  console.log('Load button clicked');
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.click();
  input.onchange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.readAsText(file);
    reader.onload = (event) => {
      const code = event.target.result;
      const data = JSON.parse(code);
      scene = Scene.fromJSON(data);
      scene.add(vCam);
      ObjectModel.clear();
      scene.children.forEach((child) => {
        ObjectModel.add(child);
      });
      ObjectModel.refresh();
      ObjectListController.refresh();
    };
  };
}
);



// =========== SCENE 1 ===========

// Setup light
// const light = new Mesh(new BoxGeometry(10, 10, 10), basicWhite);
// light.position.set(400, 400, 400);
// scene.add(light);
// ObjectModel.add(light);

// Axis components
// const xAxis = new Mesh(new BoxGeometry(10, 10, 10), basicRed);
// xAxis.position.set(30, 0, 0);
// scene.add(xAxis);
// const yAxis = new Mesh(new BoxGeometry(10, 10, 10), basicGreen);
// yAxis.position.set(0, 30, 0);
// scene.add(yAxis);
// const zAxis = new Mesh(new BoxGeometry(10, 10, 10), basicBlue);
// zAxis.position.set(0, 0, 30);
// scene.add(zAxis);

// Add plane mesh to scene
// const plane = new Mesh(new PlaneGeometry(1000, 1000), phongWhite);
// plane.position.set(0, -100, 0);
// plane.scale.z = -1;
// scene.add(plane);
// ObjectModel.add(plane);

const plane = new Mesh(new PlaneGeometry(1000, 1000), basicDefault);
plane.name = "Plane";
plane.position.set(0, 0, 0);
plane.scale.z = -1;
scene.add(plane);
ObjectModel.add(plane);

// add hollow cube mesh to scene
// const cubeHollow = new Mesh(new HollowCube(50, 50), basicWhite);
// cubeHollow.position.set(0, 0, 0);
// scene.add(cubeHollow);
// ObjectModel.add(cubeHollow);

// Add hollow cylinder mesh to scene
// const cylinderHollow = new Mesh(new HollowCylinder(50, 50, 25, 32), basicWhite);
// cylinderHollow.position.set(0, 0, 0);
// scene.add(cylinderHollow);
// ObjectModel.add(cylinderHollow);

// Add box mesh to scene
// const box = new Mesh(new BoxGeometry(50, 50, 50), phongWhite);
// box.position.set(0, 0, 0);
// scene.add(box);
// ObjectModel.add(box);

// Add box2 mesh to scene
// const box2 = new Mesh(new BoxGeometry(50, 50, 50), phongWhite);
// box2.position.set(60, 0, 0);
// box.add(box2);

// add hollow pyramid mesh to scene
// const pyramidHollow = new Mesh(new HollowPyramid(50, 50, 50), basicWhite);
// pyramidHollow.position.set(0, 0, 0);
// scene.add(pyramidHollow);
// ObjectModel.add(pyramidHollow);

const cameraControl = new OrbitControl(SceneView.canvas, vCam.camera);
ControlController.orbitController = cameraControl;

// Render loop
function render() {
  const webgl = new WebGL(SceneView.sceneSec);
  webgl.clearColor.set(0.137, 0.137, 0.137);
  cameraControl.update();
  webgl.render(scene, vCam.camera);

  ObjectListController.render();
  ControlController.render();
  requestAnimationFrame(render);
  // console.log(scene);
}

render();