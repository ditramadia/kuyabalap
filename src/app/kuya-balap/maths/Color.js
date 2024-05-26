/**
 * Definition of Color Class
 *
 * @author Ditra Amadia
 */

/** Color class for representing color values. */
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
   * @param {number} r - Red color value.
   * @param {number} g - Green color value.
   * @param {number} b - Blue color value.
   * @param {number?} a - Alpha channel value.
   */
  constructor(r, g, b, a = 1) {
    this.set(r, g, b, a);
  }

  /**
   * Set the color values.
   *
   * @param {number} r - Red color value.
   * @param {number} g - Green color value.
   * @param {number} b - Blue color value.
   * @param {number?} a - Alpha channel value.
   */
  set(r, g, b, a = 1) {
    this._r = r;
    this._g = g;
    this._b = b;
    this._a = a;
  }

  /**
   * Hex to RGB parser.
   *
   * @param {string} hex - Color in HEX code.
   *
   * @return {number[]} - Color in rgb. Component ranges from 0 - 1.
   */
  static hex2rgb(hex) {
    return [
      parseInt(hex.substring(1, 3), 16) / 255,
      parseInt(hex.substring(3, 5), 16) / 255,
      parseInt(hex.substring(5, 7), 16) / 255,
    ];
  }

  /**
   * RGB to HEX parser.
   *
   * @param {Color} color - Color in rgb. Component ranges from 0 - 1.
   */
  static rgb2hex(color) {
    const red = Math.round(color._r * 255);
    const green = Math.round(color._g * 255);
    const blue = Math.round(color._b * 255);

    return `#${red.toString(16).padStart(2, "0")}${green
      .toString(16)
      .padStart(2, "0")}${blue.toString(16).padStart(2, "0")}`;
  }

  /**
   * Get color value as an array.
   *
   * d@return {Array<number>} - Color values as an array.
   */
  toArray() {
    return [this._r, this._g, this._b, this._a];
  }

  /**
   * Get color value as a string.
   *
   * d@return {string} - Color values as a string.
   */
  toString() {
    return `rgba(${this._r}, ${this._g}, ${this._b})`;
  }

  /**
   * Get color value as hexadecimal.
   *
   * d@return {string} - Hexadecimal representation of the color.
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
   * Set color value from hex string.
   *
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
   * Set color value from buffer attribute.
   *
   * @param {BufferAttribute} attribute - Buffer attribute.
   * @param {number} index - Index of the color buffer attribute.
   */
  setBufferAttribute(attribute, index) {
    this.set(
      ...attr.get(index, attribute.size),
      ...[0, 0, 0, 0].slice(attribute.size)
    );
  }

  /**
   * Get white color value.
   *
   * @return {Color} - White color.
   */
  static WHITE() {
    return new Color(1, 1, 1);
  }

  /**
   * Get black color value.
   *
   * @return {Color} - Black color.
   */
  static BLACK() {
    return new Color(0, 0, 0);
  }

  /**
   * Get red color value.
   *
   * @return {Color} - Red color.
   */
  static RED() {
    return new Color(1, 0, 0);
  }

  /**
   * Get green color value.
   *
   * @return {Color} - Green color.
   */
  static GREEN() {
    return new Color(0, 1, 0);
  }

  /**
   * Get blue color value.
   *
   * @return {Color} - Blue color.
   */
  static BLUE() {
    return new Color(0, 0, 1);
  }
}

export { Color };
