/**
 * Definition of Object Node Class
 *
 * @author Ditra Amadia
 */

import { Vector3 } from "../maths/Vector3.js";
import { Matrix4 } from "../maths/Matrix4.js";
import { DeserializeObject } from "../../utils/Deserializer.js";

/** Object Node Class for an object node */
class ObjectNode {
  /**
   * ObjectNode counter.
   *
   * @static
   * @access private
   * @type {number}
   */
  static _counter = 0;

  /**
   * Id of the object.
   *
   * @access private
   * @type {number}
   */
  _id = ObjectNode._counter + 1;

  /**
   * Name of the object.
   *
   * @access private
   * @type {string}
   */
  _name = `ObjectNode${this._id}`;

  /**
   * Type of the object.
   *
   * @access private
   * @type {string}
   */
  _type;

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
   * @default Vector3([1, 1, 1])
   */
  _scale = new Vector3([1, 1, 1]);

  /**
   * Local transformation matrix of the object node.
   *
   * @access protected
   * @type {Matrix4}
   * @default Matrix4.IDENTITY()
   */
  _localMatrix = Matrix4.IDENTITY();

  /**
   * World transformation matrix of the object node.
   *
   * @access protected
   * @type {Matrix4}
   * @default Matrix4.IDENTITY()
   */
  _worldMatrix = Matrix4.IDENTITY();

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
    this._scale = new Vector3([1, 1, 1]);
    this._localMatrix = Matrix4.IDENTITY();
    this._worldMatrix = Matrix4.IDENTITY();
    this._parent = undefined;
    this._children = [];
    this.visible = true;

    ObjectNode._counter++;
  }

  /**
   * Get the id of the scene.
   *
   * @return {number} - The id of the scene.
   */
  get id() {
    return this._id;
  }

  /**
   * Get the name of the scene.
   *
   * @return {string} - The name of the scene.
   */
  get name() {
    return this._name;
  }

  /**
   * Set the name of the scene.
   *
   * @param {string} - New name of the string.
   */
  set name(newName) {
    this._name = newName;
  }

  /**
   * Get position of the object node.
   *
   * @return {Vector3} - Position of the object node.
   */
  get position() {
    return this._position;
  }

  set position(value) {
    if (value instanceof Vector3) {
      this._position = value;
    } else {
      throw new Error("Invalid value for position. Must be an instance of Vector3.");
    }
  }


  /**
   * Get rotation of the object node.
   *
   * @return {Vector3} - Rotation of the object node.
   */
  get rotation() {
    return this._rotation;
  }

  set rotation(value) {
    if (value instanceof Vector3) {
      this._rotation = value;
    } else {
      throw new Error("Invalid value for rotation. Must be an instance of Vector3.");
    }
  }

  /**
   * Get Scaling of the object node.
   *
   * @return {Vector3} - Scaling of the object node.
   */
  get scale() {
    return this._scale;
  }

  set scale(value) {
    if (value instanceof Vector3) {
      this._scale = value;
    } else {
      throw new Error("Invalid value for scale. Must be an instance of Vector3.");
    }
  }


  /**
   * Get local matrix of the object node.
   *
   * @return {Matrix4} - Local matrix of the object node.
   */
  get localMatrix() {
    return this._localMatrix;
  }

  /**
   * Get world matrix of the object node.
   *
   * @return {Matrix4} - World matrix of the object node.
   */
  get worldMatrix() {
    return this._worldMatrix;
  }

  /**
   *
   */
  get worldPosition() {
    this.computeWorldMatrix(true, false);
    return Matrix4.getTranslation(this._worldMatrix);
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
    const _translate = Matrix4.translationMatrix3d(...this.position.toArray());
    const _rotate = Matrix4.rotationMatrix3d(...this.rotation.toArray());
    const _scale = Matrix4.scalingMatrix3d(...this.scale.toArray());

    this._localMatrix = Matrix4.mul(_translate, Matrix4.mul(_rotate, _scale));
  }

  /**
   * Compute world matrix of the object node.
   */
  computeWorldMatrix(updateParent = true, updateChildren = true) {
    if (updateParent && this._parent) {
      this._parent.computeWorldMatrix(true, false);
    }

    this.computeLocalMatrix();

    if (this._parent) {
      this._worldMatrix = Matrix4.premul(
        this._parent.worldMatrix,
        this._localMatrix
      );
    } else {
      this._worldMatrix = this._localMatrix.copy();
    }
    if (updateChildren) {
      this._children.forEach((child) => {
        child.computeWorldMatrix(false, true);
      });
    }
  }

  /**
   * Add a child object node.
   *
   * @param {ObjectNode} objectNode - Child object node.
   */
  add(objectNode) {
    if (objectNode) {
      objectNode.parent = this;
      this._children.push(objectNode);
    }
  }

  /**
   * Remove a child object node.
   *
   * @param {ObjectNode} objectNode - Child object node.
   */
  remove(objectNode) {
    this.children.forEach((child, index) => {
      if (child === objectNode) {
        child._parent = undefined;
        this._children.splice(index, 1);
      }
    });
  }

  /**
   * Remove from parent object node.
   *
   * @return {ObjectNode} - Object node removed from parent.
   */
  removeFromParent() {
    if (this.parent) {
      this.parent.remove(this);
    }
    return this;
  }

  get type() {
    return "ObjectNode";
  }

  /**
   * Save the object node to JSON.
   *
   * @return {Object} - JSON object of the object node.
   */
  toJSON() {
    return {
      id: this._id,
      name: this._name,
      type: this.type,
      position: this._position.toJSON(),
      rotation: this._rotation.toJSON(),
      scale: this._scale.toJSON(),
      parent: this._parent ? this._parent.id : undefined,
      children: this._children.map((child) => child.toJSON()),
    };
  }

  static fromJSON(json) {
    const node = new ObjectNode();
    node._id = json.id;
    node._name = json.name;
    node._position = Vector3.fromJSON(json.position);
    node._rotation = Vector3.fromJSON(json.rotation);
    node._scale = Vector3.fromJSON(json.scale);

    if (json.children && Array.isArray(json.children)) {
      node._children = json.children.map(childJson => DeserializeObject(childJson));
    } else {
      node._children = [];
    }

    return node;
  }


}

export { ObjectNode };
