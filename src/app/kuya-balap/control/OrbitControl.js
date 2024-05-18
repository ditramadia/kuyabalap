/**
 * Definition of Orbit Control.
 *
 * @author Eunice Siregar
 */

import { ControlController } from "../../controllers/index.js";
import { Camera } from "../cameras/Camera.js";

/** Orbit control class */
export class OrbitControl {
  /**
   * Canvas element.
   *
   * @access private
   * @type {HTMLCanvasElement}
   */
  _canvas;

  /**
   * Camera object.
   *
   * @access private
   * @type {Camera}
   */
  _camera;

  /**
   * Flag for panning.
   *
   * @access private
   * @type {boolean}
   * @default false
   */
  _isPanning = false;

  /**
   * Flag for moving.
   *
   * @access private
   * @type {boolean}
   * @default false
   */
  _isMoving = false;

  /**
   * Flag for panning.
   *
   * @access public
   * @type {boolean}
   * @default true
   */
  isPan = true;

  /**
   * Flag for rotating.
   *
   * @access public
   * @type {boolean}
   * @default true
   */
  isZoom = true;

  /**
   * Flag for rotating.
   *
   * @access public
   * @type {boolean}
   * @default true
   */
  isRotate = true;

  /**
   * Create orbit control.
   *
   * @param {HTMLCanvasElement} canvas - Canvas element.
   * @param {Camera} camera - Camera object.
   */
  constructor(canvas, camera) {
    this._canvas = canvas;
    this._camera = camera;
    this._initialize();
  }

  /**
   * Initialize orbit control.
   */
  _initialize() {
    if (!this._canvas) {
      console.error(`Canvas element is not defined`);
      return;
    }
    this._canvas.addEventListener(
      "mousemove",
      this._handleMouseMove.bind(this)
    );
    this._canvas.addEventListener(
      "mousedown",
      this._handleMouseDown.bind(this)
    );
    this._canvas.addEventListener("mouseup", this._handleMouseUp.bind(this));
  }

  /**
   * Get camera object.
   *
   * @return {Camera} - Camera object.
   */
  get camera() {
    return this._camera;
  }

  /**
   * Set camera object.
   *
   * @param {Camera} camera - Camera object.
   */
  set camera(camera) {
    this._camera = camera;
  }

  /**
   * Handle mouse down event.
   *
   * @param {MouseEvent} event - Mouse event.
   */
  _handleMouseDown(event) {
    if (!event.shiftKey) {
      this._isMoving = true;
    } else {
      this._isPanning = true;
    }
  }

  /**
   * Handle mouse up event.
   */
  _handleMouseUp() {
    this._isMoving = false;
    this._isPanning = false;
  }

  /**
   * Handle mouse move event.
   *
   * @param {MouseEvent} event - Mouse event.
   */
  _handleMouseMove(event) {
    const deltaX = event.movementX;
    const deltaY = event.movementY;
    if (this._isPanning && this.isPan) {
      this._camera.position.x -= deltaX;
      this._camera.position.y += deltaY;
      ControlController.isUpdate = true;
    } else if (this._isMoving && this.isRotate) {
      this._camera.rotation.set(
        this._camera.rotation.x - deltaY,
        this._camera.rotation.y - deltaX,
        0
      );
      ControlController.isUpdate = true;
    }
  }

  /**
   * Update orbit control.
   */
  update() {
    this._camera.computeLocalMatrix();
  }
}
