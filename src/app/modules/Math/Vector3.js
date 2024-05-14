// Vector3 Module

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
}
