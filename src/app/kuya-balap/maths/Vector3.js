/**
 * Definition of Vector3 Class
 *
 * @author Ditra Amadia
 */

import { BufferAttribute } from "../core/BufferAttribute.js";
import { EventListener } from "../core/EventListener.js";
/** Vector3 class */
class Vector3 extends EventListener {
  /**
   * X component of the vector.
   *
   * @access private
   * @type {number}
   * @default 0
   */
  _x = 0;

  /**
   * Y component of the vector.
   *
   * @access private
   * @type {number}
   * @default 0
   */
  _y = 0;

  /**
   * Z component of the vector.
   *
   * @access private
   * @type {number}
   * @default 0
   */
  _z = 0;

  /**
   * Create a vector with x, y, and z values.
   *
   * @param {number[]?} data - 3D vector data
   */
  constructor(data = [0, 0, 0]) {
    super();
    if (data.length !== 3) throw new Error("Vector3 must have 3 elements.");
    this._x = data[0];
    this._y = data[1];
    this._z = data[2];
  }

  /**
   * Set vector components.
   *
   * @param {number} x - X component of the vector.
   * @param {number} y - Y component of the vector.
   * @param {number} z - Z component of the vector.
   * @return {Vector3} - Updated vector object.
   */
  set(x = 0, y = 0, z = 0) {
    this._x = x;
    this._y = y;
    this._z = z;

    return this;
  }

  /**
   * Get the vector as array.
   *
   * @returns {number[]} - Array of vector components.
   */
  toArray() {
    return [this._x, this._y, this._z];
  }

  /**
   * Get the x component of the vector.
   *
   * @return {number} - X component of the vector.
   */
  get x() {
    return this._x;
  }

  /**
   * Set x component of the vector.
   *
   * @param {number} value - X component of the vector.
   */
  set x(value) {
    this._x = value;
  }

  /**
   * Get the y component of the vector.
   *
   * @return {number} - Y component of the vector.
   */
  get y() {
    return this._y;
  }

  /**
   * Set y component of the vector.
   *
   * @param {number} value - Y component of the vector.
   */
  set y(value) {
    this._y = value;
  }

  /**
   * Get the z component of the vector.
   *
   * @return {number} - Z component of the vector.
   */
  get z() {
    return this._z;
  }

  /**
   * Set z component of the vector.
   *
   * @param {number} value - Z component of the vector.
   */
  set z(value) {
    this._z = value;
  }

  /**
   * Set array of vector components from buffer attribute.
   *
   * @param {BufferAttribute} attribute - Buffer attribute object.
   * @param {number} index - Index of buffer attribute.
   * @return {Vector3} - Updated vector object.
   */
  setBufferAttribute(attribute, index) {
    return this.set(
      ...attribute.get(index, attribute.size),
      ...[0, 0, 0].slice(attribute.size)
    );
  }

  /**
   * Substract vector components.
   *
   * @param {Vector3 || number} val - Vector or number to substract.
   * @return {Vector3} - Updated vector object.
   */
  sub(val) {
    if (val instanceof Vector3) {
      return this.set(this._x - val.x, this._y - val.y, this._z - val.z);
    } else if (typeof val === "number") {
      return this.set(this._x - val, this._y - val, this._z - val);
    } else {
      throw new Error("Invalid argument type.");
    }
  }

  /**
   * Cross product of two vectors.
   *
   * @param {Vector3 || number} val - Vector or number to cross.
   * @return {Vector3} - Updated vector object.
   */
  cross(val) {
    return this.set(
      this.y * val.z - this.z * val.y,
      this.z * val.x - this.x * val.z,
      this.x * val.y - this.y * val.x
    );
  }

  /**
   * Multiply vector components.
   *
   * @param {Vector3 || number} val - Vector or number to multiply.
   * @return {Vector3} - Updated vector object.
   */
  mul(val) {
    if (val instanceof Vector3) {
      return this.set(this._x * val.x, this._y * val.y, this._z * val.z);
    } else if (typeof val === "number") {
      return this.set(this._x * val, this._y * val, this._z * val);
    } else {
      throw new Error("Invalid argument type.");
    }
  }

  /**
   * Divide vector components.
   *
   * @param {Vector3 || number} val - Vector or number to divide.
   * @return {Vector3} - Updated vector object.
   */
  div(val) {
    if (val instanceof Vector3) {
      return this.set(this._x / val.x, this._y / val.y, this._z / val.z);
    } else if (typeof val === "number") {
      return this.mul(1 / val);
    } else {
      throw new Error("Invalid argument type.");
    }
  }

  /**
   * Normalize vector.
   *
   * @return {Vector3} - Updated vector object.
   */
  normalize() {
    return this.div(this.length || 1);
  }

  setVector(vector, update = true) {
    this._x = vector.x;
    this._y = vector.y;
    this._z = vector.z;
    if (update) {
      this.eventDispatcher({ type: "update", target: this });
    }
    return this;
  }

  toJSON() {
    return {
      x: this._x,
      y: this._y,
      z: this._z
    };
  }

  static fromJSON(json) {
    return new Vector3([json.x, json.y, json.z]);
  }
}

export { Vector3 };
