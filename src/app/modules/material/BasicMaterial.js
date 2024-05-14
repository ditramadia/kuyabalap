/**
 * Definition of Basic Material Class
 *
 * @author Ditra Amadia
 */

import { ShaderMaterial } from "./ShaderMaterial";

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
   * @default [1, 1, 1]
   */
  _color;

  /**
   * Create a basic material with a single color.
   * @param {Object} options - Options for the basic material.
   * @param {string} options.name - Name of the material.
   * @param {vertexShader} options.vertexShader - Vertex shader of the material.
   * @param {fragmentShader} options.fragmentShader - Fragment shader of the material.
   * @param {uniforms} options.uniforms - Uniforms of the material.
   * @param {color} options.uniforms.color - Color of the material.
   */
  constructor(options) {
    const { name, color } = options;
    super({
      name: name,
      vertexShader: basicVertexShader,
      fragmentShader: basicFragmentShader,
      uniforms: {
        color: color || [1, 1, 1],
      },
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

export default BasicMaterial;
