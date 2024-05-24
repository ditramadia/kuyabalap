/**
 * Definition of Basic Material Class
 *
 * @author Ditra Amadia
 */

import { Color } from "../maths/Color.js";
import { ShaderMaterial } from "./ShaderMaterial.js";
import basicVertShaderSrc from "../renderers/shaders/basicVert.glsl.js";
import basicFragShaderSrc from "../renderers/shaders/basicFrag.glsl.js";

/**
 * Basic material class for rendering objects with a single color.
 *
 * @extends ShaderMaterial
 */
class BasicMaterial extends ShaderMaterial {
  /**
   * Color of the material.
   *
   * @access private
   * @type {Array<number}
   * @default Color.WHITE()
   */
  _color = Color.WHITE();

  /**
   * Create a basic material with a single color.
   * @param {Object} options - Options for the basic material.
   * @param {string} options.name - Name of the material.
   * @param {Color} options.color - Uniforms of the material.
   */
  constructor(options) {
    const { name, color } = options;
    super(name, basicVertShaderSrc, basicFragShaderSrc, {
      color: color || Color.WHITE(),
    });
    this._color = this.uniforms["color"];
    this._type = "BasicMaterial";
  }

  /**
   * Get the type of the material.
   * @return {string} - Type of the material.
   */
  get type() {
    return this._type;
  }

  /**
   * Get the color of the material.
   * @return {Array<number>} - Type of the material.
   */
  get color() {
    return this._color;
  }

  /**
   * Save the material to JSON.
   */
  toJSON() {
    return {
      ...super.toJSON(),
      color: this.color.toJSON(),
    };
  }

  /**
   * Load the material from JSON.
   * @param {Object} json - JSON representation of the material.
   * @return {BasicMaterial} - A new basic material.
   */
  static fromJSON(json) {
    return new BasicMaterial({
      name: json.name,
      color: Color.fromJSON(json.color),
    });
  }

}

export { BasicMaterial };
