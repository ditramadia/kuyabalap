import {
  ObjectListController,
  ControlController,
} from "./controllers/index.js";
import { ObjectView, SceneView, ControlView } from "./views/index.js";
import { ObjectModel, MaterialModel } from "./models/index.js";
import {
  PerspectiveCamera,
  PlaneGeometry,
  BoxGeometry,
  Scene,
  BasicMaterial,
  Color,
  WebGL,
  Mesh,
} from "./kuya-balap/KuyaBalap.js";

// Setup Scene
const scene = new Scene();

// Setup camera
const camera = new PerspectiveCamera(
  60,
  canvas.width / canvas.clientHeight,
  0.01,
  9999
);
camera.position.set(0, 0, 1500);
scene.add(camera);
ObjectModel.add(camera);

const basicWhite = MaterialModel._data[0];

// Add plane mesh to scene
const plane = new Mesh(new PlaneGeometry(1000, 1000), basicWhite);
plane.position.set(0, -400, 0);
plane.scale.z = -1;
scene.add(plane);
ObjectModel.add(plane);

// Add box mesh to scene
const box = new Mesh(new BoxGeometry(50, 50, 50), basicWhite);
box.position.set(0, 0, 0);
scene.add(box);
ObjectModel.add(box);

// Add box2 mesh to scene
const box2 = new Mesh(new BoxGeometry(20, 50, 20), basicWhite);
box2.position.set(50, 0, 0);
box.add(box2);

// Render loop
function render() {
  const webgl = new WebGL(SceneView.sceneSec);
  webgl.clearColor.set(0.075, 0.078, 0.09);
  webgl.render(scene, camera);

  ObjectListController.render();
  ControlController.render();
  requestAnimationFrame(render);
}

render();
