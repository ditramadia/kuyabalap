import { ObjectNode } from "../core/ObjectNode.js";
import { Vector3 } from "../maths/Vector3.js";

function mod(n, m) {
  return ((n % m) + m) % m;
}

export class OrbitControl {
  _canvas;
  _camera;
  target;
  _center = new ObjectNode();
  _isPanning = false;
  _isMoving = false;
  isPan = true;
  isZoom = true;
  isRotate = true;

  constructor(canvas, camera, target = null) {
    this._canvas = canvas;
    this._camera = camera;
    this.target = target;
    this._center.name = "Camera";
    this._initialize();
  }

  _initialize() {
    if (!this._canvas) {
      console.error(`Canvas element is not defined`);
      return;
    }
    this._center.add(this._camera);
    this._canvas.addEventListener("mousemove", this._handleMouseMove.bind(this));
    this._canvas.addEventListener("mousedown", this._handleMouseDown.bind(this));
    this._canvas.addEventListener("mouseup", this._handleMouseUp.bind(this));
  }

  _handleMouseDown(event) {
    if (!event.shiftKey) {
      this._isMoving = true;
    } 
    else {
    this._isPanning = true;
    }
  }

  _handleMouseUp(event) {
    this._isMoving = false;
    this._isPanning = false;
  }

  _handleMouseMove(event) {
    const deltaX = event.movementX;
    const deltaY = event.movementY;
      if (this._isPanning && this.isPan) {
        this._center.position.x -= deltaX;
        this._center.position.y += deltaY;
      }
    else if (this._isMoving && this.isRotate) {
      this._center.rotation.set(
        mod(this._center.rotation.x - deltaY * (Math.PI / 180), Math.PI * 2),
        mod(this._center.rotation.y - deltaY * (Math.PI / 180), Math.PI * 2),
        0
      );
    } 
  }

  update() {
    console.log("update");
    // let x, y, z;
    // console.log("pp" + this.target.position.x);
    // console.log("ppa" + this.target.position.y);
    // console.log("ppb" + this.target.position.z);

    // x = this.target.position.x;
    // y = this.target.position.y;
    // z = this.target.position.z;
    // console.log(x, y, z);
    // console.log(this.target);
    if (this.target) {
      this._center.position.setVector(this.target.position);
      console.log(this.target);
    }
    this._center.computeLocalMatrix();
  }
}
