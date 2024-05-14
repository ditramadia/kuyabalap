import { Matrix4 } from "../math/Matrix4";
import { Camera } from "./Camera";

export class PerspectiveCamera extends Camera {
  /**
   * Field of view of the camera
   * @type {number}
   * @member @private
   */
  _fov;

  /**
   * Aspect ratio of the camera
   * @type {number}
   * @member @private
   */
  _aspect;

  /**
   * Near value of the camera
   * @type {number}
   * @member @private
   */
  _near;

  /**
   * Far value of the camera
   * @type {number}
   * @member @private
   */
  _far;

  /**
   * Create a perspective camera with values.
   * @constructor
   * @param {*} fov - Field of view
   * @param {*} aspect - Aspect ratio
   * @param {*} near - Near value
   * @param {*} far - Far value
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
   * Compute projection matrix of the camera
   * @method @public @override
   */
  updateProjectionMatrix() {
    this._projectionMatrix = Matrix4.pers(
      this._fov,
      this._aspect,
      this._near,
      this._far
    );
  }
}
