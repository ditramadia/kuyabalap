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
   * Type of the material.
   *
   * @access private
   * @type {string}
   */
  _type = "BasicMaterial";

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
}

export { BasicMaterial };
