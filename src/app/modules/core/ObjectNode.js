/**
 * Definition of Object Node Class
 *
 * @author Ditra Amadia
 */

import { Vector3 } from "../maths/Vector3.js";
import { Matrix4 } from "../maths/Matrix4.js";

/** Object Node Class for an object node */
class ObjectNode {
  /**
   * Position of the object node in 3D space.
   *
   * @access protected
   * @type {Vector3}
   * @default Vector3([0, 0, 0])
   */
  _position = new Vector3([0, 0, 0]);

  /**
   * Rotation of the object node in 3D space.
   *
   * @access protected
   * @type {Vector3}
   * @default Vector3([0, 0, 0])
   */
  _rotation = new Vector3([0, 0, 0]);

  /**
   * Scaling of the object node in 3D space.
   *
   * @access protected
   * @type {Vector3}
   * @default Vector3([0, 0, 0])
   */
  _scale = new Vector3([0, 0, 0]);

  /**
   * Local transformation matrix of the object node.
   *
   * @access protected
   * @type {Matrix4}
   * @default Matrix4.identityMatrix()
   */
  _localMatrix = Matrix4.identityMatrix();

  /**
   * World transformation matrix of the object node.
   *
   * @access protected
   * @type {Matrix4}
   * @default Matrix4.identityMatrix()
   */
  _worldMatrix = Matrix4.identityMatrix();

  /**
   * Parent node of the object node.
   *
   * @access protected
   * @type {ObjectNode}
   * @default undefined
   */
  _parent = undefined;

  /**
   * Child nodes of the object node.
   *
   * @access protected
   * @type {ObjectNode[]}
   * @default []
   */
  _children = [];

  /**
   * Visibility of the object node.
   *
   * @type {boolean}
   * @default true
   */
  visible = true;

  /**
   * Create an object node with default values at the center of the world.
   */
  constructor() {
    this._position = new Vector3([0, 0, 0]);
    this._rotation = new Vector3([0, 0, 0]);
    this._scale = new Vector3([0, 0, 0]);
    this._localMatrix = Matrix4.identityMatrix();
    this._worldMatrix = Matrix4.identityMatrix();
    this._parent = undefined;
    this._children = [];
    this.visible = true;
  }

  /**
   * Get position of the object node.
   *
   * @return {Vector3<number>} - Position of the object node.
   */
  get position() {
    return this._position;
  }

  /**
   * Get rotation of the object node.
   *
   * @return {Vector3<number>} - Rotation of the object node.
   */
  get rotation() {
    return this._rotation;
  }

  /**
   * Get Scaling of the object node.
   *
   * @return {Vector3<number>} - Scaling of the object node.
   */
  get scale() {
    return this._scale;
  }

  /**
   * Get local matrix of the object node.
   *
   * @return {Matrix4<number>} - Local matrix of the object node.
   */
  get localMatrix() {
    return this._localMatrix;
  }

  /**
   * Get world matrix of the object node.
   *
   * @return {Matrix4<number>} - World matrix of the object node.
   */
  get worldMatrix() {
    return this._worldMatrix;
  }

  /**
   * Get parent node of the object node.
   *
   * @return {ObjectNode} - Parent node of the object node.
   */
  get parent() {
    return this._parent;
  }

  /**
   * Get children nodes of the object node.
   *
   * @return {ObjectNode[]} - Children nodes of the object node.
   */
  get children() {
    return this._children;
  }

  /**
   * Set parent object node.
   *
   * @param {ObjectNode} parent - Parent object node.
   */
  set parent(parent) {
    if (this.parent !== parent) {
      this._parent = parent;
      this.computeWorldMatrix();
    }
  }

  /**
   * Compute local matrix of the object node.
   */
  computeLocalMatrix() {
    this._localMatrix = Matrix4.premul(
      Matrix4.translationMatrix3d(...this.position),
      Matrix4.rotationMatrix3d(...this.rotation),
      Matrix4.scalingMatrix3d(...this.scale)
    );
  }

  /**
   * Compute world matrix of the object node.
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
   * Add a child object node.
   *
   * @param {ObjectNode} objectNode - Child object node.
   * @return {ObjectNode} - Object node with child added.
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
   * Remove a child object node.
   *
   * @param {ObjectNode} objectNode - Child object node.
   * @return {ObjectNode} - Object node with child removed.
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
   * Remove from parent object node.
   *
   * @return {ObjectNode} - Object node removed from parent.
   */
  removeFromParent() {
    if (this.parent) {
      this.parent.removeChild(this);
    }
    return this;
  }
}

export default ObjectNode;
