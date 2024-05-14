import { Matrix4 } from "../math/Matrix4";
import { Camera } from "./Camera";

/**
 * Camera Class for camera node
 * @class
 * @extends Camera
 */

export class OrthographicCamera extends Camera {
  /**
   * Top value of the camera
   * @type {number}
   * @member @private
   * @default undefined
   */
  _top;

  /**
   * Bottom value of the camera
   * @type {number}
   * @member @private
   * @default undefined
   */
  _bottom;

  /**
   * Left value of the camera
   * @type {number}
   * @member @private
   * @default undefined
   */
  _left;

  /**
   * Right value of the camera
   * @type {number}
   * @member @private
   * @default undefined
   */
  _right;

  /**
   * Near value of the camera
   * @type {number}
   * @member @private
   * @default undefined
   */
  _near;

  /**
   * Far value of the camera
   * @type {number}
   * @member @private
   * @default undefined
   */
  _far;

  /**
   * Create an orthographic camera with values.
   * @constructor
   * @param {number} top - Top value of the camera
   * @param {number} bottom - Bottom value of the camera
   * @param {number} left - Left value of the camera
   * @param {number} right - Right value of the camera
   * @param {number} near - Near value of the camera
   * @param {number} far - Far value of the camera
   */
  constructor(top, bottom, left, right, near, far) {
    super();
    this._top = top;
    this._bottom = bottom;
    this._left = left;
    this._right = right;
    this._near = near;
    this._far = far;
    this.computeProjectionMatrix();
  }

  /**
   * Compute projection matrix
   * @method @public @override
   */
  computeProjectionMatrix() {
    this._projectionMatrix = Matrix4.ortho(
      this._top,
      this._bottom,
      this._left,
      this._right,
      this._near,
      this._far
    );
  }
}
