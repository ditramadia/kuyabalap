/**
 * Definition of Camera Abstract Class
 *
 * @author Ditra Amadia
 */

import Matrix4 from "../maths/Matrix4";
import ObjectNode from "../core/ObjectNode";

/**
 * Camera Class for a camera node.
 *
 * @abstract
 * @extends ObjectNode
 */
class Camera extends ObjectNode {
  /**
   * Projection matrix of the camera.
   *
   * @access protected
   * @type {Matrix4<number>}
   * @default Matrix4.identity()
   */
  _projectionMatrix = Matrix4.identity();

  /**
   * Inverse world matrix of the camera.
   *
   * @access protected
   * @type {Matrix4<number>}
   * @default Matrix4.identity()
   */
  _invWorldMatrix = Matrix4.identity();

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
   * @return {Matrix4<number>} - Projection matrix of the camera.
   */
  get projectionMatrix() {
    return this._projectionMatrix;
  }

  /**
   * Get the view projection matrix of the camera.
   *
   * @return {Matrix4<number>} - View projection matrix of the camera.
   */
  get viewProjectionMatrix() {
    this.computeWorldMatrix();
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

export default Camera;
