/**
 * Definition of Perspective Camera Class
 *
 * @author Ditra Amadia
 */

import { Matrix4 } from "../maths/Matrix4.js";
import { Camera } from "./Camera.js";

/**
 * Perspective Camera Class for camera node.
 *
 * @extends Camera
 */
class PerspectiveCamera extends Camera {
  /**
   * Field of view of the camera.
   *
   * @access private
   * @type {number}
   */
  _fov;

  /**
   * Aspect ratio of the camera.
   *
   * @access private
   * @type {number}
   */
  _aspect;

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
   * Create a perspective camera with values.
   *
   * @param {number} fov - Field of view.
   * @param {number} aspect - Aspect ratio.
   * @param {number} near - Near value.
   * @param {number} far - Far value.
   */
  constructor(fov, aspect, near, far) {
    super();
    this._fov = fov;
    this._aspect = aspect;
    this._near = near;
    this._far = far;
    this.computeProjectionMatrix();
  }

  /**
   * Compute projection matrix of the camera.
   *
   * @override
   */
  computeProjectionMatrix() {
    this._projectionMatrix = Matrix4.pers(
      this._fov,
      this._aspect,
      this._near,
      this._far
    );
  }
}

export { PerspectiveCamera };
