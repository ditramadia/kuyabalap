import { ObjectNode } from "../core/ObjectNode";
import { Matrix4 } from "../math/Matrix4";
/**
 * Camera class
    * @class
    * @extends ObjectNode
    * @abstract
 */
export class Camera extends ObjectNode {
    /**
     * Projection matrix of the camera
     * @type {Matrix4}
    * @member @private
    * @default Identity matrix
     */
    _projectionMatrix = Matrix4.identityMatrix();
    /**
     * Inverse world matrix of the camera
     * @type {Matrix4}
     * @member @private
     * @default Identity matrix
     */
    _invWorldMatrix = Matrix4.identityMatrix();

    /**
     * Compute the world matrix of the camera
     * @method @public
     */

    computeWorldMatrix() {
        super.computeWorldMatrix();
        this._invWorldMatrix = Matrix4.inv(this.worldMatrix);
    }

    /**
     * Getter methods
     * @method @public
     * @returns {Matrix4} - View projection matrix
     */

    get viewProjectionMatrix() {
        this.computeWorldMatrix();
        return this.projectionMatrix.premul(this._invWorldMatrix);
    }
    /**
     * Getter methods 
     * @method @public
     * @returns {Matrix4} - Projection matrix
     */
    get projectionMatrix() {
        return this._projectionMatrix;
    }


    /**
     * Compute the projection matrix of the camera
     * @method @public
     */
    computeProjectionMatrix() {
        throw new Error("Camera.computeProjectionMatrix() must be implemented in derived classes.");
    }
}
