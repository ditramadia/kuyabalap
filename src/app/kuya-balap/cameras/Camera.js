/**
 * Definition of Camera Abstract Class
 *
 * @author Ditra Amadia
 */

import { Matrix4 } from "../maths/Matrix4.js";
import { ObjectNode } from "../core/ObjectNode.js";

/**
 * Camera Class for a camera node.
 *
 * @abstract
 * @extends ObjectNode
 */
class Camera extends ObjectNode {
  /**
   * Camera counter.
   *
   * @static
   * @access private
   * @type {number}
   */
  static _cameraCounter = 1;

  /**
   * Projection matrix of the camera.
   *
   * @access protected
   * @type {Matrix4}
   * @default Matrix4.IDENTITY()
   */
  _projectionMatrix = Matrix4.IDENTITY();

  /**
   * Inverse world matrix of the camera.
   *
   * @access protected
   * @type {Matrix4}
   * @default Matrix4.IDENTITY()
   */
  _invWorldMatrix = Matrix4.IDENTITY();

  /**
   * Create a camera.
   */
  constructor() {
    super();
    this._name = `Camera${Camera._cameraCounter}`;
    Camera._cameraCounter++;
  }

  /**
   * Compute world matrix of the camera.
   */
  computeWorldMatrix() {
    super.computeWorldMatrix();
    this._invWorldMatrix = Matrix4.inv(this._worldMatrix);
  }

  /**
   * Get the projection matrix of the camera.
   *
   * @return {Matrix4} - Projection matrix of the camera.
   */
  get projectionMatrix() {
    return this._projectionMatrix;
  }

  /**
   * Get the view projection matrix of the camera.
   *
   * @return {Matrix4} - View projection matrix of the camera.
   */
  get viewProjectionMatrix() {
    this.computeLocalMatrix();
    return Matrix4.premul(this._projectionMatrix, this._invWorldMatrix);
  }

  /**
   * Compute projection matrix of the camera.
   *
   * @abstract
   * @throws {Error} - Method must be implemented in derived classes
   */
  computeProjectionMatrix() {
    throw new Error(
      "computeProjectionMatrix method must be implemented in derived classes."
    );
  }
}

export { Camera };
