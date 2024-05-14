import { Matrix4 } from "../math/Matrix4";
import { ObjectNode } from "../core/ObjectNode";

/**
 * Camera Class for a camera node
 * @class @abstract
 * @extends ObjectNode
 */
export class Camera extends ObjectNode {
  /**
   * Projection matrix of the camera
   * @type {Matrix4}
   * @member @private
   * @default Identity matrix
   */
  _projectionMatrix = Matrix4.identity();

  /**
   * Inverse world matrix of the camera
   * @type {Matrix4}
   * @member @private
   * @default Identity matrix
   */
  _invWorldMatrix = Matrix4.identity();

  /**
   * Compute world matrix of the camera
   * @method @public @override
   */
  computeWorldMatrix() {
    super.computeWorldMatrix();
    this._invWorldMatrix = Matrix4.inv(this._worldMatrix);
  }

  /**
   * Getter methods
   * @method @public @readonly
   */
  get projectionMatrix() {
    return this._projectionMatrix;
  }
  get viewProjectionMatrix() {
    this.computeWorldMatrix();
    return Matrix4.premul(this._projectionMatrix, this._invWorldMatrix);
  }

  /**
   * Compute projection matrix of the camera
   * @method @public @abstract
   * @throws {Error} - Method must be implemented in derived classes
   */
  computeProjectionMatrix() {
    throw new Error(
      "computeProjectionMatrix method must be implemented in derived classes."
    );
  }
}
