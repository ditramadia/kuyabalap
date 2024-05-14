// Vector3 Module

import { BufferAttribute } from "../geometry/BufferAttribute";

/**
 * Vector3 class
 * @class @public @static
 */
export class Vector3 {
  /**
   * X component of the vector
   * @type {number}
   * @member @private
   * @default 0
   */
  _x = 0;

  /**
   * Y component of the vector
   * @type {number}
   * @member @private
   * @default 0
   */
  _y = 0;

  /**
   * Z component of the vector
   * @type {number}
   * @member @private
   * @default 0
   */

  /**
   * Constructor
   * @method @public
   * @param {Array} data - 3D vector data
   */
  constructor(data) {
    if (data.length !== 3) throw new Error("Vector3 must have 3 elements.");
    this._x = data[0];
    this._y = data[1];
    this._z = data[2];
  }

  /**
   * Getter methods
   * @method @public
   */
  get x() {
    return this._x;
  }
  get y() {
    return this._y;
  }
  get z() {
    return this._z;
  }

  /**
   * Setter methods
   * @method @public
   */
  set x(value) {
    this._x = value;
  }
  set y(value) {
    this._y = value;
  }
  set z(value) {
    this._z = value;
  }

  /**
   * Set vector components
   * @method @public
   * @param {number} x - X component of the vector
   * @param {number} y - Y component of the vector
   * @param {number} z - Z component of the vector
   * @returns {Vector3} - Updated vector object
   */
  set(x = 0, y = 0, z = 0) {
    this._x = x;
    this._y = y;
    this._z = z;
    return this;
  }

  /**
   * Substract vector components
   * @method @public
   * @param {Vector3 || number} val - Vector or number to substract
   * @returns {Vector3} - Updated vector object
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
   * Cross product of two vectors
   * @method @public
   * @param {Vector3 || number} val - Vector or number to cross
   * @returns {Vector3} - Updated vector object
   */
  cross(val) {
    return this.set(
      this.y * val.z - this.z * val.y,
      this.z * val.x - this.x * val.z,
      this.x * val.y - this.y * val.x
    );
  }

  /**
   * Multiply vector components
   * @method @public
   * @param {Vector3 || number} val - Vector or number to multiply
   * @returns {Vector3} - Updated vector object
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
   * Divide vector components
   * @method @public
   * @param {Vector3 || number} val - Vector or number to divide
   * @returns {Vector3} - Updated vector object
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
   * Normalize vector
   * @method @public
   * @returns {Vector3} - Updated vector object
   */
  normalize() {
    return this.div(this.length || 1);
  }

  /**
   * Get array of vector components
   * @method @public
   * @param {BufferAttribute} attribute - Buffer attribute object
   * @param {number} index - Index of buffer attribute
   * @returns {Vector3} - Updated vector object
   */
  fromBufferAttribute(attribute, index) {
    return this.set(
      ...attribute.get(index, attribute.size),
      ...[0, 0, 0].slice(attribute.size)
    );
  }
}
