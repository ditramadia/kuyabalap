import { Vector3 } from "../math/Vector3.js";
import { Matrix4 } from "../math/Matrix4.js";

// Object Node module
// Class definition for an object node

/**
 * Object Node Class for an object node
 * @class
 */
export class ObjectNode {
  /**
   * Create an object node with default values.
   * Position at the center of the world.
   * @constructor
   */
  constructor() {
    /**
     * Position of the object node in 3D space
     * @type {Vector3}
     * @member @private
     * @default [0, 0, 0]
     */
    this._position = new Vector3([0, 0, 0]);

    /**
     * Rotation of the object node in 3D space
     * @type {Vector3}
     * @member @private
     * @default [0, 0, 0]
     */
    this._rotation = new Vector3([0, 0, 0]);

    /**
     * Scaling of the object node in 3D space
     * @type {Vector3}
     * @member @private
     * @default [0, 0, 0]
     */
    this._scale = new Vector3([0, 0, 0]);

    /**
     * Local transformation matrix of the object node
     * @type {Matrix4}
     * @member @private
     * @default Identity matrix
     */
    this._localMatrix = Matrix4.identityMatrix();

    /**
     * World transformation matrix of the object node
     * @type {Matrix4}
     * @member @private
     * @default Identity matrix
     */
    this._worldMatrix = Matrix4.identityMatrix();

    /**
     * Parent node of the object node
     * @type {ObjectNode}
     * @member @private
     * @default undefined
     */
    this._parent = undefined;

    /**
     * Child nodes of the object node
     * @type {ObjectNode[]}
     * @member @private
     * @default []
     */
    this._children = [];

    /**
     * Visibility of the object node
     * @type {boolean}
     * @member @public
     * @default true
     */
    this.visible = true;
  }

  /**
   * Getter methods
   * @method @public @readonly
   */
  get position() {
    return this._position;
  }
  get rotation() {
    return this._rotation;
  }
  get scale() {
    return this._scale;
  }
  get localMatrix() {
    return this._localMatrix;
  }
  get worldMatrix() {
    return this._worldMatrix;
  }
  get parent() {
    return this._parent;
  }
  get children() {
    return this._children;
  }

  /**
   * Set parent object node
   * @method @public
   * @param {ObjectNode} parent - Parent object node
   */
  set parent(parent) {
    if (this.parent !== parent) {
      this._parent = parent;
      this.computeWorldMatrix();
    }
  }

  /**
   * Compute local matrix of the object node
   * @method @public
   */
  computeLocalMatrix() {
    this._localMatrix = Matrix4.premul(
      Matrix4.translationMatrix3d(...this.position),
      Matrix4.rotationMatrix3d(...this.rotation),
      Matrix4.scalingMatrix3d(...this.scale)
    );
  }

  /**
   * Compute world matrix of the object node
   * @method @public
   */
  computeWorldMatrix(updateParent = true, updateChildren = true) {
    if (updateParent && this.parent) {
      this.parent.computeWorldMatrix();
    }

    this.computeLocalMatrix();

    if (this.parent) {
      this._worldMatrix = Matrix4.premul(
        this.parent.worldMatrix,
        this._localMatrix
      );
    } else {
      this._worldMatrix = this._localMatrix.clone();
    }

    if (updateChildren) {
      this.children.forEach((child) => {
        child.computeWorldMatrix(false, true);
      });
    }
  }

  /**
   * Add a child object node
   * @method @public
   * @param {ObjectNode} objectNode - Child object node
   * @returns {ObjectNode} - Object node with child added
   */
  addChild(objectNode) {
    if (objectNode.parent !== this) {
      objectNode.removeFromParent();
    }
    objectNode.parent = this;
    this._children.push(child);
    return this;
  }

  /**
   * Remove a child object node
   * @method @public
   * @param {ObjectNode} objectNode - Child object node
   * @returns {ObjectNode} - Object node with child removed
   */
  removeChild(objectNode) {
    this.children.forEach((child, index) => {
      if (child === objectNode) {
        objectNode.parent = undefined;
        this._children.splice(index, 1);
      }
    });
    return this;
  }

  /**
   * Remove from parent object node
   * @method @public
   * @returns {ObjectNode} - Object node removed from parent
   */
  removeFromParent() {
    if (this.parent) {
      this.parent.removeChild(this);
    }
    return this;
  }
}
