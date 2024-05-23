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
} from "./kuya-balap/KuyaBalap.js";

const canvas = document.querySelector("#canvas");
const save = document.getElementById('save-project');

const basicDefault = MaterialModel._data[0];
const basicWhite = MaterialModel._data[1];
const basicRed = MaterialModel._data[3];
const basicGreen = MaterialModel._data[4];
const basicBlue = MaterialModel._data[5];
const phongWhite = MaterialModel._data[6];

// Setup Scene
const scene = new Scene();
SceneController.scene = scene;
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
// const plane = new Mesh(new PlaneGeometry(1000, 1000), basicDefault);
// plane.name = "Plane";
// plane.position.set(0, 0, 0);
// plane.scale.z = -1;
// scene.add(plane);
// ObjectModel.add(plane);

// Add box mesh to scene
// const box = new Mesh(new BoxGeometry(50, 50, 50), phongTest);
// box.position.set(0, 0, 0);
// scene.add(box);
// ObjectModel.add(box);

// Add box2 mesh to scene
// const box2 = new Mesh(new BoxGeometry(50, 50, 50), phongTest);
// box2.position.set(60, 0, 0);
// box.add(box2);

// =========== SCENE 2 ===========

// Skeleton
// const villager = new Skeleton();
// villager.name = "Villager";
// villager.position.set(0, 160, 0);
// scene.add(villager);
// ObjectModel.add(villager);

// // Body
// const body = new Mesh(new BoxGeometry(80, 180, 60), phongWhite);
// body.name = "Body";
// villager.add(body);

// // Head joint
// const headJoint = new Rig();
// headJoint.name = "HeadJoint";
// headJoint.position.set(0, 90, 0);
// body.add(headJoint);

// // Head
// const head = new Mesh(new BoxGeometry(80, 100, 80), phongWhite);
// head.name = "Head";
// head.position.set(0, 50, 0);
// headJoint.add(head);

// // Nose Joint
// const noseJoint = new Rig();
// noseJoint.name = "NoseJoint";
// noseJoint.position.set(0, -30, 40);
// head.add(noseJoint);

// // Nose
// const nose = new Mesh(new BoxGeometry(20, 40, 20), phongWhite);
// nose.name = "Nose";
// nose.position.set(0, -10, 10);
// noseJoint.add(nose);

// // Left hand joint
// const leftHandJoint = new Rig();
// leftHandJoint.name = "LeftHandJoint";
// leftHandJoint.position.set(60, 70, 0);
// body.add(leftHandJoint);

// // Left hand
// const leftHand = new Mesh(new BoxGeometry(40, 80, 40), phongWhite);
// leftHand.name = "LeftHand";
// leftHand.position.set(0, -20, 0);
// leftHand.rotation.set(-52, 0, 0);
// leftHandJoint.add(leftHand);

// // Left lower hand joint
// const leftLowerHandJoint = new Rig();
// leftLowerHandJoint.name = "LeftLowerHandJoint";
// leftLowerHandJoint.position.set(0, -20, 0);
// leftHand.add(leftLowerHandJoint);

// // Left lower hand
// const leftLowerHand = new Mesh(new BoxGeometry(40, 80, 40), phongWhite);
// leftLowerHand.name = "LeftLowerHand";
// leftLowerHand.position.set(0, -30, 0);
// leftLowerHand.rotation.set(0, 0, -90);
// leftLowerHandJoint.add(leftLowerHand);

// // Right hand joint
// const rightHandJoint = new Rig();
// rightHandJoint.name = "RightHandJoint";
// rightHandJoint.position.set(-60, 70, 0);
// body.add(rightHandJoint);

// // Right hand
// const rightHand = new Mesh(new BoxGeometry(40, 80, 40), phongWhite);
// rightHand.name = "RightHand";
// rightHand.position.set(0, -20, 0);
// rightHand.rotation.set(-52, 0, 0);
// rightHandJoint.add(rightHand);

// // Right lower hand joint
// const rightLowerHandJoint = new Rig();
// rightLowerHandJoint.name = "RightLowerHandJoint";
// rightLowerHandJoint.position.set(0, -20, 0);
// rightHand.add(rightLowerHandJoint);

// // Right lower hand
// const rightLowerHand = new Mesh(new BoxGeometry(40, 80, 40), phongWhite);
// rightLowerHand.name = "RightLowerHand";
// rightLowerHand.position.set(0, -30, 0);
// rightLowerHand.rotation.set(0, 0, 90);
// rightLowerHandJoint.add(rightLowerHand);

// // Left leg joint
// const leftLegJoint = new Rig();
// leftLegJoint.name = "LeftLegJoint";
// leftLegJoint.position.set(20, -110, 0);
// body.add(leftLegJoint);

// // Left leg
// const leftLeg = new Mesh(new BoxGeometry(40, 60, 40), phongWhite);
// leftLeg.name = "LeftLeg";
// leftLeg.position.set(0, -10, 0);
// leftLegJoint.add(leftLeg);

// // Right leg joint
// const rightLegJoint = new Rig();
// rightLegJoint.name = "RightLegJoint";
// rightLegJoint.position.set(-20, -110, 0);
// body.add(rightLegJoint);

// // Right leg
// const rightLeg = new Mesh(new BoxGeometry(40, 60, 40), phongWhite);
// rightLeg.name = "RightLeg";
// rightLeg.position.set(0, -10, 0);
// rightLegJoint.add(rightLeg);

// Orbit control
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
}

render();
