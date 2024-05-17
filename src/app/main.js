import {
  ObjectListController,
  ControlController,
} from "./controllers/index.js";
import { ObjectView, SceneView, ControlView } from "./views/index.js";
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
ObjectModel.add(plane);

const box = new Mesh(
  new BoxGeometry(50, 50, 50),
  new BasicMaterial({
    name: "Box",
    color: Color.WHITE(),
  })
);
box.position.set(0, 0, 0);
scene.add(box);
ObjectModel.add(box);

const box2 = new Mesh(
  new BoxGeometry(20, 50, 20),
  new BasicMaterial({
    name: "Box2",
    color: Color.WHITE(),
  })
);
box2.position.set(50, 0, 0);
box.add(box2);

// Render loop
function render() {
  const webgl = new WebGL(SceneView.sceneSec);
  webgl.clearColor.set(0.133, 0.133, 0.133);
  webgl.render(scene, camera);

  ObjectListController.render();
  ControlController.render();
  requestAnimationFrame(render);
}

render();
