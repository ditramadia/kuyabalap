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
// console.log("Scene", scene);

// Setup camera
const camera = new PerspectiveCamera(
  60,
  canvas.width / canvas.clientHeight,
  0.01,
  9999
);
camera.position.set(0, 0, 1500);
// console.log(camera);

// Add plane mesh to scene
const plane = new Mesh(
  new PlaneGeometry(1000, 1000),
  new BasicMaterial({
    name: "Floor",
    color: Color.RED(),
  })
);
plane.position.set(0, -400, 0);
plane.scale.z = -1;
scene.add(plane);
// console.log(plane);

const box = new Mesh(
  new BoxGeometry(50, 50, 50),
  new BasicMaterial({
    name: "Box",
    color: Color.WHITE(),
  })
);
box.position.set(0, -300, 0);
scene.add(box);

// Render loop
function render() {
  const webgl = new WebGL(canvas);
  // console.log(webgl);
  webgl.clearColor.set(0.133, 0.133, 0.133);
  webgl.render(scene, camera);

  // requestAnimationFrame(render);
}

render();
