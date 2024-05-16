import { ObjectListController } from "./controllers/index.js";
import { ObjectView } from "./views/index.js";
import { ObjectModel } from "./models/index.js";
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

// Setup canvas
const canvas = document.querySelector("#canvas");

// Setup Scene
const scene = new Scene();
ObjectModel.add(scene);

// Setup camera
const camera = new PerspectiveCamera(
  60,
  canvas.width / canvas.clientHeight,
  0.01,
  9999
);
camera.position.set(0, 0, 1500);
scene.add(camera);

// Add plane mesh to scene
const plane = new Mesh(
  new PlaneGeometry(1000, 1000),
  new BasicMaterial({
    name: "Floor",
    color: Color.WHITE(),
  })
);
plane.position.set(0, -400, 0);
plane.scale.z = -1;
scene.add(plane);

const box = new Mesh(
  new BoxGeometry(50, 50, 50),
  new BasicMaterial({
    name: "Box",
    color: Color.WHITE(),
  })
);
box.position.set(0, 0, 0);
scene.add(box);

// Render loop
function render() {
  const webgl = new WebGL(canvas);
  webgl.clearColor.set(0.133, 0.133, 0.133);
  webgl.render(scene, camera);

  ObjectListController.renderObjectList();
  // requestAnimationFrame(render);
}

render();
