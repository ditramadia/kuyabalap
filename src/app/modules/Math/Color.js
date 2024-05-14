/**
 * Definition of Color Class
 *
 * @author Ditra Amadia
 */

/**
 * Color class for representing color values.
 */
class Color {
  /**
   * Red color value coded between 0 and 1.
   *
   * @access private
   * @type {number}
   * @default 1
   */
  _r = 1;

  /**
   * Green color value coded between 0 and 1.
   *
   * @access private
   * @type {number}
   * @default 1
   */
  _g = 1;

  /**
   * Blue color value coded between 0 and 1.
   *
   * @access private
   * @type {number}
   * @default 1
   */
  _b = 1;

  /**
   * Alpha channel value coded between 0 and 1.
   *
   * @access private
   * @type {number}
   * @default 1
   */
  _a = 1;

  /**
   * Create a color with red, green, blue, and alpha values.
   *
   * @param {number} r
   * @param {number} g
   * @param {number} b
   * @param {number?} a
   */
  constructor(r, g, b, a = 1) {
    this.set(r, g, b, a);
  }

  /**
   * Get color value as an array.
   * @returns {Array<number>} - Color values as an array.
   */
  toArray() {
    return [this._r, this._g, this._b, this._a];
  }

  /**
   * Get color value as a string.
   * @returns {string} - Color values as a string.
   */
  toString() {
    return `rgba(${this._r}, ${this._g}, ${this._b})`;
  }

  /**
   * Get color value as hexadecimal.
   * @returns {string} - Hexadecimal representation of the color.
   */
  toHex() {
    return (
      "#" +
      (this.r * 255).toString(16).padStart(2, "0") +
      (this.g * 255).toString(16).padStart(2, "0") +
      (this.b * 255).toString(16).padStart(2, "0")
    );
  }

  /**
   * Set the color values.
   * @param {number} r
   * @param {number} g
   * @param {number} b
   * @param {number?} a
   */
  set(r, g, b, a = 1) {
    this._r = r;
    this._g = g;
    this._b = b;
    this._a = a;
  }

  /**
   * Set color value from hex string.
   * @param {string} hex - Hex string.
   * @param {number} a - Alpha channel value.
   */
  setHex(hex, a = this.a) {
    this.r = parseInt(hex.substring(1, 3), 16) / 255;
    this.g = parseInt(hex.substring(3, 5), 16) / 255;
    this.b = parseInt(hex.substring(5, 7), 16) / 255;
    this.a = a;
  }

  /**
   * Get white color value.
   * @returns {Color} - White color.
   */
  static get WHITE() {
    return new Color(1, 1, 1);
  }

  /**
   * Get black color value.
   * @returns {Color} - Black color.
   */
  static get BLACK() {
    return new Color(0, 0, 0);
  }

  /**
   * Get red color value.
   * @returns {Color} - Red color.
   */
  static get RED() {
    return new Color(1, 0, 0);
  }

  /**
   * Get green color value.
   * @returns {Color} - Green color.
   */
  static get GREEN() {
    return new Color(0, 1, 0);
  }

  /**
   * Get blue color value.
   * @returns {Color} - Blue color.
   */
  static get BLUE() {
    return new Color(0, 0, 1);
  }
}

export default Color;
