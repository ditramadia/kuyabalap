/**
 * Definition of Orthographic Camera Class
 *
 * @author Ditra Amadia
 */

import { Matrix4 } from "../maths/Matrix4.js";
import { Camera } from "./Camera.js";

/**
 * Orthographic Camera Class for camera node.
 *
 * @extends Camera
 */
class OrthographicCamera extends Camera {
  /**
   * Top value of the camera.
   *
   * @access private
   * @type {number}
   */
  _top;

  /**
   * Bottom value of the camera.
   *
   * @access private
   * @type {number}
   */
  _bottom;

  /**
   * Left value of the camera.
   *
   * @access private
   * @type {number}
   */
  _left;

  /**
   * Right value of the camera.
   *
   * @access private
   * @type {number}
   */
  _right;

  /**
   * Near value of the camera.
   *
   * @access private
   * @type {number}
   */
  _near;

  /**
   * Far value of the camera.
   *
   * @access private
   * @type {number}
   */
  _far;

  /**
   * Create an orthographic camera with values.
   *
   * @param {number} top - Top value of the camera.
   * @param {number} bottom - Bottom value of the camera.
   * @param {number} left - Left value of the camera.
   * @param {number} right - Right value of the camera.
   * @param {number} near - Near value of the camera.
   * @param {number} far - Far value of the camera.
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
   * Compute orthographic projection matrix of the camera.
   *
   * @override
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

export { OrthographicCamera };
